-- Vínculo «Lo entrega» (docs/diseno/spec-ordenar-tarjetas.md §4.3, docs/adr/0009).
--  * task_links: la tarea origen (Implementación) la entrega la tarea destino (Producto).
--  * Vincular o desvincular: editor en el proyecto de origen y al menos lector en el de destino.
--  * Quien solo ve un lado recibe la clave y el estado del otro, nunca su título (task_entregas).
--  * Crear un vínculo no es firmar: no toca estado ni turno.

create table public.task_links (
  from_task_id uuid not null references public.tasks on delete cascade,
  to_task_id uuid not null references public.tasks on delete cascade,
  kind text not null default 'entrega' check (kind = 'entrega'),
  created_by uuid not null default auth.uid() references public.profiles,
  created_via text not null default 'web' check (created_via in ('web', 'mcp')),
  created_at timestamptz not null default now(),
  primary key (from_task_id, to_task_id, kind),
  check (from_task_id <> to_task_id)
);
create index task_links_to_task_id_idx on public.task_links (to_task_id);

-- Quién y por dónde: no se confía en lo que manda el cliente.
create function public.stamp_task_link()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  via text := public.request_via();
begin
  if via <> 'sistema' then
    new.created_by := (select auth.uid());
    new.created_via := via;
    new.created_at := now();
  end if;
  return new;
end;
$$;
create trigger task_links_stamp before insert on public.task_links
  for each row execute function public.stamp_task_link();

alter table public.task_links enable row level security;
revoke all on public.task_links from anon, authenticated;
grant select, insert, delete on public.task_links to authenticated;

create policy "task_links: miembros de un lado leen" on public.task_links
  for select to authenticated
  using (
    public.is_member(public.task_project(from_task_id))
    or public.is_member(public.task_project(to_task_id))
  );
create policy "task_links: editores del origen vinculan" on public.task_links
  for insert to authenticated
  with check (
    public.puede_editar(public.task_project(from_task_id))
    and public.is_member(public.task_project(to_task_id))
  );
create policy "task_links: editores del origen desvinculan" on public.task_links
  for delete to authenticated
  using (
    public.puede_editar(public.task_project(from_task_id))
    and public.is_member(public.task_project(to_task_id))
  );

-- Los vínculos de unas tareas, por cualquiera de sus lados, con lo que cada quien puede ver.
create function public.task_entregas(task_ids uuid[])
returns table (
  from_id uuid, from_key text, from_title text, from_status public.task_status,
  to_id uuid, to_key text, to_title text, to_status public.task_status
)
language sql
stable
security definer
set search_path = ''
as $$
  select
    f.id, f.key, case when public.is_member(f.project_id) then f.title end, f.status,
    t.id, t.key, case when public.is_member(t.project_id) then t.title end, t.status
  from public.task_links l
  join public.tasks f on f.id = l.from_task_id
  join public.tasks t on t.id = l.to_task_id
  where (l.from_task_id = any(task_ids) or l.to_task_id = any(task_ids))
    and (public.is_member(f.project_id) or public.is_member(t.project_id))
$$;
revoke execute on function public.task_entregas(uuid[]) from public, anon;
grant execute on function public.task_entregas(uuid[]) to authenticated;
