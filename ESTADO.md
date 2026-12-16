# ESTADO.md

> Actualizar al cerrar cada sesión. Es lo primero que lee la siguiente.

## Tarea actual
- Fase 8: miembros lectores. En producción (PR #15, migración aplicada). Falta solo invitar a una persona de afuera como lectora y comprobarlo.

## Auditoría de Relevo: qué puede cerrar Henry (16 dic, a medias)

**Hecho**
- Revisados los 10 tableros visibles: 375 tarjetas abiertas y 161 terminadas. Las abiertas las leyeron cuatro subagentes; unas 20 se releyeron en la sesión. Nada se cerró ni se escribió en Relevo.
- Henry aprobó (16 dic, ~17:00) publicar las tres anotaciones de abajo, cerrar las 58 y después seguir con las firmas. Cerrar y firmar lo hace Henry en la web: las IAs no cierran ni firman.
- Cruce de claves con PRs: `~/Documents/Relevo-respaldos/auditoria-2026-12-16-mapa-prs.txt` (M fusionado, O abierto, C cerrado sin fusionar, d borrador).

**Las 58 que Henry puede cerrar**
- MIMM (28): 2, 60 a 68, 70, 72 a 75, 79, 81, 82, 83, 85, 87, 88, 92, 93, 97, 98, 100, 102. MIMM-2 está en turno de Federico: avisarle antes.
- BOB (18): 7, 21, 30 a 36, 38, 39, 42, 43, 45 a 49.
- BZZ (10): 29, 36, 60, 77, 78, 79, 81; y 38, 39, 40, que pasaron a MIBZ-1, MIBZ-2 y MIMM-1.
- OPR (2): 74, 75.

**Anotaciones publicadas (16 dic):** en OPR-64, BOB-24 y MIMM-8 quedaron los pendientes que perdían tarjeta al cerrar OPR-75, BOB-45 y MIMM-83. Ya se pueden cerrar las tres.

**Pendiente 2: firmas de Henry en la web, después de las 58**
- OPR-3 (Federico confirmó los límites el 16 dic), OPR-44, OPR-62, MIMM-103, MIMM-104 y BZZ-25. Releídas en la sesión: OPR-3, OPR-44 y OPR-62. Las otras tres, comprobarlas antes de que firme.

**Pendiente 3: les falta un paso corto** (según los subagentes; comprobar cada una)
- Confirmar o decidir: JR-10, 11, 17, 87; BZZ-71, 73, 74; BOB-27, 37, 40, 41, 44; MIMM-3, 86, 95.
- Aceptar en pantalla: OPR-50, OPR-73.
- Hacer algo puntual: BZZ-80 (recargar la alerta 25 en SigNoz), BZZ-59, JR-9, JR-29, OPR-2, OPR-67, OPR-68, MIMM-76, 84, 96, ZBX-5.
- Depende de otra persona: BOB-6 (Federico), MIMM-91 (Diana), ZES-10 (Amadeus), JR-14 (Pinch).

**No cerrar**
- ZBX-3 y ZBX-22: bzzz#606 está fusionado, pero el recorrido de Restaurant.pe sigue pendiente.
- MIMM-71 y MIMM-80: Federico decidió el 16 dic (MIMM-77) que la salida del 22 exige las 20 fuentes en PASA. Henry reporta el estado de cada una el vie 18 en MIMM-77.
- OPR-15, 23, 52 y 53 están en Terminado, pero OPR-64 anota que las dos primeras no cumplen su «Hecho cuando» y que las otras dos no tienen código. Henry decide si las reabre.

**Hecho (16 dic, noche):** Henry corrió en producción el cierre en bloque (`~/Documents/Relevo-respaldos/cerrar-58-2026-12-16.sql`) a su nombre: 58 cerradas, comprobado con `cerradas_por_el_bloque = 58`. Por MCP, su turno bajó de 291 a 234 (MIMM-2 era de Federico) y BZZ-81 sale Terminado. Falta avisar a Federico de MIMM-2.

**Bloqueado:** nada.

**Siguiente paso:** las seis firmas del Pendiente 2, una a una.

## Ordenar tarjetas hechas sin cerrar, con ideas de Linear (16 dic, tickets 01 a 06 en producción; falta lo manual)

- **Hecho:** validación y grill con Henry (P1 a P22) en la rama `hdgarzon/linear-ideas-stale-cards`. Spec en `docs/diseno/spec-ordenar-tarjetas.md`. Tres términos nuevos en `CONTEXT.md`: Palabra de cierre, Lo entrega y Por cerrar. No se movió ni se cerró ninguna tarjeta.
- **Verificado:**
  - Linear (docs oficiales, 15 dic). Existen las palabras de cierre, el cierre por inactividad (con exclusiones; la documentación no da los plazos), las acciones en lote, padre e hijas con cierre automático opcional del padre, duplicada (pasa a *Canceled*) y triage. "Bloquea" y "relacionada" no aparecen en la documentación (404).
  - Código: el aviso «PR mergeado» sale de cualquier mención (`lib/github/ids.ts`, `lib/relevo/queries.ts:282-286`, `board-columns.tsx:377`). Así OPR-36 hereda los PR #14, #19, #27, #28 y #29 de otras tarjetas.
  - Conteo por MCP: 356 abiertas. 41 tienen algún PR fusionado, todas en OPR salvo 5 (2 de BZZ, 3 de BOB), y solo 22 de OPR lo tienen en su propia rama. 67 llevan más de 14 días sin actividad humana (53 en JR, casi todas esperando a Pinch). JR, MIMM y MIBZ tienen 0 PR vinculados por diseño (`bzzz` es de BZZ, ADR 0005).
  - El resync de las 09:00 vuelve a escribir `git_vinculado` en el historial para vínculos que ya existían.
- **Decidido (Henry):** nada se mueve solo. Solo `Cierra CLAVE` en el título o el cuerpo del PR muestra el aviso, que remite al «Hecho cuando». Se agrega el vínculo `task_links` «Lo entrega» entre proyectos, con ADR 0009 que enmienda la 0005. Habrá una vista «Por cerrar» con cierre en lote solo para Handoffs, y un filtro de quietas sin acciones. Quedan fuera el cierre por inactividad, triage, duplicadas y el estado «Descartada» (siguiente candidata).
- **Hecho (16 dic):** tickets en `docs/tickets/ordenar-tarjetas/` (00 de Henry y 01 a 06, uno por punto de §6), commit `da26633` en la rama `hdgarzon/linear-ideas-stale-cards`. Ticket 01 en la rama `hdgarzon/ordenar-tarjetas-01-historial-resync`: migración `20261216120000_historial_sin_ruido_resync.sql` que reemplaza `log_git_link`. El test del resync repetido se vio en rojo (2 filas, se esperaba 1) y luego en verde. Un segundo test encontró que, si varios vínculos entran en la misma sentencia, se comparaba contra eventos posteriores; ahora solo se compara contra eventos anteriores (`g.id < e.id`). Lint, typecheck, Vitest (66) y pgTAP (152) en verde. No toca el historial viejo.
- **Hecho (16 dic, con OK de Henry):** PR #75 fusionado (`a1fd561`). Backup previo con `backup.yml` (run 49725424240, artifact `relevo-backup`, 17 MB, vence el 16 mar 2027). `supabase db push` en `relevo-staging` (que es producción) aplicó la migración del 01 y, de paso, `20261211120000_mover_mots_a_boss.sql` y `20261211130000_mover_mibz_a_mimp.sql`, que ya estaban aplicadas pero no figuraban en el historial de Supabase. Son idempotentes y no cambiaron nada. Verificado: `log_git_link` es la versión nueva, MOTS sigue en Boss, MIBZ en MIMP («Bzzz MIMP»), 0 empresas viejas, historial de migraciones local = remoto.
- **Hecho (16 dic, segunda tanda):** tickets 02 a 06 en PR apilados, cada uno sobre el anterior: #76 (palabra de cierre y aviso), #77 (`task_links`, MCP y ADR 0009), #78 (`pnpm entregas`), #79 («Por cerrar») y #80 (quietas). En local: lint, typecheck, unit 86, pgTAP 172 y e2e 42 en verde sobre la punta. Nada de esto está fusionado ni aplicado en producción.
- **Hecho (16 dic, pedido por Henry):** backup con `backup.yml` (run 49811563577, artifact `relevo-backup`, 17 MB, vence el 16 mar 2027) y `supabase db push` de `20261216130000` y `20261216140000` en producción. Verificado: historial local = remoto, 4590 vínculos de Git (4 marcados `cierra`), `task_links` vacía con RLS y 3 políticas, `anon` sin acceso. La RLS del #77 aún no tiene segunda revisión.
- **Hecho (16 dic, pedido por Henry):** PR #76 a #80 fusionados en `main` (`a9abe9d`), CI de `main` en verde y despliegue de Vercel terminado. No se probó la app en producción. Relleno de `cierra` repetido tras el despliegue: 0 vínculos nuevos (siguen 4 de 4590).
- **Pendiente (Henry):** (1) hecho, ver #82 abajo; (2) probar en producción el aviso de cierre, «Lo entrega», «Por cerrar» y el filtro de quietas; (3) correr `pnpm entregas`, firmar la lista y cargarla (ticket 00 H2); (4) revisar a mano las 22 tarjetas de OPR (H1); (5) tarjetas de la convención `Cierra CLAVE` en los repos de producto (spec §4.8).
- **Hecho (16 dic, pedido por Henry):** RLS y ADR 0009 revisadas en Opus, sin fugas graves. PR #82 fusionado (`4cac785`): un editor de cualquiera de los dos lados puede quitar el vínculo, y la suite detecta una política de lectura abierta. Antes, backup con `backup.yml` (run 49877679181) y `20261216150000` aplicada en producción. CI de `main` en verde y despliegue de Vercel terminado. «Quitar» no se probó en producción.
- **Por decidir (Henry):** el spec §7 dice «el MCP no puede cerrar nada», pero `cambiar_estado` cierra Preguntas, Decisiones y Pendientes externos (solo bloquea Handoffs). No se cambió. Además, por la regla del spec, un título `fix: OPR-36 …` o la frase `no cierra OPR-36` cuentan como cierre.
- **Bloqueado:** nada.
- **Siguiente paso:** probar en producción y cargar los vínculos con `pnpm entregas`.

## Firmas más rápidas: pedir firma, enlace directo y bandeja (13 dic, grill cerrado, sin código)

- **Hecho:** grill con Henry en la rama `hdgarzon/mejora-el-sistema-de-firmas`. Sin cambios en código ni en la base.
- **Problema:** firmar exige abrir Relevo, el proyecto, la tarjeta, buscar la respuesta y cambiar un desplegable. Relevo no sabe qué está esperando firma: Henry se entera por el chat del orquestador. Con el arnés (ADR 0007) eso se repite en cada lote.
- **Decidido (Henry):**
  - Marca nueva `por_firmar` ("Pide firma") en `reply_mark`. La pone cualquier editor, por web o por MCP al crear la respuesta con `responder`. Sin destinatario.
  - Botón "Firmar" en el hilo, en `/firmar/<respuesta>` y en la bandeja. Vale para cualquier respuesta donde la persona es editora. Toda firma pasa por una sola acción de servidor.
  - El desplegable queda con Normal, Respuesta oficial y Pide firma; "Decisión firmada" sale de ahí. "No firmar" (devuelve a `normal`, sin motivo obligatorio) y "Quitar firma" son botones aparte.
  - Bandeja `/por-firmar` con contador en la barra lateral: todo lo pendiente en los proyectos donde la persona es editora. Se firma de una en una, sin "firmar todas".
  - Firmar o no firmar no mueve el turno ni el estado.
  - MCP: `responder` con `por_firmar` devuelve el enlace `/firmar/<respuesta>`; `resumen_proyecto` y `mi_turno` muestran "Pendientes de firma". No hay herramienta para cambiar marcas después.
  - Trigger `stamp_reply`: sigue rechazando `firmada` por MCP y además rechaza quitar una firma por MCP (hoy no lo rechaza). Se prueba viéndolo fallar una vez.
  - Migración y PR propios, independientes del ticket 01 del arnés (`reply_id`).
  - ADR 0008 corta y tres términos en `CONTEXT.md`: "Pide firma", "Por firmar" y "Firma".
- **Fuera de alcance:** avisos por correo o push. Touch ID (passkey) al firmar va en una segunda tanda con su propia ADR.
- **Hueco anotado, sin cerrar:** el guard distingue web de MCP, no persona de IA. Una IA que maneje el navegador con la sesión de Henry pasa como web. No se probó; el 11 dic se subieron adjuntos así. Lo cierra Touch ID.
- **Pendiente:** spec, ADR 0008, glosario, migración, pantallas y tests.
- **Bloqueado:** nada.
- **Siguiente paso:** sesión nueva con `/to-spec` (Opus) a partir de esta sección; después `/to-tickets` si no cabe en una sesión.

## Cliente Zerrano: Producto e Implementación (11 dic, decidido)

- **Hecho:** grill con Henry y ADR 0006. eyeSITE es Producto de Boss (`EYE`). ZBX pasa a "Bzzz Zerrano" y ZES a "eyeSITE Zerrano"; los prefijos se quedan como excepción. Las tarjetas de código de ZBX/ZES abren su gemela en BZZ/EYE cuando se empiezan, y la de Zerrano la cita. El repo de eyeSITE es `eyesite` (del Producto), no `eyesite-zerrano`.
- **Pendiente (Henry, web):** crear el proyecto "eyeSITE" (`EYE`) en Boss; renombrar ZBX y ZES; sumar como lectores en BZZ y EYE a quien trabaje en Zerrano; cuando exista, crear el repo `eyesite` y conectarlo a EYE.
- **Pendiente (Relevo):** nota en ZES-2 que diga que la ADR 0006 cambia el repo a `eyesite`.

## MIMP: documentos del build MetaMAP Beta 1.1 adjuntos en Relevo (11 dic, hecho)

- **Hecho:** se revisó el zip de documentos de MIMP (37 archivos) y se subieron 27 adjuntos a 12 tarjetas desde la web (sesión de Henry en el navegador de Orca), verificados por el contador de la página y por MCP. MIBZ-1: Matriz OSDN, Pedido de información, Calendario (versión de `MIMP-ProductionPlan`) y 5 informes por rol. MIBZ-2: especificación del entorno BzzzBX. MIBZ-6: fuentes VF y priorizadas. MIBZ-10/21/33/46: Entorno, Captura, Comprensión y Comando. MIMM-1: guía v1.0 del 11 dic, HTML v1 e Intro Guide. MIMM-2: build document, runbook, summary, plan de tarjetas y contrato. MIMM-3: MIMP Data Systems and Sources. MIMM-9: contrato. MIMM-14: guía Beta 1.1 y su HTML.
- **Decidido (Henry):** no se suben las propuestas comerciales, la carta compromiso ni el Informe para la Dirección (confidencial); quedan en el Drive de origen. Tampoco las versiones viejas ni la carpeta `archives`.
- **Aprendido:** `adjuntar` del MCP no sirve para archivos de cientos de KB (base64 dentro de la llamada); la vía es la web con `orca upload`. `orca upload --files` parte el nombre por comas: el contrato se subió como `… (Beta 1.1) draft.docx`, sin coma.
- **Pendiente (Henry):** avisar a quien armó el zip que `Data Systems and Sources .xlsx` es de otro cliente (ClientTether, GoHighLevel, Zendesk), no de MIMP.
- **Siguiente (otra sesión, repo `BossTechnology/MetaMAP`, Opus):** orquestador de producto (MIMM-8): MIMM-4 (3 commits sin push y dónde vive el fuente del engine), MIMM-9 (contrato v1.0) y MIMM-11 (supabase-js con RLS o API delgada). Ningún agente antes de cerrar MIMM-4 y MIMM-5.

## Cliente MIMP: Producto e Implementación (11 dic, en producción)

- **Hecho:** grill con Henry y ADR 0005 (PR #56). Un cliente que usa productos de Boss tiene un proyecto de **Implementación** por producto en su empresa; el **Producto** (BZZ, MMAP) sigue en Boss, dueño de su repo. El código que pide el cliente va en una tarjeta del Producto y la Implementación la cita por su clave. Prefijo cliente+producto. Términos nuevos en `CONTEXT.md`.
- **Hecho (Henry, 11 dic):** empresa MIMP con "Bzzz MIMP" (`MIBZ`) y "MetaMAP MIMP" (`MIMM`), creadas desde la web. `MIBZ` nació con los campos cruzados (nombre "MIMP" en una empresa "Bzzz MIMP"); lo arregló la migración `20261211130000_mover_mibz_a_mimp.sql` (PR #57), aplicada por Henry. Verificado: MCP muestra `MIBZ` como "Bzzz MIMP" en MIMP y la empresa "Bzzz MIMP" ya no existe (0 filas).
- **Pendiente (Henry, web):** sumar a Henry, Federico, Diana y Amadeus como editores en MIBZ y MIMM; Diana y Amadeus como lectores en BZZ y MMAP si no están.
- **Siguiente (otra sesión):** (1) ~~Zerrano~~ decidido en la ADR 0006; (2) CI de Relevo: `db` y `e2e` chocan en el puerto 55322 si corren a la vez en el mismo runner (pasó en PR #56; se resolvió volviendo a correr `e2e`).

## MOTS pasa a Boss (11 dic, en producción)

- **Hecho:** migración `20261211120000_mover_mots_a_boss.sql`: pasa MOTS de Boss.Technology a Boss y borra Boss.Technology si queda vacía. Probada en local en 4 casos (caso real, sin MOTS, otra empresa, Boss.Technology con otro proyecto); `supabase test db` en verde.
- **Hecho (Henry, 11 dic):** PR #54 fusionado y migración aplicada en producción con `db push`. Verificado: el MCP muestra MOTS bajo Boss con sus 16 tareas, y la empresa Boss.Technology ya no existe (0 filas).

## Fuerza de Fuerza salió de Relevo (10 dic, en producción)

- **Hecho:** Henry aplicó en producción (`relevo-staging`, `gtyjlrdqafpbvnjnzjqp`) la migración `20261210120000_borrar_tbt_fuerza_de_fuerza.sql` (PR #46, `dda4f96`).
  - Antes se corrió el backup (run 48707185580).
  - Verificado: 0 proyectos TBT, 0 empresas Fuerza de Fuerza y 0 tareas `TBT-%`. El MCP ya no encuentra TBT.
  - La carpeta `attachments/080e5198-5517-406c-8b72-ccc25c41112f/` de Storage ya se borró.
- **Respaldo** fuera del repo:
  - `~/Documents/Relevo-respaldos/TBT-Fuerza-de-Fuerza-punto-de-partida-2026-12-10.md`
  - `~/Documents/Relevo-respaldos/TBT-adjuntos/`: 37 archivos verificados por md5, con su manifiesto.
- **Hecho (Henry, 10 dic):** `tbt.cafe` quitado de la GitHub App de Relevo. Ya no llegan eventos de Git de ese repo.

## Metodología de trabajo con orquestadores y ahorro de tokens (11 dic, pasos 1, 2a y 4 cerrados; paso 6 en curso en bzzz)

**Hecho (solo análisis, sin cambios en código ni en Relevo):**
- Mapa de Boss Technology. Producto base: BzzzBX (repo `bzzz`), una caja por cliente. Engines encima: BOB, Momentum, EyeSite activos; Metamap y Chass1s quietos; Flashboards, Sentient y Machina solo en la web. A medida: opsRUN y jobRUN (Pinch), Relevo (interno).
- Clientes: Pinch (OPR, JR), Zerrano (ZBX, ZES) y Febor (sin empresa en Relevo; su trabajo va dentro de BZZ y BOB). Fuerza de Fuerza (TBT) salió de Relevo el 10 dic (ADR 0004). ZBX se trabaja en el repo `bzzz`.
- Propuesta de metodología, sin firmar: orquestador de producto (único que manda agentes a su repo) y orquestador de cliente (cuida la entrega y pide por tarjeta de Relevo); arnés como reglas automáticas y no como otro agente (un worktree por tarea, carriles por carpeta con guard de CI, zonas compartidas con candado, cola de fusión, números reservados); agentes con una tarjeta, una rama y un PR.
- Piezas de Orca que encajan: workers de orquestación, mensajes entre agentes, automatizaciones (hoy ninguna creada) y bots (Pull request review, Unreviewed agent work, CI failures, Workspace cleanup). GitHub aparece sin conectar en los bots de Orca.
- Fugas de tokens vistas: plugins que no se usan cargados en cada sesión (ventas, legal, finanzas, marketing, Qt, Wix, SEO, Figma, Twilio con 188 herramientas), aviso largo del plugin de Vercel al iniciar, sesiones observadoras de claude-mem (sin medir), documentos enormes en Bzzz (`PROJECT_STATE.md` ~340 KB, `ESTADO.md` ~180 KB) y modelo caro en tareas de rutina.
- Sesiones del app de Claude en esta Mac, última semana: ~67 de relevo, ~30 de Bzzz, 12 de turnOS, 11 de Utilia y varias de opsRUN en worktrees sueltos.

**Plan de acción (un paso = una sesión nueva; no se empieza el siguiente sin cumplir el "Hecho cuando"):**

| Paso | Qué se hace | Dónde | Modelo | Hecho cuando |
|---|---|---|---|---|
| 1 | Reglas contra las fugas de tokens: plugins por proyecto, avisos de inicio solo donde aplican, tabla de modelo según la tarea, medir las sesiones observadoras de claude-mem | Configuración de Claude Code (global y por repo) | Sonnet | Una sesión nueva en `relevo` arranca sin plugins ajenos y Henry ve el antes y el después en tokens de arranque |
| 2a | Rescate: en los worktrees del app de Claude, solo cambios sin commit, ramas sin push y PRs abiertos. Cada cosa queda en commit o PR, o se descarta si Henry lo dice. Sin clasificar todas las sesiones | Mac, worktrees del app | Sonnet | No queda trabajo sin commit ni sin push en los worktrees del app y Henry decidió cada caso |
| 4 | `/grill-me` de la metodología (orquestador de producto y de cliente, arnés, carriles, zonas con candado, tope de frentes, qué fusiona el orquestador sin OK) y después `/to-spec`. Usa como ejemplos reales lo que salió del rescate 2a | Repo `relevo`, `docs/` | Opus | Hay una spec única firmada por Henry |
| 5 | CI en Hetzner: dos niveles, filtros por ruta, cancelar corridas viejas, cachés en el runner, runners idénticos | El repo que más minutos gasta | Sonnet | El CI rápido baja de 3 minutos y el pesado solo corre en PR listo |
| 3 | Inventario completo de las sesiones del app (últimas dos semanas) y migración: un workspace de Orca por tarea que sigue, con su rama, su tarjeta y una nota corta de relevo, ya con la estructura de la spec | Orca | Sonnet | Ninguna tarea viva depende de una sesión del app |
| 6 | Piloto de la spec en `bzzz` con Zerrano: mapa de carriles, guard de CI, reglas en `CLAUDE.md`, bots Pull request review y Unreviewed agent work | Repo `bzzz` | Opus para el guard, Sonnet para el resto | El guard se vio fallar una vez y dos agentes trabajaron en paralelo sin pisarse |
| 7 | Una semana de uso, ajustes a la spec y copia a opsRUN, BOb-engine, Bob-New, relevo y momentum (una sesión por repo) | Cada repo | Sonnet | Todos los repos activos tienen carriles, guard y reglas |

Orden acordado con Henry (10 dic): 1 → 2a → 4 → 5 → 3 → 6 → 7. El rescate va primero porque protege el trabajo; el inventario completo y la migración (3) van después de la spec para ordenar una sola vez. El 5 no depende de nada y puede ir en paralelo. El 6 necesita el 4.

**Lo que solo puede hacer Henry:** conectar GitHub en los bots de Orca; activar la cola de fusión y la protección de ramas en la organización; firmar la spec y los OK permanentes; contestar lo que está "sin confirmar"; decidir si BOb-engine sigue en GitHub CI.

**Sin confirmar por Henry:** si JR va en el repo `jobRUN`; si `CHS` es Chass1s; qué es `CredSys`; si Sentient, Machina y Flashboards existen como producto; si TBT y Momentum tienen repo; si se crea Febor como empresa en Relevo; si se agregan Zerrano y la relación dueña/clientes al glosario de `CONTEXT.md`.

**Bloqueado:** nada.

**Paso 1 hecho (10 dic, configuración de la Mac, fuera del repo):**
- Arranque de una sesión nueva en `relevo` (medido con `claude -p`, Sonnet): **77.567 → 44.839 tokens (−42 %)**.
- Plugins apagados en global (`~/.claude/settings.json`): los dos de Vercel, Figma, superpowers, Supabase, frontend-design, context7 y los 19 sincronizados de la cuenta (`<nombre>@synced`). Quedan encendidos claude-mem, mattpocock-skills, powerline y warp. Utilia y turnOS pueden encender los sincronizados con `"<nombre>@synced": true` en su `.claude/settings.json`.
- Conectores de claude.ai apagados en Claude Code (`disableClaudeAiConnectors: true`). Relevo quedó como MCP propio en global (`https://relevo-bosstechnology.vercel.app/api/mcp`). Proyectos personales: `"disableClaudeAiConnectors": false` en su `.claude/settings.local.json`.
- Twilio salió de global y quedó solo en `~/Projects/opsRUN` (local, las llaves no van al repo).
- Chrome ya no arranca por defecto (`claude --chrome` cuando haga falta).
- claude-mem: contexto de inicio recortado a 20 observaciones y 5 sesiones. Sus sesiones observadoras (Haiku) gastaron ~4,3 M de entrada y ~2 M de salida en 7 días, menos del 0,1 % de lo normal: no son una fuga. La fuga real son las sesiones largas: 16.500 M tokens de caché leídos en la misma semana.
- Tabla de modelo según la tarea y regla de "nada nuevo en global sin preguntar" en `~/.claude/CLAUDE.md`.
- Respaldos: `~/.claude/settings.json.bak-20261210-paso1`, `~/.claude.json.bak-20261210-paso1` y `-paso1b`, `~/.claude-mem/settings.json.bak-20261210-paso1`.

**Paso 1 cerrado:** Henry autorizó el MCP de Relevo (10 dic).

**Paso 2a hecho (10 dic, rescate de los worktrees del app de Claude, últimas dos semanas):**
- Alcance: 23 worktrees del registro del app (`~/Library/Application Support/Claude/git-worktrees.json`), los `agent-*` y otros que el registro no lista, y el checkout principal de Relevo. Los PRs se consultaron en vivo con `gh`.
- **A commit y PR (Henry decidió):** Relevo, commit `1eae27f` en `docs-estado-limpieza-3-dic` (HANDOFF, guía y paquete de ejemplos para Carlos, ESTADO); bzzz#605 (acta de entrega Febor v1.0, BZZ-27), bzzz#606 (análisis ZBX-3 y ZBX-22), bzzz#607 (banco del alta de opsrun en el CI y guía de staging, OPR-6); opsRUN#132 (arreglo de L8 en `alertas.spec.ts`, sin verificar con el e2e) y opsRUN#133 (arnés del e2e del modal y `launch.json`).
- **A rama de respaldo en bzzz:** `respaldo/pinch-b1-red-kafka-connect`, `respaldo/pinch-b2-lector-desplegable`, `respaldo/pinch-b3-llenador-mapeo-pinch`, `respaldo/pinch-b4-catalogo-nombres-intermedio` (trabajo único del 1 dic que main no tiene; la sesión de Pinch decide qué sirve) y `respaldo/estado-ycloud-pruebas-ciegas` (commit `3f1eefb`, ya superado por el ESTADO de main; la rama local se borró).
- **Descartado, con copia en `~/respaldo-rescate-2a-10dic/`:** los cambios de `alta-gmail-pin47` (ya estaban en main), `q.json` y `tmp-base.mjs` / `tmp-q.mjs`.
- **Quedó fuera a propósito:** bzzz#603 (Kardex `init: true`, con conflicto con main) lo lleva otra sesión; `gallant-shaw` (Bob-New) tiene una sesión viva con 1 archivo sin commit.
- **Worktrees viejos de oct y nov (fuera del rango, rescatados también el 10 dic):** a rama de respaldo, `respaldo/e-irene-negocio-nice-gagarin` y `respaldo/e-irene-negocio-ecstatic-torvalds` (E-Irene), `respaldo/tbt-informes-admiring-tereshkova` (tbt.cafe), `respaldo/jr-6-borradores`, `respaldo/pin14-borrador`, `respaldo/pin49-paso-ci` (bzzz; el paso de CI de PIN-49 no está en main y queda para decidir si va en PR) y `respaldo/febor-main-tmp-ycloud` (merge `88d79a7` del 9 oct; rama local borrada). A copia local en `~/respaldo-rescate-2a-10dic/viejos/` y descartados: el borrador de tarjetas BOB-13 y BOB-6, `launch.json` de turnOS, la nota de T-183 (ya en main), los dos `config.toml` de BOb-engine y el `AGENTS.md` de bob-web.
- **PRs abiertos que siguen sin worktree en el app:** bzzz#602 (limpio, espera el OK de Henry) y #566 (viejo, ver si sigue vigente), opsRUN#130 (SMS, CI no verde), relevo#39, y los de E-Irene, utilia y dependabot.
- Fallo propio, sin daño: un archivo temporal quedó un momento en el worktree de esta sesión y se movió antes de cualquier cambio.

**Paso 2a cerrado:** en las dos últimas semanas no queda trabajo sin commit ni sin push en los worktrees del app, salvo bzzz#603 y `gallant-shaw`, que son de sesiones vivas.

**Paso 4 hecho (10 dic): spec escrita, falta firmarla.**
- Archivo: `docs/diseno/spec-metodologia-orquestadores.md` (commits `d0d5da2` y `8b2bfa9`). Salió de un `/grill-me` de 4 rondas y una revisión externa.
- Lo acordado:
  - Orquestador de producto y orquestador de cliente.
  - Una tarjeta, una rama y un PR por agente.
  - Tope de 3 agentes por repo y 2 frentes por cliente.
  - Fusión sin OK con la receta del `ok_permanente_bob`.
  - Exclusiones de fusión: producción, cajas, firmas, `release/*`, migraciones, auth, RLS, permisos, secretos, el guard y las listas de exclusión.
  - Fragmentos de changelog `changelog.d/<tarjeta>.md`, con `ESTADO.md` escrito solo por el orquestador; esto solo en `bzzz` hasta que pase el piloto.
  - Modo urgente que activa solo Henry y caduca solo.
  - Tabla de reglas automáticas y de convención, con quién revisa cada una.
- Piloto en `bzzz`, que pasa si cumple estos cinco criterios contra la línea base de noviembre:
  - menos choques con main;
  - el guard visto fallar una vez;
  - dos agentes en paralelo sin pisarse;
  - como mucho un falso positivo por semana;
  - menos tokens por semana.
- Datos de `bzzz` (main, nov, 328 commits): 84 % tocó `ESTADO.md` o `CHANGELOG.md`. Sin esos dos archivos y dejando pasar `docs/`, `evidence/` y `pruebas/`, el 27 % cruza dos o más carpetas, sobre todo de infraestructura (`.github`, `scripts`, `config`, `compose`).
- Anexo: JR va en el repo de opsRUN. CHS es Chass1s (`BossTechnology/CHS`). CredSys es StartupBoss. TBT tiene `hdgarzon/tbt` y `hdgarzon/tbt.cafe`. Momentum tiene `BossTechnology/momentum`. Siguen abiertos: Sentient, Machina, Flashboards, Febor como empresa, y Zerrano en el glosario.

**Paso 4 cerrado (10 dic):**
- Henry firmó la spec. La firma de Federico está pendiente y, por decisión de Henry, no bloquea.
- Se escribió la ADR 0003 (roles y fusión sin OK) y se agregaron los términos a `CONTEXT.md`. Todo va en relevo#40.
- Forma del guard: carriles por carpeta, con un carril de infraestructura (`.github`, `scripts`, `config`, `compose`). Con ese carril, el cruce en noviembre baja a 18,6 % (61 de 328). No se creó tarjeta porque no hay proyecto de Relevo dentro de Relevo; las tarjetas de la metodología van al proyecto del repo afectado.

**Paso 6, pieza 1 hecha (10 dic):** Henry aceptó las líneas base de noviembre en `bzzz` (BZZ-29), medidas como tasa: 7,2 % de choques por PR sin ESTADO.md ni CHANGELOG.md (23 de 318) y 19,6 M de tokens por PR fusionado. Con esos dos archivos, los choques suben a 153 de 318; 130 fueron solo en ellos. Henry cambió el orden: primero va sola la pieza de fragmentos y `ESTADO.md`, durante una semana. Al rebasar, cada agente anota en su tarjeta si hubo conflicto. Todo quedó en la spec.

**Paso 6, tarjetas creadas (11 dic):** una por pieza en BZZ.
- BZZ-30, pieza 2: fragmentos `changelog.d/<tarjeta>.md`, `ESTADO.md` escrito solo por el orquestador y nota de rebase en la tarjeta. Va sola, durante una semana. El método de medida está en la tarjeta.
- BZZ-31, pieza 3: decisión de Henry sobre los carriles y el guard, con la medida de BZZ-30.
- BZZ-32, pieza 4: exclusiones de fusión en el `CLAUDE.md` de `bzzz`. Necesitan el OK de Henry y no entran mientras corre la semana de BZZ-30.
- BZZ-33, pieza 5: `harness-audit` / `prompt-audit`. La pasada "antes" es solo un informe y se puede hacer ya. Los cambios esperan a que termine la semana de BZZ-30.

**Juntar por lotes (11 dic):** Henry aprobó que los fragmentos se junten por lotes y no en cada fusión. En `bzzz` lo hace `scripts/juntar-changelog.sh`. Quedó en la spec y en `CONTEXT.md` (relevo#43, fusionado en `0549561`).

**Semana de medida en curso (11 al 18 dic):** bzzz#608 (pieza 2) se fusionó el 11 dic a las 01:12 UTC (merge `41617b5`, head `f0a36fe`, CI en verde, APTO independiente sobre ese commit). La fecha y el método de medida están en BZZ-30. Mientras corre no entran carriles, guard, exclusiones de fusión (BZZ-32) ni cambios de la auditoría (BZZ-33).

**Corrección de la pieza 2 (11 dic):** la pasada "antes" de BZZ-33 encontró que el `~/.claude/CLAUDE.md` global y el hook `vigia-sesion.py` seguían mandando a los agentes a actualizar `ESTADO.md` al cerrar. Eso ensuciaba la semana de medida. Henry autorizó agregar una excepción en los dos: si el `CLAUDE.md` del repo dice que `ESTADO.md` lo escribe solo el orquestador, el agente no lo toca ni corre `/handoff`, y deja el relevo como respuesta en su tarjeta. Se probó con transcripts falsos en los dos umbrales del hook. Respaldos: `~/.claude/CLAUDE.md.bak-20261210-2139-bzz30` y `~/.claude/hooks/vigia-sesion.py.bak-20261210-2139-bzz30`. Falta, en un PR chico de la sesión de `bzzz`: `CLAUDE.md:148` y `ESTADO.md:3`, que dicen lo mismo. Es una corrección de la pieza 2, no un cambio de la auditoría.

**Fallo intermitente en main (BZZ-34):** después de la fusión, el job `mongodb-copia` falló una vez porque perdió la primera escritura después del corte. Al volver a correrlo pasó sin cambios de código. No se toca hasta que cierre la semana, salvo que vuelva a fallar o bloquee trabajo. Si vuelve a fallar, se anotan la corrida y el commit en BZZ-34.

**Bloqueado:** nada.

**Arnés automático (11 dic, sesión de diseño): ADR 0007 propuesta, enmienda a la spec pendiente de firma.**
- **Hecho:**
  - Se comprobó en la CLI de Orca, solo con la ayuda y sin abrir agentes, que `orca orchestration worker-start --worktree new-child` abre y supervisa un agente con su prompt.
  - Se revisaron los bots: Pull request review y Unreviewed agent work leen los repos. La automatización diaria de Unreviewed agent work sigue apagada.
  - Henry acordó: un script sin IA en `relevo/scripts/arnes/`; lote firmado en Relevo, de un solo uso y que caduca a las 24 h; lectura por MCP con OAuth propio; tope de 3 por repo (2 en `bzzz`) aplicado por el script; asignación como respuesta en la tarjeta (el campo "asignado" no existe); cierre sin `--force`; bots como piezas del piloto después del 18 dic.
  - Quedó escrito en la ADR 0007, la enmienda a la spec, `CONTEXT.md` (Arnés, Lote, Asignación) y `CHANGELOG.md`, en la rama `docs-adr-arnes-automatico`.
- **Pendiente:**
  - Firma de Henry de la enmienda.
  - Confirmar en qué repos está instalada la app de GitHub de Orca, con `orca bot connectors` en el chat de un bot.
  - Construcción, en otra sesión con `/to-spec` → `/to-tickets`: el script, el cliente OAuth, la herramienta MCP del lote estructurado y la migración que ata el evento `marca` a la respuesta.
- **Siguiente paso:** firmar la enmienda y abrir la sesión de `/to-spec` del arnés. El arnés entra a `bzzz` después del 18 dic y de la decisión de BZZ-31.

**Arnés automático (11 dic, sesión de spec): spec de construcción firmada.**
- **Hecho:**
  - PR #62 (ADR 0007) fusionado; la enmienda sigue sin firma.
  - Spec en `docs/diseno/spec-arnes.md`, rama `docs-spec-arnes`: migración (`task_events.reply_id`), bloques `arnes-lote v1` / `arnes-urgente v1` en YAML, herramienta `ver_lote`, cliente OAuth con tokens en el llavero de macOS, comandos `entrar`, `salir`, `abrir [--en-seco]` y `cerrar`.
  - Henry decidió: falla a mitad del lote deja los abiertos y anota «lote parcial»; el tope cuenta tarjetas con asignación viva del arnés (no todas las `en_proceso`); el agente enlaza su PR con `orca reference add`; herramienta nueva `ver_lote` (no JSON en `ver_tarea`); apertura en dos pasos (`worktree create --branch --parent-worktree` y luego `worker-start`), porque `worker-start` no fija la rama. Esto último precisa la ADR 0007.
- **Hecho (Henry, 11 dic):** firmó la enmienda de la ADR 0007 y la spec del arnés (PR #63 fusionado; firma registrada en los documentos).
- **Pendiente:** confirmar la app de GitHub de Orca (sigue de antes).
- **Siguiente paso:** `/to-tickets` sobre `docs/diseno/spec-arnes.md`, en una sesión nueva con Sonnet. Orden: migración → bloques y `ver_lote` → cliente OAuth → script. La prueba manual (en seco y un lote real en `relevo`) la corre Henry.

**Arnés automático (11 dic, sesión de tickets): spec partida en tickets.**
- **Hecho:** seis tickets en `docs/tickets/arnes/` (rama `docs-tickets-arnes`), en el orden de la spec: 01 migración `reply_id` (pgTAP en rojo primero); 02 módulo de bloques `arnes-*` y `ver_lote` con e2e; 03 cliente OAuth (entrar/salir, llavero, refresco); 04 núcleo con puertos y dobles, `abrir [--en-seco]` y configuración por repo con `bzzz` deshabilitado; 05 `cerrar`; 06 adaptadores reales de Orca y Relevo y cableado de la CLI. Más `00-solo-henry.md`: H1 migración en producción, H2 prueba manual (en seco y un lote real en `relevo`), H3 PR que habilita `bzzz`.
- **Decisión de la sesión:** el ticket 4 de la lista pedida se partió en 04, 05 y 06 para que cada uno quepa en una sesión de `/implement`. Si Henry prefiere uno solo, se fusionan sin cambiar el contenido. Dependencias: 01 → 02 → 04 → 05; 03 independiente; 06 espera 03, 04 y 05.
- **Pendiente:**
  - Henry revisa los tickets (granularidad y dependencias).
  - 04 necesita el uuid de Henry en Relevo para la lista de firmantes; si no sale sin tocar datos reales, se lo pide a Henry.
  - Fusionar 02 solo después de H1 (si no, `ver_lote` falla en producción al leer `reply_id`).
  - Confirmar la app de GitHub de Orca (sigue de antes).
- **Siguiente paso:** `/implement` del ticket 01 (`docs/tickets/arnes/01-migracion-reply-id.md`), en una sesión nueva con Sonnet.

**Siguiente paso:** el 18 dic se miden las dos tasas de BZZ-30 contra la línea base y se abre la decisión de BZZ-31. Mientras tanto se pueden adelantar, cada uno en su sesión, el paso 5 (CI en Hetzner), el paso 3 (inventario y migración a Orca) y el informe "antes" de BZZ-33.

**Ajustes del 10 dic tras el post "Unhobbling agent harnesses" (Anthropic, 8 dic):**
- Delegar no es obligatorio.
- El orquestador de cliente es opcional, y el piloto mide si hace falta.
- Se hace una auditoría de `CLAUDE.md` antes y después del piloto.

**Pasos 5 y 3 (11 dic):**
- Paso 5, CI de opsRUN. Se eligió opsRUN porque gasta más por corrida (12,5 min de mediana en push a main) y no toca la medida de BZZ-30. El PR es opsRUN#134: CI en dos niveles, filtros por ruta, caché de Playwright y `scripts/runner/provisionar.sh`.
  - La máquina nueva de Hetzner (`agentes-dev`, `5.222.105.2`) tiene 2 runners (antes había 4), y la cola subió la mediana a 34,7 min en PR. `provisionar.sh --aplicar` ya corrió: el timer semanal de limpieza de Docker está activo.
  - Bloqueado: los runners `agentes-dev-2-3` y `-2-4` necesitan un token de registro de un administrador del repo; `hdgarzon` solo tiene push. Con el token: `ssh agentes-dev "sudo OPSRUN_RUNNERS=4 OPSRUN_RUNNER_PREFIJO=agentes-dev-2 OPSRUN_RUNNER_TOKEN=<token> /tmp/provisionar.sh --aplicar"`. Después se completa la tabla antes/después en #134.
- Paso 3, rescate y migración a Orca: el trabajo está hecho; solo faltan decisiones de Henry. Se hizo con workers de Orca, uno por repo.
  - Rescate. Copias locales en `~/respaldo-rescate-3-11dic/`. Lo comercial de bzzz y los briefs de Utilia (traen datos personales y cifras) se quedan solo ahí.
    - turnOS#221: `docs/negocio/`.
    - bzzz#610: las 2 inspecciones de seguridad, con BZZ-36. Ya existía y no se sabe qué sesión lo abrió.
    - landing#2: `ESTADO.md`. Apunta a `claude/determined-pascal-x6yjw8` y el archivo mismo dice que no se suba; se recomienda cerrarlo.
    - Utilia: rama lista en `~/orca/workspaces/Utilia/rescate-paso3-utilia`, sin commit porque Claude Code niega `git add`. El comando para Henry está en el reporte del worker; el cuerpo del PR, en `PR-BODY-rescate.md`.
  - Migración. Cada tarea viva tiene su workspace de Orca y su tarjeta:
    - bzzz #605 (BZZ-27, con un check en FAILURE), #606 (ZBX-3) y #603 (ZBX-25);
    - Bob-New #90 (BOB-23);
    - opsRUN OPR-21 (el commit `cc732b8`, solo ESTADO.md, está sin push: Henry decide si va a PR);
    - la maqueta del modal, opsRUN#133 (OPR-63, workspace `arnes-e2e-modal-y-launch`).
  - Los worktrees viejos del app (`lucid-boyd`, `maven-por-digest`, `unruffled-blackburn`, `gallant-shaw`, `upbeat-elbakyan` y `modal-requests-maqueta`) ya no sostienen trabajo. No se borró ninguno.
  - Bloqueo de permisos: Claude Code niega `git add` en Utilia y opsRUN incluso dentro del workspace del worker; en turnOS, landing y relevo sí deja. No es por la carpeta. Hay que revisar la regla de permisos en otra sesión. Causa encontrada el 11 dic: ver «Permisos de `git add`».

**Cierre del 11 dic (madrugada):**
- Paso 5: los runners `agentes-dev-2-3` y `-2-4` quedaron registrados con el token de administrador; `provisionar.sh` verifica sin nada pendiente. Falta medir el antes y el después en opsRUN#134 con 4 runners y decidir si cumple el "Hecho cuando".
- Paso 3: se fusionaron turnOS#221, bzzz#610 (BZZ-36) y utilia#90. La vista previa de Vercel de utilia#90 falló porque pedía una invitación al equipo; hay que revisar si el despliegue de main de Utilia también quedó bloqueado. landing#2 se cerró. El relevo de `cc732b8` (Assign trabado) se copió como respuesta en OPR-21 y el commit queda sin push. bzzz#605 se fusionó (`5340e49`).
- BZZ-34: segundo fallo intermitente de `mongodb-copia` (en #605); pasó al volver a correrlo. Está anotado en la tarjeta.
- ~~Pendiente: averiguar por qué Claude Code niega `git add` en los workspaces de Utilia y opsRUN, incluso con aprobación.~~ Resuelto abajo.

**Permisos de `git add` (11 dic):**
- Causa: la regla `deny` `Bash(git add .*)` no era del repo. Estaba en el global y en los `.claude/settings.json` de relevo, Utilia y turnOS. El `*` acepta texto pegado al punto, así que bloqueaba cualquier `git add` cuya primera ruta empezara con punto (`.claude/`, `.github/`, `.gitignore`). Como es `deny`, no pregunta, y ni la aprobación de Henry la destrababa. Si el `git commit` iba encadenado al `git add`, caía también. Utilia (`.claude/agents/contadora.md`) y opsRUN (`.github/workflows/ci.yml`) tocaban rutas con punto; turnOS y landing no. Las transcripciones de los workers lo confirman.
- Arreglo: se cambió por `git add .`, `git add . *`, `git add ./`, `git add --all*` y `git add -u*` (`-A*` sigue igual).
  - Global aplicado. Respaldo en el scratchpad de la sesión: `settings.global.bak.json`.
  - PRs para que los fusione Henry (tocan permisos): relevo#52, utilia#91 y TurnOS#222. opsRUN y landing no tienen settings versionados: con el global les basta.
  - Probado en relevo: `git add .claude/settings.json` pasa; `git add .` y `git add -A` siguen rechazados.
- Siguiente: fusionar los tres PRs. Hasta entonces, en Utilia y turnOS la regla vieja sigue en main. Después se pueden reintentar los commits trabados (`.claude/launch.json` en relevo; `ci.yml` de opsRUN `paso-5-ci-dos-niveles` si sigue pendiente).
- Aparte, sin tocar: el `autoMode` del global trae el entorno de tbt.cafe («el único repo de confianza es hdgarzon/tbt.cafe»). Conviene moverlo a ese repo en otra tarea.

**Paso 5, cierre (11 dic):**
- opsRUN#134 (CI en dos niveles) fusionado con squash en `main` (`362e818`, head `beb0c75`, con `--match-head-commit` y el OK de Henry).
- Resultado contra el «Hecho cuando» («El CI rápido baja de 3 minutos y el pesado solo corre en PR listo»):
  - Rápido: 87 s en 3 corridas limpias (antes, mediana 34,7 min en PR). Se cumple.
  - Pesado solo en PR listo: en borrador sus jobs salen `skipped`. Se cumple.
  - Pesado, con la cola vacía y sin otra sesión: 2 de 2 en verde (1541 s y 1372 s de pared; el grupo b es la ruta crítica, ~1260 s). Con carga encima, 3 de 3 en rojo (1451, 1296 y 1429 s).
- Flakiness, sin defecto atribuible a #134 (detalle en el comentario del PR):
  - `etapas.spec.ts` E1/E6 (línea 492) es una carrera de la prueba: el ciclo de fondo adelanta el cursor de `/api/tablero/cambios` entre dos lecturas.
  - E2 (línea 170): en el reintento, la aserción de la línea 179 va antes del guard `limpiada()`, así que si un intento ya hizo Clear alert el reintento no puede pasar. No se vio el error del primer intento: Playwright solo guarda trace en reintentos.
  - Sigue sin explicar el rojo de main en #135 (C1/C7 y F2/F3). Cada job parte de una base nueva, así que no es estado heredado de otra corrida.
  - Corrida con `retries: 0` y `trace: 'retain-on-failure'` (opsRUN#136, con OK de Henry; cerrado sin fusionar y rama borrada, 11 dic). Corrida 48821813658:
    - Intento 1, rojo: falló solo un test de Vitest, no de Playwright. Es `src/lib/sesion/limite.test.ts:72` (prueba B2 de seguridad). Superó los 5 s por omisión (6,2 s con 4 workers). En local el archivo entero corre en 1,7 s. Ese fallo cortó el grupo a antes de Playwright.
    - Intento 2, verde, 9 de 9: los grupos a, b, c y d pasaron sin reintentos. E2 (línea 170) y E1/E6 (línea 492) no fallaron en ninguno de los dos intentos.
    - Lo que queda sin saber: el rojo de main en #135 (C1/C7 y F2/F3) sigue sin explicación, y dos corridas limpias no descartan que E2 y E1/E6 sean intermitentes.
  - opsRUN#137 (fusionado por Henry el 11 dic, `a2bbe97`): timeout propio de 20 s solo para la prueba B2, sin tocar la aserción ni el `testTimeout` global. Su CI no corrió Playwright (filtros por ruta); sí corrió Vitest completo, en verde. Habrá que mirar las próximas corridas de `main` para ver si el rojo por timeout desaparece.
- Servidor: la actualización diaria (`unattended-upgrade` con `needrestart`) paró los runners 2-1, 2-2 y 2-4 a las 06:27Z. Con OK de Henry se agregó `/etc/needrestart/conf.d/50-opsrun-runners.conf` en `agentes-dev` (excluye runners, Docker y containerd; revertir = borrarlo). **Sigue sin probar.** Revisión del 11 dic a las 23:20Z (reloj del servidor): `apt-daily-upgrade.timer` todavía no ha corrido con el archivo puesto (LAST 11 dic 06:27:44Z, NEXT 12 dic 06:50:15Z). Que `journalctl` no muestre «Stopping actions.runner» desde las 06:45Z del 12 dic no es una prueba mientras el timer no haya corrido. Los 4 runners están `active (running)`. La búsqueda necesita `sudo journalctl`: sin sudo, `dev` no ve el journal del sistema y no sale nada, ni siquiera el paro de las 06:27Z. Con sudo, ese paro sí aparece, así que la búsqueda funciona. Pendiente: repetir la búsqueda después de las 06:50Z del 12 dic (`sudo journalctl --since "2026-12-12 06:45 UTC" | grep "Stopping actions.runner"`).
- Propuesta sin aplicar: pasar el job final «Playwright y pool contra Postgres» a `ubuntu-latest`. Es una compuerta de ~15 s, sin Postgres; con la cola vacía no cambia nada, pero con los 4 runners ocupados evita una espera de 7 a 30 min. Cuesta ~15 s de minutos de GitHub por corrida pesada. Va en otro PR, con OK de Henry.
- La primera corrida pesada de `main` con el CI nuevo es la 48807081570 (push de la fusión): salió en verde, 9 de 9 jobs.
- relevo#60 (este cierre en ESTADO) se fusionó el 11 dic.
- opsRUN#138 (fusionado por Henry el 11 dic, `be1c04f`, con su OK): la compuerta «Playwright y pool contra Postgres» (`e2e`) va en `ubuntu-latest` fijo; el nombre del check no cambia y el runbook de CI lo dice. Comprobado en la corrida 48844853418: corrió en un runner de GitHub en los dos intentos, con 2 s de cola y 7 s y 13 s de duración. No se probó con los 4 runners de agentes-dev ocupados, que era el caso que justificaba el cambio.
  - Esa corrida salió roja en el intento 1 y verde en el intento 2 (9 de 9). Fallaron dos tests de Vitest del grupo a, no el cambio del workflow: `src/lib/analisis-ia/listas-de-codigo.test.ts` (G57) superó los 5 s por omisión (5,9 s) y `src/app/_ventana/campo-ia.test.tsx` (`AvisoVariosJobs`, OPR-36 §10.3) falló una aserción. Junto con B2, son tres tests de Vitest del grupo a que fallan bajo carga con `--maxWorkers=4`. Sin arreglo: si se repiten, conviene un PR de timeouts, con OK de Henry si toca un test de seguridad.
- Sin OK pendientes del paso 5. Falta solo comprobar needrestart después de las 06:50Z del 12 dic.

**Paso 3, cierre (11 dic):**
- El worker borró los workspaces de bzzz #605, #606 y #603, de Bob-New #90 y de la maqueta del modal (opsRUN#133), y borró también sus ramas. Descartó `cc732b8` (el relevo del Assign trabado quedó como respuesta en OPR-21) por orden de Henry.
- Despliegue de Utilia (repo `hdgarzon/utilia`), revisado el 11 dic, solo lectura: los despliegues a Producción de utilia#90 (`cb73bfd`, 04:33Z) y utilia#91 (`83eee89`, 04:58Z) fallaron con «Deployment was blocked: Git author hdgarzon must have access to the project on Vercel». El último despliegue bueno es del 9 dic (`0314633`) y Producción sigue en esa versión; a las 23:20Z no hay despliegues nuevos. Impacto nulo hoy: #90 y #91 solo tocan `.claude/`, `ESTADO.md` y `CHANGELOG.md`, pero el próximo cambio de código tampoco se desplegaría. Pendiente de Henry, en la web de Vercel: dar acceso a `hdgarzon` en el equipo del proyecto y hacer Redeploy de `main`.
- Sin revisar: el estado de landing#2, turnOS#221 y bzzz#610 (según este archivo, cerrado y fusionados) y las ramas viejas de bzzz y Bob-New.
- Los commits que trababa `git add` con punto (`.claude/launch.json` en relevo, `ci.yml` de opsRUN) se pueden reintentar: el arreglo de permisos está fusionado (relevo#52, utilia#91 y turnOS#222).

**Bots de Orca (11 dic):** los dos, «Pull request review» y «Unreviewed agent work», tienen GitHub enlazado. Falta probar «Pull request review» con un PR real de bzzz y confirmar a qué repos tiene acceso.

**Protección de ramas en `bzzz`:** opción (b), sin protección durante el piloto. Hay dos motivos: la organización está en el plan gratuito, donde un repo privado no admite protección de ramas ni rulesets, y el token de `gh` no tiene admin.

## Avance de BOb y opsRUN (10 dic, solo lectura)
Fuentes: tablero BOB y OPR, los ESTADO de Relevo y Bzzz, y los PRs de BOb-engine, Bob-New, opsRUN y Bzzz. No se comprobó nada en pinch-01 ni en Febor. BOB-17 y BOB-11 ya están terminadas.

**BOb en Febor: ≈ 55 %.** Cada slice pesa según su tamaño en BOB-7 (el 2 y el 9 son los más grandes). Con el código fusionado (Slices 0 a 7; el 4b y el 8 en spec; el 9 sin empezar) se llega a ≈ 63 %. En Febor corre menos: falta la web nueva y la data real cubre del 15 al 20 % de lo que BOb puede mostrar. Por tarjetas sería 16/22, pero son casi todas decisiones.
- Ya funciona: el feeder con BOb-engine `7195f91` (#91 a #99, recarga desde el 8 oct, 56/56); las llamadas contestadas y abandonadas del PBX por canal y hora; `ycloud-atencion-febor` declarado.
- Código: fusionar BOb-engine #105, luego #104 y luego #103 (antes, confirmar que el hallazgo alto del #103 se cerró). El 4b y el 8 están en spec y el 9 no ha empezado. Carlos construye los 5 módulos de IA. Faltan la ADR 0008 y la enmienda de la ADR 0003.
- Despliegue (Henry): la web de main (Bob-New #85 a #87 y #89) con `preparar-cola-febor.sh`, `aplicar-cola-febor.sh` y `entregar-bob.sh web`. Rehacer el paquete de la ventana. Subir el Bzzz de Febor a `bd3d899` o posterior.
- Decisiones (Henry): los agentes de Febor, la sonda `uptime_probe`, el umbral de inactividad y BOB-15 (E.164). Federico: BOB-6 (contrato 0.6), la regla MECA (F-62) y BOB-18.
- QA: la columna IA en pantalla está sin verificar.
- Bloqueos: el 0.6 y MECA esperan a Federico. Para encender la IA faltan la Ley 1581 y la cuenta de Claude del cliente.
- Próximos 3: desplegar la web y cerrar BOB-20 (vencía el 2 dic). Fusionar #105, #104 y #103. Escribir la ADR 0008 y la enmienda de la 0003 (con `/abogado-del-diablo`) y enviar el paquete a Carlos.

**opsRUN beta v1.1 para Pinch: ≈ 60 %** (los 4 conectores, ≈ 53 %). Pesos: la app P1 a P4 (40 % × 90 %), los conectores (40 % × 53 %), P5 Rosie y medición de IA (10 % × 20 %) y P6 aceptación y salida a producción (10 % × 10 %). Por tarjetas: 19/47 de la beta, sin V1.5 ni V2.
- Conectores: base de datos 85 %; IA 60 % (H-4 en bzzz#604); correo 45 % (Gmail decidido, la vuelta sin fusionar); SMS 20–25 % (Twilio, opsRUN#130).
- Ya funciona en pinch-01: el tablero, las acciones de P2 a P4, Audit, las alertas, una sola entrada por la puerta (OPR-21, `5f97257`), 41 mil jobs reales que se recargan cada 60 s y la entrada de correo.
- Código: el adaptador de Gmail que responde en el mismo hilo y el traductor `send_email`; `twilio` y `twilio-entrantes` y la lectura de entrantes (#130); H-4 (#604); el L10c rojo (la sesión lo dejó en el PR #131).
- Despliegue (Henry): el perfil `ia` con la prueba C11, y main en pinch-01.
- Firmas y decisiones: Henry (D86, OPR-62 y la respuesta a Diana en OPR-5); Federico (OPR-2, OPR-3 y OPR-42); Fernando (OPR-4).
- Externos: OPR-11, la llave de Anthropic (llegaba el 10 dic); Pinch TI (`gmail.send` y el send-as en OPR-14; el 10DLC en OPR-13); Renzo (OPR-7 a OPR-9); Finance (OPR-10).
- QA: Tailscale y la atestación de `opsrun-produccion`; E2E-1 a E2E-12 (OPR-40); los 20 417 `no_se_pudo_leer` y el OOM.
- Bloqueos: el Assign trabado en modo puerta (falta un HAR con el clic); el 10DLC; la firma de D86 y la llave.
- Próximos 3: el HAR del Assign, que sirve también para la carga de 41 s. Para la IA: D86, la llave, fusionar #604 y desplegar el perfil `ia`. Pedirle a Renzo `gmail.send` y el send-as y arrancar el 10DLC.


## Entrega de opsRUN a Pinch: los 4 conectores de punta a punta en pinch-01 (9 dic, solo lectura)
Base: opsRUN `origin/main` `5f97257` (ya incluye #129), Bzzz `origin/main` `ed8f2d8` (ya incluye #597), tablero OPR y JR leído el 9 dic. Lo que corre en pinch-01 sale del ESTADO de Bzzz (3, 4 y 7 dic): **sin comprobar hoy en la caja**. pinch-01 corre opsRUN `e17f489` (7 dic), 19 commits detrás de main.

**Cómo se mide el %.** Cada conector tiene cinco tramos: código en main, desplegado en pinch-01, configuración y llaves en la caja, trámite externo y prueba de punta a punta con datos reales. El % pesa lo que ya cumple cada tramo.

| Conector | % | Ya funciona | Lo que falta (dueño) |
|---|---|---|---|
| 4. Base de datos (Mongo de Pinch → ClickHouse → `bzzz-vecinos` → tablero) | **85 %** | 41 065 jobs en `vecinos_opsrun.v1_jobs`; el llenador corre cada 60 s; el tablero dice «Live» desde el 4 dic (bzzz#588, 3000 filas/min) | QA por Tailscale y D.6 formal (Henry). 20 417 `no_se_pudo_leer`, el OOM de conciliar con 384m y la línea duplicada en `compose/.env` (agente propone, Henry aplica). La atestación de `opsrun-produccion`, porque verify sale NO conforme (Henry). Pedir los lotes en opsRUN en vez de una llamada por request (agente). La escritura de vuelta a Mongo (PIN-61, JR-39) no existe y **no** entra en este %. |
| 1. Correo de ida y vuelta | **45 %** (la ida, 100 %; la vuelta, ~10 %) | Entrada: Gmail → BzzzBX → requests (OPR-15, sondeo #109, D85, correos en claro en el tablero) | **Decisión (Henry):** OPR-16 y OPR-14 dicen que el envío sale por Gmail send-as, que Henry aplazó el 2 dic, y el único adaptador que existe es el de **SendGrid** (PIN-62). **Código (agente, Bzzz):** el plano de acciones no corre como servicio (sin imagen ni compose); el puente tiene `TRADUCTORES = {}`; falta el lector de Postgres con `bzzz_acciones_opsrun`, falta dónde publicar las filas para `bzzz-vecinos` (pregunta para Henry), falta `retirada()`, y la aprobación humana del «Send» (P8/P9 de DN-8) no consta. **Llaves y trámite (Pinch TI, por Henry):** la cuenta de SendGrid con el remitente verificado (JR-66, JR-27/28) o el send-as de Gmail (OPR-14). **Encender (Henry):** `BZZZBX_INSTRUCCIONES=encendidas` y `BZZZBX_INSTRUCCIONES_TIPOS=send_email` en opsRUN, y el interruptor `opsrun` del plano. |
| 2. Sugerencias de IA | **60 %** | opsRUN: OPR-36/37 en main, con su falso y el lado real (`real/ia.ts`). Bzzz: #597 fusionado (`ia-opsrun`, `salida-ia`, `bzzz_ia`), apagado | La firma de D86 y la frase para clientes (Henry). La llave del modelo, ZDR y la confirmación del modelo (OPR-11: Federico y Renzo). H-4: LOGIN y clave de `bzzz_writeback_opsrun` y su guion (agente en Bzzz; la clave la pone Henry). Desplegar el perfil `ia` según `docs/OPERACION_ia_opsrun.md` §5 y la prueba C11 del proxy (Henry). La prueba de la tarjeta, «una llamada de IA de prueba por BzzzBX» (Henry). |
| 3. SMS de ida y vuelta | **20 %** | opsRUN: OPR-17 construido sobre el falso (`20261230120000_textos_cleaner`, Ask cleaner, STOP), detrás de `BZZZBX_TEXTOS`. Bzzz: el adaptador de Twilio, probado solo con simulador | **El proveedor está en duda** (OPR-5: Twilio firmado el 29 nov; Federico dijo TrueDialog el 8 dic; Diana preguntó el 9 dic): Henry y Federico. **Trámite (Pinch TI):** 10DLC y STOP/HELP (OPR-13), el StatusCallback y el reenvío de entrantes (JR-65). **Código (agente):** el alta de la fuente `twilio` (JR-23) y de `twilio-entrantes` (JR-24, borrador, espera H-18), el traductor `send_text` en el puente y la lectura real de textos entrantes en opsRUN (`lectura-real.ts` solo trae correo entrante). Con TrueDialog, el adaptador y la fuente se escriben de cero. |

**Decisiones de Henry (9 dic, tarde):** el proveedor de SMS es **Twilio** (falta contestarle a Diana en OPR-5). El correo sale por **Gmail** (send-as del buzón compartido) y no por SendGrid. Las llaves de Anthropic llegan el 10 dic.
- Para Gmail falta: añadir el alcance `gmail.send` al cliente OAuth (hoy es `gmail.readonly`), que el dueño del buzón vuelva a autorizar, y el alias send-as. Además hay que escribir un **adaptador de Gmail** en el plano: no existe (PIN-62 lo dejó fuera) y tiene que responder en el mismo hilo (`threadId`, `In-Reply-To`, `References`). También hay que abrirle a `api.gmail.com` la salida de la caja.
- Para Twilio, con el 10DLC aprobado falta: el SID y el token (o una API key) en la caja; el número o el Messaging Service dentro de la campaña 10DLC; el StatusCallback y la URL de entrantes apuntando a la caja; y STOP/HELP. A eso se suma el código: el alta de `twilio` y de `twilio-entrantes`, el traductor `send_text` y la lectura real de entrantes en opsRUN.

- Henry (9 dic, tarde) confirma **Gmail y no SendGrid**: quiere que los correos queden en la carpeta Enviados del buzón compartido. Le pide a Renzo `gmail.send` y el send-as. Publicado en OPR-5 que sigue Twilio.

**Orden propuesto (lo más largo primero, y en paralelo lo que ya casi está):**
1. **Hoy, Henry con Federico:** cerrar el proveedor de SMS en OPR-5 y contestar a Diana. Decidir por dónde sale el correo (SendGrid o Gmail send-as). Sin esto, el 10DLC no arranca y el traductor de `send_email` no se puede escribir.
2. **Hoy, Henry a Pinch TI (Renzo):** arrancar o confirmar el 10DLC del pool de 4 números, que tarda semanas, y pedir la credencial del canal de correo elegido.
3. **IA, 1–2 días:** Henry firma D86. Federico o Renzo entregan la llave (OPR-11). Un agente hace H-4 en Bzzz (PR). Henry despliega el perfil `ia` y hace la prueba.
4. **Base de datos, 1 día:** Henry hace la QA por Tailscale y la atestación. Un agente revisa los 20 417 `no_se_pudo_leer` y el OOM, con un PR y la orden para la caja.
5. **Correo de vuelta, 3–5 días de código:** un agente en Bzzz monta el servicio del plano (imagen y compose), el lector de Postgres, el traductor `send_email` y la publicación de filas. Revisión independiente, OK de Henry, despliegue en pinch-01 y prueba a una dirección de prueba.
6. **SMS, cuando llegue el 10DLC:** el alta de `twilio` y de `twilio-entrantes`, el traductor `send_text` y la lectura real de entrantes en opsRUN. Se prueba con un cleaner de prueba (Hecho cuando de OPR-17).
- Aparte: desplegar opsRUN main en pinch-01 (#129 y lo demás; Henry) y el bug del Assign en modo puerta (`local_4d0484fd`).

**Para confirmar en pinch-01 (Henry los corre y pega la salida; solo leen):**
- `docker ps --format '{{.Names}}\t{{.Image}}\t{{.Status}}' | grep -E 'opsrun|proyeccion|vecinos|ia-opsrun|salida-ia|acciones'`
- `docker inspect opsrun-produccion --format '{{range .Config.Env}}{{println .}}{{end}}' | grep -E '^BZZZBX_(INSTRUCCIONES|INSTRUCCIONES_TIPOS|TEXTOS|AVISOS|IA)='` (solo los interruptores)
- `docker exec bzzz-clickhouse clickhouse-client -q "SELECT count() FROM vecinos_opsrun.v1_jobs"`

## Capa de IA de Bzzz para opsRUN, OPR-36/37 (8-9 dic)
- **Hecho:** abierto bzzz#597 (`opsrun-analisis-anticipado`, head `0a86e85`). El CI está en verde (`conectores` pasó al segundo reintento por una prueba inestable que no es del PR). Una revisión independiente le dio **APTO** sobre `b203168` y lo mantuvo sobre `0a86e85`. Contiene:
  - el trabajador `ia-opsrun`, del perfil `ia`, con el interruptor `opsrun_ia` apagado;
  - `bzzz_ia` en Postgres, donde la base impone los estados, y las vistas `ai_analisis` y `ai_propuesta`;
  - el proxy `salida-ia`, que solo deja pasar un nombre al 443;
  - D86 en el registro como «sin firmar», con sus insumos en `docs/INSUMOS_D86_proxy_salida_ia.md`, y el runbook `docs/OPERACION_ia_opsrun.md`.
  No está fusionado ni desplegado.
- **Bloqueado:**
  - La firma de D86 y la frase para clientes: Henry.
  - La llave del modelo, ZDR y la confirmación del modelo contra esa cuenta: Renzo (OPR-11).
  - El lector del write-back de opsRUN en la caja: H-4.
- **Pendiente:**
  - Antes de firmar D86, Henry revisa el volumen que sale por llamada (hasta 2000 nombres de contacto por correo; §2 de los insumos).
  - Fusionar #597, con el OK de Henry.
  - Recomendaciones de la revisión que no bloquean:
    - que `bzzz_ia_opsrun` no pueda pertenecer a otro rol (`pg_auth_members`);
    - limitar `ia/` en la lista blanca de imágenes solo a `ia/Dockerfile`;
    - anotar en §3 del runbook que, mientras `actualizar.sh` diga «nada», la imagen se reconstruye a mano.
  - Aparte: `conectores/pruebas/test_puente_opsrun.py` falla de forma intermitente cuando otras pruebas corren antes (1 de cada 10 en local). Es de main y no del PR.
- **Siguiente paso:** Henry firma D86 (o la corrige) y decide si se fusiona #597. Cuando llegue la llave, C11 en la caja según `docs/OPERACION_ia_opsrun.md` §5.

## Revisión del aviso «PR mergeado: ¿mover a Terminado?» en OPR (8 dic, solo lectura)
- **Nota (15 dic):** esta revisión es del 8 dic; en otras partes se la citó como del 11. El 15 dic se confirmó en el código que el vínculo se hace por mención (ver "Ordenar tarjetas hechas sin cerrar").
- **Hecho:** leídas con `ver_tarea` las 24 tarjetas OPR abiertas con el aviso; comprobado en opsRUN `origin/main` (`7666093`, #128) y Bzzz `origin/main` (`0417f2b`). Conclusión: el aviso no sirve. El vínculo a Git se hace por mención, así que casi todas arrastran PRs de otras tarjetas (OPR-11 ← #35/#52/#59/#68/#80 de OPR-36/37; OPR-41 ← #87 «acciones no disponibles»; OPR-12 ← #63, spec de Rosie). Ningún «Hecho cuando» se cumple solo con un PR fusionado: casi todos piden una prueba en staging o una firma.
- **Mover (hecho verificado):** ninguna.
- **No mover:**
  - Decisión sin firma completa: OPR-2 (método firmado el 29 nov, falta la lista de usuarios de Federico), OPR-4 (hilo vacío, turno de Fernando).
  - Externo pendiente: OPR-6 (Federico: fechas, vistas de IA, límite de filas, roles por entorno; sin llamada de prueba desde staging), OPR-8 y OPR-9 (Renzo, sin respuesta), OPR-10 (Finance/CI, Paid en staging), OPR-12 (sin predicción consultable; #63 es solo el spec de Rosie), OPR-13 (PINCH IT, 10DLC), OPR-14 (Renzo, Gmail solo lectura, pedido el 2 dic).
  - Depende de un externo aunque el código esté en main: OPR-16 (`send_email` contra el falso; necesita OPR-14), OPR-17 (#92 en main con `BZZZBX_TEXTOS` apagado; necesita OPR-13), OPR-18 (pide E2E-1 y E2E-9; E2E-9 está fuera de la beta), OPR-33 (opsRUN #71/#90 y en Bzzz las 9 reglas como datos en `conectores/reglas/signal_maker/` con casos sintéticos, pero no disparan en staging; depende de OPR-8/9).
  - Depende de OPR-11: OPR-36 (bzzz#597 abierto), OPR-37 (#80 en main sobre el falso, falta medir en staging), OPR-39 (hilo vacío).
  - Fuera de la beta (D5 revisada): OPR-24 (write-back) y OPR-38 (Rosie, solo spec).
  - El PR no corresponde: OPR-41 (training; #87 es de acciones no disponibles; no hubo entrenamiento).
  - QA real pendiente: OPR-40 (Henry canceló el QA en modo falso el 2 dic; el QA va en pinch-01 con requests de correos reales, que dependen de OPR-15/14).
  - No se tocan: OPR-11 (externo, Renzo) y OPR-21 (PR abierto, CI en rojo).
- **Dudosa (pregunta para Henry):**
  - OPR-3: tu firma del 29 nov es «provisional, se confirma con Operations de PINCH», y en Bzzz los límites salen como `provisional`. ¿La das por final, o la tarjeta espera a PINCH?
  - OPR-42: el hilo fija la beta para el 3 dic a las 14:00, pero no hay firma de go-live. ¿Se entregó ese día? Si sí, falta anotarlo como firmado.
  - OPR-44: pediste fechas de JR-47 y D47 (aceptado en OPR-6), pero no confirmaste el orden JR-47 → JR-46 → JR-48. JR-47 ya da 41.065 jobs en pinch-01. ¿Confirmas el orden y se anota?
- **Siguiente paso:** Henry responde las tres dudosas. Ninguna tarjeta se mueve sin su OK; él cierra desde la web.

## Handoff lista de cierre del 8 dic (7 pasos, uno a la vez)
- **Hecho:**
  - Paso 1: Henry desplegó bzzz main `b666513` (#591, #593, #595) en pinch-01 con `actualizar.sh --aplicar`. Cambiaron solo `portal/index.html`, `portal/portal.js` y `ESTADO.md`, sin acciones (#594 ya estaba). Verify da NO conforme solo por el fallo conocido de la atestación de `opsrun-produccion` (no hay nada en `/opt/opsrun/atestaciones`); los 5 avisos ya se conocían (redes D59, `docker diff` de presidio y kafka, secretos de GoTrue y de la base de identidad). No se revirtió. `https://pinch.bzzzbx.com/` ya sirve el `index.html` nuevo (lleva `.decidida`). `BZZZ_IDIOMA=en` sigue en `compose/.env`.
- **Pendiente:**
  - Paso 1: nada (Henry confirmó con Cmd+Shift+R el logo PINCH solo y en inglés). Sedimento en la caja, para revisar otro día y no hoy: `config/kafka-connect/mongodb/pinch-01.json(.save)`, `conectores/altas/gmail.borrador.json`, `compose/.env.antes-opr21` y `ruta-opsrun.yml.antes-opr21`. Puede borrarse `/tmp/bzzz-main` en el Mac (copia vieja sin git), solo con el sí de Henry.
  - Paso 2: agentes-dev en Hetzner, según la nota `agentes-dev-costo-08dic.md`. Henry confirma el tipo y el precio en la consola. Se le muestra la lista exacta de lo que se apaga (26 `claude` ociosos en tmux, el `next-server` de `opsRUN-rev-91` y 6 Supabase de laboratorio) y se espera su sí. No tocar los 4 `actions.runner*`. Antes de redimensionar a 8 vCPU y 32 GB, poner `OPSRUN_RUNS_ON=ubuntu-latest`.
  - Paso 2, hallazgo (8 dic): Hetzner confirma CCX43 a $276.49 al mes y no deja bajar a CCX33 ($138.49) por el disco. Henry quiere crear uno nuevo y borrar el viejo. Orden acordado: primero el inventario de lo que vive en agentes-dev (trabajo sin subir en worktrees, runners, `~/instalar-runner.sh`, llaves y configuración) y un snapshot de respaldo; después crear el CCX33 nuevo, instalar los 4 runners y probar el CI de opsRUN; al final, borrar el viejo **solo con el sí explícito de Henry**. Cambia la IP: hay que actualizar `agentes-dev` en el `~/.ssh/config` de Henry.
  - Paso 2, inventario hecho (9 dic, solo lectura): Ubuntu 24.04, Node 22, Docker 29, 90 GB usados. 4 runners `actions.runner.BossTechnology-opsRUN.agentes-dev-1..4`. Hay 42 worktrees: 17 solo cambian `supabase/config.toml` (desechables) y 2 tienen commits sin subir (bzzz `d85-guarda-texto-gmail-h1e` y opsRUN `integracion-rc-24`). 50 contenedores y 203 volúmenes de Supabase de laboratorio. Sin crontab. **Respaldo en el Mac:** `~/respaldos/agentes-dev-2026-12-09/` con `home-dev.tgz` (informes, opsrun-pruebas-15h, encargo-*.md, bancos-567.sh, instalar-runner.sh) y los 2 bundles de git. `instalar-runner.sh` corre como root, lee el token de registro por stdin y crea los runners como el usuario `gha`.
  - Valor anterior de `OPSRUN_RUNS_ON` (variable del repo opsRUN), para devolverlo al final: `["self-hosted","agentes-dev"]`. Mientras dure el cambio va `"ubuntu-latest"`, con comillas porque el workflow lo lee con `fromJSON`.
  - **Servidor nuevo creado (9 dic):** `agentes-dev-2`, CCX23 (4 vCPU, 16 GB, 160 GB, $85.99 al mes), Helsinki, Ubuntu 24.04, IPv4 `5.222.105.2`, con la llave `~/.ssh/hetzner_agentes` (huella `SHA256:Mq+E7/0yr3Ae…`). Henry eligió CCX23 con **2 runners**; si el CI se encola, sube a CCX33 con «CPU and RAM only», que es reversible. `OPSRUN_RUNS_ON` debe quedar en `"ubuntu-latest"` (Henry lo estaba cambiando: comprobarlo). Falta confirmar que Henry tomó el snapshot del viejo (`5.222.25.176`).
  - **Siguiente, en el nuevo:** (a) entrar como `root@5.222.105.2` con `hetzner_agentes`, actualizar el sistema y crear los usuarios `dev` (con la llave) y `gha`; (b) instalar Docker, Node 22, git y gh; (c) copiar `instalar-runner.sh` del respaldo (`~/respaldos/agentes-dev-2026-12-09/home-dev.tgz`), ajustarlo a 2 runners con nombre `agentes-dev-2-N` y la etiqueta `agentes-dev`; Henry pega el token de registro por stdin; (d) devolver `OPSRUN_RUNS_ON` a `["self-hosted","agentes-dev"]` y correr un CI de prueba de opsRUN; (e) cambiar `HostName` de `agentes-dev` en `~/.ssh/config` a `5.222.105.2` (con el OK de Henry); (f) quitar los 4 runners viejos en GitHub y borrar el servidor viejo, **solo con el sí de Henry**; el snapshot se borra días después.
  - **Hecho (9 dic, ~20:00Z):** se hizo (a)–(c). En `agentes-dev-2` hay usuario `dev` (llave, sudo y docker), Docker 29, Node 22.24, gh y git. Están en marcha los runners `agentes-dev-2-1` y `agentes-dev-2-2` (usuario `gha`, `/opt/gha/runner-N`, v2.338.2, etiquetas `self-hosted,agentes-dev,ranura-N`, «Listening for Jobs»). `OPSRUN_RUNS_ON` **nunca se cambió**: sigue en `["self-hosted","agentes-dev"]`, y ahora lo sirven los runners viejos y los nuevos. Falta: parar los 4 viejos (`systemctl stop` en `5.222.25.176`, es reversible) con el sí de Henry; correr un CI de prueba que caiga en `agentes-dev-2-*`; cambiar `~/.ssh/config`; quitar los 4 viejos en GitHub (Settings → Actions → Runners) y borrar el servidor viejo con su sí.
  - **Estado al cerrar la sesión (9 dic, ~20:40Z):** los 4 runners viejos están **parados** (`systemctl stop` como root en `5.222.25.176`; se encienden con `systemctl start actions.runner.BossTechnology-opsRUN.agentes-dev-N`). En el nuevo se instaló `playwright install-deps chromium`: faltaba `libnspr4`. CI de main `48392891282` (push de las 20:02): todo verde salvo **Playwright grupo c**, que falla en `e2e/login.spec.ts:306` «L10c: Atrás devuelve el filtro de operador anterior» (`toHaveURL`) en los 3 intentos. Puede ser lentitud del CCX23 o algo del push nuevo (opsRUN #129, login y puerta). Se relanzaron los fallidos una vez más: mirar el resultado. Si vuelve a fallar, comparar con el último CI verde del PR #129 (que corrió en los runners viejos) antes de culpar al servidor. **Pendiente:** cambiar `~/.ssh/config` (`agentes-dev` → `5.222.105.2`, `User dev`, `IdentityFile ~/.ssh/hetzner_agentes`); Henry quita `agentes-dev-1..4` en GitHub; borrar el servidor viejo solo con su sí.
  - **Actualización (9 dic, ~21:00Z):** Henry quitó el servidor viejo: `5.222.25.176` ya no responde por ssh (no se sabe si está apagado o borrado, ni si tomó el snapshot). Los runners `agentes-dev-2-1` y `agentes-dev-2-2` están activos. CI de main `48392891282`: Playwright grupo c volvió a fallar en la repetición, en el mismo L10c (`e2e/login.spec.ts:306`). Al fallar siempre igual parece real y no lentitud: diagnosticarlo en opsRUN (¿lo rompió #129?) comparando con su último CI verde del PR, `48337060537`. Henry quitó `agentes-dev-1..4` en GitHub; solo quedan `agentes-dev-2-1` y `agentes-dev-2-2`, los dos Idle. Falta cambiar `~/.ssh/config` (`agentes-dev` → `5.222.105.2`) y diagnosticar L10c.
  - Paso 3: BZZ-13. Henry corre en Febor `docker ps --format '{{.Names}}' | grep -i conector` y el `/metricas | grep '^conector_audio_forma'` de `docs/OPERACION_conectores.md:261`. Con la cifra de `canales` se redacta la respuesta y se publica con su OK (normal).
  - Paso 4: Henry cierra desde la web BZZ-19, BZZ-10, OPR-28, OPR-22 y BOB-11; se comprueba con `ver_board` o `buscar`.
  - Paso 5: BOB-20. Preguntarle si corrió los 4 pasos en Febor y responder con su OK.
  - Paso 6: BOB-17 y BZZ-24, una a la vez (`ver_tarea`, verificar, borrador y OK). Ojo: el último commit (`bb92ffa`) ya dice «BZZ-24 verificada y respondida»; revisar antes de repetirlo. Si pide código, va en una sesión aparte.
  - Paso 7: preguntarle a Henry qué era el «tercer agente».
- **Bloqueado:** nada. Todo espera a Henry.
- **Siguiente paso:** hecho (10 dic): el alias `agentes-dev` de `~/.ssh/config` ya apunta a `5.222.105.2`; `ssh agentes-dev` entra como `dev`. L10c era un bug real (Atrás desde Chosen operators): arreglo en opsRUN PR #131 (`fix-l10c-chosen-vacio-atras`, `5e0bdeb`), CI verde y CLEAN, sin fusionar; lo fusiona Henry. Después seguir con el paso 3 (BZZ-13). La sesión «Login único» abrió bzzz PR #596 y siguió en `opr21-opsrun-puerta`: no tocarlas.

## Handoff capa de IA de Bzzz para opsRUN (OPR-36/37) (8 dic, sin código todavía)
- **Hecho:** Henry aprobó las 5 recomendaciones de alineación («Sí, las 5»): una decisión nueva (D86?) con un proxy `bzzz-salida-ia` que solo llega a `api.anthropic.com:443`; sale el correo original y los candidatos con ID y nombre, sin teléfonos ni correos; los resultados van en tablas `bzzz_ia` del Postgres de la caja, con las vistas `v1/opsrun/ai_analisis` y `ai_propuesta`; un trabajador en Python con el patrón de `puente_opsrun.py`; el interruptor `opsrun_ia` apagado, la llave solo desde `ANTHROPIC_API_KEY` en el `.env` de la caja y el modelo `BZZZ_IA_MODELO` (por omisión `claude-haiku-5-5`). El contrato del lado de opsRUN ya estaba aprobado (spec `ia-real-bzzzbx.md` §4 y §5.3). `lib/claude.ts` y `/api/ai` son de bob-web, no de Bzzz.
- **Pendiente:** construir según la sección «APROBADO» de la nota compartida `bzzz-capa-ia-opsrun-alineacion.md` (carpeta side-session-notes/local_a49c87f7-…). Termina en un PR en bzzz con pruebas verdes y una revisión APTO, sin fusionar ni desplegar.
- **Bloqueado (externo):** la llave y ZDR (Renzo, OPR-11); la firma de D86 y su frase para clientes (Henry); el rol de lectura del write-back de opsRUN en la caja (el mismo hueco H-4 de `puente_opsrun`).
- **Siguiente paso:** abrir un worktree nuevo de `~/Projects/Bzzz` desde `origin/main` y seguir los pasos 1-7 de la sección «APROBADO» de la nota.

## Handoff ruta de IA de BOb (9 dic, solo lectura, sin cambios en el código)
- **Hecho:** informe «Ruta de IA de BOb sin pisar lo que está en marcha» (doc privado: https://claude.ai/artifact/NBSR9NgGyNmhvBHMEMxYV7). Henry aprobó las 7 recomendaciones («vamos así», 9 dic):
  1. Drone: una sesión de Claude escribe la spec (empuje/jale, Presidio de vuelta, banco, qué guarda el VPS) y Henry la firma; Carlos lo construye junto con Sentimiento; va en un repo privado nuevo de BossTechnology (BOb-engine es público); Henry opera VPS y llaves. Pasar antes por `/abogado-del-diablo`.
  2. SQ-10 se revierte: `bob-feeder` no gana salida; en su lugar, un proxy de salida en la caja que solo llega al drone. Se escribe como ADR 0008, con `/abogado-del-diablo` antes.
  3. Carlos construye los 5 módulos; las sesiones de Claude solo hacen specs, revisión y la caja.
  4. Enmendar la ADR 0003: el LOGIN de `bob_ai_ro` es un paso de aprovisionamiento, con los dos tests vistos fallar y pasar en el PR del servicio.
  5. Orden de fusión en BOb-engine: #100 → #101 → #105 → #104 → #102 → #103 (confirmar antes que el hallazgo alto de #103 se cerró). A1–A11 de #104: las recomendadas. #105: push a main pasa sin comprobar y dependabot sin excepción.
  6. Paquete de Carlos: actualizarlo después de que entren #102 y #104 (hoy dice que falta `alert_type` 'anomaly' y no trae `orga_labels`, el relay ni `inferencia/`), commitearlo en relevo con la guía y luego enviar el correo, sin fechas. Ojo: Relevo #38 no lo contiene.
  7. El artefacto «Avance de BOb, 9 dic» no se corrige; el informe lo reemplaza para la IA.
- **Pendiente:** fusionar en ese orden (Henry); ADR 0008 (proxy de salida) y la enmienda de la ADR 0003; spec del drone y la creación del repo privado; actualizar el paquete y enviar el correo.
- **Bloqueado:** nada técnico. F-82/F-83 y la regla MECA esperan a Federico; la cuenta de Claude del cliente y la Ley 1581 bloquean encender, no construir.
- **Siguiente paso:** sesión nueva en BOb-engine para la ADR 0008 y la enmienda de la ADR 0003, con `/abogado-del-diablo` antes de escribirlas.
- **Nuevo (9 dic, 23:31):** Carlos invitó a Henry al repo `cslucano/bob-modulos` (cuenta personal de Carlos) y dice que «tiene readme en los builds». Puede chocar con la ADR 0007 (los módulos se entregan como código en PR a BOb-engine, nunca como build) y con la decisión 3 (dónde vive el código). Henry acepta la invitación. Después, una sesión nueva revisa el repo solo leyendo: qué módulos trae, si son builds o código, si tiene hosts, llaves o datos de clientes, y si respeta las ADR 0002-0007. Con eso Henry decide qué contestarle a Carlos.

## Handoff carril BOb: módulos de IA para Carlos y ruta de engines (8 dic, sin cambios en el código de Relevo)
- **Hecho:**
  - Guía para Carlos: `BOb-guia-carlos-modulos-ia.md` (raíz de relevo, sin commitear). Explica la arquitectura, el entorno local, el estado de los 5 módulos de IA, el orden y las reglas. No lleva fechas. La sección 6 la actualizó la sesión de decisiones.
  - Henry firmó las decisiones que bloqueaban a Carlos (D55, anomalías, BObee, temas, coherencia y proceso). Quedaron en BOb-engine PR #100 (ADR 0002-0007 más una enmienda); la revisión se corrigió en `73bd6b7`.
  - Análisis de los documentos de visión (Real_Time_Central_Intelligence_Vision_ES_v1.1, AI_MOTIF, MOTIF_Product_v1-1-1) contra BOb: lo hizo la sesión «Ruta de implementación». El archivo `vision-mo…` está en la carpeta de notas compartidas.
  - Pausada la tarea programada «Orquestador de arneses cada 4 h»: creaba una sesión nueva en cada pasada. Las 6 sesiones que dejó siguen sin archivar, por decisión de Henry.
  - Pausado el aviso por correo de cada 10 minutos (cron de sesión), por pedido de Henry.
- **Pendiente:**
  - Henry firma el rol del timer y fusiona BOb-engine#100.
  - Paquete corto para Carlos listo en `paquete-carlos/` (sin commitear): `BOb-modulos-ia-carlos.pdf` (4 págs: sección 4 ajustada a ADR 0002-0007 y contratos de entrada y salida por módulo), `ejemplos/` (JSON/CSV sintéticos) y `ejemplos.zip`. Henry tiene el texto del correo; falta que lo envíe y decida si el paquete se commitea. Huecos señalados a Carlos: `alert_type` sin `anomaly` y `coherence` fuera del CHECK de `metric_id`.
  - Henry lee el análisis de visión y firma las decisiones de la ruta de engines.
- **Bloqueado:** nada técnico. Todo espera firma o decisión de Henry.
- **Siguiente paso:** sesión nueva. Leer el reporte de la sesión «Ruta de implementación» y el archivo `vision-mo…`, y llevar a Henry por sus decisiones (con `/abogado-del-diablo` para las caras).

## Handoff despliegue opsRUN e17f489 en pinch-01 (7 dic) — DESPLEGADO Y REVISADO
- **Hecho:** Henry desplegó `e17f489` en pinch-01 con `reportes/despliegue-pinch01-7-dic.md` (§A cuadró, migración `20270103130000_write_po_reenvio` aplicada, humo y guard de secretos en verde, contenedor `healthy`). El «Loading board…» era la pestaña de Claude in Chrome congelada, no el servidor: en una ventana normal de Henry el tablero carga. Además `b343f2e..e17f489` no toca `page.tsx`, `lib/tablero/*` ni `lib/sesion/servidor.ts` (G21 de #122 solo cambió un test). §D completa: D.3 (307 a `/sign-in`) y la cabecera CSP comprobadas con curl; D.1, D.2, D.4 en consola y D.5 las confirmó Henry. Con su OK se comentó en OPR-28 y OPR-22 que `e17f489` corre en pinch-01 (normal, sin pasar turno).
- **OPR-11 (7 dic):** Henry le pide a Renzo por WhatsApp dos llaves de Anthropic: una para la IA de opsRUN (Haiku) y otra para Rossi (Opus), cada una en su workspace con tope de gasto, y pregunta si la cuenta tiene ZDR. Las llaves no van atadas a un modelo. La de opsRUN va en el `.env` de pinch-01 (BzzzBX), nunca en opsRUN: `una-sola-salida.test.ts` prohíbe el SDK de Anthropic. Falta además la capa de IA en Bzzz (`v1/opsrun/ai_analisis`, `ai_propuesta`).
- **Pendiente:** nada. Henry cerró OPR-28 y OPR-22 desde la web (8 dic). Paso F hecho: el bundle ya no está en la caja (comprobado el 8 dic).
- **Bloqueado:** nada.
- **Siguiente paso:** cierres de OPR hechos el 7 dic con OK de Henry: OPR-5 y OPR-60 en Terminado (OPR-60 con nota que pasa a OPR-21 la decisión en `docs/decisions` de Bzzz, que no existe, y la prueba en navegador de la cookie `__Host-` y la IP real en Traefik). OPR-62 sigue abierta: falta que Henry decida DX-2 (asunto, cuerpo o ambos, y cuánto tapa el filtro). Lo que sigue es la tanda 2 de decisiones (abajo).
- **Revisión de OPR (mismo día):** de 47 abiertas, 15 son V1.5/V2. Cierres posibles esta semana: OPR-28, OPR-22 (tras este deploy), OPR-5 (solo pasar a Terminado), OPR-60 (superada por el dominio `opsrun.pinch.bzzzbx.com`, ver OPR-21), OPR-62 (falta DX-2). Bloqueo mayor: OPR-11 (cuenta y llave de Claude en la caja + capa de IA en Bzzz que publique `v1/opsrun/ai_analisis` y `ai_propuesta`, aún no escrita).

## Handoff bzzz#586 y accesos de Pinch (7 dic, sin cambios en el código)
- **Hecho:** bzzz#586 (portal solo con la marca de Pinch) fusionado el 3 dic en `2a9166f` con APTO sobre `f3a0bc0`; la sesión del logo comprobó que pinch-01 ya lo sirve (no se miró en navegador). El 7 dic Henry creó en pinch-01 las cuentas de Neal, Fernando y Juliana (`invitar-portal.sh --para todas`) y las dio de alta en opsRUN como `operations` (aplicado: 3 altas). Scripts usados: `reportes/operadores-pinch01-7-dic.sh` y `reportes/operadores-pinch01-juliana.sh` (no repetir `--aplicar`).
- **9 dic:** los enlaces de Neal y Fernando caducaron sin usarse. Henry reemitió las dos invitaciones en pinch-01 (`/opt/bzzz/scripts/invitar-portal.sh <correo> --para todas`, salió `tipo=invite` porque ninguno había activado la cuenta). No se repitió el alta en opsRUN. Los enlaces nuevos caducan 24 h después y quedaron solo en el chat de esa sesión; los correos van en inglés y se los envía Henry.
- **Pendiente (Henry):** enviar los correos con los enlaces nuevos a Neal y Fernando, y el de Juliana si no se envió. Confirmar que los 3 entran al portal y a opsRUN (no se comprobó). Fernando sigue sin apellido en opsRUN: el correo se lo pide; al tenerlo, corregir su `display_name`.
- **Bloqueado:** nada. Ojo: los enlaces de activación quedaron en el chat de esa sesión.
- **Siguiente paso:** ninguno para Claude en esta tarea; el trabajo abierto sigue en el handoff de abajo.

## Handoff lote opsRUN y caja de Pinch en inglés (7 dic, sin cambios en el código de Relevo)
- **Hecho:** opsRUN #116–#124 y #126 fusionados; #127 fusionado por Henry. bzzz #591 y #592 (caja de Pinch en inglés) fusionados en main (#591 en `5ada8f4` → `69b3baf`, #592 en `1eed165` → `ca14ef1`). Las dos las fusionó la cuenta `hdgarzon` antes de la orden; #592 entró con un check aún pendiente. Se archivaron 20 sesiones viejas.
- **Pendiente:** bzzz #593 fusionado (`b8d35e9` → `74fb472`). bzzz #594 (`puerta-apps` delante del router de opsRUN) abierto en `4d4fd83`, con CI corriendo.
- **Bloqueado (decide Henry):** la sesión pinch-ingles agregó `BZZZ_IDIOMA=en` en `compose/.env` de pinch-01, sin tocar nada más. Henry decide si esa línea se queda. Tampoco se sabe quién fusionó #591 y #592.
- **Siguiente paso:** opsRUN no necesita despliegue: pinch-01 ya corre `e17f489` y `b6e7152` (main) solo suma docs (#125-#127); hoja por si acaso en `reportes/opsrun-deploy-pinch01-b6e7152.md`. El CI de main en `b6e7152` salió rojo (run 47913764313, un Playwright de redirección; ¿intermitente?). Henry despliega en la caja bzzz #591, #592 y #593 con `rsync` y `actualizar.sh --plan`/`--aplicar`. El tercer agente que pidió Henry nunca se aclaró. Los commits de ESTADO en esta rama siguen sin push.

## Handoff priorización de las tarjetas de Henry (7 dic, sin cambios en el código)
**Hecho**
- Revisadas las 69 tarjetas en turno de Henry (`mi_turno`): 45 JR (Pinch), 9 BZZ, 7 BOB, 4 OPR y 4 TBT. Se ordenaron en 5 tandas:
  1. Cierres: OPR-28, BOB-20, JR-2 y BOB-18.
  2. Decisiones: BZZ-19 primero (P5, ruta crítica), BZZ-10, BZZ-13, BOB-11, BOB-15 y BOB-17. Va junto con BZZ-24, el CI rojo de bzzz main.
  3. En curso: OPR-22; JR-7, 8, 9, 11, 16, 17, 27, 28, 29 y 31; BZZ-22 y BZZ-23; OPR-12 y OPR-33.
  4. Hoja de ruta de Pinch por grupos: B MongoDB → F Acciones (JR-39 desbloquea `create_job` de OPR-28) → C Wix y QuickBooks → D Comunicaciones → E CRM.
  5. Después o fuera del turno: G (JR-43 a 49), H (JR-50 a 52), BOB-7, BOB-21, BZZ-16, BZZ-20, BZZ-21 y TBT-4 a 7.
- BOB-18: con el OK de Henry, respuesta publicada a las dos preguntas de Federico del 15 nov. Las 5 reglas de rutas de captura valen para WhatsApp y formularios, con un estado más: «depende del plan o contrato del proveedor». R2 y R3 van como una frase en la lista de Diana (BZZ-12), R2 antes que R3. Turno pasado a Federico. Henry queda con 68 tarjetas.
- OPR-12 y OPR-33 no son externos: el «equipo de BzzzBX» es trabajo de Henry. Se pasaron a la tanda 3.

**Pendiente**
- Tanda 1: OPR-28 (desplegar `e17f489`, ver el handoff de abajo, y cerrarla desde la web) y BOB-20 (Henry dice si corrió los 4 pasos en Febor).
- Tanda 2: una sesión de grill con las 6 decisiones, más BZZ-24.
- En BOB-18 quedaron 3 datos marcados como «not yet verified»: que YCloud es la ruta de WhatsApp en uso, que el webhook de YCloud está activo y si el Asterisk de Febor guarda el CDR en una base de datos o en CSV.

**Bloqueado**
- JR-2: esperando las IP de administración de TI de Pinch (paquete de Paola, punto 10).

- BZZ-19 (7 dic, con OK de Henry): respuesta publicada (normal, sin pasar turno). D62 está firmado desde el 25 nov (bzzz#457). Verificado en main: `bob_migrador` está en la matriz §3.2 y PR-4 reescrito (P5 y contrato); la reconstrucción se promete «desde lo que expone bzzz-vecinos»; columna `tenant` en `detections` (bzzz#501); el límite de `value`=0 escrito en `OPERACION_vecinos.md`; `verify-deployment.sh` comprueba `migrador.env` (`probar-verify-migrador.sh`); adaptador 3.7 fusionado (BOb-engine #71 y #75); el paso es configurable (`BOB_FEEDER_STEP_SECONDS`). Henry cierra la tarjeta desde la web.
- Pendientes de BZZ-19, de Henry y todavía sin tarjeta: (1) `servicio.cotejo` no lo llaman ni el feeder ni `verify-deployment.sh`; (2) reanudar una reconstrucción es manual, nada guarda la última ventana; (3) la marca `bzzz.test`: sin código ni D-record (Federico sugiere D-record); (4) la prueba de reconstrucción por `bzzz-vecinos` no ha corrido; (5) el informe de Febor va en BOB-20.

- BZZ-10 (7 dic, con OK de Henry): respuesta publicada (normal, sin pasar turno). La decisión es D80, firmada el 27 nov (bzzz#486, nota #490); la tarjeta no lo sabía. Lo que queda: `evidence_kind` no está en el código, y no está verificado que el colector mande a la DLQ un evento nuevo sin categorías. La aprobación de Pinch sigue abierta en PIN-11 y PIN-12. Henry cierra la tarjeta desde la web.

- BZZ-13 (7 dic, grill con Henry, sin publicar): (1) el estéreo que anunció Diana (30 nov, 2 dic) no está verificado en ningún lado; Henry corre en Febor, solo lectura, el comando de `docs/OPERACION_conectores.md:261` de bzzz (`docker exec bzzz-conector-pbx … /metricas | grep '^conector_audio_forma'`) y se publica la cifra de `canales` tal cual, o que el conector no la expone; (2) la alerta 18 sigue retenida con la regla de Federico; (3) la 19 se importa después de la lectura, en otra ventana; (4) una sola respuesta normal cuando haya cifra, sin pasar turno. La nota de Diana sobre D55 «sin firmar» va en BOB-6, no en BZZ-13.

- BOB-11 (8 dic, grill con Henry, publicada: normal, sin pasar turno): los 4 puntos de D-31 ya están en BOb-engine main `7195f91`: topes al escribir la intención como fila `suppressed` con motivo, estado `awaiting_approval` que el drenaje nunca toma, triggers `trg_response_requires_limit` y `trg_autobotz_keeps_limit` contra el enganche sin tope, `alert_log_id NOT NULL` con llave foránea. Las 3 pruebas están en `tests/slice6-registries-outbox.test.mjs`. Diferencia nombrada: no hay «scheduled integrity check»; lo reemplazan los dos triggers. No se verificó si las migraciones están aplicadas en Febor. Henry cierra la tarjeta desde la web.
- BOB-15 (8 dic, grill con Henry, publicada: normal, sin pasar turno): D56 firmada pero sin construir. En bzzz main `b666513`, `canonico()` no agrega el país, `vectores.json` no tiene casos `legado` y no hay PR abierto. `REGION_MIEMBRO=CO` no está declarado en Febor y no se han leído las formas de YCloud ni de `ycloud-atencion`. Se le dio fecha a la ventana del corte: la semana del 14 dic, solo para el corte, si el PR de la regla ya está fusionado (si no, se publica una fecha nueva). La pregunta de Federico sobre las cifras de canal se contestó con el código, no con una medición en la caja: en BOb-engine `7195f91`, `stageMemberRefs` avisa que `memberRefsSeen` no está y sigue con lo demás. Federico debe la enmienda de Q1–Q3 y Q5–Q7, o decir que ninguna difiere. Tuyo: declarar la región en Febor, leer las formas con el contador y abrir el PR que construye la regla.
- BOB-17 (8 dic, grill con Henry, publicada: normal, sin pasar turno): Federico ya había cerrado N-01 y N-03 el 13 nov y aceptado el registro de cobertura; la respuesta es de estado. En Bzzz `b666513`, D63 sigue `reservada`, sin redactar ni firmar (insumos fusionados en #350 el 20 nov, preguntas 2–11 respondidas el 19 nov) y nada emite `conector.cobertura`; sin fecha de firma. Se le nombró una diferencia: D11 no lleva exención, porque el registro trae correlación propia (`cobertura:<source>:<bucket>`, como `kardex.corrida`). En BOb-engine `7195f91` ya están la capacidad `coverage_records` y la marca `unvouched` (migración `20261128100100`), apagadas porque ningún canal la declara; el alimentador no lee el registro y el contrato de proyección (D24 R8) se escribe después de la firma. La medición de reintentos de YCloud y del tercero en lab-02 no ha empezado. Henry cierra la tarjeta desde la web.
- BZZ-24 (8 dic, grill con Henry, publicada: normal, sin pasar turno): bzzz main en verde (`b666513`, run 48137475650). `mongodb-copia` se arregló con #568 (2 dic, `27ed9fa`): solo ese job corre en `ubuntu-22.04` (kernel 6.8); verde en `27ed9fa` y `7274d88`, luego *skipped* por filtro de rutas. #579 (`GLIBC_TUNABLES=glibc.pthread.rseq=1`) cerrado sin fusionar el 4 dic; la rama `fix-ci-mongodb-copia` queda como plan B. Condiciones de Pinch: (1) sin pin nuevo, porque SERVER-121912 cerró «Gone away» y ninguna 8.0 arranca en 24.04 (SERVER-136848 abierto); (2) Anexo C sin cambio, el pin es solo de banco (D4); (3) CI verde; (4) incumplida, #568 toca `construir.yml`: excepción de Henry del 2 dic, se le pidió a Pinch aceptarla o pedir el plan B. Aparte, sin tarjeta: `conectores` en rojo intermitente en main (`e8ec5cd` y `ef811ca` por `test_puente_opsrun.py:514` TypeError, `8eff2b0` por `test_zendesk.py:289`). Henry cierra la tarjeta desde la web.
- BOB-20 (8 dic, con OK de Henry, publicada: normal, sin pasar turno): pasos 1 (`ycloud-atencion-febor` declarado) y 2 (feeder `7195f91`, recarga 56/56) hechos. Paso 3 pendiente de Henry: `preparar-cola-febor.sh` → `aplicar-cola-febor.sh` → `entregar-bob.sh web` (Bob-New `7be9799`). Decisiones de pantalla de Henry: Sentimiento y nota de Abandonados en gris «No se mide aquí» (PR pequeño en Bob-New, sesión `bob-gris-sentimiento`), `dashboard.html` opción (c). Sin verificar: la columna IA en pantalla. JR-2 saltada: TI de Pinch no ha mandado las IP.

**Siguiente paso**
- BZZ-13: esperar la lectura de Henry en Febor y redactar la respuesta con la cifra. El 8 dic Henry corrió el comando en su Mac («No such container»); hay que correrlo dentro de la caja de Febor, primero `docker ps --format '{{.Names}}' | grep -i conector` por si el contenedor se llama distinto.
- Tanda 2 al día: BOB-11, BOB-15, BOB-17 y BZZ-24 hechas el 8 dic. En BZZ-24 se espera que Pinch acepte la excepción de la condición 4 o pida el plan B. Henry: decidir si el rojo intermitente de `conectores` en bzzz main va en tarjeta. Una tarjeta a la vez: `ver_tarea`, verificar en los repos, borrador para Henry y su OK antes de `responder`. Henry: cerrar BZZ-19 y BZZ-10 desde la web y decidir si los 4 pendientes de arriba van en tarjetas.

## Handoff tarjetas OPR al día (7 dic, sin cambios en el código)
**Hecho**
- Con OK de Henry (filas 1 a 5), comentarios con PRs y SHAs de merge en OPR-61, OPR-28, OPR-25, OPR-22 y OPR-32. No se movió ninguna columna ni turno: el MCP no puede cerrar handoffs, eso lo hace Henry desde la web.
- Henry cerró OPR-61 y OPR-25 desde la web el 7 dic; las dos figuran como Terminado.
- Lo que corre en pinch-01 es opsRUN `b343f2e` (según opsRUN #125), que trae #115, #117, #118 y #121. #116 se fusionó el 7 dic (`e17f489`, no el 4 dic). Hoy main está en `e17f489`.

**Pendiente**
- Desplegar opsRUN `e17f489` en pinch-01 con #116, #119, #120, #122, #123 y #124. La hoja está lista (7 dic): `reportes/despliegue-pinch01-7-dic.md`, con el bundle `reportes/bundles/opsrun-e17f489.bundle` (sha256 `f232e6e0…`). Trae una migración, `20270103130000_write_po_reenvio` (#124, solo `create or replace` de `write_po`), que `opsrun.sh deploy` aplica solo. No trae variables nuevas. Falta el OK de Henry sobre la hoja; el despliegue lo ejecuta él.
- `main` de opsRUN ya está en `b75a68e` (#126), pero ese PR solo trae documentos, así que no hace falta desplegarlo.
- OPR-28 y OPR-22: Henry las cierra desde la web después de desplegar `e17f489`.
- Opcional: comentar #122 (`8e45667`, G21 M1/M2) en OPR-21 u OPR-2. Crear una tarjeta para el despliegue de `e17f489`, solo si Henry la pide.

**Bloqueado**
- BOB-20: no hay evidencia de los 4 pasos en Febor posteriores al 2 dic. Henry tiene que decir cuáles corrió antes de comentar la tarjeta.

**Siguiente paso**
- Henry revisa `reportes/despliegue-pinch01-7-dic.md` y da el OK. Después corre §A a §D en pinch-01 y pega las salidas. Con §D bien, comentar en OPR-28 y OPR-22 y pedirle a Henry que las cierre desde la web.

## Handoff sesión relevo · carril opsRUN (3 dic)
**Hecho**
- opsRUN #111 (contraste) y #112 (`from_name`, D85, columna opcional de `mensajes`) fusionados; main `97c1bca` con CI 8/8. Bundle `reportes/bundles/opsrun-97c1bca.bundle` (sha256 `0fc14e24…6e36`) e instructivo `reportes/opsrun-deploy-pinch01-97c1bca.md`. Desplegado en pinch-01 y revisado en el Chrome de Henry (solo lectura): 10 requests reales, con remitente, asunto y texto en claro y sin errores de consola.
- Cuenta de `federico@pinchjob.com` creada en el GoTrue de pinch-01 (`invitar-portal.sh --para todas`) y dada de alta como operador de opsRUN (`operations`). El CSV de `operadores` necesita permisos `640`: `600` falla porque el contenedor lee por grupo. El enlace de invitación quedó pegado en el chat: si Federico no lo usó, hay que regenerarlo.
- Hallazgos pasados a la sesión Pinch: R1 muestra `m:…` crudo (es anterior a D85 y no se re-proyectó) y el correo saliente de R10 llega vacío (enviados sin destinatarios, asunto ni cuerpo).

**Pendiente**
- bzzz#586 (solo el logo de Pinch): **hecho**. Fusionado en `2a9166f` y desplegado en pinch-01 el 3 dic (ver el handoff del orquestador).
- Deuda de opsRUN: L10c intermitente (`login.spec.ts:315`), el test de `from_name` contra el transporte real, una semilla del falso con `from_name`, la ADR de D85 y el Composer apagado.

**Bloqueado**
- Nada en opsRUN. R1 (`m:…`) y el saliente vacío de R10 los arregla Bzzz (sesión Pinch).

**Siguiente paso**
- Ver el handoff del orquestador, justo debajo.

## Handoff orquestador 2-3 dic (sin cambios en el código de Relevo)
**Hecho**
- Entrega opsRUN v1.1 del 3-dic pasada. Fusionados en bzzz: #577, #580, #581 (llenador gmail-<tenant>), #582 (tarjeta opsRUN en el portal), #583 (correos solo-HTML en claro, D85) y #584 (nota D45). En opsRUN: #113 (maxSockets 6) y #114 (front igual al demo). Cada uno con revisión independiente LIMPIO.
- 3 dic (noche): opsRUN#115 @`89944ac` con revisión independiente **APTO**, publicada en el PR (comentario 7396987019). Avisos no bloqueantes: peor caso de lectura ~87 s (los cortes en cola se reintentan contra la misma cola), ping hasta 20 s en cola, prueba de 40 lecturas con plazo de 1 s sensible a CI cargada. CI: todo verde salvo Playwright grupo b (`e2e/conversacion.spec.ts` C1: 7 entradas en vez de 3; ajeno al transporte, main verde en `2434027`); relanzados los jobs fallidos.
- 3 dic (noche, ~21:00 Bogotá): **opsRUN#115 fusionado** con OK de Henry (`--merge --match-head-commit 89944ac`, merge `b6f706c`). CI 8/8 en verde: Playwright grupo b pasó en el reintento (C1 no se repitió); el job que junta resultados («Playwright y pool contra Postgres») se canceló colgado en `runner-3` en su último paso y pasó al relanzarlo solo.
- Skill personal `/limpiar` creada (`~/.claude/skills/limpiar/SKILL.md`): handoff + sesión nueva que retoma + vaciar la vieja.
- Henry decidió: tras la demo, **solo opsRUN** hasta dejarlo listo esta semana. Todos los agentes y orquestadores pasados a Sonnet 5.5 (Hetzner por defecto incluido). Cron de rondas quitado; tarea «Orquestador de arneses cada 4 h» pausada.
- 3 dic (noche): **pinch-01 al día** (Henry en la caja, guiado por el orquestador; hoja `reportes/despliegue-pinch01-3-dic.md`). opsRUN ya estaba en `b6f706c` (#113, #114, #115); la §C sobró. Bzzz enviado a `2a9166f` (811 ficheros): el plan solo cambió el portal (#586), porque #581/#583/#588 ya estaban; `--aplicar` rc=1 solo por O-6 (sin atestación en `/opt/opsrun/atestaciones`), no se revirtió. Portal regenerado: «sin la marca de Boss», cliente PINCH, apps Hivemonic y opsRUN, `engines-portal --comprobar` cumple. B.6: `mensajes` 497 (135 con asunto, `from_name` y cuerpo); `VECINOS_FILAS_MINUTO_OPSRUN=3000` vivo. Repos limpios: relevo y opsRUN en main, 400 ramas locales fusionadas borradas (opsRUN y Bzzz).
- 3 dic (noche, revisión de opsRUN): `fase-servidor-segunda-red` ya estaba en main (`173a5e1`, contenido idéntico); se puede borrar la rama remota. `opr-28-change-cableado` → PR opsRUN#116 (cableado de OPR-28 Change, E2E C1 a C8) con revisión independiente APTO; opsRUN#117 deja el ESTADO de opsRUN al día. Los dos abiertos, CI todavía no verde (`UNSTABLE`) y sin fusionar.
- 3 dic (noche): **SSH a Hetzner desbloqueado.** Henry quitó `Bash(ssh*)` y `Bash(/usr/bin/ssh*)` del `deny` de `~/.claude/settings.json` y dejó el bloqueo por caja: `ssh pinch-01*` y `ssh febor*` (con y sin `/usr/bin/`). JSON válido. Probado: `/usr/bin/ssh agentes-dev` responde (`ubuntu-64gb-hel1-2`, `~/Projects/opsRUN`). Respaldos `settings.json.bak` y `.bak2`.

**Pendiente**
- Henry: comprobación visual en el navegador (§D de la hoja): front v5, tablero sin «BzzzBX unavailable» 3 min, correo solo-HTML con asunto, tarjeta opsRUN y cabecera solo con Pinch.
- pinch-01, avisos viejos de `actualizar.sh`: O-6 sin atestación de opsRUN, 18 contenedores sin migrar a redes D59, GoTrue recibe `supabase.env` entero, la BD de identidad recibe secretos, `docker diff` > 100 rutas en presidio-analyzer y kafka. Sedimento sin borrar: `config/kafka-connect/mongodb/pinch-01.json(.save)`, `conectores/altas/gmail.borrador.json`.
- `.claude/launch.json` en relevo sin versionar (los permisos del agente no dejan `git add` en `.claude/`): commit de Henry o ignorarlo. Bzzz sigue en `puerta-cola-de-conexiones` con `ESTADO.md` y HANDOFF*.md de otras sesiones; opsRUN con `HANDOFF.md` suelto.
- Grupo A de opsRUN (4 dic, ~00:10 Bogotá). Lo lleva la sesión «Orquestar el lote del grupo A de opsRUN» (local_d7c9a8c9). **OK de Henry dado en esa sesión** para #119 CSP (`187d538`), #120 nombre de la caja (`e8f814f`), #121 B3 (`fee3a5a`), #122 G21 (`bd2fee5`) y #123 OPR-22 (`8db56b9`), todos APTO; un script los fusiona en orden (#121, #119, #120, #122, #123) cuando su CI quede verde (estaba en cola, ~90 min). #124 OPR-32 `write_po` (L11, `110de79`) en revisión RC; #118 modal de Requests (`23f6131`) en revisión REV2: después, OK de Henry por PR y head. Henry: decidir si se reescribe la historia de git que conserva el nombre de la caja (8 commits).
- 4 dic: **opsRUN#117 fusionado** con OK de Henry (`--merge --match-head-commit 9214071`, merge `6b64ccd`).
- 4 dic: **grupo A fusionado** con OK de Henry por head, CI 8/8 y APTO publicado: #121 (`fee3a5a` → `9b3524e`), #119 (`187d538` → `751154b`), #122 (`bd2fee5` → `8e45667`), #123 (`8db56b9` → `70d5038`), #120 (`e8f814f` → `1e191ec`, fusionado desde la cuenta de Henry fuera de esta sesión). #124 (`write_po`, `110de79`) y #118 (modal, `23f6131`): NO APTO publicado (#124: G83 estático deja escapar insert sin columnas o con alias; #118: toca CHANGELOG/ESTADO y no tiene checks de CI). #116: OK de Henry era para `9807719`, que quedó DIRTY y con Playwright grupo c en rojo (`scheduled.spec.ts` F2/F3); el head cambió a `491cb60`: necesita APTO y OK nuevos.
- opsRUN#116 (OPR-28 Change): C1 y C4 de `e2e/change-borrador.spec.ts` arreglados (C4 dependía de la fecha UTC del falso) en `9807719`, APTO independiente. **Falta el OK de Henry escrito en la sesión orquestadora** («OK #116 @9807719»): no acepta un OK reenviado. Borrar la rama remota `fase-servidor-segunda-red` (ya en main).
- Modal de Requests de opsRUN (opción A, maqueta PINCH): sin PR. Lo lleva la sesión «Modal de Requests: 4 e2e, capturas y PR» (corriendo el 3 dic, 23:20); las otras cuatro sesiones del modal están paradas en el mismo worktree y conviene archivarlas cuando salga el PR. Worktree `modal-requests-maqueta-56cf84`, rama `opr-modal-requests-maqueta`; las e2e iban en 81 de 161, sin fallos. Falta `supabase test db`, capturas, PR, CI y despliegue. Henry: revisar la redacción de OPR-26 §5.1 y §11.2.
- bzzz#589 (declarar `opsrun-produccion` como vecina, preventivo): abierto. La verificación del 3 dic ya da «VECINAS RED · LIMPIA» y V13–V15 de opsRUN cumplen. Henry decide si se fusiona como prevención o se cierra.
- Decisiones de Henry (grupo B): `confirmarEnlace` (otro cliente/propiedad), bzzz#540 doble aprobación vs OPR-23 P-H3, preguntas abiertas de OPR-18/29/34/36.

**Bloqueado / espera a Henry**
- D85-F (Hetzner): push de `d85-guarda-texto-gmail-h1e` (H1E) esperando «1. Yes». Es de bzzz pero protege los correos de opsRUN: mantener.
- bzzz #579/#566 (merge de main, locales): listos sin push. No son de opsRUN: Henry decide si siguen o se aparcan. (#586 ya fusionado en `2a9166f` y desplegado.)
- Externos (OPR-11, OPR-24, OPR-37, OPR-38, Paused, Reschedule/Cancel): no cierran esta semana sin BzzzBX/PINCH.

**Siguiente paso**
- 4 dic (~06:30 Bogotá): fusionados #121 (`9b3524e`), #119 (`751154b`), #122 (`8e45667`) y #123 (`70d5038`), cada uno con CI 8/8 y `--match-head-commit`.
- 4 dic (~09:32 Bogotá): **#118 fusionado por Henry** sobre `f7a8ef5` (el head con APTO), merge `b343f2e`.
- 4 dic (~11:50 Bogotá): **#120 fusionado** (`--merge --match-head-commit e8f814f`, merge `1e191ec`), con el OK del lote, CLEAN y CI 8/8. El grupo c en rojo no era código: los 4 servicios de runner de agentes-dev se reiniciaron juntos a las 06:27 UTC (`ActiveEnterTimestamp`, `NRestarts=0`) y el job recibió «shutdown signal» a mitad de los tests; pasó en el reintento.
- **#116 (`9807719`) ya no es fusionable: `CONFLICTING` con main** (choca en `src/app/_ventana/barra-acciones.tsx` y `paneles-accion.test.tsx`, que tocó #118). Resolver el conflicto cambia el head: hace falta APTO nuevo y OK nuevo de Henry. El OK sobre `9807719` ya no sirve. 4 dic (tarde): conflicto resuelto con merge de main en el head `491cb60` (sesión «opsRUN#116: resolver conflicto con main»). **Fusionado** con OK de Henry sobre `491cb60` (APTO, CI 8/8, CLEAN, `--match-head-commit`), merge `e17f489`. Lote del grupo A cerrado: #116–#124 en main.
- **#124 fusionado** con OK de Henry sobre `dae3cde` (`--match-head-commit`, merge `8effae5`).
- CI en agentes-dev: el `EACCES` sobre `/usr/local/bin/node` es un aviso inofensivo (symlink a nvm que `gha` no lee; setup-node usa el toolcache) y sale también en jobs verdes. No hay nada que arreglar. Sí queda la propuesta de cambiar `if: always()` del job `e2e` por `if: ${{ !cancelled() }}` (toca el workflow, requiere OK).
- Propuesta de prioridad (no decidida por Henry): #123 y #124 se pueden aparcar si el PO no se enciende esta semana.
- Después del lote: hoja de despliegue de pinch-01 con el nuevo main, comprobación visual (§D), decisiones del grupo B y deuda de opsRUN.
## Hecho
- 2026-12-01 (sesión orquestadora de BOb/D77, sin cambios en el código de Relevo): **BOb instalado en Febor y en model-01, con datos reales en Febor.** Henry corrió cada comando en las cajas.
  - Febor: ventana `ventana-bob.sh` (motor `7e274fe8`, 23 migraciones, F-58 OK; bob-web `855116e` sano y atestado; certificado de vecina; `feeder.env`; feeder con cron cada 15 min; `verify-deployment` con 0 fallos y 15 avisos; SigNoz confirmado). El certificado entró por la rama (b): el `cert-vecina.sh` de Febor es el viejo (`df1d9769`); la rama (a) dejó `clientes/bob.key` en la CA, se instaló a mano y Henry la borró con `shred`.
  - Primera carga (8 oct a 1 dic) con `ok:true`, pero las 8 `bob.proj_*` en 0: los conectores de Febor emiten su propio vocabulario (`pbx.llamada.*`, `whatsapp.mensaje.recibido`, `whatsapp.estado.*`, `business.failed`) y el feeder solo entendía el de BOb. La vista de Bzzz no traduce nada.
  - BOb-engine #89 (fusionado, `cf00193`): traduce ese vocabulario antes de `kindOf`. Revisión independiente NO APTO en `c22e15b` (un `sent` sin `actor.type` habría escrito `actor_type` nulo y tumbado la pasada), arreglado y APTO en `60b7a35`, CI verde, fusionado con `--match-head-commit`. Decisión de Henry: los envíos de WhatsApp de Febor quedan **sin atribuir por ahora** (sin `response_time`, contados en `untypedTurns`).
  - Imagen `bob-feeder:cf0019362237` construida en la Mac, firmada por Henry, subida a Febor y desplegada con `deploy.sh --feeder` (`rc=0`). Recarga del 8 oct a hoy: 55/55 con `ok:true`. `proj_metric_counts`: 2.697 llamadas contestadas como `resolved`/`human` en `pbx-febor`, del 8 oct al 1 dic.
  - La pantalla mostraba todo «No configurado» aunque había datos. Dos causas, las dos resueltas a mano en la base de Febor por Henry (configuración, no datos): (1) los 3 canales no declaraban capacidades ni actores; se declaró solo `pbx-febor`: capacidad `resolution` y actores `user=true, human=true, asa=false, arep=false`; los dos de WhatsApp siguen sin declarar. (2) `bob.organizations.telemetry_started_at` estaba vacío, y sin él toda celda sale `not_configured` (`telemetry_not_started`); se puso a `2026-10-08 13:46:36+00`, la primera señal de Febor en `bzzz.business_events`. **Es irreversible:** no se puede cambiar ni borrar y congela el slug `febor`.
  - Comprobado en producción (`bob.febor.bzzzbx.com`, «Este mes» = 1 dic): Resueltos 117 por persona y 0 por IA; la base daba 118 un poco después (una llamada más).
  - Abandonos del PBX (tarde del 1 dic): BOb-engine #90 (fusionado, `291ae9f`) cuenta como `abandoned_in_queue` (actor `user`) el `business.failed` del PBX con `pbx.llamada.resultado` abandonada o expirada, `pbx.llamada.exitwithkey` y `pbx.llamada.exitempty`; `busy`, `failed` y `desconocido` quedan en `other`. Mapeo firmado por Henry. Revisión independiente APTO en `c87bbea`, CI 7/7. Imagen `bob-feeder:291ae9f7b744` firmada por Henry y desplegada (`rc=0`); capacidad `queue` declarada en `pbx-febor`; recarga del 8 oct al 1 dic 55/55 `ok:true`: `abandoned_in_queue` 1.826 y `resolved` 2.713 en `pbx-febor`.
  - `ycloud-febor` declarado a mano por Henry: actores `user=true, human=true, asa=false, arep=false`, sin capacidades (solo da vida del canal mientras los envíos sigan sin atribuir).
  - Recoger a mano en Febor y en model-01 (`postgres.env` del instalador y la copia de la llave del rodeo): `recogido` en las dos.
- 2026-11-24 (sesión orquestadora de BOb v1, sin cambios en el código de Relevo): **D77 firmada por Henry y fusionada en Bzzz**; reemplaza a D76 en dónde corre BOb. La app y el feeder de BOb corren **al lado** de la caja (compose propio en `/opt/bob`, contenedores `bob-*`, deploy y vuelta atrás propios), sobre la base y el GoTrue de la caja (esquema `bob`; roles `bob_app`, `bob_feeder`, `bob_ai_ro`; nunca service role) y detrás de su puerta (`puerta-apps@file`). El feeder lee de BzzzBX por un servicio nuevo de la caja, `bzzz-vecinos` (vistas con versión por HTTP, mTLS por app, cada lectura auditada). §2.8 fija las convenciones de vecinas (P-H19): un prefijo por app, `<v>_migrador` dueño solo de lo suyo, esquemas y roles los crea el alta en Bzzz, lo de fuera del esquema va en `config/supabase/vecinas/<v>.sql`, chequeos V13–V15. Fusionados #421 (`69a6313d`), #425 (`f9727289`, confirmación de la firma) y #423 (`ef6c0d8f`, O-6: «(a) ahora, (b) después»: en v1 una cuenta de la caja pasa la primera capa de la puerta de todas las apps; papeles por app antes de la primera cuenta que no deba ver todo). opsRUN se alineó a §2.8 en su propio repo (`bzzz_writeback_opsrun`, `opsrun_migrador`). Publicados en Relevo, con OK de Henry al texto: el aviso a Federico en BOB-6 (P-F1 a P-F3 y F-41) y el comentario a opsRUN en OPR-6.
- 2026-11-21/24 (sesión orquestadora de BOb v1, sin cambios en el código de Relevo): coordinó las sesiones de BOb-engine, Bob-New y Bzzz y revisó cada PR sensible con un subagente independiente antes de recomendar la fusión. Henry decidió cada fusión, firma y archivo.
  - Bzzz: D76 (BOb v1 dentro de la caja, mínimo de la etapa 4) firmada por Henry y fusionada (#400 `7c15bc3`), con O-1 a O-7 respondidas. Fusionados también, por orden suya: #398 (secretos y runbook de la primera vez en lab-02, más `medir-puerta-bob.sh`), #394, #407 (atestación firmada de la imagen; `config/bob/firmantes_imagen` vacío hasta que Henry ponga su llave) y #408 (`roles.sql` ya no imprime las contraseñas de los roles en el registro del primer arranque). CI de `main` en verde (`2819e1e`).
  - BOb-engine: #45 y #46 (F-27 cerrado con (c)) y #47 (`c23b686`, el guard de salida a red falla cerrado ante extensiones, servidores foráneos y lenguajes no confiables). #40 (Slice 3) y #43 (F-46) esperan a Federico.
  - Bob-New: ASVS L2 de la caja en #40, #41, #42, #43, #44, #47, #48 y #50 (cabeceras, origen y Content-Type, límite de login y log de accesos, simulador cerrado en la caja, escritura de config tipada, cookies `__Host-`, escape de lo guardado). CI de `main` en verde (`8b39cfc`).
- 2026-11-18 (sesión arnés, sin cambios en el código de Relevo): choque de números. D60 se firmó esa mañana en Bzzz (#338) para el lote en la raíz (SendGrid, PIN-44), y BZZ-19 se lo había prometido a P5. Henry reasignó: **D61** para la alerta 14 por detecciones (como se dijo en BZZ-3) y **D62** para P5. La corrección quedó publicada en BZZ-19 con marca normal, por orden de Henry; el turno siguió en Federico. Fusionados por orden de Henry el mismo día (BOb-engine #18 `66c0399`, Bzzz #343 `1a06a06`, Bzzz #344 `66ef386`); los choques de `CHANGELOG` se resolvieron conservando todas las entradas, y los checks se corrieron en local:
  - BOb-engine #18: los insumos de P5 al día como D62, todavía sin firmar. Q1–Q3 decididas (Q3 en su forma del 15-nov), el alimentador de referencia como primer dueño de `bob_feeder`, la condición de la migración fallida en §6.2 (nueve archivos sin `BEGIN … COMMIT`) y F-21/F-22 detrás del contrato 0.5.
  - Bzzz #343: D61 y D62 reservadas en el registro, con la fila del choque de D60; insumos de D61; insumos del estándar de clasificación, sin número y con el PDF v0.9 leído (descargado con permiso de Henry). §3.9 junta en qué difiere el PDF de lo respondido en BZZ-10. La 006 queda como aplicada según Henry, sin evidencia en el repo.
  - Bzzz #344: las 6 reglas de Febor que no iban al centro (14, 16, dt04, dt05, dt06 y dt18) pasan a ir también al centro. Incluye la nota de dt04–dt06 en `alerts/clientes/README.md` y el ensayo en lab-02 escrito sin correr (`docs/PLAN_alertas_de_febor_al_centro.md`).
- 2026-11-17/18 (sesión arnés, sin cambios en el código de Relevo): repasadas las tarjetas de Bzzz en turno de Henry contra los repos de Bzzz y BOb-engine. Publicadas en Relevo, con marca normal y el turno pasado a Federico, las respuestas de BZZ-19 (P5: orden de firma, alimentador de referencia como primer dueño de `bob_feeder`, número D60, que el 18-nov pasó a D62, el ensayo de migración fallida en lab-02 como condición antes de la primera ventana, F-21 y F-22 detrás del contrato 0.5), BZZ-3 (alerta 14 por detecciones como decisión nueva D61 que reemplaza ese punto de D38; dt04–dt06 siguen como alertas de operador; todas las reglas de Febor también al centro) y BZZ-10 (el estándar de clasificación v0.9 adopta `bzzz.categories` de D58; sin categoría: lista vacía para lo vivo y DLQ para fuentes y reglas nuevas, lo que acota D58 58.5; `evidence_kind` con los cinco valores de Federico; número pendiente).
- 2026-11-14/17 (sesión arnés, sin cambios en el código de Relevo): en Bzzz se fusionaron #317 (banco de 64 identificadores escritos en chat contra Presidio: 32 se escapan, entre ellos la cédula sin «cc» delante en 9 de 10 formas; objeciones 11–18 en §9 de D55), #334 (nota fechada en D54: el correo a SigNoz salió el 15-nov) y #335 (insumos de D59, la salida de la caja, R-05, BZZ-18). Para #335, con autorización de Henry, en `bzzz-lab-02`: medición sin cambios (29 de 31 contenedores llegan a internet) y ensayo de (o1) con su vuelta atrás (tres redes internas en caliente, 6 s de corte, sin parar contenedores; solo salen los cinco de `bzzz-edge`; la caja quedó como estaba). Los checks de #317 se corrieron en local y quedaron como comentario en el PR, porque GitHub Actions está bloqueado por facturación. Publicadas en Relevo las respuestas de BOB-14, BZZ-8 y BZZ-18, con el turno pasado a Federico en las tres.
- 2026-11-13/14 (sesión arnés, sin cambios en el código de Relevo): D54 firmada por Henry y fusionada (Bzzz #280), con nota fechada de que el correo a SigNoz lo firma Federico desde una dirección de rol (#305). En Bzzz se fusionaron además #293 (guard de la sal y ensayo de D53 en lab-02), #306 (BOB-18), #307 (insumos de D55, BOB-14), #308 (registro de números de decisión, `docs/decisions/REGISTRO.md`, con guard en CI), #309 (insumos de D56, BOB-15) y #296; Bzzz queda sin PRs abiertos. En BOb-engine, el PR #17 (contrato 0.5) recibió los rulings del 13-nov y la condición de fin de §8.6, sin fusionar. Publicadas en Relevo las respuestas de BZZ-8, BOB-6, BOB-14, BOB-15 y BOB-18, con el turno pasado a Federico en las cinco. Archivadas las sesiones del borrador de BZZ-8 y de la doble sal.
- 2026-11-12/13 (sesión arnés, sin cambios en el código de Relevo): respuestas publicadas en Relevo por pedido de Henry, con su turno pasado a Federico: BOB-6, BOB-14, BOB-17, BOB-8, BOB-15, BZZ-3 y BZZ-8 (BZZ-8: el borrador de SigNoz pasó a D54 y el ensayo de community en lab-02 sigue abierto). En Bzzz se fusionaron #297, #298, #299, #300, #301, #302 y #303, y se archivaron las sesiones que cumplieron su objetivo. Ver «Arnés» abajo.
- 2026-10-28: Fase 8 en producción, con autorización de Henry. Backup previo (`backup.yml`, artifact `relevo-backup` del run 40751500542, hasta 2027-01-26); `supabase db push` aplicó `20261028120000_miembros_lectores.sql` en `relevo-staging`; verificado: 14 miembros como editor, default `lector`, solo `profiles` fuera de `puede_editar()`, las 6 funciones `security definer` de la lista y ningún proyecto sin editor. PR #15 mergeado (`3e55d87`) y desplegado en Vercel.
- 2026-10-28: Fase 8 implementada con TDD.
  - Migración `20261028120000_miembros_lectores.sql`: `project_members.acceso` (`member_access`, por defecto `lector`; los actuales quedan `editor`), `puede_editar()` en toda política de escritura (tareas, respuestas, adjuntos, Storage, categorías, repos, miembros, proyecto, empresa), políticas de update y delete en `project_members` con el trigger `guard_project_member` (último editor, turnos abiertos), trigger `guard_task_turn` (un lector no tiene el turno), `profiles` acotado y `create_project(…, editor_ids, lector_ids)` que exige ser editor.
  - Tests: `lectores.test.sql` (53) con los dos guards (políticas de escritura y funciones `security definer`), vistos fallar antes de la migración y otra vez con una política y una función de prueba. Ajustados `datos`, `empresas`, `github`, `trabajo` y `login` (perfiles solo con proyecto en común) y el seed (Henry y Federico editores).
  - MCP: `requireEditor()` antes de cada herramienta de escritura ("Tu acceso a X es de solo lectura."); en `adjuntar` corta antes de subir el archivo. `resolveTurn` solo ofrece editores.
  - Web: etiqueta "Solo lectura", sin controles de escritura para el lector (sí descarga), lista de miembros con acceso en ajustes (cambiar, quitar, sumar con acceso), "Salir del proyecto", selector Editor/Lector en nuevo proyecto (visible solo para editores), turno solo entre editores.
  - E2E `lectores.spec.ts`: web, API de Supabase directa, `finalize` y MCP.
  - Revisión (`/code-review`, 6 hallazgos) atendida en el PR 15: `guard_task_turn` ya no revela nombre ni acceso a quien no es editor (RLS rechaza primero); guard que rechaza políticas de escritura con OR; las acciones de la web detectan 0 filas y responden "Tu acceso a X es de solo lectura."; el select de acceso vuelve al valor real si la base rechaza; `canCreateProjects` salió de `getViewer`; casillas sin marcar anotadas en la ADR y el PLAN.
- 2026-10-28: diseño de la Fase 8 alineado con Henry (grill de 20 preguntas). ADR `docs/adr/0002-miembros-lectores.md`, Fase 8 en `PLAN.md` y términos Acceso, Editor y Lector en `CONTEXT.md`.
- 2026-10-12: importación de TBT ejecutada en producción por Henry: Fuerza de Fuerza → TBT con 4 categorías (TBT-1 a TBT-8, 22 respuestas, 24 adjuntos) y Pinch → JobRun (JR), con Henry y Federico como miembros.
- PR #13 mergeado (seed y PLAN con 4 categorías).
- PR #12 mergeado; migración `20261012180000_empresas_categorias.sql` aplicada en producción por Henry (los 5 proyectos quedaron en Boss).
- El Doc de TBT tiene 4 pestañas, no 5 ("Fly.io Account and more" es una sección de TBT.Cafe): seed y PLAN corregidos.
- Script de importación de TBT probado en local (8 tareas, 22 respuestas, adjuntos verificados; idempotente).
- Migración `20261012180000_empresas_categorias.sql`: `companies` (la empresa Boss toma los proyectos actuales), `categories`, `tasks.category_id` con llave foránea compuesta, RLS, `create_project` con empresa e historial de cambios de categoría.
- App: barra lateral y vista de proyectos agrupadas por empresa; empresa en el diálogo de nuevo proyecto; filtro por categoría en el tablero; categoría en la tarjeta, al crear la tarea y en el detalle; gestión de categorías en los ajustes del proyecto.
- MCP: `crear_tarea` acepta `categoria`; `ver_board` filtra por categoría; `ver_tarea` y `resumen_proyecto` la muestran. `import-doc` acepta `categoria`.
- Tests: `empresas.test.sql` (12, vistos fallar al quitar la llave compuesta y el RLS), E2E `categorias.spec.ts` y casos nuevos en `mcp.spec.ts` y `board.spec.ts`.

## Pendiente
- Subir a mano los adjuntos que quedaron como enlace: TBT_Title_Package_02.zip (TBT-4), TBT_Work_Order_Chains_01.docx (TBT-6), TBT_Admin_Tool_Atlas_01.docx (TBT-7), MetaMAP_v0.56.4_developer.zip (MMAP-5) y los dos documentos de BZZ-3.
- Conectar `hdgarzon/tbt.cafe` a TBT: requiere instalar la GitHub App en la cuenta personal de Henry.
- Conectar el repo de JobRun (por definir) y nombrar las ramas con el ID de la tarea para que se vinculen.
- Operación: alertas 5xx en Vercel, rotar la secret key de Supabase, decidir el paso a Supabase Pro.
- Cierre de la Fase 6: archivar los Google Docs de Boss y de TBT.

## Bloqueado
- Nada.

## Siguiente paso
- Arnés: lo que dejaron abierto BOb-engine #18 y Bzzz #343 y #344, ya fusionados. Ninguna caja cambió: las reglas de Febor llegan al centro solo tras el ensayo en lab-02 y el cambio en Febor, cada uno con su autorización.
  - #343, estándar de clasificación: decidir si se le pide a Federico una v1.0 o si la decisión nombra las diferencias con el PDF (§3.9: `signal_categories` frente a `categories`, lista vacía, `evidence_kind` en toda señal, Mechanical como prueba también sobre negocio, `synthetic`). Asignar el número. En BZZ-10 falta corregir «solo Pinch llena las categorías»: hoy no las llena ninguna fuente. El borrador estaba en el scratchpad de la sesión y no se publicó; conviene mandarlo junto con la respuesta sobre la v1.0. Falta también saber en qué cajas está la 006.
  - #343, D61: es más grande de lo que se dijo en BZZ-3. `bzzz.detections` no tiene columnas de patrón, entidad ni id. La alerta 05, `verify-deployment.sh` y el panel de autoobservación toman cualquier fila como señal de que Flink vive. Además faltan piezas de D38.
  - #344: el centro guarda las 4 de Digiturno como `sin-clasificar`, sin SLA, hasta que se enmiende D18 (propuesta: dt04–dt06 en S3 y dt18 en S2). La 14 y la 16 tampoco van al centro en lab-02 ni en model-01, y arreglarlo ahí lo decide Henry. El ensayo en lab-02 y luego el cambio en Febor necesitan cada uno su autorización.
  - #18: confirmar que «el Supabase de la caja es solo identidad» (Q3) no choca con §5.1, que propone el esquema `bob` en `supabase-db`. En el #17, `Documentation/contract-amendments.md` (línea ~1438) todavía dice que P5 «toma el siguiente número libre» y debe decir D62.
  - lab-02: ensayo de una migración que falla a mitad de la cadena, con dump antes. Necesita la autorización explícita de Henry.
  - `/abogado-del-diablo` sobre D59 y sobre P5 (D62) antes de firmar.
- Tarjetas en turno de Henry en Relevo: BZZ-11 y BZZ-13 son de criterio (¿Digiturno es fuente propia o sección del paquete de la PBX?, frena la puerta G1; ¿Kardex es de Febor?; postura sobre extractores como clase; ¿alertas para la comprobación de llamadas perdidas y el contador de forma del audio?). BZZ-14 (WhatsApp) y BZZ-15 (formularios web) se pueden preparar leyendo conectores y mapeos. BZZ-16 (runbook v2 aplazado) es solo acuse de recibo.
- Henry: invitar a una persona de afuera como lectora a un solo proyecto y comprobar que ve "Solo lectura" y no puede cambiar nada (último punto del "Hecho cuando" de la Fase 8; pasos en `RUNBOOK.md`, "Invitar a alguien").
- Atender también BOB-7 (Handoff) y BOB-11 (Decisión), en turno de Henry.

## BOb en Febor (al 2026-12-01)
- **Lo que muestra hoy:** llamadas contestadas y abandonadas en cola del PBX, por canal y hora. Vacíos: por agente (`actor_metrics`: los agentes de Febor no están dados de alta en BOb), salud del canal (`channel_health`: Febor no manda sonda `uptime_probe`), tiempos de WhatsApp (sin atribuir, decisión de Henry), sentimiento, detecciones y entregas. `ycloud-atencion-febor` sigue callado.
- **No relanzar la ventana de Febor:** `ventana-bob.sh` y su paquete traen el feeder `fee110e`; relanzarla reinstala el feeder sin el vocabulario de Febor ni los abandonos. Antes de otra ventana, rehacer el paquete con `291ae9f` (o posterior).
- **Tras el miércoles:** actualizar el Bzzz de Febor a `bd3d899` o después (`cert-vecina.sh` viejo); decidir agentes, atribución de WhatsApp y sonda; Bob-New #85 (dos decisiones de Henry: quién escribe en la pantalla de canales y si se bloquea cambiar `source_key` con telemetría); Bob-New #84; fusionar `release/febor-v2` en `main`.

## BOb v1 al lado de la caja (D77, al 2026-11-24)
- **O-3 (la cadena de BOb se aplica con `postgres`):** BOb-engine #48, borrador. La cadena completa ya aplica como `bob_migrador` en CI; falta el check «Contracts, schema and naming», la lista de trabas con su remedio (grant en `bob.sql` o cambio de migración) y P5 §6.2. Propuesta de D77: aplicar la cadena actual una vez con `postgres` y lo siguiente con `bob_migrador`.
- **Por construir en Bzzz (de D77):** sacar `l7-bob.yml` de Bzzz en un PR aparte; `bzzz-vecinos` (V1–V12); `generar-secretos-vecina.sh` y el alta por vecina (`config/supabase/vecinas/<v>.conf`); que los scripts de alta pregunten «¿para qué aplicación?» (O6-3); `scripts/rutas-de-aplicacion.py` (V11) reconoce una app por estar en `bzzz-app` y con BOb al lado diría «sin rutas».
- **Henry, en Bzzz:** correr lab-02, ahora con el diseño de D77; qué hacer con las cajas iniciadas antes de #408; su llave SSH pública en `config/bob/firmantes_imagen`; los umbrales de la puerta (O-4); `pg_net` y las extensiones fuera de las cinco aprobadas antes de model-01 y Febor; las cuentas de Febor a mano con `provision-user.mjs`; la lista de cuentas por caja, junto a los secretos de cada caja (O6-2).
- **Federico (BOB-6):** aceptar el contrato 0.6 (destraba BOb-engine #40 y #43 y Bob-New #37), F-41, y P-F1 a P-F3 (3.7 como vistas de `bzzz-vecinos`, el box check sobre la imagen de la caja, el aviso aparte de 0.6).
- **opsRUN (OPR-6):** su lista de roles y el máximo de conexiones del pool, para el alta.
- **Abierto en Bob-New:** #45 (bump de parche). Los PRs de ASVS #40–#54 están fusionados.

## Seguimientos de BOb (tras el miércoles 2 dic)
Antes vivían en el scratchpad de la sesión orquestadora; se borran si la Mac reinicia.
- **Más data real en Febor** (hoy ~15–20 % de lo que BOb puede mostrar):
  - Abandono de llamadas: hecho el 1 dic (BOb-engine #90). Queda por decidir si `desconocido` (319 al 1 dic), `busy` o `failed` cuentan, y qué hacer con los reenvíos del mismo id con otro resultado (alertas 23 y 24 de Bzzz): hoy cuentan dos veces y, si el primero fue abandono, `interaction_duration` se mide desde él.
  - Agentes de Febor en BOb, para `actor_metrics` (hoy 81–100 refs desconocidas por día). Decide Henry.
  - `ycloud-atencion-febor` callado: destraba resueltas, escaladas y atribución de WhatsApp. Depende de Febor y su proveedor.
  - Sonda `uptime_probe` en Bzzz, para `channel_health`.
  - Atribución de los envíos de WhatsApp: hoy sin atribuir por decisión de Henry (1 dic).
- **Que Febor no quede frágil:**
  - Rehacer el paquete de la ventana con el feeder `291ae9f`: el actual trae `fee110e` y relanzarlo lo reinstala sin el vocabulario de Febor ni los abandonos.
  - Actualizar el Bzzz de Febor a `bd3d899` o después (`cert-vecina.sh` viejo, `df1d9769`). Después de bzzz #554, correr antes `sudo /opt/bzzz/scripts/secretos-vecinos.sh` o `actualizar.sh` sale con rc 1 y no toca ClickHouse.
  - bob-web `855116e` (texto D55, Bob-New #80) construida sin firma en `~/entrega-febor-v3-web-855116e`: firmar y desplegar en la siguiente ventana.
  - Portal BOb: pantalla para declarar `channels.source_key`, `lag_seconds`, `idle_bound_seconds`, `adapter_kind`, capacidades y actores del canal, y quién fija `telemetry_started_at` al dar de alta un cliente (D-18 pide que lo diga la plataforma). Hoy todo es SQL a mano en la caja, como se hizo en Febor el 1 dic.
  - `pbx-febor`: `lag_seconds` e `idle_bound_seconds` vacíos; sin `idle_bound_seconds` no se mide `abandoned` (el abandono en conversación; el de cola ya se mide).
  - No declarar `queue` en otro canal hasta decidir qué pasa con los ceros: hoy solo el PBX tiene de dónde contar abandonos, y un canal con `queue` sin esa fuente mostraría «0 abandonos» como dato observado (hallazgo de la revisión de #90).
- **Código y fusiones:**
  - PR menor en BOb-engine tras #90: actualizar `docs/contracts/projection-contract.md` 3.7 (sigue diciendo que el feeder no cuenta `abandoned_in_queue`), el test «the table is the only way in» que no lo impone, y una prueba pura con un canal que declare `queue`.
  - Bob-New #85: aplicar las decisiones de Henry del 1 dic (solo admin escribe; 409 al cambiar `source_key` con telemetría), luego CI, revisión APTO y su OK.
  - Orden: BOb-engine #84 (D55) antes que #85 (4b), o `supabase db push` rechaza migraciones con fecha anterior.
  - Fusionar `release/febor-v2` en `main` al terminar (`main` no tiene #81). Portar a `main` el arreglo de #81.
  - D55: el relay debe leer `bob.sentiment_switch` (interruptor apagado por defecto en Febor) y tener prueba.
  - La huella de instalación incluye `ESTADO.md`, `CHANGELOG` y `changes/`: un PR solo de docs cambia la huella firmada. Decidir.
  - Feeder: decidir `restart: "no"` o timer en compose (con `unless-stopped` entra en bucle).
  - Runbook `ACTUALIZACION-BOB-COMPLETO.md`: copiar `pasada-feeder.sh` a `/opt/bob`. Bob-New: el runbook v1 omite `BOB_VECINOS_TENANT` en `caja.env`.
  - Bzzz: el alta debe reescribir y recargar el hba si falta la línea de `bob_migrador`; quitar la línea `FUERA=` obsoleta de `bob.conf:23`; `OPERACION_bob.md` desactualizado (`DOCKERFILE`, firmantes); `cert-vecina.sh` como bzzzops deja la llave en la CA si no puede escribir en `/opt/bob/secrets`.
  - Hallazgos bajos de revisión: BOb-engine #83 (`bob_cell_provenance` cuenta RUM como meca; CI no ensaya 12→6, parche en `~/entrega-febor-v3/be-v2-ci-actualizacion.patch`), BOb-engine #85 (G9 no ve `WHEN OTHERS` con SQLSTATE 23503; claims mal formados dan 22P02), Bob-New #75 (guard de rutas de escritura), Bob-New #78 (redacción del registro), bzzz #527 (expiración del certificado sin prueba), `desinstalar-bob.sh` (G3 rechaza una caja parada antes de B8b).

## Arnés (Bzzz y Relevo)
Alcance fijado por Henry: el arnés solo mira Bzzz y Relevo; cada otro proyecto tiene el suyo (BOb-engine se tocó solo para BOB-6, por pedido suyo). Lo de Bzzz vive en su propio `ESTADO.md`; esto es solo el índice de lo que espera a alguien.
- **Cuenta de GitHub:** la facturación de BossTechnology quedó arreglada el 21-nov; Actions corre otra vez en los tres repos.
- **Henry, firmas:** D62 (P5, capa de aplicación de BOb en las cajas; insumos al día en BOb-engine #18; antes, `/abogado-del-diablo`). D61 (alerta 14 por detecciones; insumos en Bzzz #343). El estándar de clasificación (insumos en #343, sin número). D59 (salida de la caja, R-05; recomendada (o1), ya medida y ensayada en lab-02; antes, `/abogado-del-diablo`). D55 (relay del chat en la caja, forma γ; `docs/INSUMOS_D55_relay_de_chat_en_la_caja.md`; `/abogado-del-diablo` ya hecho el 14-nov, sus 7 objeciones son §9 preguntas 11–18; la 11 es tuya: ampliar `CO_CEDULA` de D28 a «documento», «doc», «TI», «PPT» antes de firmar o no; la 14 quedó medida: un conector de `bzzz-data` llega a `www.googleapis.com`) y D56 (E.164; `docs/INSUMOS_D56_telefono_en_E164.md`). Al firmar D55 se añaden las notas a D46 y D51 que están en su §8. En BOb-engine, revisar los campos [PROPOSED] de §8.6 y firmar el contrato 0.5 (PR #17).
- **Henry, en las cajas:** declarar `REGION_MIEMBRO=CO` en Febor y leer con `conector_tel_forma` la forma de YCloud (y Pinch); guardar en `evidence/CLIENTES/` la lectura del 2026-11-13 02:54 UTC; llave Admin temporal en Zerrano y Febor (D43); clave de `ycloud-atencion`; qué hacer con `bzzz-latido-conectores`, que corre en lab-02 desde `/data/bzzz/misc/latido-conectores/` y no está en el repo; regla 17 (necesita la clave de SigNoz); qué hacer con `secrets/seudonimo.env.anterior-2026-11-13` en lab-02; si se rota la sal de alguna caja de cliente.
- **Federico:** BZZ-19 (respondida el 17-nov y corregida el 18-nov: P5 = D62), BZZ-3 y BZZ-10 (respondidas el 17-nov); en BOB-14, las tres preguntas de D55 (el registro de la aceptación de Febor, quién usa la etiqueta y para qué, quién recibe los avisos de retiro del modelo); BZZ-18 (D59); BOB-6, BOB-15 y BOB-18.
- **Terceros:** David (OTLP de feborback, Febor Virtual, Ventas de Zerrano); Febor (Digiturno); el tercero de la centralita (las dos preguntas del 12-nov).
- **Bzzz, fuera de alcance visto de paso:** `pruebas/probar-guiones-citados.sh` está en rojo en `main` por un `paso.sh` de evidencia que nadie cita; la línea «D1–D32» de su `CLAUDE.md` está desfasada y podría apuntar al registro.
- **Bzzz, PRs abiertos:** #323 y #324 son de Pinch y de otras sesiones; el arnés no los toca.
- **Bzzz, comprobador de docs:** `scripts/comprobar-docs-oficial.py` da `no-cumple` en `main` (13 fichas de fuentes que faltan, p. ej. `zendesk` y `ycloud-atencion`); ningún workflow lo corre.
- **Checkout de Bzzz:** sigue en `puerta-cola-de-conexiones`. Quedan sin rastrear, a propósito, los `HANDOFF*`, `notas-david-grossRevenue.md` y `docs/comercial/{camaras_4500,febor,fondos,pinch,wog}`.

## Notas de sesión
- 2026-12-01 (orquestadora BOb/D77): tres lecciones de caja. (1) `deploy.sh --feeder` o una pasada con `ssh -t` se congela: con terminal, `docker compose run` queda en segundo plano y el sistema lo para (`Tl`) hasta el timeout de 600 s, y `deploy.sh` lo toma por imagen enferma y vuelve atrás; se corre sin `-t`, con `sudo -n` y `</dev/null`. (2) Con un uplink lento, sembrar en la caja el tar de la imagen anterior con el nombre nuevo y repetir el `rsync`: viajan solo los bytes distintos (158 MiB en segundos); el sha256 del tar se compara con la atestación antes de desplegar. (3) Si el bastión no responde, mirar primero si cambió la IP pública de Henry (`curl -s https://ifconfig.me`): el centro solo abre el 22 a IPs listadas.
- 2026-11-24 (orquestadora BOb v1): cada sesión se encarga de lo suyo; la orquestadora de BOb solo pasa a otra lo que BOb necesita, y no fusiona ni dirige trabajo de otro proyecto (orden de Henry). Una nota fechada no se reescribe: si queda mal, otra nota fechada la corrige. Si un PR recibe commits después del OK de Henry, se le confirma la cabeza nueva antes de fusionar.
- 2026-11-21/24 (orquestadora BOb v1): un número de decisión se toma de `REGISTRO.md` en `main` justo antes de pedir la firma (D75 lo tomó otra sesión; la de BOb fue D76). Antes de dejar trabajo desatendido, pedir que el Mac no duerma. Fijar cada fusión a la cabeza revisada (`--match-head-commit`). Un CI rojo en `main` por «Rate exceeded» o puerto ocupado es del runner: se relanza el job, no se toca el código.
- 2026-11-18 (arnés): una promesa de número en una tarjeta no reserva nada. D60 se le prometió a P5 en BZZ-19 y otra sesión lo firmó para Pinch horas después. Lección: un número se reserva en `REGISTRO.md` al prometerlo, no cuando se escriben los insumos. Y antes de responder sobre un estándar adjunto, leer el adjunto: el PDF v0.9 difería de BZZ-10 en más puntos de los que se vieron leyendo solo la tarjeta.
- 2026-10-12: diseño alineado con Henry (Empresa → Proyecto → Categoría, Henry y Federico en todo, importar TBT con historial). Implementado y probado en local.
- 2026-10-12: Fase 7 en producción; importación de TBT preparada y probada en local.
- 2026-10-23: revisión de pendientes; ESTADO al día.
- 2026-10-28: Fase 8 implementada. Decisión de UI tomada sin preguntar: en el diálogo de nuevo proyecto nadie viene marcado por defecto (antes venían todos), para no sumar por accidente a una persona de afuera a cada proyecto nuevo.
- 2026-11-12/13 (arnés): el corte del centro de Bzzz fue un impago a Hetzner, no fail2ban ni un ataque; Henry pagó y la IP nueva quedó en firewall-1. Lección: en el checkout de Bzzz, scripts dentro de `bash -euo pipefail` y worktrees en el scratchpad, porque un `cd` fallido en zsh hizo correr comandos en el checkout principal (se deshizo sin subir nada).
- 2026-11-13/14 (arnés): los subagentes trabajaron cada uno en su worktree del scratchpad y dejaron PR y borrador sin publicar; Henry decidió cada fusión, número y publicación. Lección: un guard que descubre (el del registro) también rompe su propio banco cuando el banco fija a mano lo que debía calcular; se arregló haciendo que lo calcule.
- 2026-11-17/18 (arnés): Federico cerró BZZ-8 y BZZ-17 el 17-nov. Lección: antes de responder un estándar o una propuesta, contrastarlo con lo ya construido y firmado; el v0.9 de BZZ-10 renombraba un atributo que D58 ya tenía en las cuatro cajas.
- 2026-11-14/17 (arnés): en una caja, el guion que cambia redes se ensaya con foto de IP y alias y vuelta atrás en el mismo guion. Lección: los contenedores ya terminados no tienen IP y hay que reconectarlos solo con alias; y la hora de la caja va en UTC, así que los recuentos de registros se hacen con ventanas fijas, no con `--since` de un día.
- 2026-10-28: grill del miembro lector. Inventario de escrituras: `companies` se renombra con `is_company_member`, `create_project` es security definer y deja crear proyectos a cualquier miembro, `project_members` no tiene update ni delete, y no hay guard que descubra políticas de escritura.
