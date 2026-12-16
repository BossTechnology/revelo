# 03: Vínculo «Lo entrega» entre tarjetas (`task_links`)

**Fuente:** spec §4.3 (P5, P11, P12, P13). Enmienda ADR 0005.
**Bloqueado por:** ninguno. Se puede trabajar en paralelo con 02 (cuidado con la zona con candado de migraciones).
**Modelo sugerido:** Opus para la ADR 0009 y la RLS; Sonnet para web y MCP.
**Estado:** ready-for-agent

## Objetivo

Una tarjeta de Implementación (origen, p. ej. JR-31) dice qué tarjetas del Producto la entregan (destino, p. ej. BZZ-50), aunque estén en otro proyecto. Cuando **todas** las destino están terminadas y la origen no, la origen avisa "BZZ-50 y BZZ-51 terminaron: revisa el «Hecho cuando»". Nunca se cierra sola.

## Archivos que toca

- `docs/adr/0009-vinculo-lo-entrega.md`: enmienda la 0005 y adelanta su opción 4 como vínculo entre tarjetas. Enlace en `CONTEXT.md` (Decisiones clave).
- `supabase/migrations/<fecha>_task_links.sql`.
- `lib/relevo/queries.ts` y `lib/relevo/actions.ts`: leer, crear y quitar vínculos.
- `app/(app)/p/[key]/t/[taskKey]/page.tsx` y `components/relevo/task/`: botón "Lo entrega…" con buscador en la tarjeta de origen, lista de destino y aviso.
- `components/relevo/board/board-columns.tsx`: el aviso en la tarjeta del board.
- `lib/mcp/tools.ts`: parámetro `entrega` en `crear_tarea`, herramienta nueva para vincular dos tarjetas existentes, y el aviso en `mi_turno` y `ver_tarea`.
- `lib/supabase/database.types.ts`.

## Migración

- `task_links (from_task_id, to_task_id, kind, created_by, created_via, created_at)`, `kind` con check `in ('entrega')`, primary key `(from_task_id, to_task_id, kind)`, sin auto-vínculo, `on delete cascade` en ambas tarjetas.
- RLS: insertar y borrar exige ser editor en el proyecto de origen y al menos lector en el de destino. Leer: miembro de cualquiera de los dos. Quien ve solo un lado ve la clave del otro, no su título (función `security definer` o vista que devuelva solo la clave).
- `created_via` en `('web','mcp')`; el MCP usa el token del usuario, nunca la service role.
- Crear un vínculo no es firmar y no mueve estado ni turno.

## Tests

- pgTAP: editor en origen + lector en destino crea; lector en origen no crea; sin acceso al destino no crea; quien solo ve el origen recibe la clave del destino pero no su título; el MCP crea con `created_via = 'mcp'`; nadie (web ni MCP) cambia el estado por crear un vínculo.
- Guard que descubre: un test recorre todas las políticas de `task_links` desde el catálogo (`pg_policies`) y falla si alguna permite escribir sin `puede_editar` en el origen. Verlo fallar con una política floja a propósito.
- Unit / MCP (`tests/unit/mcp.test.ts`): `crear_tarea` con `entrega`, herramienta de vincular, aviso en `mi_turno` y `ver_tarea`.
- e2e: una tarjeta de JR con todas sus destino de BZZ terminadas muestra el aviso; con una abierta, no.

## Hecho cuando

- [ ] ADR 0009 escrita y enlazada.
- [ ] Tests en verde y el guard de RLS visto en rojo una vez.
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test` y `supabase test db` en verde. `CHANGELOG.md` con una línea.

## Fuera de este ticket

- Cargar los vínculos que ya existen: 04.
- Cierre automático del origen: nunca.

> Cambio posterior (16 dic): desvincular exige ser editor de cualquiera de los dos lados (ADR 0009).
