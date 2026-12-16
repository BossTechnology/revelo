# 02: Bloques `arnes-*` y herramienta MCP `ver_lote`

**Fuente:** `docs/diseno/spec-arnes.md` §2, §3 y seams 2 y 4. ADR 0007.
**Bloqueado por:** 01 (la salida de `ver_lote` lee `task_events.reply_id`).
**Modelo sugerido:** Sonnet.
**Estado:** ready-for-agent

## Alcance

Dos cosas que se prueban juntas porque `ver_lote` es el primer consumidor del módulo.

**Módulo de bloques (puro, sin I/O)**, compartido por el servidor del MCP y el script:
- Extrae e interpreta, desde el texto de una respuesta, los bloques de código cercados con la etiqueta como lenguaje y YAML adentro: `arnes-lote v1`, `arnes-urgente v1` y las respuestas del arnés (`arnes-tomado`, `arnes-asignacion`, `arnes-ejecutado`, `arnes-cierre`, todas v1).
- Validación con `zod`; campos desconocidos son error; mensajes de error en español de una línea.
- Reglas del lote: un solo repo; claves de tarjeta en formato Relevo (`BZZ-41`), sin alias; `rama` válida para Git y sin repetirse en el lote; tarjeta no repetida; `modelo` y `esfuerzo` pasan tal cual (sin lista de modelos).
- Reglas del urgente: `fin` con zona horaria obligatoria; `tope` numérico (el tope efectivo, el menor con 5, lo calcula el script, no el módulo).
- Cero o dos bloques del mismo tipo en una respuesta: error explícito.
- `yaml` pasa de dependencia de desarrollo a dependencia normal en `package.json`.
- También sabe escribir los bloques del arnés (línea en español arriba + bloque debajo), porque el script los usa en los tickets 04 y 05.

**Herramienta `ver_lote`** en `lib/mcp/tools.ts`:
- Solo lectura (`readOnlyHint`). `ver_tarea` no cambia.
- Entrada: clave de la tarjeta del lote. Salida: `structuredContent` JSON más un resumen corto en texto, con todo texto de personas o IA envuelto en `userContent`.
- Contenido: tarjeta (clave, tipo, estado, proyecto); lote (la respuesta con bloque `arnes-lote v1`: id, autor, `via`, fecha, `mark` actual, lote interpretado o error de formato; si hay cero o más de un lote, lo dice y no elige); firmas (eventos `marca` de esa respuesta por `reply_id`, con actor id y nombre, `via`, de, a, fecha, en orden); usos (`arnes-tomado` y `arnes-ejecutado`, en orden); asignaciones vivas del proyecto (tarjetas `en_proceso` cuya última respuesta del arnés es `arnes-asignacion` sin `arnes-cierre` posterior, con repo y worktree); tarjetas de los agentes del lote (si existe en el proyecto, estado, si ya tiene asignación viva).
- Si el lote cita `urgente:`, devuelve también esa tarjeta con su bloque interpretado y sus firmas.
- Con una tarjeta sin lote responde «no hay lote» pero igual devuelve las asignaciones vivas del proyecto (lo usa `arnes cerrar`).
- No decide nada: no sabe de firmantes, topes ni caducidad.
- Respeta RLS: un lector ve el lote pero no puede usar `responder`.

## Hecho cuando

- [ ] El módulo interpreta los cinco tipos de bloque y rechaza lo listado arriba, con tests unitarios.
- [ ] `ver_lote` devuelve la salida descrita; un lote con formato inválido devuelve el error de formato, no una falla de la herramienta.
- [ ] e2e contra Supabase local: siembra una tarjeta de decisión con un lote, la firma como persona por la vía web, y `ver_lote` devuelve el lote interpretado, la firma con `via='web'` y su `reply_id`, los usos y las asignaciones vivas.
- [ ] e2e: un lector ve el lote y `responder` le falla.
- [ ] La descripción de la herramienta le dice al orquestador que la use antes de pedir la firma.
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test`, `supabase test db` y el e2e en verde. `CHANGELOG.md` con una línea.

## Tests

- Unit (Vitest): módulo de bloques. Ejemplos previos: `tests/unit/mcp.test.ts`, `tests/unit/repo-input.test.ts`.
- e2e (Playwright, token OAuth real con el helper `tests/support/mcp.ts`): `ver_lote`. Ejemplo previo: `tests/e2e/mcp.spec.ts`.

## Notas

- El riesgo aceptado de la spec (cualquier editor puede escribir un bloque `arnes-*` falso) no se mitiga aquí; solo se documenta en un comentario del módulo.
- Si al sembrar la firma «como persona por la vía web» el helper no alcanza, ampliarlo en `tests/support/` en vez de saltarse la vía web.
