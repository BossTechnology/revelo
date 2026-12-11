# 05: `arnes cerrar <tarjeta>`

**Fuente:** `docs/diseno/spec-arnes.md` §7 y seam 1. ADR 0007.
**Bloqueado por:** 04 (núcleo, puertos, dobles y bloque `arnes-cierre`).
**Modelo sugerido:** Sonnet. Es pequeño; si queda holgura, no se le agrega nada.
**Estado:** ready-for-agent

## Alcance

El comando `cerrar` en el núcleo, contra los dobles de 04.

1. Lee la tarjeta con `verLote`. Con una tarjeta sin lote, busca en las asignaciones vivas del proyecto la de esa tarjeta. Si no hay, se detiene con un mensaje de una línea.
2. Pide `quitarWorktree` con borrado de rama. Nunca `--force`, nunca `--run-hooks`: el puerto ni siquiera expone esas opciones.
3. Escribe `arnes-cierre` en la tarjeta del agente:
   - Orca quitó el worktree: lo dice, con el resultado del borrado de la rama (`branchDeleteOutcome`). Si la rama quedó, lo dice tal cual, sin reintentar.
   - Orca se negó: copia el motivo. La asignación sigue viva y el arnés no reintenta. Decide una persona.
- No comprueba si el PR está fusionado (lo hace Orca al borrar la rama). No cambia el estado ni el turno de la tarjeta.
- Cablear `cerrar` en `pnpm arnes`.

## Hecho cuando

- [ ] Con Orca aceptando: `arnes-cierre` dice «worktree quitado» y el resultado de la rama; la asignación deja de contar como viva en `verLote`.
- [ ] Con Orca rechazando: `arnes-cierre` copia el motivo, la asignación sigue viva, y la petición al Orca falso **no** lleva `--force` ni `--run-hooks`.
- [ ] Rama que quedó (`branchDeleteOutcome` distinto de borrada): se anota tal cual y no hay segundo intento.
- [ ] Tarjeta sin asignación viva: se detiene sin escribir nada.
- [ ] Falla al escribir `arnes-cierre`: imprime el resumen en la terminal y sale con error.
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test` en verde. `CHANGELOG.md` con una línea.

## Tests

- Vitest con puertos falsos (mismo seam que 04). Afirmar sobre los argumentos pedidos al Orca falso y lo escrito en el Relevo falso.
- Los tests de `--force` se afirman por ausencia en la petición, no por texto del mensaje.

## Fuera de este ticket

- Correr `arnes cerrar` real: lo hace Henry en H2 (paso 4).
