# ESTADO.md

> Actualizar al cerrar cada sesión. Es lo primero que lee la siguiente.

## Tarea actual
- Fase 8: miembros lectores. En producción (PR #15, migración aplicada). Falta solo invitar a una persona de afuera como lectora y comprobarlo.

## Handoff carril BOb: módulos de IA para Carlos y ruta de engines (8 dic, sin cambios en el código de Relevo)
- **Hecho:**
  - Guía para Carlos: `BOb-guia-carlos-modulos-ia.md` (raíz de relevo, sin commitear). Explica la arquitectura, el entorno local, el estado de los 5 módulos de IA, el orden y las reglas. No lleva fechas. La sección 6 la actualizó la sesión de decisiones.
  - Henry firmó las decisiones que bloqueaban a Carlos (D55, anomalías, BObee, temas, coherencia y proceso). Quedaron en BOb-engine PR #100 (ADR 0002-0007 más una enmienda); la revisión se corrigió en `73bd6b7`.
  - Análisis de los documentos de visión (Real_Time_Central_Intelligence_Vision_ES_v1.1, AI_MOTIF, MOTIF_Product_v1-1-1) contra BOb: lo hizo la sesión «Ruta de implementación». El archivo `vision-mo…` está en la carpeta de notas compartidas.
  - Pausada la tarea programada «Orquestador de arneses cada 4 h»: creaba una sesión nueva en cada pasada. Las 6 sesiones que dejó siguen sin archivar, por decisión de Henry.
  - Pausado el aviso por correo de cada 10 minutos (cron de sesión), por pedido de Henry.
- **Pendiente:**
  - Henry firma el rol del timer y fusiona BOb-engine#100.
  - Decidir si la guía de Carlos se commitea (y dónde) y si va en PDF. Luego enviársela, junto con las tarjetas de Relevo 12, 14 y 16 y el handoff v1.2.
  - Henry lee el análisis de visión y firma las decisiones de la ruta de engines.
- **Bloqueado:** nada técnico. Todo espera firma o decisión de Henry.
- **Siguiente paso:** sesión nueva. Leer el reporte de la sesión «Ruta de implementación» y el archivo `vision-mo…`, y llevar a Henry por sus decisiones (con `/abogado-del-diablo` para las caras).

## Handoff despliegue opsRUN e17f489 en pinch-01 (7 dic) — DESPLEGADO Y REVISADO
- **Hecho:** Henry desplegó `e17f489` en pinch-01 con `reportes/despliegue-pinch01-7-dic.md` (§A cuadró, migración `20270103130000_write_po_reenvio` aplicada, humo y guard de secretos en verde, contenedor `healthy`). El «Loading board…» era la pestaña de Claude in Chrome congelada, no el servidor: en una ventana normal de Henry el tablero carga. Además `b343f2e..e17f489` no toca `page.tsx`, `lib/tablero/*` ni `lib/sesion/servidor.ts` (G21 de #122 solo cambió un test). §D completa: D.3 (307 a `/sign-in`) y la cabecera CSP comprobadas con curl; D.1, D.2, D.4 en consola y D.5 las confirmó Henry. Con su OK se comentó en OPR-28 y OPR-22 que `e17f489` corre en pinch-01 (normal, sin pasar turno).
- **OPR-11 (7 dic):** Henry le pide a Renzo por WhatsApp dos llaves de Anthropic: una para la IA de opsRUN (Haiku) y otra para Rossi (Opus), cada una en su workspace con tope de gasto, y pregunta si la cuenta tiene ZDR. Las llaves no van atadas a un modelo. La de opsRUN va en el `.env` de pinch-01 (BzzzBX), nunca en opsRUN: `una-sola-salida.test.ts` prohíbe el SDK de Anthropic. Falta además la capa de IA en Bzzz (`v1/opsrun/ai_analisis`, `ai_propuesta`).
- **Pendiente (Henry):** cerrar OPR-28 y OPR-22 desde la web. Confirmar que no queda `/home/bzzzops/opsrun-e17f489.bundle` en la caja (paso F).
- **Bloqueado:** nada.
- **Siguiente paso:** cierres de OPR hechos el 7 dic con OK de Henry: OPR-5 y OPR-60 en Terminado (OPR-60 con nota que pasa a OPR-21 la decisión en `docs/decisions` de Bzzz, que no existe, y la prueba en navegador de la cookie `__Host-` y la IP real en Traefik). OPR-62 sigue abierta: falta que Henry decida DX-2 (asunto, cuerpo o ambos, y cuánto tapa el filtro). Lo que sigue es la tanda 2 de decisiones (abajo).
- **Revisión de OPR (mismo día):** de 47 abiertas, 15 son V1.5/V2. Cierres posibles esta semana: OPR-28, OPR-22 (tras este deploy), OPR-5 (solo pasar a Terminado), OPR-60 (superada por el dominio `opsrun.pinch.bzzzbx.com`, ver OPR-21), OPR-62 (falta DX-2). Bloqueo mayor: OPR-11 (cuenta y llave de Claude en la caja + capa de IA en Bzzz que publique `v1/opsrun/ai_analisis` y `ai_propuesta`, aún no escrita).

## Handoff bzzz#586 y accesos de Pinch (7 dic, sin cambios en el código)
- **Hecho:** bzzz#586 (portal solo con la marca de Pinch) fusionado el 3 dic en `2a9166f` con APTO sobre `f3a0bc0`; la sesión del logo comprobó que pinch-01 ya lo sirve (no se miró en navegador). El 7 dic Henry creó en pinch-01 las cuentas de Neal, Fernando y Juliana (`invitar-portal.sh --para todas`) y las dio de alta en opsRUN como `operations` (aplicado: 3 altas). Scripts usados: `reportes/operadores-pinch01-7-dic.sh` y `reportes/operadores-pinch01-juliana.sh` (no repetir `--aplicar`).
- **Pendiente (Henry):** enviar los 3 correos; los enlaces de activación caducan 24 h después del 7 dic. Si alguno caducó, repetir solo la invitación. Confirmar que los 3 entran al portal y a opsRUN (no se comprobó). Fernando quedó sin apellido en opsRUN.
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

**Siguiente paso**
- BZZ-13: esperar la lectura de Henry en Febor y redactar la respuesta con la cifra.
- Seguir la tanda 2 con BOB-11, BOB-15 y BOB-17, más BZZ-24 (CI rojo de bzzz main). Una tarjeta a la vez: `ver_tarea`, verificar en los repos, borrador para Henry y su OK antes de `responder`. Henry: cerrar BZZ-19 y BZZ-10 desde la web y decidir si los 4 pendientes de arriba van en tarjetas.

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
