-- MOTS es un producto de Boss, pero se creó por error en una empresa aparte, "Boss.Technology".
--  * Se pasa el proyecto a Boss. Las categorías, miembros y tareas son del proyecto, así que van con él.
--  * Si Boss.Technology queda sin proyectos, se borra: no hay empresas vacías (docs/adr/0001).
--  * Si MOTS no existe (local, previews) o ya es de Boss, no hace nada.
--  * Se detiene si MOTS no está en Boss.Technology o si Boss no existe.

do $$
declare
  mots uuid;
  origen uuid;
  boss uuid;
begin
  select p.id, p.company_id into mots, origen
  from public.projects p
  where p.key = 'MOTS';

  if mots is null then
    raise notice 'MOTS no existe: nada que mover.';
    return;
  end if;

  select c.id into boss from public.companies c where lower(btrim(c.name)) = 'boss';
  if boss is null then
    raise exception 'La empresa Boss no existe. No se mueve nada.';
  end if;

  if origen = boss then
    raise notice 'MOTS ya es de Boss: nada que mover.';
    return;
  end if;

  if not exists (select 1 from public.companies c
                 where c.id = origen and lower(btrim(c.name)) = 'boss.technology') then
    raise exception 'MOTS no está en Boss.Technology. No se mueve nada.';
  end if;

  update public.projects set company_id = boss where id = mots;
  raise notice 'MOTS (project_id %) pasa a Boss.', mots;

  if not exists (select 1 from public.projects p where p.company_id = origen) then
    delete from public.companies where id = origen;
    raise notice 'Boss.Technology quedó sin proyectos y se borró.';
  else
    raise notice 'Boss.Technology tiene otros proyectos: se deja.';
  end if;
end;
$$;
