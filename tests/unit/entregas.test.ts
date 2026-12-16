import { describe, expect, it } from "vitest";

import { avisoEntrega } from "@/lib/relevo/entregas";

const link = (
  to: string,
  status: "por_hacer" | "en_proceso" | "terminado",
  from = "o",
) => ({ from_id: from, to_key: to, to_status: status });

describe("aviso «Lo entrega» (spec-ordenar-tarjetas §4.3)", () => {
  const origin = { id: "o", status: "en_proceso" as const };

  it("cuando todas las destino terminaron, las nombra", () => {
    expect(avisoEntrega(origin, [link("BZZ-50", "terminado")])).toBe(
      "BZZ-50 terminó: revisa el «Hecho cuando»",
    );
    expect(
      avisoEntrega(origin, [
        link("BZZ-51", "terminado"),
        link("BZZ-50", "terminado"),
        link("BZZ-9", "terminado"),
      ]),
    ).toBe("BZZ-9, BZZ-50 y BZZ-51 terminaron: revisa el «Hecho cuando»");
  });

  it("no avisa con una abierta, sin vínculos, con la origen cerrada o por vínculos de otra", () => {
    expect(
      avisoEntrega(origin, [
        link("BZZ-50", "terminado"),
        link("BZZ-51", "en_proceso"),
      ]),
    ).toBeNull();
    expect(avisoEntrega(origin, [])).toBeNull();
    expect(
      avisoEntrega({ id: "o", status: "terminado" }, [
        link("BZZ-50", "terminado"),
      ]),
    ).toBeNull();
    expect(
      avisoEntrega(origin, [link("BZZ-50", "terminado", "otra")]),
    ).toBeNull();
  });
});
