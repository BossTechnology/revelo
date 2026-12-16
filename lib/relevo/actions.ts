"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { sanitizeFilename } from "@/lib/attachments/finalize";
import { installationRepo } from "@/lib/github/app";
import { parseRepoInput } from "@/lib/github/repo-input";
import { createClient } from "@/lib/supabase/server";

import type { Access, TaskStatus, TaskType } from "./domain";
import { esCandidata, puedeCerrarEnLote } from "./por-cerrar";
import { getBoard } from "./queries";

/**
 * Escrituras del trabajo diario. Todas usan la sesión del usuario: RLS y los triggers
 * (vía, autor, firma, historial) aplican igual que si se llamara a la API directamente.
 */

export type ActionResult<T = undefined> =
  | ({ ok: true } & (T extends undefined ? object : { data: T }))
  | { ok: false; error: string };

const TYPES: TaskType[] = ["handoff", "pregunta", "decision", "externo"];
const STATUSES: TaskStatus[] = ["por_hacer", "en_proceso", "terminado"];
const ACCESSES: Access[] = ["editor", "lector"];

/** "u:<uuid>" = una persona, "t:<nombre>" = un tercero. */
function parseTurn(target: string) {
  if (target.startsWith("u:") && target.length > 2) {
    return {
      turn: "persona" as const,
      turn_user_id: target.slice(2),
      turn_third_party: null,
    };
  }
  if (target.startsWith("t:") && target.slice(2).trim()) {
    return {
      turn: "tercero" as const,
      turn_user_id: null,
      turn_third_party: target.slice(2).trim(),
    };
  }
  return null;
}

/**
 * Un update o delete que RLS filtra no da error: vuelve con 0 filas. Por eso las escrituras
 * piden la fila de vuelta y, si no llega, responden lo mismo que el MCP (Fase 8).
 */
function readOnly(projectKey: string) {
  return {
    ok: false as const,
    error: `Tu acceso a ${projectKey} es de solo lectura.`,
  };
}

function friendly(
  error: { message: string; code?: string },
  projectKey?: string,
) {
  if (error.code === "42501")
    return error.message.includes("row-level")
      ? projectKey
        ? readOnly(projectKey).error
        : "No tienes acceso a este proyecto."
      : error.message;
  if (error.code === "23505") return "Ya existe un proyecto con ese prefijo.";
  if (error.code === "23503") return "Esa categoría no es de este proyecto.";
  if (error.code === "23514")
    return "Esa combinación de estado y turno no es válida.";
  return error.message;
}

function refresh(projectKey: string) {
  revalidatePath(`/p/${projectKey}`, "layout");
  revalidatePath("/");
  revalidatePath("/mi-turno");
}

export async function createProject(input: {
  name: string;
  key: string;
  color: string;
  company: string;
  /** Cada persona que se suma con su acceso (Fase 8). Quien crea queda como editor. */
  members: { id: string; acceso: Access }[];
}): Promise<ActionResult<{ key: string }>> {
  const key = input.key.trim().toUpperCase();
  if (!input.name.trim())
    return { ok: false, error: "Ponle un nombre al proyecto." };
  if (!input.company.trim())
    return { ok: false, error: "Elige la empresa del proyecto." };
  if (!/^[A-Z]{2,5}$/.test(key))
    return {
      ok: false,
      error: "El prefijo debe tener de 2 a 5 letras (ej. MOM).",
    };
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("create_project", {
    project_name: input.name,
    project_key: key,
    project_color: input.color,
    company_name: input.company.trim(),
    editor_ids: input.members
      .filter((m) => m.acceso === "editor")
      .map((m) => m.id),
    lector_ids: input.members
      .filter((m) => m.acceso !== "editor")
      .map((m) => m.id),
  });
  if (error) return { ok: false, error: friendly(error) };
  revalidatePath("/", "layout");
  return { ok: true, data: { key: data.key } };
}

export async function createTask(input: {
  projectId: string;
  projectKey: string;
  type: string;
  title: string;
  body: string;
  turn: string;
  dueDate: string | null;
  categoryId?: string | null;
}): Promise<ActionResult<{ key: string }>> {
  if (!input.title.trim())
    return { ok: false, error: "La tarea necesita un título." };
  if (!TYPES.includes(input.type as TaskType))
    return { ok: false, error: "Tipo de tarea no válido." };
  const turn = parseTurn(input.turn);
  if (!turn) return { ok: false, error: "Elige de quién es el turno." };

  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const { data, error } = await supabase
    .from("tasks")
    .insert({
      project_id: input.projectId,
      // number, key, created_by y created_via los fija el servidor (triggers).
      number: 0,
      key: "",
      created_by: claims?.claims.sub ?? "",
      created_via: "web",
      type: input.type as TaskType,
      title: input.title.trim(),
      body: input.body,
      due_date: input.dueDate || null,
      category_id: input.categoryId || null,
      ...turn,
    })
    .select("key")
    .single();
  if (error) return { ok: false, error: friendly(error, input.projectKey) };
  refresh(input.projectKey);
  return { ok: true, data: { key: data.key } };
}

export async function updateTask(input: {
  taskId: string;
  projectKey: string;
  title?: string;
  body?: string;
  dueDate?: string | null;
  categoryId?: string | null;
}): Promise<ActionResult> {
  const patch: {
    title?: string;
    body?: string;
    due_date?: string | null;
    category_id?: string | null;
  } = {};
  if (input.title !== undefined) {
    if (!input.title.trim())
      return { ok: false, error: "El título no puede quedar vacío." };
    patch.title = input.title.trim();
  }
  if (input.body !== undefined) patch.body = input.body;
  if (input.dueDate !== undefined) patch.due_date = input.dueDate || null;
  if (input.categoryId !== undefined)
    patch.category_id = input.categoryId || null;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tasks")
    .update(patch)
    .eq("id", input.taskId)
    .select("id");
  if (error) return { ok: false, error: friendly(error) };
  if (!data.length) return readOnly(input.projectKey);
  refresh(input.projectKey);
  return { ok: true };
}

/**
 * Mover entre columnas. Terminado exige que nadie tenga el turno; al reabrir una tarea
 * cerrada, el turno vuelve a quien la reabre.
 */
export async function moveTask(input: {
  taskId: string;
  projectKey: string;
  status: string;
}): Promise<ActionResult> {
  if (!STATUSES.includes(input.status as TaskStatus))
    return { ok: false, error: "Estado no válido." };
  const status = input.status as TaskStatus;
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const { data: current } = await supabase
    .from("tasks")
    .select("status, turn")
    .eq("id", input.taskId)
    .single();
  if (!current) return { ok: false, error: "No se encontró la tarea." };
  if (current.status === status) return { ok: true };

  const patch =
    status === "terminado"
      ? {
          status,
          turn: "nadie" as const,
          turn_user_id: null,
          turn_third_party: null,
        }
      : current.turn === "nadie"
        ? {
            status,
            turn: "persona" as const,
            turn_user_id: claims?.claims.sub ?? null,
            turn_third_party: null,
          }
        : { status };

  const { data, error } = await supabase
    .from("tasks")
    .update(patch)
    .eq("id", input.taskId)
    .select("id");
  if (error) return { ok: false, error: friendly(error) };
  if (!data.length) return readOnly(input.projectKey);
  refresh(input.projectKey);
  return { ok: true };
}

export async function passTurn(input: {
  taskId: string;
  projectKey: string;
  target: string;
}): Promise<ActionResult> {
  const turn = parseTurn(input.target);
  if (!turn) return { ok: false, error: "Elige a quién pasarle el turno." };
  const supabase = await createClient();
  const { data: current } = await supabase
    .from("tasks")
    .select("status")
    .eq("id", input.taskId)
    .single();
  if (current?.status === "terminado") {
    return {
      ok: false,
      error: "La tarea está terminada. Muévela a otra columna para reabrirla.",
    };
  }
  const { data, error } = await supabase
    .from("tasks")
    .update(turn)
    .eq("id", input.taskId)
    .select("id");
  if (error) return { ok: false, error: friendly(error) };
  if (!data.length) return readOnly(input.projectKey);
  refresh(input.projectKey);
  return { ok: true };
}

export async function addReply(input: {
  taskId: string;
  projectKey: string;
  body: string;
}): Promise<ActionResult> {
  if (!input.body.trim()) return { ok: false, error: "Escribe la respuesta." };
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const { error } = await supabase.from("replies").insert({
    task_id: input.taskId,
    body: input.body.trim(),
    // author_id y via los fija el servidor (trigger).
    author_id: claims?.claims.sub ?? "",
    via: "web",
  });
  if (error) return { ok: false, error: friendly(error, input.projectKey) };
  refresh(input.projectKey);
  return { ok: true };
}

export async function markReply(input: {
  replyId: string;
  projectKey: string;
  mark: "normal" | "oficial" | "firmada";
}): Promise<ActionResult> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("replies")
    .update({ mark: input.mark })
    .eq("id", input.replyId)
    .select("id");
  if (error) return { ok: false, error: friendly(error) };
  if (!data.length) return readOnly(input.projectKey);
  refresh(input.projectKey);
  return { ok: true };
}

/** URL firmada de subida a Storage: el navegador sube directo, sin pasar el archivo por Next. */
export async function createUploadUrl(input: {
  taskId: string;
  filename: string;
  size: number;
}): Promise<ActionResult<{ path: string; token: string }>> {
  if (input.size > 52_428_800)
    return { ok: false, error: "El archivo pasa de 50 MB." };
  const supabase = await createClient();
  const { data: task } = await supabase
    .from("tasks")
    .select("id, project_id")
    .eq("id", input.taskId)
    .single();
  if (!task) return { ok: false, error: "No se encontró la tarea." };
  const safeName = sanitizeFilename(input.filename);
  const path = `${task.project_id}/${task.id}/${crypto.randomUUID()}-${safeName}`;
  const { data, error } = await supabase.storage
    .from("attachments")
    .createSignedUploadUrl(path);
  if (error) return { ok: false, error: friendly(error) };
  return { ok: true, data: { path, token: data.token } };
}

/** URL firmada de descarga, válida 5 minutos (PLAN.md §5). */
export async function attachmentDownloadUrl(
  attachmentId: string,
): Promise<ActionResult<{ url: string }>> {
  const supabase = await createClient();
  const { data: att } = await supabase
    .from("attachments")
    .select("storage_path, filename")
    .eq("id", attachmentId)
    .single();
  if (!att) return { ok: false, error: "No se encontró el adjunto." };
  const { data, error } = await supabase.storage
    .from("attachments")
    .createSignedUrl(att.storage_path, 300, { download: att.filename });
  if (error) return { ok: false, error: friendly(error) };
  return { ok: true, data: { url: data.signedUrl } };
}

export async function updateProjectSettings(input: {
  projectId: string;
  projectKey: string;
  name: string;
  color: string;
}): Promise<ActionResult> {
  if (!input.name.trim())
    return { ok: false, error: "El proyecto necesita un nombre." };
  if (!/^#[0-9A-Fa-f]{6}$/.test(input.color))
    return { ok: false, error: "Color no válido." };
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("projects")
    .update({ name: input.name.trim(), color: input.color })
    .eq("id", input.projectId)
    .select("id");
  if (error) return { ok: false, error: friendly(error) };
  if (!data.length) return readOnly(input.projectKey);
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function addProjectMember(input: {
  projectId: string;
  projectKey: string;
  userId: string;
  acceso: Access;
}): Promise<ActionResult> {
  if (!ACCESSES.includes(input.acceso))
    return { ok: false, error: "Acceso no válido." };
  const supabase = await createClient();
  const { error } = await supabase.from("project_members").insert({
    project_id: input.projectId,
    user_id: input.userId,
    acceso: input.acceso,
  });
  if (error) return { ok: false, error: friendly(error, input.projectKey) };
  revalidatePath("/", "layout");
  return { ok: true };
}

/**
 * Cambiar el acceso y quitar miembros (Fase 8). RLS deja hacerlo solo a un editor y el trigger
 * cuida que el proyecto no se quede sin editor ni el turno en manos de un lector. Un cambio que
 * RLS filtra no da error (0 filas): por eso se pide la fila de vuelta.
 */
export async function changeMemberAccess(input: {
  projectId: string;
  projectKey: string;
  userId: string;
  acceso: Access;
}): Promise<ActionResult> {
  if (!ACCESSES.includes(input.acceso))
    return { ok: false, error: "Acceso no válido." };
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("project_members")
    .update({ acceso: input.acceso })
    .eq("project_id", input.projectId)
    .eq("user_id", input.userId)
    .select("user_id");
  if (error) return { ok: false, error: friendly(error) };
  if (!data.length) return readOnly(input.projectKey);
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function removeProjectMember(input: {
  projectId: string;
  projectKey: string;
  userId: string;
}): Promise<ActionResult> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("project_members")
    .delete()
    .eq("project_id", input.projectId)
    .eq("user_id", input.userId)
    .select("user_id");
  if (error) return { ok: false, error: friendly(error) };
  if (!data.length) return readOnly(input.projectKey);
  revalidatePath("/", "layout");
  return { ok: true };
}

/** Cualquiera puede salirse de un proyecto, salvo su último editor. */
export async function leaveProject(input: {
  projectId: string;
  projectKey: string;
}): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const me = claims?.claims.sub;
  if (!me) return { ok: false, error: "Hace falta una sesión." };
  const { data, error } = await supabase
    .from("project_members")
    .delete()
    .eq("project_id", input.projectId)
    .eq("user_id", me)
    .select("user_id");
  if (error) return { ok: false, error: friendly(error) };
  if (!data.length)
    return { ok: false, error: "No eres miembro de este proyecto." };
  revalidatePath("/", "layout");
  redirect("/");
}

/** Conecta un repo de cualquier organización (owner/repo) con la instalación de la GitHub App. */
export async function connectRepo(input: {
  projectId: string;
  projectKey: string;
  fullName: string;
  installationId: number;
}): Promise<ActionResult> {
  const parsed = parseRepoInput(input.fullName);
  if (!parsed)
    return {
      ok: false,
      error: "Escribe el repo como organizacion/repo o pega su URL de GitHub.",
    };
  if (!Number.isInteger(input.installationId) || input.installationId <= 0) {
    return {
      ok: false,
      error: "Falta el número de instalación de la GitHub App.",
    };
  }
  let { owner, repo } = parsed;
  // Con la app configurada, GitHub confirma que la instalación ve el repo y da su nombre exacto.
  if (process.env.GITHUB_APP_ID && process.env.GITHUB_APP_PRIVATE_KEY) {
    try {
      const found = await installationRepo(input.installationId, owner, repo);
      if (!found)
        return {
          ok: false,
          error: `La GitHub App no ve ${owner}/${repo}. Revisa el nombre o dale acceso a ese repo en la instalación.`,
        };
      ({ owner, repo } = found);
    } catch (e) {
      console.error("[connect-repo]", e);
      return {
        ok: false,
        error:
          "Ese número de instalación no es de la GitHub App de Relevo. Instálala desde el botón de arriba.",
      };
    }
  }
  const supabase = await createClient();
  const { error } = await supabase.from("project_repos").insert({
    project_id: input.projectId,
    owner,
    repo,
    installation_id: input.installationId,
  });
  if (error) {
    if (error.code === "23505")
      return { ok: false, error: "Ese repo ya está conectado a un proyecto." };
    return { ok: false, error: friendly(error, input.projectKey) };
  }
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function disconnectRepo(input: {
  projectId: string;
  projectKey: string;
  owner: string;
  repo: string;
}): Promise<ActionResult> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("project_repos")
    .delete()
    .eq("project_id", input.projectId)
    .eq("owner", input.owner)
    .eq("repo", input.repo)
    .select("repo");
  if (error) return { ok: false, error: friendly(error) };
  if (!data.length) return readOnly(input.projectKey);
  revalidatePath("/", "layout");
  return { ok: true };
}

/** Categorías (Fase 7): subdividen un proyecto. Se crean, renombran y archivan; no se borran. */
export async function createCategory(input: {
  projectId: string;
  projectKey: string;
  name: string;
}): Promise<ActionResult> {
  const name = input.name.trim();
  if (!name) return { ok: false, error: "Ponle un nombre a la categoría." };
  const supabase = await createClient();
  const { count } = await supabase
    .from("categories")
    .select("id", { count: "exact", head: true })
    .eq("project_id", input.projectId);
  const { error } = await supabase
    .from("categories")
    .insert({ project_id: input.projectId, name, position: count ?? 0 });
  if (error) {
    if (error.code === "23505")
      return { ok: false, error: "Ya existe una categoría con ese nombre." };
    return { ok: false, error: friendly(error, input.projectKey) };
  }
  refresh(input.projectKey);
  return { ok: true };
}

export async function updateCategory(input: {
  categoryId: string;
  projectKey: string;
  name?: string;
  archived?: boolean;
}): Promise<ActionResult> {
  const patch: { name?: string; archived_at?: string | null } = {};
  if (input.name !== undefined) {
    if (!input.name.trim())
      return { ok: false, error: "El nombre no puede quedar vacío." };
    patch.name = input.name.trim();
  }
  if (input.archived !== undefined)
    patch.archived_at = input.archived ? new Date().toISOString() : null;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("categories")
    .update(patch)
    .eq("id", input.categoryId)
    .select("id");
  if (error) {
    if (error.code === "23505")
      return { ok: false, error: "Ya existe una categoría con ese nombre." };
    return { ok: false, error: friendly(error) };
  }
  if (!data.length) return readOnly(input.projectKey);
  refresh(input.projectKey);
  return { ok: true };
}

/** Busca tareas visibles por clave o título, para el botón «Lo entrega…». */
export async function searchTasks(
  text: string,
  exceptId: string,
): Promise<{ id: string; key: string; title: string }[]> {
  const like = `%${text.trim().replace(/[%_,()]/g, " ")}%`;
  if (text.trim().length < 2) return [];
  const supabase = await createClient();
  const { data } = await supabase
    .from("tasks")
    .select("id, key, title")
    .or(`key.ilike.${like},title.ilike.${like}`)
    .neq("id", exceptId)
    .order("updated_at", { ascending: false })
    .limit(8);
  return data ?? [];
}

/** «Lo entrega»: la tarea `taskId` la entrega la tarea `toId`. No mueve estado ni turno. */
export async function addDelivery(input: {
  taskId: string;
  toId: string;
  projectKey: string;
}): Promise<ActionResult> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("task_links")
    .insert({ from_task_id: input.taskId, to_task_id: input.toId });
  if (error)
    return {
      ok: false,
      error:
        error.code === "23505"
          ? "Ese vínculo ya existe."
          : friendly(error, input.projectKey),
    };
  refresh(input.projectKey);
  return { ok: true };
}

export async function removeDelivery(input: {
  taskId: string;
  toId: string;
  projectKey: string;
}): Promise<ActionResult> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("task_links")
    .delete()
    .eq("from_task_id", input.taskId)
    .eq("to_task_id", input.toId)
    .select("to_task_id");
  if (error) return { ok: false, error: friendly(error, input.projectKey) };
  if (!data.length) return readOnly(input.projectKey);
  refresh(input.projectKey);
  return { ok: true };
}

/**
 * Cierre en lote desde «Por cerrar», solo por la web. Vuelve a comprobar en el servidor qué puede
 * entrar: lo que venga en la petición no basta (spec-ordenar-tarjetas §4.5).
 */
export async function closeBatch(input: {
  taskIds: string[];
  projectKey: string;
}): Promise<ActionResult<{ closed: number }>> {
  const board = await getBoard(input.projectKey);
  if (!board) return { ok: false, error: "No tienes acceso a este proyecto." };
  const eligible = new Set(
    board.tasks
      .filter((t) => esCandidata(t) && puedeCerrarEnLote(t))
      .map((t) => t.id),
  );
  if (!input.taskIds.length || input.taskIds.some((id) => !eligible.has(id)))
    return {
      ok: false,
      error:
        "En lote solo se cierran Handoffs con «Hecho cuando» que estén en esta lista.",
    };
  for (const taskId of input.taskIds) {
    const r = await moveTask({
      taskId,
      projectKey: input.projectKey,
      status: "terminado",
    });
    if (!r.ok) return r;
  }
  return { ok: true, data: { closed: input.taskIds.length } };
}
