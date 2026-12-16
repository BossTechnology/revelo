-- spec-ordenar-tarjetas §4.1: qué vínculos ya existentes cierran su tarea. pr_cierra es lo que usó
-- la migración para calcular task_git_links.cierra.
begin;
create extension if not exists pgtap with schema extensions;

select plan(8);

create function pg_temp.pr(title text, body text) returns jsonb language sql as
  $$ select jsonb_build_object('pull_request', jsonb_build_object('title', title, 'body', body)) $$;

select ok(public.pr_cierra(pg_temp.pr('Algo', 'Cierra BOB-14'), 'BOB-14'), 'en el cuerpo');
select ok(public.pr_cierra(pg_temp.pr('fix: bob-014 arregla', null), 'BOB-14'), 'en el título, minúsculas y ceros');
select ok(public.pr_cierra(pg_temp.pr('x', E'Antes.\n\nResolves:BOB-14.'), 'BOB-14'), 'con dos puntos');
select ok(not public.pr_cierra(pg_temp.pr('BOB-14 listo', 'Ref BOB-14'), 'BOB-14'), 'una mención no cierra');
select ok(not public.pr_cierra(pg_temp.pr('x', 'Cierra BOB-140'), 'BOB-14'), 'otra tarea con la misma raíz');
select ok(not public.pr_cierra(pg_temp.pr('x', 'hotfix BOB-14'), 'BOB-14'), 'palabra pegada a otra');
select ok(not public.pr_cierra('{"commits": [{"message": "Cierra BOB-14"}]}', 'BOB-14'), 'los commits no cuentan');
select ok(not public.pr_cierra('{}', 'BOB-14'), 'sin PR');

select * from finish();
rollback;
