# 05: Vista «Por cerrar» con cierre en lote

**Fuente:** spec §4.5 (P15, P17).
**Bloqueado por:** 02 y 03 fusionados.
**Modelo sugerido:** Sonnet.
**Estado:** ready-for-agent

## Objetivo

Vista por proyecto con las tarjetas abiertas que tienen un PR fusionado con `cierra = true` (02) o todas sus tarjetas destino terminadas (03). Cada fila muestra el «Hecho cuando» y la evidencia (PR o tarjetas destino). Una persona marca varias y las cierra juntas, solo desde la web. Solo entran al cierre en lote los **Handoffs** con «Hecho cuando»; Decisiones, Pendientes externos y tarjetas sin «Hecho cuando» se muestran, pero se cierran una por una.

## Archivos que toca

- `app/(app)/p/[key]/por-cerrar/page.tsx` (ruta nueva) y un enlace desde el board del proyecto.
- `lib/relevo/queries.ts`: consulta de candidatas con su evidencia.
- `lib/relevo/actions.ts`: acción de servidor de cierre en lote que reusa el camino de cierre de una tarjeta (mismas reglas: solo web, solo editor) y rechaza lo que no sea Handoff con «Hecho cuando».
- `components/relevo/`: lista con selección.

## Migración

No se espera. Si la consulta necesita una función o una vista, va en migración y se avisa en el PR.

## Tests

- Unit / acción: el lote rechaza Decisiones, Pendientes externos y Handoffs sin «Hecho cuando», aunque vengan en la petición.
- pgTAP o integración: el MCP no puede cerrar nada (spec §7). El test lo intenta y falla.
- Guard que se ve fallar: el test de la acción en lote recorre los tipos de `task_type` desde la base y falla si alguno distinto de `handoff` se puede cerrar en lote. Verlo fallar agregando un tipo a mano.
- e2e: una tarjeta de JR con todas sus destino de BZZ terminadas aparece en «Por cerrar» y una persona la cierra desde ahí (spec §7).

## Hecho cuando

- [ ] Los tests en verde y el guard visto en rojo una vez.
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test` y `supabase test db` en verde. `CHANGELOG.md` con una línea.

## Fuera de este ticket

- Cierre en lote por MCP: nunca.
- Estado «Descartada»: otra tarea.
