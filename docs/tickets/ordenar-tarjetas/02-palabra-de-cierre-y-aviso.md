# 02: Palabra de cierre en `task_git_links` y aviso nuevo

**Fuente:** spec §4.1 y §4.2 (P2, P3, P4, P7, P8, P9, P16).
**Bloqueado por:** ninguno (conviene después de 01 por la migración, no por código).
**Modelo sugerido:** Sonnet.
**Estado:** ready-for-agent

## Objetivo

Un PR **cierra** una tarjeta solo si su título o su cuerpo dice `cierra|cerrar|closes|close|fixes|fix|resolves|resolve` + espacio y `:` opcional + `CLAVE-N` (sin distinguir mayúsculas), con el prefijo del proyecto dueño del repo. Commits y rama nunca cierran. El aviso de la tarjeta pasa de "el PR más reciente está fusionado" a "hay al menos un PR fusionado con `cierra = true`", y remite al «Hecho cuando».

## Archivos que toca

- `lib/github/ids.ts`: función que detecta las claves con palabra de cierre en un texto.
- `lib/github/webhook.ts` y `lib/github/store.ts`: `cierra` en las filas de `task_git_links` (solo desde `pr_title` y `pr_body`). Si un vínculo ya existe y llega con `cierra = true`, se actualiza (no se pierde por el `ignoreDuplicates`).
- `lib/relevo/queries.ts` (≈ líneas 282-286): dejar de usar "el PR más reciente" para el aviso; exponer los PR fusionados con `cierra`.
- `lib/relevo/markdown.ts` o `lib/relevo/domain.ts`: extraer el «Hecho cuando» de las instrucciones (`Hecho cuando` / `Done when`, en negrita o como encabezado).
- `components/relevo/board/board-columns.tsx` (≈ línea 377, `MergedPrompt`): texto "PR #N cierra esta tarjeta. Revisa el «Hecho cuando»", el texto extraído debajo y el botón de cerrar. Sin «Hecho cuando»: "Esta tarjeta no tiene «Hecho cuando»: ábrela antes de cerrar".
- `app/(app)/p/[key]/t/[taskKey]/page.tsx`, si el aviso también se ve ahí.
- `lib/supabase/database.types.ts` (`pnpm db:types`).

## Migración

`alter table task_git_links add column cierra boolean not null default false`. `matched_in` no cambia. La misma migración calcula `cierra` para los vínculos que ya existen leyendo `git_events.payload` (`pull_request.title` y `pull_request.body`) con la misma expresión regular que `ids.ts` (dejar comentario de que deben coincidir).

## Tests

- Unit (`tests/unit/github-ids.test.ts`): cada palabra, mayúsculas, con y sin `:`, `Ref CLAVE` no cierra, prefijo ajeno no cierra, palabra en el commit o la rama no cierra.
- Unit: extracción del «Hecho cuando» (negrita, encabezado, inglés, ausente).
- pgTAP: el cálculo para el pasado marca `cierra` solo donde el payload lo dice.
- Guard que se ve fallar: un test que recorre todas las palabras de la lista del spec contra `ids.ts` y contra la expresión de la migración, y falla si alguna no coincide (romper una a propósito antes de darlo por bueno).
- e2e (`tests/e2e/github.spec.ts`): una tarjeta con PR fusionado que dice `Cierra CLAVE` muestra el aviso; otra que solo es mencionada no.

## Hecho cuando

- [ ] Los tests de arriba en verde y el guard visto en rojo una vez (constancia en el PR).
- [ ] El aviso no depende de "el PR más reciente".
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test` y `supabase test db` en verde. `CHANGELOG.md` con una línea.

## Fuera de este ticket

- Mover tarjetas solas: nunca.
- Revisión de las 22 tarjetas de OPR y migración en producción: Henry (00, H1 y H3).
- Convención `Cierra CLAVE` en los repos de producto (spec §4.8): tarjetas aparte cuando 02 esté en producción.
