/**
 * Carga de los vínculos «Lo entrega» que ya existen como citas (spec-ordenar-tarjetas §4.4):
 * proponer → una persona firma la lista → insertar exactamente lo firmado. Sin imports: lo usa
 * scripts/entregas.mts directamente con Node.
 */

export type TareaCarga = {
  id: string;
  key: string;
  body: string;
  /** Es de un Producto (proyecto de Boss): puede entregar, no necesita que la entreguen. */
  product: boolean;
};

export type Par = {
  from: string;
  to: string;
  where: "instrucciones" | "hilo";
  quote: string;
};

/** Pares origen→destino citados en tareas de Implementación. No inserta nada. */
export function proponer(
  tasks: TareaCarga[],
  replies: { task_id: string; body: string }[],
  existing: { from: string; to: string }[],
): Par[] {
  const targets = new Map(
    tasks.filter((t) => t.product).map((t) => [t.key, t]),
  );
  const linked = new Set(existing.map((l) => `${l.from}>${l.to}`));
  const found = new Map<string, Par>();

  for (const task of tasks.filter((t) => !t.product)) {
    const texts = [
      { where: "instrucciones" as const, text: task.body },
      ...replies
        .filter((r) => r.task_id === task.id)
        .map((r) => ({ where: "hilo" as const, text: r.body })),
    ];
    for (const { where, text } of texts) {
      for (const m of text.matchAll(/\b[A-Z]{2,5}-\d+\b/g)) {
        const target = targets.get(m[0]);
        const id = `${task.key}>${m[0]}`;
        if (!target || found.has(id) || linked.has(`${task.id}>${target.id}`))
          continue;
        // En una sola línea: así el texto de un hilo no puede escribir líneas en la lista.
        const quote = text
          .slice(Math.max(0, m.index - 60), m.index + 60)
          .replace(/\s+/g, " ")
          .trim();
        found.set(id, { from: task.key, to: m[0], where, quote });
      }
    }
  }
  const order = (a: string, b: string) =>
    a.localeCompare(b, "es", { numeric: true });
  return [...found.values()].sort(
    (a, b) => order(a.from, b.from) || order(a.to, b.to),
  );
}

export function escribirPropuesta(pairs: Par[]): string {
  return [
    "# Propuesta de vínculos «Lo entrega»",
    "",
    "Borra las líneas que sobren y escribe tu nombre en la firma. Solo se inserta lo que quede.",
    "",
    "Firmado por:",
    "",
    ...pairs.map((p) => `- ${p.from} -> ${p.to} · ${p.where}: «${p.quote}»`),
    "",
  ].join("\n");
}

/** Pares de una lista firmada. Sin firma, falla. */
export function leerFirmada(markdown: string): { from: string; to: string }[] {
  if (!/^Firmado por:[ \t]*\S/m.test(markdown))
    throw new Error("La lista está sin firmar («Firmado por:» vacío).");
  return [
    ...markdown.matchAll(/^- ([A-Z]{2,5}-\d+) -> ([A-Z]{2,5}-\d+)\b/gm),
  ].map((m) => ({ from: m[1]!, to: m[2]! }));
}
