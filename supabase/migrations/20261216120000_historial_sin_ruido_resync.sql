-- Historial sin ruido del resync (docs/diseno/spec-ordenar-tarjetas.md §4.6).
--  * El cron de resync usa delivery_id sintéticos, así que cada pasada crea un git_events y un
--    task_git_links nuevos para PRs que ya estaban vinculados. El vínculo se sigue guardando (el
--    board lo usa), pero el historial solo se escribe si el vínculo es nuevo para la tarea o si el
--    estado cambió respecto al último evento anterior (por id) vinculado del mismo objeto de Git.
--  * "El mismo objeto de Git", en la misma tarea, owner y repo: pull_request por pr_number; check
--    por sha y app (title); push y commit por sha y ref.
--  * No toca el historial que ya existe.

create or replace function public.log_git_link()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  e public.git_events;
  previo public.git_events;
begin
  select * into e from public.git_events where id = new.git_event_id;

  select g.* into previo
  from public.task_git_links l
  join public.git_events g on g.id = l.git_event_id
  where l.task_id = new.task_id
    and g.id < e.id
    and g.owner = e.owner
    and g.repo = e.repo
    and g.kind = e.kind
    and case e.kind
      when 'pull_request' then g.pr_number is not distinct from e.pr_number
      when 'check' then g.sha is not distinct from e.sha and g.title is not distinct from e.title
      else g.sha is not distinct from e.sha and g.ref is not distinct from e.ref
    end
  order by g.id desc
  limit 1;

  if found and previo.state is not distinct from e.state then
    return null;
  end if;

  insert into public.task_events (task_id, actor_id, via, kind, to_value)
  values (
    new.task_id,
    null,
    'github',
    'git_vinculado',
    case e.kind
      when 'pull_request' then 'PR #' || e.pr_number || ' ' || coalesce(e.state, '')
      when 'check' then 'CI ' || coalesce(e.state, '') || coalesce(' en ' || e.ref, '')
      else coalesce(e.ref, '') || coalesce(' · ' || e.title, '')
    end
  );
  return null;
end;
$$;

revoke execute on function public.log_git_link() from public, anon, authenticated;
