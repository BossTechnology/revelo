-- Desvincular «Lo entrega» (docs/adr/0009): basta ser editor de cualquiera de los dos lados.
-- Antes se exigía editor del origen y miembro del destino: si quien vinculó perdía el destino, el
-- vínculo quedaba sin que nadie pudiera quitarlo, y el destino no podía retirar lo que se veía de él.
-- Crear un vínculo exige lo mismo que antes.
drop policy "task_links: editores del origen desvinculan" on public.task_links;
create policy "task_links: editores de un lado desvinculan" on public.task_links
  for delete to authenticated
  using (
    public.puede_editar(public.task_project(from_task_id))
    or public.puede_editar(public.task_project(to_task_id))
  );
