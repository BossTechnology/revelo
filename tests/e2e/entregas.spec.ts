import { expect, test } from "@playwright/test";

import { signInFast } from "../support/auth";
import { mcpAccessToken, mcpClient, toolText } from "../support/mcp";
import { adminClient } from "../support/supabase";
import { createTeam, seedTask } from "../support/team";

/** spec-ordenar-tarjetas §4.3: «Lo entrega» entre proyectos, por web y por MCP. */

async function twoProjects() {
  const impl = await createTeam();
  const prod = await createTeam();
  await adminClient().from("project_members").insert({
    project_id: prod.projectId,
    user_id: impl.a.id,
    acceso: "lector",
  });
  const origin = await seedTask(impl, {
    title: "Pedido",
    turnUserId: impl.a.id,
  });
  const target = await seedTask(prod, {
    title: "Código",
    turnUserId: prod.a.id,
  });
  return { impl, prod, origin, target };
}

const finish = (id: string) =>
  adminClient()
    .from("tasks")
    .update({
      status: "terminado",
      turn: "nadie",
      turn_user_id: null,
      turn_third_party: null,
    })
    .eq("id", id);

test("web: se vincula desde la tarjeta y avisa cuando la destino termina", async ({
  page,
}) => {
  const { impl, origin, target } = await twoProjects();
  await signInFast(page, impl.a.email, `/p/${impl.key}/t/${origin.key}`);
  await page.getByRole("button", { name: "Lo entrega…" }).click();
  await page.getByLabel("Buscar la tarea que la entrega").fill(target.key);
  await page.getByRole("button", { name: new RegExp(target.key) }).click();
  await expect(
    page.getByRole("list", { name: "Tareas que la entregan" }),
  ).toContainText(target.key);

  const notice = `${target.key} terminó: revisa el «Hecho cuando»`;
  await page.goto(`/p/${impl.key}`);
  const card = page.getByRole("article", {
    name: new RegExp(`${origin.key}:`),
  });
  await expect(card).not.toContainText(notice);

  await finish(target.id);
  await page.reload();
  await expect(card).toContainText(notice);
});

test("MCP: crear_tarea con entrega, vincular_entrega y el aviso en mi_turno y ver_tarea", async ({
  baseURL,
}) => {
  const { impl, origin, target } = await twoProjects();
  const { accessToken } = await mcpAccessToken(impl.a.email);
  const mcp = await mcpClient(baseURL!, accessToken);
  const call = async (name: string, args: Record<string, unknown> = {}) => {
    const r = await mcp.callTool({ name, arguments: args });
    return { text: toolText(r), isError: r.isError === true };
  };

  const bad = await call("crear_tarea", {
    proyecto: impl.key,
    tipo: "handoff",
    titulo: "No debe quedar",
    turno: "yo",
    entrega: ["ZZZZ-999"],
  });
  expect(bad.isError).toBe(true);
  expect((await call("buscar", { texto: "No debe quedar" })).text).toContain(
    "Nada coincide",
  );

  const created = await call("crear_tarea", {
    proyecto: impl.key,
    tipo: "handoff",
    titulo: "Nuevo pedido",
    turno: "yo",
    entrega: [target.key],
  });
  expect(created.text).toContain(`Lo entrega: ${target.key}`);
  expect(
    (
      await call("vincular_entrega", {
        origen: origin.key,
        destinos: [target.key],
      })
    ).isError,
  ).toBe(false);

  await finish(target.id);
  const notice = `${target.key} terminó: revisa el «Hecho cuando»`;
  expect((await call("mi_turno")).text).toContain(notice);
  expect((await call("ver_tarea", { id: origin.key })).text).toContain(notice);
});
