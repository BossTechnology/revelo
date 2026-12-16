/**
 * IDs de tarea en texto de Git (PLAN.md §6): /\b([A-Z]{2,5})-(\d+)\b/.
 *
 * - Commits, títulos y cuerpos de PR: el ID va en mayúsculas ("BOB-14 corrige…").
 * - Ramas: la convención es en minúsculas ("bob-14-descripcion"), así que en la rama se busca
 *   sin distinguir mayúsculas.
 * Solo cuenta el prefijo del proyecto dueño del repo: un MOM-3 mencionado en el repo de BOb
 * no se vincula.
 */
const ID = /\b([A-Z]{2,5})-(\d+)\b/g;

export type Source = "branch" | "commit" | "pr_title" | "pr_body";

type Part = { source: Source; text: string | null | undefined };

/**
 * Palabras de cierre (spec-ordenar-tarjetas §4.1). La misma lista está en `pr_cierra` (SQL), que
 * calculó `cierra` para los vínculos anteriores: un test falla si dejan de coincidir.
 */
export const CLOSING_WORDS = [
  "cierra",
  "cerrar",
  "closes",
  "close",
  "fixes",
  "fix",
  "resolves",
  "resolve",
] as const;

const CLOSING = new RegExp(
  `(?<![\\p{L}\\p{N}_])(?:${CLOSING_WORDS.join("|")})(?::\\s*|\\s+)([A-Z]{2,5})-(\\d+)(?![\\p{L}\\p{N}_])`,
  "giu",
);

/**
 * IDs que un PR cierra: palabra de cierre + clave en el título o el cuerpo, sin distinguir
 * mayúsculas. La rama y los commits nunca cierran.
 */
export function closingIds(projectKey: string, parts: Part[]): Set<string> {
  const found = new Set<string>();
  for (const { source, text } of parts) {
    if (!text || (source !== "pr_title" && source !== "pr_body")) continue;
    for (const [, prefix, number] of text.matchAll(CLOSING)) {
      if (prefix!.toUpperCase() === projectKey && Number(number) > 0)
        found.add(`${projectKey}-${Number(number)}`);
    }
  }
  return found;
}

export function extractIds(
  text: string | null | undefined,
  projectKey: string,
  source: Source,
): string[] {
  if (!text) return [];
  const haystack = source === "branch" ? text.toUpperCase() : text;
  const found = new Set<string>();
  for (const m of haystack.matchAll(ID)) {
    const [, prefix, number] = m;
    if (prefix === projectKey && Number(number) > 0)
      found.add(`${prefix}-${Number(number)}`);
  }
  return [...found];
}

/** Todos los IDs del proyecto en un evento, con dónde se encontró cada uno (el primero gana). */
export function linksFor(
  projectKey: string,
  parts: Part[],
): Map<string, Source> {
  const links = new Map<string, Source>();
  for (const { source, text } of parts) {
    for (const id of extractIds(text, projectKey, source))
      if (!links.has(id)) links.set(id, source);
  }
  // "closes bob-9" en minúsculas cierra, así que también tiene que enlazar.
  for (const { source, text } of parts)
    for (const id of closingIds(projectKey, [{ source, text }]))
      if (!links.has(id)) links.set(id, source);
  return links;
}
