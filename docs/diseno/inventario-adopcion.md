# Inventario de adopción de la metodología de orquestadores

Fecha: 11 dic 2026. Sesión de solo lectura: no se cambió nada en ningún repo ajeno ni en Relevo. No se abrió ningún agente ni worktree.

## Cómo se levantó y qué no se pudo ver

- **Relevo:** `resumen_proyecto`, `ver_board`, `ver_tarea` y `buscar` por MCP (rol de Henry, RLS). Sin service role.
- **Repos:** `git ls-tree` y `git show` sobre los checkouts locales de `~/Projects` (los que Orca tiene registrados) y los worktrees de `~/orca/workspaces`. No se hizo `fetch` ni se clonó nada, así que «main» es el último estado que Henry trajo a su máquina, no necesariamente el de GitHub. `~/orca/workspaces/Bob-New` está vacío; para Bob-New se usó `~/Projects/bob/Bob-New`.
- **`repoId` de Orca:** salen de `orca repo list` (solo lista).
- **Lo que no se pudo ver:** qué repos tiene conectados cada proyecto en `project_repos`. El MCP no lo expone. Donde dice «conectado» sin más, es lo que dicen las ADR (bzzz → BZZ) o lo que se infiere; va marcado «inferido».
- No se leyó ningún `.env*`, llave ni dato de cliente. Solo nombres de archivos y encabezados de documentos.

## Criterio de «agent-kit»

Un repo cuenta con agent-kit si su `CLAUDE.md` tiene el bloque `<!-- agent-kit:start -->` … `<!-- agent-kit:end -->` más `ESTADO.md` y `CONTEXT.md`. La versión de bzzz (con los cambios del piloto: fragmentos de changelog, ESTADO solo del orquestador) **no** está en ningún otro repo, como manda la spec.

## Resumen en una mirada

| Proyecto | Empresa | Tipo | Abiertas | Repo donde vive el código | Listo para el paso 7 |
|---|---|---|---|---|---|
| ZBX «BzzzBX» | Zerrano | Implementación (ADR 0006; renombre pendiente) | 28 | `bzzz` (compartido con BZZ) | No: el código va a BZZ, no es un repo propio |
| ZES «eyeSITE» | Zerrano | Implementación (renombre pendiente) | 29 | `eyesite`, que no existe | No: no hay repo ni proyecto EYE visible |
| BOB | Boss | Producto | 7 | `Bob-New` y `BOb-engine` (dos repos) | Sí en repos; falta orquestador y decidir el doble repo |
| OPR | Pinch | Producto a medida (ADR 0005, «no se reordena») | 44 | `opsRUN` | Sí, es el candidato más cercano; paso 7 ya lo nombra |
| JR «Central Intelligence» | Pinch | Plan de implementación de Pinch; tipo sin decidir | 59 | `bzzz` (inferido) | No: sin repo propio y la decisión de Producto está abierta |
| MOTS «MOTIF SUITE» | Boss | Producto candidato; todo es diseño | 16 | Sin repo (MOTS-3 es sobre el catálogo de packs) | No: no hay código ni repo |

Ninguno es adoptable hoy: el piloto sigue abierto (se mide el 18 dic, BZZ-31 decide). Esta tabla dice qué se puede ir preparando sin copiar nada.

## ZBX · Bzzz Zerrano (hoy «BzzzBX» en el MCP)

| Campo | Estado |
|---|---|
| Tipo y empresa | Implementación de Bzzz en Zerrano (ADR 0006). El nombre «Bzzz Zerrano» aún no se ve en el MCP: el renombre está pendiente en la web (ESTADO). |
| Prefijo y abiertas | `ZBX`, 28 abiertas (10 Capture, 8 Environment, 4 Comprehend, 6 Command), 0 terminadas. 26 en turno de Henry, 1 de Federico (ZBX-20), 1 de Diana (ZBX-19). |
| Repo | Ninguno propio. La ADR 0005 dice que las Implementaciones no tienen repo; la 0006 manda el código a BZZ. Las ~16 tarjetas de código de ZBX viven sobre `bzzz` (repoId Orca `64bd8afe-0b80-46a2-9347-f21786266cee`, compartido con BZZ). |
| Otro repo en Orca | `zerrano` (`e1e045e0-0346-411c-9014-11d9e5dfca5b`, remoto `davidangelcb/zerrano`): README y `src`, último commit 20 oct. No se pudo confirmar que sea el de ZBX/ZES; es de una cuenta personal, no de BossTechnology. |
| CLAUDE.md / ESTADO.md / CI / agent-kit | El repo `zerrano`: no tiene ninguno. `bzzz`: tiene los cuatro (CI `construir.yml` y `escanear.yml`, piloto en curso). |
| Orquestador de producto | Sin definir para ZBX. El de producto sería el de `bzzz`. El plan v2 de bzzz nombra O1–O8 por frente (ver choque 3). |
| Alcance según la tarjeta | Las tarjetas son operativas: caja, credenciales, cuenta de IA (ZBX-20, decisión de Federico sin firmar), OpenBao (ZBX-5, igual). Sin plan de versiones propio. |
| Qué falta para entrar | (1) Renombrar. (2) Aplicar la regla de gemelas de la ADR 0006: cada tarjeta de código se empieza en BZZ. (3) Decidir si Zerrano tiene un orquestador de cliente (spec: opcional, solo con varios frentes en más de un repo; Zerrano tiene dos: ZBX y ZES). (4) No hay nada que copiar: no tiene repo propio. |

## ZES · eyeSITE Zerrano (hoy «eyeSITE»)

| Campo | Estado |
|---|---|
| Tipo y empresa | Implementación de eyeSITE en Zerrano (ADR 0006). eyeSITE es Producto de Boss (`EYE`). |
| Prefijo y abiertas | `ZES`, 29 abiertas, 3 terminadas. 15 de Build (ZES-15 a ZES-30), 11 de Decisions, 1 Contract, 1 Test, 1 go-live. Turnos: 18 de Henry, 4 de Federico, 7 de Zerrano. |
| Repo | **No existe.** ZES-2 (decisión de Federico, 10 dic, sin firmar) pide `eyesite-zerrano`; la ADR 0006 la corrige a `eyesite` del Producto, conectado a EYE. |
| Proyecto EYE | `resumen_proyecto` EYE responde «no encontré el proyecto (o no eres miembro)». O no se creó o esta sesión no lo ve. ESTADO lo da como pendiente de Henry en la web. |
| CLAUDE.md / ESTADO.md / CI / agent-kit | No aplica: no hay repo. |
| Orquestador de producto | Sin definir. |
| Alcance según la tarjeta | La construcción (ZES-15 a ZES-30) ya está planeada en tarjetas de Zerrano y ZES-6/7 fijan decisiones de producto (alertas «changed after validation», beta de solo lectura). Esas decisiones de producto deberían ir en EYE (ADR 0006, consecuencias). |
| Qué falta para entrar | (1) Crear EYE. (2) Crear el repo `eyesite` y conectarlo. (3) Nota en ZES-2 (pendiente en ESTADO). (4) Cuando exista el repo, nace con agent-kit y con la versión del piloto si ya pasó. Hasta entonces, nada que adoptar. |

## BOB · BOb

| Campo | Estado |
|---|---|
| Tipo y empresa | Producto de Boss. Febor es su cliente; la entrega del 2 dic ya pasó. |
| Prefijo y abiertas | `BOB`, 7 abiertas (5 en turno de Henry, 2 de Federico), 16 terminadas. BOB-20 tiene fecha límite 2 dic y sigue abierta. BOB-23 (Bob-New #90) sigue «Por hacer» aunque el merge de #90 ya está en el main local (10 dic): tarjeta posiblemente atrasada. |
| Repos | Dos: `BOb-engine` (repoId `63e40a15-777a-4808-a4c0-68a8e49c1e05`, `BossTechnology/BOb-engine`) y `Bob-New` (repoId `9d7e223e-2e94-47a9-aa79-5b490d14b7ac`, `BossTechnology/Bob-New`). **Orca tiene un segundo registro del mismo remoto Bob-New:** `bob-web` (`d1666350-c140-4eb7-8382-fb6dd7e9f58b`). Con dos `repoId` para un mismo repo, `id:<repoId>` y el filtro de `worktree ps` del arnés pueden contar mal. |
| CLAUDE.md | Sí, los dos, con bloque agent-kit. |
| ESTADO.md | Sí, los dos. Último cambio: BOb-engine 29 nov, Bob-New 1 dic. |
| CONTEXT.md | Sí, los dos. |
| CI | Sí. BOb-engine: `ci.yml` e `install-approval.yml`. Bob-New: `ci.yml`. La spec deja pendiente decidir si BOb-engine sigue en GitHub CI (prerrequisito de Henry). |
| Agent-kit | Sí, los dos (copia previa a la del piloto). |
| Orquestador de producto | Sin definir, sin tarjeta fija. Hubo uno de hecho para la entrega del 2 dic (OK permanente de fusión hasta las 22:00), que caducó. |
| Alcance según la tarjeta | Seguimientos tras Febor en ESTADO; BOB-6 (contrato 0.5.1, turno de Federico) y BOB-15 (decisión, en proceso). |
| Qué falta para entrar | (1) Elegir orquestador y crear su tarjeta fija. (2) Resolver el doble registro `Bob-New`/`bob-web` en Orca. (3) Decidir si un solo orquestador cubre los dos repos (choque 2). (4) Cada `CLAUDE.md` tiene que listar sus exclusiones de fusión; ninguno de los repos inspeccionados lo hace todavía. |

## OPR · opsRUN v1.1 beta

| Campo | Estado |
|---|---|
| Tipo y empresa | Producto a medida de Pinch. La ADR 0005 dice expresamente que opsRUN y jobRUN «no se reordenan». |
| Prefijo y abiertas | `OPR`, 44 abiertas, 19 terminadas. 32 de Henry, 4 de Federico, 8 de terceros (Pinch IT, Finance, Renzo, Fernando). Sin decisiones firmadas recientes. |
| Repo | `opsRUN` (repoId `33ef2970-da49-4fbd-bc7f-794f96944197`, `BossTechnology/opsRUN`). No lo comparte con otro proyecto, según lo visible. |
| CLAUDE.md / ESTADO.md / CONTEXT.md | Sí los tres, más `AGENTS.md` y `PLAN.md`. ESTADO.md sin tocar desde el 1 dic en el main local. |
| CI | Sí: `ci.yml`. Paso 5 (CI en Hetzner): opsRUN#134 y #138 (fijar el job e2e a `ubuntu-latest`) abiertos. |
| Agent-kit | Parcial: el texto del kit está en `CLAUDE.md` pero **sin marcadores** `agent-kit:start/end`, así que no se puede actualizar de forma automática. |
| Orquestador de producto | Sin definir en Relevo. La spec lo nombra como uno de los cuatro (bzzz, opsRUN, BOb, relevo). |
| Alcance según la tarjeta | Beta v1.1 de opsRUN; la entrega del 3 dic ya se hizo (QA en pinch-01). Quedan la capa de IA de Bzzz (OPR-36/37) y los externos. |
| Qué falta para entrar | (1) Orquestador y tarjeta fija. (2) Poner los marcadores al agent-kit en el PR de adopción. (3) Que cierren #134 y #138. (4) Exclusiones de fusión en su `CLAUDE.md`. (5) Resolver el cruce con bzzz: la capa de IA de OPR la construye `bzzz` (choque 1). |

## JR · Central Intelligence (Pinch)

| Campo | Estado |
|---|---|
| Tipo y empresa | Proyecto de la empresa Pinch. Las tarjetas son el plan de implementación de Pinch (`PIN-xx`). La decisión de si es Producto de Boss con JR como Implementación sigue abierta. |
| Prefijo y abiertas | `JR`, 59 abiertas, 26 terminadas. 45 de Henry, 14 de Pinch (preguntas a Pinch). Categorías: 0 Gobierno, A Base compartida, B MongoDB, C Wix y QuickBooks, D Comunicaciones, E CRM, F Acciones, G Después, H Aceptación. |
| Repo | Sin repo propio visible. **Inferido, no confirmado:** el código vive en `bzzz`. Las categorías A–F coinciden con las «Líneas A–F» de la v1.x Pinch del plan v2 de bzzz, y las tarjetas hablan de «la caja de Pinch», Kafka Connect, ClickHouse y Flink, que son carpetas de `bzzz`. El plan comercial de Pinch también está en `bzzz` (`docs/comercial/pinch/`). |
| Otro repo | `jobRUN` (`875b767b-8102-4b78-99b1-1ae777052842`) **no es este proyecto**: es el motor de flujo de trabajos de Pinch (Next.js, Supabase). Se menciona para que no se confunda. Tiene agent-kit con `ESTADO.md` vacío y CI. |
| CLAUDE.md / ESTADO.md / CI / agent-kit | Los de `bzzz`, si la inferencia es correcta. |
| Orquestador de producto | Sin definir. En el plan de bzzz, «O2 Pinch» cierra las líneas A–F (fila 5 del plan) y «O7 Signal Maker» las reglas. |
| Alcance según la tarjeta | La fuente de verdad es el plan en `bzzz`, no el proyecto JR. JR-29 (firmada, 2 dic) es una excepción de privacidad para los correos de `booking@`; los guards deben seguirla. |
| Qué falta para entrar | La decisión abierta: ¿Producto de Boss + Implementación en Pinch, o proyecto de Pinch como hoy? Sin eso no se sabe de qué repo ni de qué empresa es el orquestador. Hoy sus tarjetas de código no caben en un lote de `bzzz` (choque 1). |

## MOTS · MOTIF SUITE

| Campo | Estado |
|---|---|
| Tipo y empresa | Boss. Producto candidato; sin ADR que lo declare. Pasó de Boss.Technology a Boss el 11 dic. |
| Prefijo y abiertas | `MOTS`, 16 abiertas, 0 terminadas, todas en turno de Federico, todas de diseño (handoffs MOTS-5 a MOTS-15, MOTS-16 pendiente externo, MOTS-3 decisión). Sin decisiones firmadas. |
| Repo | Ninguno. **MOTS-3 pregunta otra cosa que lo que dice BZZ-25:** MOTS-3 es dónde vive el *repositorio del catálogo de packs* (propuesta `motif-packs`, privado, una carpeta por pack). El código de MOTIF v2.0 (tags en Vector, vistas de señales en ClickHouse, flashboards, Claimed vs. Confirmed en Flink) lo asigna el plan v2 a `bzzz` (agentes 8 a 13, orquestador «O4 MOTIF»). Son dos preguntas distintas. |
| CLAUDE.md / ESTADO.md / CI / agent-kit | No aplica. |
| Orquestador de producto | Sin definir. El plan de bzzz propone «O4 MOTIF» dentro de bzzz. |
| Alcance según el plan | BZZ-25 firmada (11 dic) pero con los corchetes sin llenar. El alcance por versión sale del plan en bzzz, secciones 1 y 6: **v2.0-alpha** contrato de señal MOTIF y flashboards sobre `bzzz-model-01` (feb–mar 2027); **v2.0-beta** más Claimed vs. Confirmed en opsRUN (mar–abr 2027); **v2.1 Comandar** actionables y Frost Bridge (may–jun); **v2.2 Compartir** Hyper Honey y Power Port (jun–jul); **v2.3 Engines** BOb y MOMENTUM leen de MOTIF (jul–ago); **v2.4 Crecer** Febor sube a v2 (sep →). Las decisiones D-contrato, D-claims, D-actionables, D-IA y tecnologías nuevas (sección 6 del plan) siguen sin firmar. |
| Qué falta para entrar | No hay nada que adoptar todavía: sin repo y sin código. Faltan MOTS-3 (catálogo) y una decisión de dónde va el código de MOTIF (hoy `bzzz`). Las firmas de la sección 6 del plan son previas a escribir código. |

## Choques con lo firmado

### 1. El repo `bzzz` sirve a más de un proyecto de Relevo

La config del arnés (spec-arnes §5) amarra cada repo a **un** proyecto de Relevo: las tarjetas del lote y de los agentes tienen que ser de ese proyecto. En la práctica el código de `bzzz` lo piden BZZ, ZBX (código de Zerrano), JR (líneas A–F de Pinch, inferido) y MOTS (MOTIF, según el plan). La ADR 0006 resuelve ZBX y ZES con la regla de la gemela, pero no dice nada de JR ni de MOTS, y las tarjetas de JR no tienen gemela. ADR 0005 reconoce que «nada impide» crear tarjetas de código en la Implementación.

Opciones:
- **A. Regla de gemela para todos** (la de la ADR 0006): el trabajo de código se hace en una tarjeta de BZZ, y la de JR/MOTS la cita. Es una convención más; funciona con la config del arnés tal cual. Costo: JR tiene unas 45 tarjetas de código que habría que gemelar.
- **B. Proyecto de Relevo con varios repos y un repo con varios proyectos en la config del arnés** (la lista de proyectos permitidos por repo). Cambia la spec firmada y la validación del arnés (ticket 04).
- **C. Crear proyectos de Producto nuevos** (p. ej. Central Intelligence como Producto de Boss, MOTIF como Producto) y que cada uno tenga su repo propio. No cabe sin sacar código de `bzzz`; es la decisión de MOTS-3 y de si JR es Producto.

**Recomendación: A por ahora.** No toca la spec ni el arnés, y es la regla que Henry ya firmó para Zerrano. B y C se miran después del 18 dic, con el piloto resuelto.

### 2. BOb tiene dos repos y Orca los registra tres veces

El arnés es «un proyecto por repo», no «un repo por proyecto», así que BOB con dos repos cabe: son dos entradas con el mismo `proyecto`. El problema es otro: `Bob-New` está registrado dos veces en Orca (`Bob-New` y `bob-web`, mismo remoto). Con `id:<repoId>` el tope podría contar mal (la spec cuenta el mayor entre tarjetas y worktrees vivos).

Opciones: (a) quitar el registro duplicado en Orca; (b) dejarlo y escribir en la config solo uno; (c) no usar el arnés en Bob-New hasta resolverlo.

**Recomendación: (a),** y es una acción de Henry en Orca. Segundo punto: ¿un orquestador por repo o uno por producto? La spec dice «uno por producto», así que uno para BOB, con tope de 3 por repo.

### 3. El plan v2 de bzzz tiene ocho orquestadores por frente; la spec dice uno por producto

`PLAN_IMPLEMENTACION_v2_MOTIF.md` §4 lista O0–O8 (Febor, Pinch, Validación, MOTIF, Comandar, Compartir, Signal Maker, Engines), todos sobre el mismo repo `bzzz`. La spec de la metodología (§Roles) y ADR 0003 dicen: un orquestador de producto por repo, y es el único que escribe `ESTADO.md`; el tope en `bzzz` durante el piloto es 2 agentes. Ocho orquestadores escribiendo en `bzzz` serían exactamente el problema que el piloto intenta medir. El plan es un borrador de Henry del 8 dic y es anterior a la spec firmada del 10.

Opciones: (a) leer O1–O8 como **frentes** que un solo orquestador de bzzz reparte, no como sesiones; (b) un orquestador por frente, lo que exige reabrir la spec; (c) dejar el plan como está hasta después del piloto.

**Recomendación: (a),** y que el plan lo diga cuando se actualice. Lo decide Henry (el plan es suyo).

### 4. Pinch: «a medida» frente a «Producto + Implementación»

La ADR 0005 deja a opsRUN y jobRUN como productos a medida «y no se reordenan», pero JR está en la empresa Pinch como si fuera una Implementación de algo, y su fuente (Inteligencia Central en Tiempo Real v1.1) es la misma que cita BZZ-25 para MOTIF. Si JR se vuelve un Producto de Boss, queda un proyecto Pinch cuyo repo es de Boss y que ADR 0005 no cubre. Si no, JR sigue siendo un proyecto de Pinch cuyo código vive en el repo de otro proyecto (choque 1).

Opciones: (a) JR queda como está y se cierra el choque 1 con la gemela; (b) JR pasa a Producto de Boss y se crea una Implementación «Central Intelligence Pinch»; (c) JR se archiva como plan y sus tarjetas de código se mueven a BZZ.

**Recomendación: (a) hasta después del 18 dic.** Las tres cambian datos de Relevo y de empresas, y la ADR 0004 (borrar Fuerza de Fuerza) muestra lo caro que es mover proyectos entre empresas. No hay urgencia: nadie va a adoptar JR en el paso 7.

### 5. Paso 7 no cubre a Zerrano, JR ni MOTS

El paso 7 (BZZ-37, spec «Out of Scope») nombra opsRUN, BOb-engine, Bob-New, relevo y momentum. De los cinco proyectos de este inventario solo OPR y BOB aparecen. Es consecuente (los otros tres no tienen repo propio), pero hay que decirlo para que nadie lo busque.

**Recomendación:** dejar el paso 7 como está y anotar este inventario como la razón.

### 6. Faltan exclusiones de fusión en todos los `CLAUDE.md`

La spec dice «cada repo lista sus exclusiones en su `CLAUDE.md`». En los seis repos revisados (incluido `bzzz`; BZZ-32 lo tiene como pieza 4 del piloto) la búsqueda de «exclusi*», «sin OK», «match-head» y «carril» en el `CLAUDE.md` (checkout local, sin fetch) dio 0 resultados. Es un requisito de entrada para cualquier repo que copie la metodología y es una lista que firman personas.

**Recomendación:** que el paso 7 incluya como primer paso una propuesta de exclusiones por repo, firmada por el dueño de la tarjeta.

### 7. El nombre de MOTS-3 no corresponde con lo que BZZ-25 dice que abre

BZZ-25 dice en «Queda abierto»: «repo de MOTIF (MOTS-3)». MOTS-3 es el repositorio del *catálogo de packs*, no el del código. Es el choque más barato de arreglar: una respuesta de Federico en MOTS-3 que aclare si «pack» es solo el catálogo, o también el código.

## Lo que se puede adelantar sin copiar nada

Nada de lo siguiente copia metodología, guard ni agent-kit:
1. Resolver el registro duplicado de Bob-New en Orca.
2. Poner los marcadores `agent-kit:start/end` en el `CLAUDE.md` de opsRUN (cambio en un repo ajeno: lo haría su sesión, en el paso 7).
3. Escribir las tarjetas fijas de orquestador de producto de BOB y OPR (como MIBZ-1 y MIMM-8).
4. Rellenar los corchetes de BZZ-25 (alcance por versión) con el texto de la sección 1 del plan.

## Decisiones de Henry

1. **Orquestador de producto** de OPR y de BOB: quién, y si crea las tarjetas fijas ahora.
2. **Choque 1:** regla de la gemela para JR y MOTS (A), o abrir B/C después del 18 dic. Recomendación: A.
3. **Choque 3:** leer O1–O8 del plan v2 como frentes de un solo orquestador de bzzz (recomendado).
4. **Choque 2:** quitar el registro duplicado `bob-web` en Orca.
5. **Crear EYE y renombrar ZBX y ZES** (pendiente de la ADR 0006); crear `eyesite` cuando se necesite.
6. **Orquestador de cliente para Zerrano:** ¿hace falta (dos frentes, un repo hoy)? La spec dice que el piloto mide si hace falta.
7. **BZZ-25:** completar los corchetes con el alcance por versión del plan (la tarjeta se firmó sin llenarlos). No se puede editar un hilo firmado; una nueva respuesta aclaratoria que luego firme Henry.
8. **BOb-engine:** si sigue en GitHub CI (prerrequisito de la spec).
9. **BOB-20 y BOB-23:** cerrar o actualizar. BOB-20 venció el 2 dic; BOB-23 puede estar atrasada.

## Decisiones de Federico

1. **MOTS-3:** dónde vive el catálogo de packs y, aclarado, si el código de MOTIF queda en `bzzz` (plan v2) o en un repo propio.
2. **Firma de la spec** de metodología (pendiente, no bloquea).
3. **ZBX-20, ZBX-5, ZES-2, ZES-6, ZES-7:** decisiones suyas de producto o infraestructura que figuran «awaiting signature»; ZES-2 hay que corregirla a `eyesite`.
4. **Si Central Intelligence es Producto aparte** (con Henry; BZZ-25 lo dejó abierto).
5. **MOTS-5 a MOTS-16:** son todas de su turno; hasta que decida el repo no hay orquestador que las lleve.

## Fuera de este inventario

Se vio que `MetaMAP` (MIMM-8, MIMM-5) ya está en camino a su propio orquestador de producto y tiene agent-kit y `CLAUDE.md`, pero no tiene CI. No es de los cinco proyectos pedidos y no se inventarió.
