import { spawn } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

import { expect, test } from "@playwright/test";

import { waitForMagicLink } from "../support/auth";
import { latestMessageId } from "../support/mailpit";
import { adminClient } from "../support/supabase";
import { createTeam, seedTask } from "../support/team";

/** spec-ordenar-tarjetas §4.4: el script propone, se firma y solo entonces inserta. */

/** Corre el script y le pega el enlace del correo cuando lo pide. */
async function run(email: string, args: string[]) {
  const previous = await latestMessageId(email);
  const child = spawn("node", ["scripts/entregas.mts", ...args], {
    env: {
      ...process.env,
      NEXT_PUBLIC_SITE_URL: "http://localhost:3000",
    },
  });
  let out = "";
  let asked = false;
  child.stdout.on("data", async (d) => {
    out += d;
    if (!asked && out.includes("Pega aquí")) {
      asked = true;
      child.stdin.write(`${await waitForMagicLink(email, previous)}\n`);
    }
  });
  child.stderr.on("data", (d) => (out += d));
  const code = await new Promise((done) => child.on("close", done));
  return { code, out };
}

test("propone sin insertar, se niega sin firma e inserta lo firmado", async ({}, info) => {
  const impl = await createTeam();
  const prod = await createTeam();
  const admin = adminClient();
  // Un Producto es un proyecto de Boss.
  const { data: boss } = await admin
    .from("companies")
    .select("id")
    .eq("name", "Boss")
    .single();
  await admin
    .from("projects")
    .update({ company_id: boss!.id })
    .eq("id", prod.projectId);
  await admin.from("project_members").insert({
    project_id: prod.projectId,
    user_id: impl.a.id,
    acceso: "lector",
  });
  const target = await seedTask(prod, {
    title: "Código",
    turnUserId: prod.a.id,
  });
  const origin = await seedTask(impl, {
    title: "Pedido",
    turnUserId: impl.a.id,
  });
  await admin
    .from("tasks")
    .update({ body: `Lo entrega ${target.key}.` })
    .eq("id", origin.id);
  const file = info.outputPath("propuesta.md");
  const count = async () =>
    (
      await admin
        .from("task_links")
        .select("*", { count: "exact", head: true })
        .eq("from_task_id", origin.id)
    ).count;

  const proposed = await run(impl.a.email, [
    "--correo",
    impl.a.email,
    "--salida",
    file,
  ]);
  expect(proposed.code, proposed.out).toBe(0);
  const md = readFileSync(file, "utf8");
  expect(md).toContain(`- ${origin.key} -> ${target.key}`);
  expect(await count()).toBe(0);

  const unsigned = await run(impl.a.email, [
    "--correo",
    impl.a.email,
    "--insertar",
    file,
  ]);
  expect(unsigned.code).toBe(1);
  expect(unsigned.out).toContain("sin firmar");

  // Se firma dejando solo el par de esta prueba (la base local tiene otros).
  writeFileSync(
    file,
    `Firmado por: ${impl.a.name}\n- ${origin.key} -> ${target.key}\n`,
  );
  // El límite local de correos por persona pide una pausa entre enlaces.
  await new Promise((r) => setTimeout(r, 1500));
  const inserted = await run(impl.a.email, [
    "--correo",
    impl.a.email,
    "--insertar",
    file,
  ]);
  expect(inserted.code, inserted.out).toBe(0);
  expect(await count()).toBe(1);
});
