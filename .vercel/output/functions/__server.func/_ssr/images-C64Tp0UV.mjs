import { t as createServerFn } from "./ssr.mjs";
import { t as createServerRpc } from "./createServerRpc-A6pJPYTF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/images-C64Tp0UV.js
var POLLINATIONS = "https://image.pollinations.ai/prompt";
var MAX_PROXY_ATTEMPTS = 3;
/** Pausa entre uma imagem e a próxima — rajadas em paralelo tomam 402 do Pollinations. */
/** O servidor não espera mais que isso por tentativa: a paciência longa fica com o navegador. */
var MAX_SERVER_RETRY_WAIT_MS = 1e4;
function sleep(ms) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}
/**
* Quanto esperar antes de tentar a imagem de novo (sem teto — quem decide se
* vale esperar é quem chama). O Pollinations gratuito responde 402 com
* "Retry after Ns" ("1 imagem a cada 45 segundos por IP") — esperar 300 ms,
* como antes, só garantia outro 402.
*/
async function retryDelayMs(response, attempt) {
	let seconds = 0;
	if (response) {
		const header = Number(response.headers.get("retry-after"));
		if (Number.isFinite(header) && header > 0) seconds = header;
		if (!seconds) try {
			const m = (await response.clone().text()).match(/retry after (\d+)s/i);
			if (m) seconds = Number(m[1]);
		} catch {}
	}
	if (!seconds) seconds = 5 * attempt;
	return seconds * 1e3;
}
/**
* URL só para o fetch no servidor: com `POLLINATIONS_API_KEY` configurada
* (variável de ambiente no deploy, nunca no código), o Pollinations deixa de
* contar no limite gratuito. A chave nunca vai para a URL direta que o
* navegador recebe — `buildImageUrl` continua sem ela.
*/
function buildServerImageUrl(prompt, seed) {
	const url = buildImageUrl(prompt, seed);
	const token = process.env.POLLINATIONS_API_KEY?.trim();
	if (!token) return url;
	return `${url}&token=${encodeURIComponent(token)}`;
}
function randomSeed() {
	return Math.floor(Math.random() * 1e9);
}
/** Monta o prompt visual de um painel, com personagens estáveis e estilo escolhido. */
function buildImageUrl(prompt, seed) {
	return `${POLLINATIONS}/${encodeURIComponent(prompt)}?seed=${seed}`;
}
/**
* Busca imagem do Pollinations no servidor com retry automático.
* Retorna a URL da imagem ou tenta com seed diferente até MAX_PROXY_ATTEMPTS vezes.
* Se usar base64, é convertido para data URL; caso contrário, retorna a URL direta.
* Timeout: 25s por tentativa.
* Motivo: evitar 402, timeouts e bloqueios regionais que o browser Pollinations pode sofrer.
*/
async function fetchPollinationsImage(prompt, seed, attempt) {
	const url = buildServerImageUrl(prompt, seed);
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), 25e3);
	try {
		const response = await fetch(url, {
			method: "GET",
			signal: controller.signal,
			redirect: "follow"
		});
		if (!response.ok || response.status === 402 || response.status === 429 || response.status >= 500) {
			if (attempt < MAX_PROXY_ATTEMPTS) {
				const waitMs = await retryDelayMs(response, attempt);
				if (waitMs <= MAX_SERVER_RETRY_WAIT_MS) {
					await sleep(waitMs);
					return fetchPollinationsImage(prompt, randomSeed(), attempt + 1);
				}
			}
			return buildImageUrl(prompt, seed);
		}
		const contentType = response.headers.get("content-type") ?? "image/png";
		const mimeType = contentType.startsWith("image/") ? contentType : "image/png";
		if (typeof Buffer !== "undefined") try {
			return `data:${mimeType};base64,${Buffer.from(await response.arrayBuffer()).toString("base64")}`;
		} catch {
			return url;
		}
		return url;
	} catch (error) {
		if (attempt < MAX_PROXY_ATTEMPTS) {
			await sleep(Math.min(5e3 * attempt, MAX_SERVER_RETRY_WAIT_MS));
			return fetchPollinationsImage(prompt, randomSeed(), attempt + 1);
		}
		return buildImageUrl(prompt, seed);
	} finally {
		clearTimeout(timeout);
	}
}
var getImageUrl_createServerFn_handler = createServerRpc({
	id: "d1347983dd6fb35e9a7a55087be5419882441c49fe8f86e8bc371ac2f4bd5833",
	name: "getImageUrl",
	filename: "src/lib/comic/images.ts"
}, (opts) => getImageUrl.__executeServer(opts));
var getImageUrl = createServerFn({ method: "POST" }).validator((raw) => {
	const data = raw ?? {};
	const prompt = String(data.prompt ?? "").trim();
	const seed = Number(data.seed ?? randomSeed());
	if (!prompt) throw new Error("Prompt de imagem ausente.");
	if (!Number.isFinite(seed)) throw new Error("Seed inválida.");
	return {
		prompt,
		seed
	};
}).handler(getImageUrl_createServerFn_handler, async ({ data }) => {
	return fetchPollinationsImage(data.prompt, data.seed, 1);
});
//#endregion
export { getImageUrl_createServerFn_handler };
