-- Palabra de cierre (docs/diseno/spec-ordenar-tarjetas.md §4.1).
--  * task_git_links.cierra: el título o el cuerpo del PR dice "Cierra CLAVE". Lo escribe el webhook
--    (lib/github/ids.ts).
--  * pr_cierra calcula lo mismo para los vínculos que ya existen, desde git_events.payload. La
--    lista de palabras tiene que ser la de CLOSING_WORDS: un test unit falla si no coinciden.

alter table public.task_git_links add column cierra boolean not null default false;

create function public.pr_cierra(payload jsonb, task_key text)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select coalesce(
    concat_ws(' ', payload -> 'pull_request' ->> 'title', payload -> 'pull_request' ->> 'body')
      ~* ('(^|[^[:alnum:]_])(cierra|cerrar|closes|close|fixes|fix|resolves|resolve)(:\s*|\s+)'
          || split_part(task_key, '-', 1) || '-0*' || split_part(task_key, '-', 2)
          || '($|[^[:alnum:]_])'),
    false)
$$;

revoke execute on function public.pr_cierra(jsonb, text) from public, anon, authenticated;

update public.task_git_links l
set cierra = true
from public.git_events g, public.tasks t
where g.id = l.git_event_id
  and t.id = l.task_id
  and g.kind = 'pull_request'
  and public.pr_cierra(g.payload, t.key);
