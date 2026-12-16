import { expect, test } from "@playwright/test";

import { signInFast } from "../support/auth";
import { adminClient } from "../support/supabase";
import { createTeam, seedTask } from "../support/team";

/** spec-ordenar-tarjetas §4.7: días sin actividad humana y filtro de quietas. */
test("el filtro muestra solo las quietas; la actividad de GitHub no cuenta", async ({
  page,
}) => {
  const team = await createTeam();
  const admin = adminClient();
  const old = await seedTask(team, { title: "Vieja", turnUserId: team.a.id });
  const fresh = await seedTask(team, { title: "Nueva", turnUserId: team.a.id });
  const past = new Date(Date.now() - 20 * 86_400_000).toISOString();
  await admin.from("tasks").update({ created_at: past }).eq("id", old.id);
  const events = await admin
    .from("task_events")
    .update({ created_at: past })
    .eq("task_id", old.id);
  expect(events.error).toBeNull();
  // Un evento de GitHub de un tipo que nadie ha listado: se excluye por vía, no por tipo.
  const github = await admin
    .from("task_events")
    .insert({ task_id: old.id, via: "github", kind: "algo_nuevo_de_github" });
  expect(github.error).toBeNull();

  await signInFast(page, team.a.email, `/p/${team.key}`);
  const card = (key: string) =>
    page.getByRole("article", { name: new RegExp(`${key}:`) });
  await expect(card(old.key)).toContainText("20 días sin actividad");
  await expect(card(fresh.key)).toBeVisible();

  await page.getByRole("link", { name: /Quietas >14 días/ }).click();
  await expect(card(old.key)).toBeVisible();
  await expect(card(fresh.key)).toHaveCount(0);
});
