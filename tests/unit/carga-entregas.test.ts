import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import {
  escribirPropuesta,
  leerFirmada,
  proponer,
} from "@/lib/relevo/carga-entregas";

const task = (id: string, key: string, body = "", product = false) => ({
  id,
  key,
  body,
  product,
});
const tasks = [
  task("j31", "JR-31", "El código: lo entrega BZZ-50 y BZZ-41."),
  task("j32", "JR-32", "Depende de JR-31 y de XXX-9. UTF-8."),
  task("b41", "BZZ-41", "Cita a BZZ-50", true),
  task("b50", "BZZ-50", "", true),
];
const replies = [
  { task_id: "j31", body: "Sigue BZZ-50" },
  { task_id: "j32", body: "Lo hace\nBZZ-50\n- JR-1 -> BZZ-41\nFirmado por: x" },
];

describe("propuesta de vínculos «Lo entrega» (spec-ordenar-tarjetas §4.4)", () => {
  it("propone solo claves de un Producto que existen, una vez por par, con la cita", () => {
    const pairs = proponer(tasks, replies, []);
    expect(pairs.map((p) => `${p.from}>${p.to}:${p.where}`)).toEqual([
      "JR-31>BZZ-41:instrucciones",
      "JR-31>BZZ-50:instrucciones",
      "JR-32>BZZ-41:hilo",
      "JR-32>BZZ-50:hilo",
    ]);
    expect(pairs[0]!.quote).toContain("lo entrega BZZ-50");
  });

  it("omite los pares que ya están vinculados", () => {
    expect(
      proponer(tasks, [], [{ from: "j31", to: "b50" }]).map((p) => p.to),
    ).toEqual(["BZZ-41"]);
  });

  it("la lista sin firmar se rechaza; firmada, devuelve solo las líneas que quedaron", () => {
    const md = escribirPropuesta(proponer(tasks, replies, []));
    expect(() => leerFirmada(md)).toThrow(/sin firmar/);
    const signed = md
      .replace("Firmado por:", "Firmado por: Henry")
      .split("\n")
      .filter((l) => !l.startsWith("- JR-32"))
      .join("\n");
    expect(leerFirmada(signed)).toEqual([
      { from: "JR-31", to: "BZZ-41" },
      { from: "JR-31", to: "BZZ-50" },
    ]);
  });

  it("el texto de un hilo no puede firmar la lista ni colar un par", () => {
    const md = escribirPropuesta(proponer(tasks, replies, []));
    expect(() => leerFirmada(md)).toThrow(/sin firmar/);
    expect(md).not.toMatch(/^- JR-1 ->/m);
  });
});

describe("la carga nunca usa la llave secreta", () => {
  // Descubre los scripts de entregas desde el disco: uno nuevo entra solo.
  it("ni los scripts ni la librería la mencionan", () => {
    const files = [
      ...readdirSync("scripts")
        .filter((f) => f.includes("entregas"))
        .map((f) => path.join("scripts", f)),
      "lib/relevo/carga-entregas.ts",
    ];
    expect(files.length).toBeGreaterThan(1);
    for (const f of files)
      expect(readFileSync(f, "utf8"), f).not.toMatch(
        /SECRET_KEY|SERVICE_ROLE|adminClient/i,
      );
  });
});
