import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { CLOSING_WORDS } from "@/lib/github/ids";

const dir = path.resolve("supabase/migrations");

describe("la lista de palabras de cierre es una sola", () => {
  // Descubre la migración que define pr_cierra (la última gana), no la nombra.
  it("la expresión de pr_cierra usa las mismas palabras que ids.ts", () => {
    const sql = readdirSync(dir)
      .sort()
      .map((f) => readFileSync(path.join(dir, f), "utf8"))
      .filter((s) => /function public\.pr_cierra/.test(s))
      .at(-1);
    const words = sql?.match(/\(cierra\|([a-z|]+)\)/)?.[0].slice(1, -1);
    expect(words?.split("|").sort()).toEqual([...CLOSING_WORDS].sort());
  });
});
