# 01: Historial sin ruido del resync

**Fuente:** `docs/diseno/spec-ordenar-tarjetas.md` §4.6 (P10).
**Bloqueado por:** ninguno.
**Modelo sugerido:** Sonnet.
**Estado:** ready-for-agent

## Objetivo

El resync diario (`app/api/cron/github-resync/route.ts`) usa `delivery_id` sintéticos (`resync:owner/repo#N@updated_at`), distintos de los del webhook. Cada pasada crea un `git_events` nuevo y un `task_git_links` nuevo, y el trigger `log_git_link` escribe otra vez `git_vinculado` en el historial aunque el PR no haya cambiado. Así "actividad" no sirve para medir tarjetas quietas (ticket 06).

Regla: se escribe `git_vinculado` solo si el vínculo es nuevo para esa tarjeta o si el estado cambió respecto al último evento vinculado del mismo objeto de Git. El vínculo en `task_git_links` se sigue guardando igual (el board lo usa); solo cambia el historial.

"El mismo objeto de Git", dentro de la misma tarjeta, `owner` y `repo`:
- `pull_request`: mismo `pr_number`.
- `check`: mismo `sha` y mismo `title` (la app de CI).
- `push` / `commit`: mismo `sha` y `ref`.

## Archivos que toca

- `supabase/migrations/<fecha>_historial_sin_ruido_resync.sql`: `create or replace function public.log_git_link()` con la comparación; conserva `security definer`, `search_path = ''` y el `revoke execute`.
- `supabase/tests/github.test.sql`: casos nuevos.
- `CHANGELOG.md`: una línea.

## Migración

Sí: reemplaza `log_git_link`. No toca datos ni el historial que ya existe (borrar filas viejas no está en el spec).

## Tests (pgTAP, escritos antes del arreglo y vistos en rojo)

- Un segundo delivery del mismo PR con el mismo estado **no** agrega filas `git_vinculado`. Este es el que falla primero.
- El mismo PR pasando de `open` a `merged` **sí** agrega una fila.
- Un PR nuevo en la misma tarjeta **sí** agrega una fila.
- El mismo PR vinculado a otra tarjeta **sí** agrega una fila en esa otra tarjeta.
- Un `check` con el mismo `sha` y estado no repite; con otro estado sí.
- El caso que ya existe ("vincular un PR queda en el historial") sigue verde.

## Hecho cuando

- [ ] El test del resync repetido se vio en rojo contra la función vieja (constancia en el PR).
- [ ] Todos los casos de arriba en verde.
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test` y `supabase test db` en verde. `CHANGELOG.md` con una línea.

## Fuera de este ticket

- Limpiar las filas repetidas que ya están en el historial.
- Aplicar en producción: Henry (00, H3).
