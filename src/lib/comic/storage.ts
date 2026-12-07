import type { Comic } from "./types";

const HISTORY_KEY = "koma-history-v1";
const THEME_KEY = "koma-theme";
const MAX_ITEMS = 24;

function canUseStorage() {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

export function loadHistory(): Comic[] {
  if (!canUseStorage()) return [];
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Comic[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveHistory(items: Comic[]) {
  if (!canUseStorage()) return;
  // Cada quadrinho com imagem em base64 pesa ~700 KB; 24 itens estouram a cota
  // do localStorage e o salvamento falhava em silêncio. Vai aparando até caber.
  for (const n of [MAX_ITEMS, 8, 4, 2, 1]) {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(0, n)));
      return;
    } catch {
      /* tenta com menos itens */
    }
  }
}

export function upsertComic(comic: Comic): Comic[] {
  const prev = loadHistory().filter((c) => c.id !== comic.id);
  const next = [comic, ...prev].slice(0, MAX_ITEMS);
  saveHistory(next);
  return next;
}

export function removeComic(id: string): Comic[] {
  const next = loadHistory().filter((c) => c.id !== id);
  saveHistory(next);
  return next;
}

export function clearHistory() {
  if (!canUseStorage()) return;
  localStorage.removeItem(HISTORY_KEY);
}

export function loadTheme(): "light" | "dark" {
  if (!canUseStorage()) return "light";
  return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
}

export function saveTheme(theme: "light" | "dark") {
  if (!canUseStorage()) return;
  localStorage.setItem(THEME_KEY, theme);
}
