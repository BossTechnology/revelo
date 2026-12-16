const CHECKBOX_LINE = /^(\s*(?:[-*+]|\d+\.)\s+\[)( |x|X)(\])/;

/** Marca o desmarca la casilla número `index` del markdown (report-back como checklist). */
export function toggleChecklistItem(markdown: string, index: number): string {
  let seen = -1;
  return markdown
    .split("\n")
    .map((line) => {
      if (!CHECKBOX_LINE.test(line)) return line;
      seen++;
      if (seen !== index) return line;
      return line.replace(
        CHECKBOX_LINE,
        (_, open: string, mark: string, close: string) =>
          `${open}${mark.trim() ? " " : "x"}${close}`,
      );
    })
    .join("\n");
}

/** Línea que abre «Hecho cuando» / «Done when»: título o negrita, o la etiqueta con dos puntos. */
const DONE_HEADING =
  /^\s*(?:#{1,6}\s+(?:\*\*)?(?:hecho cuando|done when)(?:\*\*)?\s*:?|\*\*(?:hecho cuando|done when)\s*:?\*\*\s*:?|(?:hecho cuando|done when)\s*:)(.*)$/i;
/** Dónde termina la sección: otro título u otra línea que abre con una etiqueta en negrita. */
const NEXT_SECTION = /^\s*(?:#{1,6}\s|\*\*[^*]+:\*\*|\*\*[^*]+\*\*\s*:?\s*$)/;

/** Texto del «Hecho cuando» de las instrucciones, o null si no lo tienen (spec §4.2). */
export function extractDoneWhen(markdown: string): string | null {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex((l) => DONE_HEADING.test(l));
  if (start === -1) return null;
  const section = [lines[start]!.match(DONE_HEADING)![1]!];
  // Si el texto va en la misma línea que la etiqueta, es un párrafo: acaba en la línea en blanco.
  const inline = section[0]!.trim() !== "";
  for (const line of lines.slice(start + 1)) {
    if (NEXT_SECTION.test(line) || (inline && line.trim() === "")) break;
    section.push(line);
  }
  return section.join("\n").trim() || null;
}
