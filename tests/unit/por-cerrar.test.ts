import { describe, expect, it } from "vitest";

import { esCandidata, puedeCerrarEnLote } from "@/lib/relevo/por-cerrar";
import { Constants } from "@/lib/supabase/database.types";

describe("cierre en lote (spec-ordenar-tarjetas §4.5)", () => {
  // Los tipos salen del esquema generado desde la base: uno nuevo entra solo en la revisión.
  it("de todos los tipos de tarea, solo un Handoff con «Hecho cuando» entra al lote", () => {
    const types = Constants.public.Enums.task_type;
    expect(types.length).toBeGreaterThanOrEqual(4);
    expect(
      types.filter((type) => puedeCerrarEnLote({ type, doneWhen: "x" })),
    ).toEqual(["handoff"]);
    for (const type of types)
      expect(puedeCerrarEnLote({ type, doneWhen: null })).toBe(false);
  });

  it("es candidata con evidencia y sin terminar", () => {
    const base = {
      status: "en_proceso" as const,
      closing: null,
      delivered: null,
    };
    expect(esCandidata(base)).toBe(false);
    expect(esCandidata({ ...base, closing: { pr: 1 } })).toBe(true);
    expect(esCandidata({ ...base, delivered: "BZZ-1 terminó" })).toBe(true);
    expect(
      esCandidata({ ...base, status: "terminado", closing: { pr: 1 } }),
    ).toBe(false);
  });
});
