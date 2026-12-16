-- MIBZ es la Implementación de Bzzz para MIMP (ADR 0005), pero se creó con los campos cruzados:
-- nombre "MIMP" en una empresa aparte, "Bzzz MIMP".
--  * Se pasa el proyecto a la empresa MIMP y se renombra "Bzzz MIMP". Categorías, miembros y tareas van con él.
--  * Si la empresa "Bzzz MIMP" queda sin proyectos, se borra: no hay empresas vacías (docs/adr/0001).
--  * Si MIBZ no existe (local, previews) o ya está en MIMP, no hace nada.
--  * Se detiene si MIBZ no está en "Bzzz MIMP" o si la empresa MIMP no existe.

do $$
declare
  mibz uuid;
  origen uuid;
  mimp uuid;
begin
  select p.id, p.company_id into mibz, origen
  from public.projects p
  where p.key = 'MIBZ';

  if mibz is null then
    raise notice 'MIBZ no existe: nada que mover.';
    return;
  end if;

  select c.id into mimp from public.companies c where lower(btrim(c.name)) = 'mimp';
  if mimp is null then
    raise exception 'La empresa MIMP no existe. No se mueve nada.';
  end if;

  if origen = mimp then
    raise notice 'MIBZ ya es de MIMP: nada que mover.';
    return;
  end if;

  if not exists (select 1 from public.companies c
                 where c.id = origen and lower(btrim(c.name)) = 'bzzz mimp') then
    raise exception 'MIBZ no está en la empresa "Bzzz MIMP". No se mueve nada.';
  end if;

  update public.projects set company_id = mimp, name = 'Bzzz MIMP' where id = mibz;
  raise notice 'MIBZ (project_id %) pasa a MIMP con el nombre "Bzzz MIMP".', mibz;

  if not exists (select 1 from public.projects p where p.company_id = origen) then
    delete from public.companies where id = origen;
    raise notice 'La empresa "Bzzz MIMP" quedó sin proyectos y se borró.';
  else
    raise notice 'La empresa "Bzzz MIMP" tiene otros proyectos: se deja.';
  end if;
end;
$$;
