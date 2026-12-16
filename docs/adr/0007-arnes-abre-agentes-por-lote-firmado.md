# 0007 — El arnés abre los agentes por lote firmado

- **Fecha:** 2026-12-11
- **Estado:** aceptada. Enmienda a la spec firmada el 10 dic; Henry la firmó el 11 dic 2026.

## Contexto
La spec de la metodología (`docs/diseno/spec-metodologia-orquestadores.md`, ADR 0003) define el arnés como reglas automáticas y convenciones, no como algo que abre sesiones. En la práctica, el orquestador administra las tarjetas, pero Henry crea a mano cada worktree, cada sesión de agente y su prompt. Eso cuesta tiempo y deja las reglas de convención (tope, un agente por tarjeta) en manos de quien abre la sesión.

Hechos comprobados el 11 dic:
- `orca orchestration worker-start --worktree new-child` abre un agente en un worktree hijo del orquestador, con rama, modelo y prompt, y lo supervisa (`worker_done`, `worker-show`, `worker-stop`). `orca worktree rm --delete-branch` solo borra la rama si comprueba que está fusionada.
- Las automatizaciones de Orca siempre lanzan un agente con IA. Las compuertas de Orca (`gate-create`) guardan la decisión en Orca, no en Relevo.
- En Relevo, `mark='firmada'` solo se pone desde la web (`stamp_reply`), y el texto de una respuesta no cambia después de creada. El evento `marca` guarda quién firmó, pero no qué respuesta.
- El campo "asignado" que cita la spec no existe en `tasks`.

## Opciones consideradas
1. **Seguir abriendo a mano.** No cuesta construir nada, pero sigue el trabajo manual y el tope queda como convención.
2. **Un agente con IA como arnés** (automatización o bot de Orca). Puede decidir de más, y una IA no puede ser la que valide una firma.
3. **El orquestador abre los agentes directo con la CLI de Orca.** Es rápido, pero nadie firma antes y la IA se salta el tope si quiere.
4. **Un script sin IA que abre un lote firmado en Relevo.** El orquestador propone, Henry firma una vez y el script comprueba la firma y los topes antes de abrir.

## Decisión
Opción 4.
- **El arnés** es un script determinista en `relevo/scripts/arnes/`, una sola copia para todos los repos. Lo corre el orquestador, y el script comprueba la firma por su cuenta: sin firma no abre nada.
- **El lote** es una sola respuesta del orquestador en su propia tarjeta de decisión, con un bloque `arnes-lote v1`: tarjeta, repo, rama, modelo, esfuerzo y prompt literal de cada agente. Como el texto no cambia después de creado, la firma cubre exactamente esos prompts. Un lote se usa una vez y caduca a las 24 h.
- **Firmantes** por repo, según la configuración del arnés: en `bzzz`, solo Henry durante el piloto.
- **Lectura sin service role:** el script es un cliente OAuth propio del MCP. Entra como `via='mcp'`, le aplica la RLS y no puede firmar.
- **Topes** que aplica el script: 3 agentes por repo (2 en `bzzz` durante el piloto). Toma el número mayor entre las tarjetas "En curso" y los worktrees vivos de Orca, y si el lote se pasa no abre ninguno. El tope de 2 frentes por cliente sigue como convención, porque el orquestador de cliente no abre agentes.
- **Modo urgente:** un bloque `arnes-urgente` (repo, tope 5, fin) firmado solo por Henry. Pasada la hora de fin, el arnés lo ignora.
- **Apertura:** `orca orchestration worker-start --worktree new-child`. El worktree lleva el nombre de la tarjeta y el PR enlazado. El arnés escribe la asignación como respuesta en la tarjeta del agente: worktree, rama, dispatch y lote.
- **Cierre:** el agente avisa con `worker_done` y la fusión sigue la receta de la ADR 0003. Después, `arnes cerrar` usa `orca worktree rm --delete-branch`, nunca `--force`. Si Orca se niega, queda anotado en la tarjeta y lo decide una persona. Un agente trabado lo decide el orquestador con `worker-show`; nada se mata solo.
- **Estado:** Relevo es la fuente de verdad. Lo que Orca guarda (Runs, tareas, tablero) es operativo y desechable.

## Consecuencias
- Henry firma una vez por lote en lugar de abrir cada sesión. El tope y la asignación pasan de convención a regla que aplica el script.
- Hay que construir: el script, su cliente OAuth, una herramienta MCP que devuelva el lote en forma estructurada y una migración que guarde en el evento `marca` qué respuesta se firmó. Mientras no exista esa migración, cada lote va en una tarjeta con una sola respuesta firmable.
- Los bots de Orca entran como piezas del piloto, después de la semana de medida de BZZ-30: primero los avisos (`pr_merged`, `ci_failed`, `pr_conflicted`), después el APTO del bot Pull request review (que dice que lo dio el bot, porque en GitHub aparece como Henry) y el VIGÍA diario de Unreviewed agent work. Antes hay que confirmar en qué repos está instalada la app de GitHub de Orca.
- El arnés entra a `bzzz` después del 18 dic y de la decisión de BZZ-31, para no ensuciar la medida.
- Hay que vigilar que el lote no se vuelva un sello automático. Si Henry firma lotes sin leerlos, el control desaparece.
