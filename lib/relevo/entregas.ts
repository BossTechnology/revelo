import type { TaskStatus } from "./domain";

/** Lo que hace falta de una fila de `task_entregas` para saber si avisar. */
type Link = { from_id: string; to_key: string; to_status: TaskStatus };

/**
 * Aviso de la tarea origen cuando todas las que la entregan terminaron (spec-ordenar-tarjetas
 * §4.3). Nunca la cierra: solo lo dice.
 */
export function avisoEntrega(
  task: { id: string; status: TaskStatus },
  links: Link[],
): string | null {
  const own = links.filter((l) => l.from_id === task.id);
  if (task.status === "terminado" || own.length === 0) return null;
  if (own.some((l) => l.to_status !== "terminado")) return null;
  const keys = own
    .map((l) => l.to_key)
    .sort((a, b) => a.localeCompare(b, "es", { numeric: true }));
  const last = keys.pop()!;
  return keys.length
    ? `${keys.join(", ")} y ${last} terminaron: revisa el «Hecho cuando»`
    : `${last} terminó: revisa el «Hecho cuando»`;
}
