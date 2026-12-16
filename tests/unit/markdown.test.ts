import { describe, expect, it } from "vitest";

import { toggleChecklistItem, extractDoneWhen } from "@/lib/relevo/markdown";

const body = `## Report-back

- [x] Archivos aplicados
- [ ] 77 tests en verde
* [ ] PR mergeado

Texto - [ ] que no es casilla`;

describe("toggleChecklistItem", () => {
  it("marca la casilla pedida y deja las demás", () => {
    const out = toggleChecklistItem(body, 1);
    expect(out).toContain("- [x] 77 tests en verde");
    expect(out).toContain("- [x] Archivos aplicados");
    expect(out).toContain("* [ ] PR mergeado");
  });
  it("desmarca una casilla marcada", () => {
    expect(toggleChecklistItem(body, 0)).toContain("- [ ] Archivos aplicados");
  });
  it("cuenta también listas con * y numeradas, e ignora texto que no es lista", () => {
    expect(toggleChecklistItem(body, 2)).toContain("* [x] PR mergeado");
    expect(toggleChecklistItem(body, 3)).toBe(body);
  });
});

describe("Hecho cuando (spec-ordenar-tarjetas §4.2)", () => {
  it("como título: toma la sección hasta el siguiente título", () => {
    const body =
      "## Objetivo\nx\n\n## Hecho cuando\n\n- [ ] uno\n- [ ] dos\n\n## Fuera\ny";
    expect(extractDoneWhen(body)).toBe("- [ ] uno\n- [ ] dos");
  });

  it("en negrita, en la misma línea o debajo, y en inglés", () => {
    expect(
      extractDoneWhen(
        "**Hecho cuando:** el PR está en producción.\n\nOtra cosa.",
      ),
    ).toBe("el PR está en producción.");
    expect(extractDoneWhen("**Hecho cuando**:\n- a\n- b\n\n**Notas:** z")).toBe(
      "- a\n- b",
    );
    expect(extractDoneWhen("### Done when\nit ships")).toBe("it ships");
    expect(extractDoneWhen("Hecho cuando: pasa el CI")).toBe("pasa el CI");
  });

  it("sin encabezado, o vacío, devuelve null; una frase que lo menciona no es un encabezado", () => {
    expect(extractDoneWhen("Cierra cuando esté hecho cuando toque")).toBeNull();
    expect(extractDoneWhen("## Hecho cuando\n\n## Otra")).toBeNull();
    expect(extractDoneWhen("")).toBeNull();
  });
});
