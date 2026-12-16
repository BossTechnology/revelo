import type { TaskStatus, TaskType } from "./domain";

/** Abierta y con evidencia de que se hizo (spec-ordenar-tarjetas §4.5). */
export function esCandidata(task: {
  status: TaskStatus;
  closing: { pr: number } | null;
  delivered: string | null;
}): boolean {
  return task.status !== "terminado" && Boolean(task.closing || task.delivered);
}

/** En lote solo Handoffs con «Hecho cuando»; todo lo demás se cierra de a una. */
export function puedeCerrarEnLote(task: {
  type: TaskType;
  doneWhen: string | null;
}): boolean {
  return task.type === "handoff" && Boolean(task.doneWhen);
}
