# 01: El evento `marca` guarda qué respuesta se firmó

**Fuente:** `docs/diseno/spec-arnes.md` §1 y seam 5. ADR 0007.
**Bloqueado por:** ninguno (puede empezar ya).
**Modelo sugerido:** Sonnet.
**Estado:** ready-for-agent

## Alcance

`task_events` gana la columna `reply_id`, nula, que apunta a `replies`. `log_task_event` la llena en los eventos que nacen de `replies` (`marca` y `respuesta`); los demás eventos la dejan nula. Las filas viejas no se rellenan. No cambia nada más: `task_events` sigue sin políticas de escritura para usuarios, y por MCP se sigue sin poder firmar (`stamp_reply`).

- Una migración nueva en `supabase/migrations/` (la última versión de `log_task_event` está en `20261012180000_empresas_categorias.sql`; se reemplaza con `create or replace`, conservando el `revoke execute`).
- Regenerar `lib/supabase/database.types.ts` con `pnpm db:types`.
- Decidir en la migración qué pasa con `reply_id` si la respuesta se borra (la spec no lo dice; elegir lo que no rompa el borrado de tarjetas y anotarlo en un comentario de la migración). Si choca con algo, detenerse y preguntar.

## Hecho cuando

- [ ] El pgTAP nuevo se escribió **antes** que la migración y se vio en rojo contra la base sin la columna (dejar constancia en el mensaje del PR).
- [ ] Al firmar una respuesta desde la web (`stamp_reply`), el evento `marca` lleva su `reply_id`.
- [ ] Al crear una respuesta, el evento `respuesta` lleva su `reply_id`.
- [ ] Los eventos de tarea (`creada`, `estado`, `turno`, `categoria`, `adjunto`) siguen con `reply_id` nulo.
- [ ] Por MCP se sigue sin poder firmar, y `task_events` sigue sin escritura para usuarios.
- [ ] `database.types.ts` regenerado; `pnpm typecheck` verde.
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test` y `supabase test db` en verde. `CHANGELOG.md` con una línea.

## Tests

- pgTAP en `supabase/tests/` (ejemplo previo: `datos.test.sql`; el CI ya descubre los archivos desde el disco, `tests/unit/ci-coverage.test.ts`).
- Casos: `marca` con `reply_id`, `respuesta` con `reply_id`, otros eventos nulos, firma por MCP rechazada, filas viejas intactas.

## Fuera de este ticket

- Aplicar la migración en producción: solo Henry (ver `00-solo-henry.md`, H1).
- Camino de transición de «una sola respuesta firmable por tarjeta»: no se construye (la migración va primero).
