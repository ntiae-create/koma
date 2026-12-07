import { createServerFn } from "@tanstack/react-start";
import { IMAGE_SAFETY, STYLE_META } from "./styles";
import type { Comic, Panel, StoryDraft, SubStyle } from "./types";

const POLLINATIONS = "https://image.pollinations.ai/prompt";
const MAX_PROXY_ATTEMPTS = 3;
/** Pausa entre uma imagem e a próxima — rajadas em paralelo tomam 402 do Pollinations. */
const PANEL_GAP_MS = 1200;
/** O servidor não espera mais que isso por tentativa: a paciência longa fica com o navegador. */
const MAX_SERVER_RETRY_WAIT_MS = 10_000;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Quanto esperar antes de tentar a imagem de novo (sem teto — quem decide se
 * vale esperar é quem chama). O Pollinations gratuito responde 402 com
 * "Retry after Ns" ("1 imagem a cada 45 segundos por IP") — esperar 300 ms,
 * como antes, só garantia outro 402.
 */
async function retryDelayMs(response: Response | null, attempt: number): Promise<number> {
  let seconds = 0;
  if (response) {
    const header = Number(response.headers.get("retry-after"));
    if (Number.isFinite(header) && header > 0) seconds = header;
    if (!seconds) {
      try {
        const text = await response.clone().text();
        const m = text.match(/retry after (\d+)s/i);
        if (m) seconds = Number(m[1]);
      } catch {
        /* corpo ilegível: usa o padrão abaixo */
      }
    }
  }
  if (!seconds) seconds = 5 * attempt;
  return seconds * 1000;
}

/**
 * URL só para o fetch no servidor: com `POLLINATIONS_API_KEY` configurada
 * (variável de ambiente no deploy, nunca no código), o Pollinations deixa de
 * contar no limite gratuito. A chave nunca vai para a URL direta que o
 * navegador recebe — `buildImageUrl` continua sem ela.
 */
function buildServerImageUrl(prompt: string, seed: number): string {
  const url = buildImageUrl(prompt, seed);
  const token = process.env.POLLINATIONS_API_KEY?.trim();
  if (!token) return url;
  return `${url}&token=${encodeURIComponent(token)}`;
}

function randomSeed() {
  return Math.floor(Math.random() * 1_000_000_000);
}

function uid(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;
}

/** Monta o prompt visual de um painel, com personagens estáveis e estilo escolhido. */
export function composeImagePrompt(
  visual: string,
  style: SubStyle,
  characters: StoryDraft["characters"],
): string {
  const meta = STYLE_META[style];
  const cast = characters
    .slice(0, 4)
    .map((c) => `${c.name} (${c.appearance})`)
    .join("; ");
  const prompt = [
    meta.image,
    cast ? `consistent characters: ${cast}` : "",
    visual,
    meta.colors,
    IMAGE_SAFETY,
  ]
    .filter(Boolean)
    .join(", ");
  return prompt.slice(0, 420);
}

export function buildImageUrl(prompt: string, seed: number): string {
  const encoded = encodeURIComponent(prompt);
  // URL mínima: parâmetros extras (model/nologo/size) disparam 402 em alguns IPs.
  return `${POLLINATIONS}/${encoded}?seed=${seed}`;
}

export function panelImageUrl(panelVisual: string, style: SubStyle, characters: StoryDraft["characters"], seed: number) {
  return buildImageUrl(composeImagePrompt(panelVisual, style, characters), seed);
}

export function withNewSeed(url: string, seed: number): string {
  try {
    const u = new URL(url);
    u.searchParams.set("seed", String(seed));
    return u.toString();
  } catch {
    return url;
  }
}

/**
 * Busca imagem do Pollinations no servidor com retry automático.
 * Retorna a URL da imagem ou tenta com seed diferente até MAX_PROXY_ATTEMPTS vezes.
 * Se usar base64, é convertido para data URL; caso contrário, retorna a URL direta.
 * Timeout: 25s por tentativa.
 * Motivo: evitar 402, timeouts e bloqueios regionais que o browser Pollinations pode sofrer.
 */
async function fetchPollinationsImage(prompt: string, seed: number, attempt: number): Promise<string> {
  const url = buildServerImageUrl(prompt, seed);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25_000);

  try {
    const response = await fetch(url, {
      method: "GET",
      signal: controller.signal,
      redirect: "follow",
    });

    if (!response.ok || response.status === 402 || response.status === 429 || response.status >= 500) {
      if (attempt < MAX_PROXY_ATTEMPTS) {
        const waitMs = await retryDelayMs(response, attempt);
        if (waitMs <= MAX_SERVER_RETRY_WAIT_MS) {
          // A espera pedida é curta: vale tentar de novo no servidor.
          await sleep(waitMs);
          return fetchPollinationsImage(prompt, randomSeed(), attempt + 1);
        }
        // A espera pedida é longa (20–45 s): esperar tanto no servidor
        // travaria a geração do capítulo. Devolve a URL direta e o navegador
        // tenta de novo com calma (PanelImage, com delays de 10/30/45 s).
      }
      return buildImageUrl(prompt, seed);
    }

    const contentType = response.headers.get("content-type") ?? "image/png";
    const mimeType = contentType.startsWith("image/") ? contentType : "image/png";

    // Só converte para base64 no servidor. Browser não tem Buffer válido.
    if (typeof Buffer !== "undefined") {
      try {
        const bytes = Buffer.from(await response.arrayBuffer());
        return `data:${mimeType};base64,${bytes.toString("base64")}`;
      } catch {
        return url;
      }
    }

    return url;
  } catch (error) {
    if (attempt < MAX_PROXY_ATTEMPTS) {
      await sleep(Math.min(5000 * attempt, MAX_SERVER_RETRY_WAIT_MS));
      return fetchPollinationsImage(prompt, randomSeed(), attempt + 1);
    }
    // Último recurso: retorna a URL direta para não trancar o painel.
    return buildImageUrl(prompt, seed);
  } finally {
    clearTimeout(timeout);
  }
}

export const getImageUrl = createServerFn({ method: "POST" })
  .validator((raw: unknown) => {
    const data = (raw ?? {}) as Record<string, unknown>;
    const prompt = String(data.prompt ?? "").trim();
    const seed = Number(data.seed ?? randomSeed());
    if (!prompt) throw new Error("Prompt de imagem ausente.");
    if (!Number.isFinite(seed)) throw new Error("Seed inválida.");
    return { prompt, seed };
  })
  .handler(async ({ data }): Promise<string> => {
    // Proxy no servidor: 1 tentativa inicial + até MAX_PROXY_ATTEMPTS retries.
    return fetchPollinationsImage(data.prompt, data.seed, 1);
  });

export async function resolveImageUrl(prompt: string, seed: number): Promise<string> {
  try {
    return await getImageUrl({ data: { prompt, seed } });
  } catch {
    // Se tudo falhar, retorna URL direta como último recurso.
    return buildImageUrl(prompt, seed);
  }
}

export async function buildComic(
  draft: StoryDraft,
  input: { prompt: string; style: SubStyle; panelCount: number },
  source: Comic["source"],
): Promise<Comic> {
  const characters = draft.characters.slice(0, 6);
  const coverSeed = randomSeed();
  const coverVisual =
    draft.coverVisual ||
    `cinematic manga cover, the main characters of the story, dramatic sky, ${STYLE_META[input.style].image}`;

  const panels: Panel[] = [];
  const drafts = draft.panels.slice(0, input.panelCount);
  // Uma imagem por vez, com pausa entre elas: o Pollinations gratuito devolve
  // 402 quando recebe as 7 páginas + capa todas em paralelo (Promise.all).
  for (let i = 0; i < drafts.length; i++) {
    const p = drafts[i]!;
    if (i > 0) await sleep(PANEL_GAP_MS);
    const seed = randomSeed();
    panels.push({
      id: uid("p"),
      number: i + 1,
      visual: p.visual,
      narration: p.narration || "",
      dialogues: (p.dialogues || []).slice(0, 3),
      seed,
      imageUrl: await resolveImageUrl(composeImagePrompt(p.visual, input.style, characters), seed),
    });
  }

  await sleep(PANEL_GAP_MS);
  const coverUrl = await resolveImageUrl(composeImagePrompt(coverVisual, input.style, characters), coverSeed);

  return {
    id: uid("koma"),
    createdAt: Date.now(),
    prompt: input.prompt,
    style: input.style,
    panelCount: panels.length,
    title: draft.title || "Sem título",
    titleJP: draft.titleJP || "",
    synopsis: draft.synopsis || "",
    characters,
    coverVisual,
    coverSeed,
    coverUrl,
    panels,
    source,
  };
}

export async function regeneratePanelImage(
  comic: Comic,
  panelId: string,
  visualOverride?: string,
): Promise<Comic> {
  const seed = randomSeed();
  const nextVisual = visualOverride ?? comic.panels.find((p) => p.id === panelId)?.visual ?? "";

  const panels = await Promise.all(
    comic.panels.map(async (p) =>
      p.id === panelId
        ? {
            ...p,
            seed,
            visual: nextVisual || p.visual,
            imageUrl: await resolveImageUrl(
              composeImagePrompt(nextVisual || p.visual, comic.style, comic.characters),
              seed,
            ),
          }
        : p,
    ),
  );

  return { ...comic, panels };
}

export async function regenerateCover(comic: Comic): Promise<Comic> {
  const seed = randomSeed();
  return {
    ...comic,
    coverSeed: seed,
    coverUrl: await resolveImageUrl(composeImagePrompt(comic.coverVisual, comic.style, comic.characters), seed),
  };
}
