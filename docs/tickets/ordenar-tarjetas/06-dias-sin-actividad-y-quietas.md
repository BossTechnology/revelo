# 06: Días sin actividad y filtro de quietas

**Fuente:** spec §4.7 (P19).
**Bloqueado por:** 01 en producción (si no, el resync sigue contando como actividad en los datos viejos; el cálculo igual excluye `github`).
**Modelo sugerido:** Sonnet.
**Estado:** ready-for-agent

## Objetivo

La tarjeta muestra los días que lleva sin actividad humana: respuestas, cambios de estado o de turno, sin eventos de `via = 'github'`. El board gana el filtro "Quietas >14 días". No hay acciones nuevas.

## Archivos que toca

- `lib/relevo/queries.ts`: última actividad humana por tarjeta (desde `task_events` sin `via = 'github'`).
- `lib/relevo/domain.ts`: cálculo de días y umbral de 14.
- `components/relevo/board/board-columns.tsx`: etiqueta de días.
- `components/relevo/board/filter-bar.tsx`: filtro "Quietas >14 días".

## Migración

Solo si hace falta un índice o una función para la consulta; si no, no.

## Tests

- Unit (`tests/unit/domain.test.ts`): días con y sin eventos de GitHub; tarjeta terminada no cuenta como quieta.
- Guard que descubre: el cálculo excluye por `via = 'github'`, no por lista de `kind`; un test inserta un evento de GitHub de un tipo nuevo y comprueba que no cuenta. Verlo fallar cambiando el filtro a una lista de `kind`.
- e2e (`tests/e2e/board.spec.ts`): el filtro muestra solo las quietas.

## Hecho cuando

- [ ] Tests en verde y el guard visto en rojo una vez.
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test` y `supabase test db` en verde. `CHANGELOG.md` con una línea.

## Fuera de este ticket

- Recordatorios a terceros.
