-- spec-ordenar-tarjetas §4.3: vínculo «Lo entrega» entre tareas (docs/adr/0009).
begin;
create extension if not exists pgtap with schema extensions;

select plan(20);

insert into auth.users (id, email, aud, role, raw_user_meta_data) values
  ('00000020-0000-4000-8000-000000000001', 'ambos@ent.local', 'authenticated', 'authenticated', '{"display_name": "Ambos"}'),
  ('00000020-0000-4000-8000-000000000002', 'origen@ent.local', 'authenticated', 'authenticated', '{"display_name": "Origen"}'),
  ('00000020-0000-4000-8000-000000000003', 'lector@ent.local', 'authenticated', 'authenticated', '{"display_name": "Lector"}'),
  ('00000020-0000-4000-8000-000000000004', 'solodestino@ent.local', 'authenticated', 'authenticated', '{"display_name": "Solo destino"}'),
  ('00000020-0000-4000-8000-000000000005', 'soloorigen@ent.local', 'authenticated', 'authenticated', '{"display_name": "Solo origen"}');
insert into public.projects (id, name, key, color, company_id) values
  ('00000020-0000-4000-8000-0000000000a1', 'Impl', 'IMP', '#000000', (select id from public.companies where name = 'Boss')),
  ('00000020-0000-4000-8000-0000000000a2', 'Prod', 'PRD', '#000000', (select id from public.companies where name = 'Boss'));
insert into public.project_members values
  -- Ambos: editor del origen y lector del destino.
  ('00000020-0000-4000-8000-0000000000a1', '00000020-0000-4000-8000-000000000001', 'editor'),
  ('00000020-0000-4000-8000-0000000000a2', '00000020-0000-4000-8000-000000000001', 'lector'),
  -- Origen: editor del origen, sin acceso al destino.
  ('00000020-0000-4000-8000-0000000000a1', '00000020-0000-4000-8000-000000000002', 'editor'),
  -- Lector: lector del origen y editor del destino.
  ('00000020-0000-4000-8000-0000000000a1', '00000020-0000-4000-8000-000000000003', 'lector'),
  ('00000020-0000-4000-8000-0000000000a2', '00000020-0000-4000-8000-000000000003', 'editor'),
  -- Lectores de un solo lado.
  ('00000020-0000-4000-8000-0000000000a2', '00000020-0000-4000-8000-000000000004', 'lector'),
  ('00000020-0000-4000-8000-0000000000a1', '00000020-0000-4000-8000-000000000005', 'lector');
insert into public.tasks (id, project_id, number, key, type, title, turn, turn_third_party, created_by, created_via)
select v.id::uuid, v.p::uuid, 0, '', 'handoff', v.t, 'tercero', 'x', '00000020-0000-4000-8000-000000000001', 'web'
from (values
  ('00000020-0000-4000-8000-0000000000b1', '00000020-0000-4000-8000-0000000000a1', 'Pedido'),
  ('00000020-0000-4000-8000-0000000000b2', '00000020-0000-4000-8000-0000000000a2', 'Código secreto'),
  ('00000020-0000-4000-8000-0000000000b3', '00000020-0000-4000-8000-0000000000a2', 'Más código')
) v(id, p, t);

create function pg_temp.como(persona int, cliente text default null) returns void language sql as $$
  select set_config('request.jwt.claims', jsonb_strip_nulls(jsonb_build_object(
    'sub', '00000020-0000-4000-8000-00000000000' || persona, 'role', 'authenticated', 'client_id', cliente
  ))::text, true)
$$;
create function pg_temp.vincular(destino text) returns text language sql as $$
  select format('insert into public.task_links (from_task_id, to_task_id) values (%L, %L)',
    '00000020-0000-4000-8000-0000000000b1', '00000020-0000-4000-8000-0000000000' || destino)
$$;

set local role authenticated;
select pg_temp.como(3);
select throws_ok(pg_temp.vincular('b2'), '42501', null, 'lector del origen no vincula');
select pg_temp.como(2);
select throws_ok(pg_temp.vincular('b2'), '42501', null, 'sin acceso al destino no vincula');
select pg_temp.como(1);
select lives_ok(pg_temp.vincular('b2'), 'editor en origen y lector en destino vincula');
select pg_temp.como(1, 'cliente-mcp');
select lives_ok(pg_temp.vincular('b3'), 'por MCP también vincula');
select results_eq(
  $$ select created_via from public.task_links
     where from_task_id = '00000020-0000-4000-8000-0000000000b1' order by to_task_id $$,
  $$ values ('web'::text), ('mcp') $$,
  'created_via lo pone el servidor'
);
select throws_ok(
  $$ insert into public.task_links (from_task_id, to_task_id)
     values ('00000020-0000-4000-8000-0000000000b1', '00000020-0000-4000-8000-0000000000b1') $$,
  '23514', null, 'una tarea no se entrega a sí misma'
);

select pg_temp.como(2);
select results_eq(
  $$ select to_key, to_title, to_status::text from public.task_entregas(array['00000020-0000-4000-8000-0000000000b1'::uuid]) order by to_key $$,
  $$ values ('PRD-1'::text, null::text, 'por_hacer'::text), ('PRD-2', null, 'por_hacer') $$,
  'quien solo ve el origen recibe la clave y el estado del destino, no el título'
);
select pg_temp.como(1);
select results_eq(
  $$ select to_title from public.task_entregas(array['00000020-0000-4000-8000-0000000000b1'::uuid]) order by to_key $$,
  $$ values ('Código secreto'::text), ('Más código') $$,
  'quien ve los dos lados recibe el título'
);
select pg_temp.como(4);
select is((select count(*)::int from public.task_links), 2, 'un miembro solo del destino lee la fila');
delete from public.task_links;
select is((select count(*)::int from public.task_links), 2, 'un lector del destino no borra');
select pg_temp.como(5);
delete from public.task_links;
select is((select count(*)::int from public.task_links), 2, 'un lector del origen no borra');

-- Quien vinculó pierde el destino: otro editor del origen, sin acceso al destino, puede quitarlo.
select pg_temp.como(2);
delete from public.task_links where to_task_id = '00000020-0000-4000-8000-0000000000b3';
select is((select count(*)::int from public.task_links), 1, 'el editor del origen sin acceso al destino borra');
select pg_temp.como(3);
delete from public.task_links where to_task_id = '00000020-0000-4000-8000-0000000000b2';
select is((select count(*)::int from public.task_links), 0, 'el editor del destino borra aunque solo lea el origen');

select pg_temp.como(1);
select lives_ok(pg_temp.vincular('b2'), 'se puede volver a vincular');
reset role;
delete from public.project_members where user_id = '00000020-0000-4000-8000-000000000002';
set local role authenticated;
select pg_temp.como(2);
select is_empty(
  $$ select * from public.task_entregas(array['00000020-0000-4000-8000-0000000000b1'::uuid]) $$,
  'sin acceso a ningún lado no ve nada por la función'
);
select is_empty($$ select * from public.task_links $$, 'sin acceso a ningún lado no lee la tabla');
delete from public.task_links;
reset role;
select is(
  (select count(*)::int from public.task_links where from_task_id = '00000020-0000-4000-8000-0000000000b1'),
  1, 'sin acceso a ningún lado no borra'
);
set local role anon;
select throws_ok($$ select * from public.task_links $$, '42501', null, 'anon no lee la tabla');
select throws_ok(
  $$ select * from public.task_entregas(array['00000020-0000-4000-8000-0000000000b1'::uuid]) $$,
  '42501', null, 'anon no ejecuta la función'
);
reset role;
select results_eq(
  $$ select status::text, turn::text from public.tasks where id = '00000020-0000-4000-8000-0000000000b1' $$,
  $$ values ('por_hacer'::text, 'tercero'::text) $$,
  'vincular no mueve estado ni turno'
);

select * from finish();
rollback;
