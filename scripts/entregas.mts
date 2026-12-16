/**
 * Carga de los vínculos «Lo entrega» (spec-ordenar-tarjetas §4.4). Una sola vez y a mano.
 *
 *   pnpm entregas --correo tu@correo                      # propone: escribe propuesta-entregas.md
 *   pnpm entregas --correo tu@correo --insertar archivo   # inserta la lista firmada
 *
 * Entra como la persona, con su enlace mágico pegado en la terminal (sin abrirlo: sirve una vez),
 * así que RLS aplica igual que en la web. Lee NEXT_PUBLIC_SUPABASE_URL,
 * NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY y NEXT_PUBLIC_SITE_URL del entorno.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import { parseArgs } from "node:util";

import { createClient } from "@supabase/supabase-js";

import {
  escribirPropuesta,
  leerFirmada,
  proponer,
} from "../lib/relevo/carga-entregas.ts";
import type { Database } from "../lib/supabase/database.types.ts";

function fail(message: string): never {
  console.error(`✗ ${message}`);
  process.exit(1);
}

const { values } = parseArgs({
  options: {
    correo: { type: "string" },
    insertar: { type: "string" },
    salida: { type: "string", default: "propuesta-entregas.md" },
  },
});

// La firma se comprueba antes de pedir nada.
let signed: { from: string; to: string }[] | null = null;
if (values.insertar) {
  try {
    signed = leerFirmada(readFileSync(values.insertar, "utf8"));
  } catch (e) {
    fail((e as Error).message);
  }
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const site = process.env.NEXT_PUBLIC_SITE_URL;
if (!url || !key || !site)
  fail(
    "Faltan NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY o NEXT_PUBLIC_SITE_URL.",
  );
if (!values.correo) fail("Falta --correo.");
console.log(`Base: ${url}`);

const db = createClient<Database>(url, key, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const { error: sendError } = await db.auth.signInWithOtp({
  email: values.correo,
  options: {
    shouldCreateUser: false,
    emailRedirectTo: `${site}/auth/confirm?next=/`,
  },
});
if (sendError) fail(sendError.message);
const rl = createInterface({ input: process.stdin, output: process.stdout });
const link = await rl.question("Pega aquí el enlace del correo, sin abrirlo: ");
rl.close();
const tokenHash = new URL(link.trim()).searchParams.get("token_hash");
if (!tokenHash) fail("Ese enlace no trae token_hash.");
const { error: authError } = await db.auth.verifyOtp({
  token_hash: tokenHash,
  type: "email",
});
if (authError) fail(authError.message);

/** PostgREST corta en 1000 filas: se pide por páginas. */
async function all<T>(
  page: (
    from: number,
    to: number,
  ) => PromiseLike<{ data: T[] | null; error: { message: string } | null }>,
): Promise<T[]> {
  const rows: T[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await page(from, from + 999);
    if (error) fail(error.message);
    rows.push(...(data ?? []));
    if ((data ?? []).length < 1000) return rows;
  }
}

const tasks = await all((a, b) =>
  db
    .from("tasks")
    .select("id, key, body, projects!inner(companies!inner(name))")
    .order("id")
    .range(a, b),
);

if (signed) {
  const ids = new Map(tasks.map((t) => [t.key, t.id]));
  let done = 0;
  for (const { from, to } of signed) {
    const fromId = ids.get(from);
    const toId = ids.get(to);
    if (!fromId || !toId) {
      console.error(`✗ ${from} -> ${to}: no existe o no tienes acceso.`);
      continue;
    }
    const { error } = await db
      .from("task_links")
      .upsert(
        { from_task_id: fromId, to_task_id: toId },
        { onConflict: "from_task_id,to_task_id,kind", ignoreDuplicates: true },
      );
    if (error) console.error(`✗ ${from} -> ${to}: ${error.message}`);
    else done++;
  }
  console.log(`✓ ${done} de ${signed.length} vínculos.`);
  process.exit(done === signed.length ? 0 : 1);
}

const replies = await all((a, b) =>
  db.from("replies").select("task_id, body").order("id").range(a, b),
);
const links = await all((a, b) =>
  db
    .from("task_links")
    .select("from_task_id, to_task_id")
    .order("from_task_id")
    .order("to_task_id")
    .range(a, b),
);
const pairs = proponer(
  tasks.map((t) => ({
    id: t.id,
    key: t.key,
    body: t.body,
    // Un Producto es un proyecto de Boss (CONTEXT.md).
    product: t.projects.companies.name === "Boss",
  })),
  replies,
  links.map((l) => ({ from: l.from_task_id, to: l.to_task_id })),
);
writeFileSync(values.salida, escribirPropuesta(pairs));
console.log(
  `✓ ${pairs.length} pares propuestos en ${values.salida}. No se insertó nada.`,
);
process.exit(0);
