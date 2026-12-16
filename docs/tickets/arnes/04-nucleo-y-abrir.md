# 04: Núcleo del arnés y `arnes abrir [--en-seco]` con dobles

**Fuente:** `docs/diseno/spec-arnes.md` §5, §6, §8 y seam 1. ADR 0007. Es la primera de tres partes del «script» (04 núcleo y abrir, 05 cerrar, 06 adaptadores reales).
**Bloqueado por:** 02 (módulo de bloques y forma de la salida de `ver_lote`). El cliente OAuth (03) no hace falta: el núcleo solo ve puertos.
**Modelo sugerido:** Sonnet. Es el ticket más grande: si no cabe, partir el modo en seco y la falla parcial en un 04b y avisar.
**Estado:** ready-for-agent

## Alcance

El núcleo de reglas, que recibe dos puertos y nada más, y el comando `abrir` completo contra **dobles**. No hay adaptadores reales todavía.

- **Puertos (tipos):** Relevo (`verLote`, `responder`) y Orca (`worktreeActual`, `worktreesVivos`, `crearWorktree`, `arrancarWorker`, `quitarWorktree`; este último se usa en 05). Dobles en memoria en `tests/`: Relevo falso (tarjetas, respuestas, eventos `marca`) y Orca falso (worktrees, hosts sin cubrir, fallas programables por paso, registro de lo pedido).
- **Configuración por repo:** archivo versionado junto al script, sin secretos, con un esquema `zod` y un cargador. Campos: clave, repo de Orca (`id:<repoId>`), proyecto de Relevo, rama base, tope (3 por defecto, 2 en `bzzz`), firmantes (uuid con nombre en comentario), firmantes de urgencia, `habilitado desde`. Entradas: `bzzz` con `habilitado desde` **vacío (deshabilitado)** y `relevo` habilitado. Los uuid reales de firmantes salen de Relevo, no de adivinar: si el ticket no puede obtenerlos sin leer datos reales o `.env*`, dejar el campo con un marcador claro y pedírselos a Henry (ver Notas).
- **`abrir <tarjeta-lote> [--en-seco]`**, pasos 1 a 9 de la spec §6, en orden y con la regla de que cualquier rechazo antes del paso 7 no abre ni escribe nada:
  1. Leer. 2. Formato válido, un solo lote, repo en la configuración y habilitado. 3. Firma: `mark` actual `firmada`; último evento `marca` de esa respuesta a `firmada`, `via='web'`, actor entre los firmantes; si se quitó y se volvió a poner, cuenta la última. 4. Sin `arnes-tomado`; menos de 24 h desde el último `marca` a `firmada`. 5. Tarjetas de agentes: existen en el proyecto del repo, ninguna `terminado`, ninguna con asignación viva. 6. Tope: base de la configuración; `urgente:` vale solo si repo coincide, no pasó `fin`, está firmado por firmantes de urgencia (sin caducidad de 24 h), y el tope es el menor entre el del bloque y 5; en uso = el mayor entre asignaciones vivas del proyecto para ese repo y worktrees de `worktreesVivos` (no principal, no archivado, no el del orquestador); host sin cubrir rechaza; si en uso + agentes del lote > tope, rechaza el lote entero con los tres números. 7. Tomar: escribe `arnes-tomado`, relee, si el suyo no es el primero se detiene; candado local contra dos corridas a la vez en la misma Mac. 8. Abrir: por agente, `crearWorktree` (nombre = tarjeta en minúsculas, rama del lote, base, hijo del worktree del orquestador) → `arrancarWorker` (modelo, esfuerzo, prompt = **preámbulo fijo + prompt literal firmado**, título «TARJETA: título») → escribir `arnes-asignacion`. 9. `arnes-ejecutado`.
- **Preámbulo fijo:** texto versionado junto al script. Dice al agente su tarjeta, rama y lote; le pide leer la asignación con `ver_tarea` antes de escribir y detenerse si no es la suya; enlazar el PR con `orca reference add <url-del-PR> --worktree current` apenas lo abra; avisar con `worker_done`; escribir su línea de changelog como fragmento. No repite reglas del `CLAUDE.md` del repo de destino.
- **Falla a mitad del lote:** si un paso de Orca falla, no abre los que siguen, no cierra ni quita los ya abiertos, anota «lote parcial» con el mensaje de Orca en `arnes-ejecutado`, el lote queda usado y el script sale con código distinto de cero. Si el worktree se creó pero el worker no arrancó, el worktree se queda y se anota.
- **Falla al escribir en Relevo después de abrir:** si no se puede escribir una asignación, sigue con los demás y lo anota; si `arnes-ejecutado` no se puede escribir, imprime el resumen completo en la terminal y sale con error.
- **`--en-seco`:** pasos 1 a 6 con lecturas reales; imprime los comandos de Orca que correría, con los prompts completos; no escribe en Relevo ni pide mutaciones a Orca; responde igual aunque el lote esté tomado y avisa.
- Cada rechazo se dice en **una línea** que dice por qué.
- Cablear `abrir` en el punto de entrada `pnpm arnes`.

## Hecho cuando

- [ ] Todos los casos mínimos de la spec (seam 1) pasan con los dobles: lote firmado y bajo el tope abre todos y escribe asignaciones y `arnes-ejecutado`; sin firma, firma por MCP, firmante no permitido y firma quitada después no abren nada; firma con más de 24 h rechaza; lote ya tomado y dos corridas casi simultáneas rechazan la segunda; tope pasado por asignaciones, por worktrees (con asignaciones en cero) y host sin cubrir rechazan; urgente vigente, vencido, de otro repo, firmado por firmante normal y con tope 9 (usa 5); tarjeta terminada, con asignación viva o de otro proyecto rechaza; falla de Orca en el segundo agente (primero sigue, tercero no se abre, «lote parcial», ningún `rm`); falla al escribir una asignación sigue con los demás; `--en-seco` no escribe ni muta; repo `bzzz` deshabilitado rechaza.
- [ ] **Se ve fallar una vez:** el test de «firmante no permitido» se corrió con la comprobación de firmantes quitada, salió en rojo, y se volvió a poner. Lo mismo con la comprobación de tope. Dejar constancia en el PR.
- [ ] Ningún test abre agentes, worktrees ni sesiones reales (los puertos son dobles).
- [ ] `bzzz` queda deshabilitado en la configuración.
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test` en verde. `CHANGELOG.md` con una línea.

## Tests

- Vitest, núcleo con puertos falsos (el seam principal): se afirma sobre lo que quedó escrito en el Relevo falso y lo que se pidió al Orca falso, no sobre el armado interno.
- Unit del esquema de configuración (campo faltante, desconocido, tope no numérico).

## Notas

- Los firmantes: la configuración necesita el uuid de Henry en Relevo. Si no se puede obtener sin tocar datos reales, **detenerse y preguntarle a Henry**; no inventarlo.
- La apertura es en dos pasos (`worktree create` y luego `worker-start`), decisión de Henry del 11 dic que precisa la ADR 0007. No reabrir.
