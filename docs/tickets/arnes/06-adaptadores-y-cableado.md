# 06: Adaptadores reales (Orca y Relevo) y cableado de la CLI

**Fuente:** `docs/diseno/spec-arnes.md` §8 y seams 3 y 6. ADR 0007.
**Bloqueado por:** 03 (cliente OAuth y MCP), 04 y 05 (núcleo y comandos).
**Modelo sugerido:** Sonnet.
**Estado:** ready-for-agent

## Alcance

Reemplazar los dobles por los adaptadores reales y dejar `pnpm arnes entrar | salir | abrir | cerrar` funcionando de punta a punta, sin abrir nada real en los tests.

- **Adaptador de Orca:** corre `orca` con `--json` mediante un **ejecutor de comandos inyectable** y valida cada salida con `zod`. Si la forma no es la esperada, falla con el texto crudo. Toda llamada lleva tiempo máximo; si se agota, cuenta como falla de ese paso.
  - `worktreeActual`, `worktreesVivos` (`orca worktree ps --json`: `repoId`, `isMainWorktree`, `isArchived`, `branch`, y hosts sin cubrir), `crearWorktree` (`orca worktree create --name --branch --repo id:<repoId> --base-branch --parent-worktree --json`, sin agente), `arrancarWorker` (`orca orchestration worker-start --worktree id:<id> --agent claude --model --effort --spec-file - --task-title --json`, prompt por stdin), `quitarWorktree` (`orca worktree rm --worktree id:<id> --delete-branch --json`).
  - **Nunca** arma `--force` ni `--run-hooks`.
  - Versión revisada: CLI de Orca 1.4.304 (spec, «Further Notes»). Si la salida real no coincide con la spec, detenerse y preguntar.
- **Adaptador de Relevo:** `verLote` y `responder` sobre el cliente MCP de 03. Es el único lugar donde el script habla con Relevo. No usa Supabase directo ni service role.
- **Cableado:** `abrir` y `cerrar` arman el núcleo con los adaptadores reales; la configuración por repo (04) alimenta la URL del MCP (valor por defecto de producción, variable de entorno para local o preview). Refresco del token antes de cada comando (03).
- Mensajes de error claros y una línea en la salida de `--ayuda`/sin comando con los cuatro comandos.

## Hecho cuando

- [ ] Unit del adaptador de Orca con ejecutor falso: arma exactamente los argumentos esperados de cada comando, **sin `--force` ni `--run-hooks` en ningún caso**, valida la salida JSON, falla con el texto crudo cuando la forma cambia y trata el tiempo agotado como falla del paso.
- [ ] El adaptador de Relevo se prueba contra Supabase local (e2e): `abrir --en-seco` de un lote firmado sembrado imprime los comandos de Orca con los prompts completos sin escribir nada y con un ejecutor de `orca` falso (no se invoca el binario real).
- [ ] `pnpm arnes` sin argumentos o con comando desconocido imprime la ayuda y sale con error.
- [ ] Ningún test invoca el binario `orca` real ni toca producción.
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test` y e2e en verde. `CHANGELOG.md` con una línea. `README` del script en `scripts/arnes/` con los cuatro comandos y la prueba manual de H2 enlazada.

## Tests

- Unit: adaptador de Orca (ejemplo previo: `tests/unit/github-app.test.ts`).
- e2e: lectura real del Relevo local y escritura de `arnes-*` con `via='mcp'`, usando el helper de token MCP.

## Fuera de este ticket

- Probar `arnes entrar` contra producción, `abrir` real y `cerrar` real: es de Henry (H2).
