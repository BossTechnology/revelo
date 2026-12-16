# 04: Script de carga de los vínculos «Lo entrega» que ya existen

**Fuente:** spec §4.4 (P14).
**Bloqueado por:** 03 fusionado (necesita `task_links`).
**Modelo sugerido:** Sonnet.
**Estado:** ready-for-agent

## Objetivo

Un script de una sola vez lee instrucciones e hilos de las Implementaciones (JR, MIMM, MIBZ, ZBX, ZES), busca citas del tipo "lo entrega BZZ-41" o claves de su Producto, y **propone** pares origen→destino en una lista. No inserta nada. Henry firma la lista (00, H2) y recién entonces un segundo paso inserta exactamente los pares firmados.

## Archivos que toca

- `scripts/proponer-entregas.mts`: lee con la sesión de una persona (nunca service role), escribe la propuesta en un archivo (`propuesta-entregas.md` o `.json`) con origen, destino, cita y dónde se encontró.
- `scripts/insertar-entregas.mts` (o un modo `--insertar` del mismo script): lee la lista firmada y crea los vínculos con `created_via = 'web'` a nombre de quien la corre. Falla si la lista no está marcada como firmada.
- `tests/unit/`: tests del parser de citas.
- `package.json`: entrada de script, si hace falta.

## Migración

No.

## Tests

- Unit: detecta claves del Producto en texto libre; ignora claves del mismo proyecto; ignora claves que no existen; no duplica pares.
- Guard que se ve fallar: el modo de inserción se niega con una lista sin firmar (correrlo una vez sin firma y verlo fallar).
- El script no tiene ninguna ruta de código que use `SUPABASE_SECRET_KEY` (test que lo busca en el archivo).

## Hecho cuando

- [ ] La propuesta se genera contra `relevo-staging` o local, sin insertar nada.
- [ ] La inserción solo corre con lista firmada.
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test` y `supabase test db` en verde. `CHANGELOG.md` con una línea.

## Fuera de este ticket

- Firmar la lista y correr la inserción contra producción: Henry (00, H2).
