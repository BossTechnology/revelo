import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Los tableros piden los eventos de Git de cada tarjeta: con el `payload` completo, el de OPR
 * pesaba unos 112 MB. Solo se leen campos sueltos (`payload->>passed`). El guard recorre todo
 * lib/relevo en vez de listar archivos, para que una consulta nueva entre sola.
 */
const dir = join(process.cwd(), "lib/relevo");
const files = readdirSync(dir).filter((f) => f.endsWith(".ts"));

describe("consultas de lib/relevo", () => {
  it("el guard ve los archivos de consultas", () => {
    expect(files).toContain("queries.ts");
  });

  it.each(files)("%s no pide el payload completo de git_events", (file) => {
    const source = readFileSync(join(dir, file), "utf8");
    const selects = [...source.matchAll(/git_events\(([^)]*)\)/g)].map(
      (m) => m[1] ?? "",
    );
    for (const columns of selects) {
      // `payload` suelto (no `payload->>campo`) trae todo el JSON.
      expect(columns).not.toMatch(/\bpayload\b(?!->)/);
    }
  });
});
