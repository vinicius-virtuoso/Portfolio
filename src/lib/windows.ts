export type FixedId = "readme" | "projetos" | "sobre" | "contato" | "cv" | "eu";
export type WinId = FixedId | `p:${string}` | `s:${string}`; // p: project, s: decorative screenshot
export interface Win { id: WinId; x: number; y: number; w: number; z: number }
export interface Desk { wins: Win[]; topZ: number }
export interface Viewport { w: number; h: number }

export const MENU_H = 32;
export const KEEP_VISIBLE = 80;
export const emptyDesk: Desk = { wins: [], topZ: 10 };

const FIXED: readonly FixedId[] = ["readme", "projetos", "sobre", "contato", "cv", "eu"];

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const place = (win: Win, x: number, y: number, vp: Viewport): Win => ({
  ...win,
  x: clamp(x, -(win.w - KEEP_VISIBLE), vp.w - KEEP_VISIBLE),
  y: clamp(y, MENU_H, vp.h - 40),
});

export function focusWin(d: Desk, id: WinId): Desk {
  if (!d.wins.some((w) => w.id === id)) return d;
  const z = d.topZ + 1;
  return { topZ: z, wins: d.wins.map((w) => (w.id === id ? { ...w, z } : w)) };
}

export function openWin(d: Desk, id: WinId, x: number, y: number, w: number): Desk {
  if (d.wins.some((win) => win.id === id)) return focusWin(d, id);
  const z = d.topZ + 1;
  return { topZ: z, wins: [...d.wins, { id, x, y, w, z }] };
}

export function closeWin(d: Desk, id: WinId): Desk {
  if (id === "readme") return d;
  return { ...d, wins: d.wins.filter((w) => w.id !== id) };
}

export function moveWin(d: Desk, id: WinId, x: number, y: number, vp: Viewport): Desk {
  return { ...d, wins: d.wins.map((w) => (w.id === id ? place(w, x, y, vp) : w)) };
}

export function clampAll(d: Desk, vp: Viewport): Desk {
  return { ...d, wins: d.wins.map((w) => place(w, w.x, w.y, vp)) };
}

export function topProject(d: Desk): string | null {
  const projects = d.wins.filter((w) => w.id.startsWith("p:"));
  if (!projects.length) return null;
  return projects.reduce((a, b) => (b.z > a.z ? b : a)).id.slice(2);
}

export function parseAbrir(q: unknown): FixedId | null {
  return typeof q === "string" && (FIXED as readonly string[]).includes(q) ? (q as FixedId) : null;
}

export const projectUrl = (slug: string) => `/projects/${slug}`;

/**
 * What to do after a popstate. `closing` is the project window whose red dot
 * triggered history.back(): close just it and point the landed entry at the
 * new top window. Otherwise it was the browser's Back/Forward: follow the URL.
 */
export function afterPop(d: Desk, slug: string | null, closing: WinId | null): { close: WinId[]; open: WinId | null; url: string | null } {
  if (closing) {
    const next = topProject(closeWin(d, closing));
    return { close: [closing], open: null, url: next ? projectUrl(next) : "/" };
  }
  const top = topProject(d);
  const projects = d.wins.filter((w) => w.id.startsWith("p:")).map((w) => w.id);
  return {
    // "/" means no project at all; a project URL replaces only the window in front
    close: slug ? (top && top !== slug ? [`p:${top}`] : []) : projects,
    open: slug && slug !== top ? `p:${slug}` : null,
    url: null,
  };
}
