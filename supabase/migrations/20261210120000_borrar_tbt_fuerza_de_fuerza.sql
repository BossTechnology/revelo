-- Fuerza de Fuerza sale de Relevo (docs/adr/0004): se borran de verdad su proyecto TBT y la empresa.
--  * Excepción a "los proyectos se archivan": Fuerza es otra empresa y sus datos no se quedan en
--    la base de Boss. El punto de partida quedó fuera del repo, en un reporte de Henry.
--  * Si TBT no existe (local, previews), no hace nada.
--  * Se detiene si TBT no es de Fuerza de Fuerza o si la empresa tiene otros proyectos.
--  * Los archivos de Storage no se borran aquí (Storage no deja borrar por SQL): la carpeta
--    {project_id}/ del bucket attachments se borra por la API. El id sale en el NOTICE.

do $$
declare
  tbt uuid;
  fuerza uuid;
  n_tasks int;
  n_git int;
begin
  select p.id, p.company_id into tbt, fuerza
  from public.projects p
  where p.key = 'TBT';

  if tbt is null then
    raise notice 'TBT no existe: nada que borrar.';
    return;
  end if;

  if not exists (select 1 from public.companies c where c.id = fuerza and c.name = 'Fuerza de Fuerza') then
    raise exception 'TBT no pertenece a Fuerza de Fuerza. No se borra nada.';
  end if;

  if exists (select 1 from public.projects p where p.company_id = fuerza and p.id <> tbt) then
    raise exception 'Fuerza de Fuerza tiene otros proyectos además de TBT. No se borra nada.';
  end if;

  raise notice 'Borrando TBT (project_id %). Carpeta de Storage por borrar: attachments/%/', tbt, tbt;

  -- Las tareas no se borran en cascada con el proyecto. Al borrarlas caen sus respuestas,
  -- adjuntos, eventos y vínculos de Git.
  delete from public.tasks where project_id = tbt;
  get diagnostics n_tasks = row_count;

  -- Eventos de Git del proyecto y los de sus repos que llegaron sin proyecto.
  delete from public.git_events g
  where g.project_id = tbt
     or (g.project_id is null and exists (
           select 1 from public.project_repos r
           where r.project_id = tbt and r.owner = g.owner and r.repo = g.repo
         ));
  get diagnostics n_git = row_count;

  -- Miembros, repos y categorías caen en cascada; guard_project_member() deja pasar la cascada.
  delete from public.projects where id = tbt;

  delete from public.companies where id = fuerza;

  raise notice 'Borradas % tareas y % eventos de Git de TBT, el proyecto y la empresa Fuerza de Fuerza.',
    n_tasks, n_git;
end;
$$;
