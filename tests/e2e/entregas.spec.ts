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

test("«Por cerrar»: aparece cuando la destino termina y una persona la cierra en lote; el MCP no", async ({
  page,
  baseURL,
}) => {
  const { impl, origin, target } = await twoProjects();
  const admin = adminClient();
  await admin
    .from("tasks")
    .update({ body: "## Hecho cuando\n\nFunciona." })
    .eq("id", origin.id);
  const question = await seedTask(impl, {
    title: "Una pregunta",
    turnUserId: impl.a.id,
    type: "pregunta",
  });
  await admin.from("task_links").insert(
    [origin, question].map((t) => ({
      from_task_id: t.id,
      to_task_id: target.id,
      created_by: impl.a.id,
    })),
  );
  await finish(target.id);

  const { accessToken } = await mcpAccessToken(impl.a.email);
  const mcp = await mcpClient(baseURL!, accessToken);
  const attempt = await mcp.callTool({
    name: "cambiar_estado",
    arguments: { id: origin.key, estado: "terminado" },
  });
  expect(attempt.isError).toBe(true);
  expect(toolText(attempt)).toContain("Solo una persona desde la web");

  await signInFast(page, impl.a.email, `/p/${impl.key}`);
  await page.getByRole("link", { name: "Por cerrar (2)" }).click();
  const list = page.getByRole("complementary", { name: "Por cerrar" });
  await expect(list.getByRole("listitem", { name: origin.key })).toContainText(
    "Funciona.",
  );
  // La Pregunta se muestra, pero se cierra sola: no se puede marcar.
  await expect(list.getByLabel(`Marcar ${question.key}`)).toHaveCount(0);
  await list.getByLabel(`Marcar ${origin.key}`).check();
  await list.getByRole("button", { name: "Cerrar marcadas (1)" }).click();
  await expect(list.getByRole("listitem", { name: origin.key })).toHaveCount(0);
  await list.getByRole("button", { name: `Cerrar ${question.key}` }).click();
  await expect(list).toContainText("Nada con evidencia");
});

test("web: quien edita solo el destino quita el vínculo desde su tarjeta", async ({
  page,
}) => {
  const { impl, prod, origin, target } = await twoProjects();
  await adminClient().from("task_links").insert({
    from_task_id: origin.id,
    to_task_id: target.id,
    created_by: impl.a.id,
  });

  await signInFast(page, prod.a.email, `/p/${prod.key}/t/${target.key}`);
  const list = page.getByRole("list", { name: "Tareas que ella entrega" });
  await expect(list).toContainText(origin.key);
  await expect(list).not.toContainText("Pedido");
  await page.getByRole("button", { name: `Quitar ${origin.key}` }).click();
  // Sin vínculos, la lista desaparece.
  await expect(list).toHaveCount(0);
  const { count } = await adminClient()
    .from("task_links")
    .select("*", { count: "exact", head: true })
    .eq("from_task_id", origin.id);
  expect(count).toBe(0);
});
