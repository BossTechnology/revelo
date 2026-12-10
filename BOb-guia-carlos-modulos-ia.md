# BOb: cómo construir los módulos de IA

Guía para Carlos. Explica cómo está armado BOb hoy, qué hay de cada módulo y en qué orden trabajar.

## 1. Cómo está armado BOb

- **BOb-engine** (el motor) es la base de datos más el feeder.
  - La base es Postgres (Supabase), esquema `bob`. Las migraciones están en `supabase/migrations/` y los tests en `tests/*.test.mjs` (`node:test`).
  - `feeder/` está en Node y es el único que escribe datos.
  - No hay capa de aplicación todavía.
- **Bob-New** es la web, en Next.js 16 y React 19. Las pantallas están en `app/bob/*` y la API en `app/api/bob/*`. El tablero es `public/dashboard.html`, con su pintor `public/bob-live.mjs`.
- **El camino de un dato:**
  1. Los eventos del cliente llegan a ClickHouse (BzzzBX).
  2. `bzzz-vecinos` los sirve por mTLS.
  3. El feeder los escribe en las proyecciones `bob.proj_*`.
  4. La web lee con funciones `bob.bob_*`, filtradas por el `org_id` del usuario.
  5. La pantalla solo pinta.
- **Reglas que no se rompen:**
  - Una proyección guarda conteos y distribuciones, nunca un porcentaje ya calculado.
  - Ausente no es cero: todo vacío lleva un motivo.
  - Hoy la base no guarda texto de las conversaciones, solo conteos.
  - La base no puede salir a internet: un guard falla si aparece `pg_net`, `http` o `dblink`. Por eso un modelo de IA nunca corre dentro de Postgres.
  - En la caja del cliente, la web tampoco sale a internet en v1, y las rutas viejas de IA (`/api/ai/*`) responden 404.
  - El rol `bob_ai_ro` es el único que podrá usar un servicio de IA. Hoy está apagado. Solo lee vistas `bob.v_ai_*` y nunca escribe SQL propio (`docs/p5-application-layer.md`, condiciones de las líneas 404-415).

## 2. Qué leer primero

En BOb-engine:

1. `CLAUDE.md`, con las reglas de trabajo.
2. `CONTEXT.md`, el glosario.
3. `docs/contracts/projection-contract.md`, el contrato que aceptó Henry.
4. Las specs por módulo:
   - `docs/slice-4-sentiment.md`
   - `docs/slice-4b-topics.md`
   - `docs/slice-5-thresholds.md`
   - `docs/p5-application-layer.md`
5. `Documentation/contract-amendments.md`, solo la entrada del tema que toques.

En Bob-New: `CLAUDE.md`, `AGENTS.md` y `docs/bob-schema-data-layer/inventario.md`.

Henry te comparte aparte las tarjetas de Relevo 12, 14 y 16 y el handoff v1.2, porque las specs las citan.

## 3. Montar el entorno local

```bash
# motor (Docker encendido)
cd BOb-engine && pnpm install && supabase start
supabase db reset --no-seed
pnpm test                 # serial
pnpm run test:tenancy
pnpm run test:availability

# web
cd Bob-New && npm install && npm run dev   # puerto 3000
npm run lint && npm run typecheck && npm test
```

Para ver las pantallas fuera de la caja, arranca la web con `BOB_PERF_MATRIX=1`.

**Primer entregable:** el entorno corriendo y los tests en verde. Así sabes que tu máquina está bien antes de tocar nada.

## 4. Los cinco módulos: qué hay y qué falta

| Módulo | Qué ya existe | Qué falta | ¿Se puede empezar? |
|---|---|---|---|
| **Sentimiento** | Tabla `proj_sentiment`, configuración, panel y mezcla ORGA/MECA, pantalla `/bob/sentiment` y tests. | Quién produce la etiqueta de sentimiento del chat: el servicio que clasifica, con su proveedor y modelo. Y la regla MECA, que tiene que dar Federico. | Sí, con el interruptor apagado (ADR 0002). |
| **Temas** | Solo la spec `slice-4b-topics.md`, que está en estado de propuesta. | Todo: tablas, feeder y pantalla. | Sí, lo que no espera a Federico (ADR 0005). Sin `proj_terms` en v1. |
| **BObee (asistente)** | La vista reservada `bob.v_ai_cell_state` y el rol `bob_ai_ro`, apagado. Hay código viejo de la demo en `services/BObeeService.ts`, que no se usa en la caja. | El servicio de inferencia: dónde corre, con qué proveedor y qué consultas fijas usa. | Sí (ADR 0003). |
| **Anomalías, alertas, alarmas y acciones** | Umbrales y alertas deterministas (Slice 5): `bob_evaluate`, `alert_log` y las pantallas `/bob/thresholds` y `/bob/alerts`. | El detector de anomalías, quién ejecuta `bob_evaluate` cada cierto tiempo, poblar `proj_detections` y ejecutar acciones (Slice 8). | **Sí, en parte.** No depende de enviar texto a un proveedor. |
| **Coherencia y alucinaciones** | `hallucinations` existe como métrica, pero sale «no configurada» porque no hay verdad de referencia. Coherencia es solo una capacidad reservada. | Todo, empezando por definir qué es la verdad de referencia. | Primero la spec, con la verdad de referencia ya decidida (ADR 0006). |

## 5. Orden recomendado

1. **Entorno local y lectura** (secciones 2 y 3).
2. **Lee las decisiones de la sección 6** y sus ADR antes de tocar código.
3. **Anomalías y alertas (Slice 8)**, porque es lo único que avanza sin esas decisiones.
   - Primero una spec corta que siga la ADR 0004.
   - Después tests y código.
4. **Sentimiento** (D55 ya está firmado). La parte de base de datos ya existe, así que el trabajo es el productor de etiquetas y el interruptor por fuente.
5. **BObee**: el servicio de inferencia, que lee solo `v_ai_*` como `bob_ai_ro`.
6. **Temas**, con la spec aprobada.
7. **Coherencia y alucinaciones**: primero la spec, luego el código.

## 6. Decisiones de Henry

Henry ya firmó las decisiones que bloqueaban los módulos. Cada una está en una ADR de BOb-engine (`docs/adr/0002` a `0007`, PR #100). Lo que toca el contrato está en `Documentation/contract-amendments.md` y queda como propuesta para Federico.

### Resuelto

- **D55, el «drone» de IA (ADR 0002):**
  - Un VPS por cliente. **Toda conexión sale de la caja**: la caja empuja el chat redactado y jala los resultados. El drone nunca toca Postgres.
  - Claude con la cuenta que contrata el cliente: la familia pequeña para etiquetas y la intermedia para BObee. Un modelo se enciende solo después de pasar el banco de pruebas, y cada cambio de versión obliga a correrlo de nuevo.
  - Sale solo chat redactado, por fuente y con aceptación escrita. Lo que vuelve pasa Presidio. La voz nunca sale.
  - Se construye ya, con el interruptor apagado. Una fuente se enciende solo cuando hay un supervisor nombrado.
  - Slice 4 §9, D55-a, b, d y e, como recomienda la spec. El productor de sentimiento escribe ORGA por la ruta de `bob_feeder`.
- **BObee (ADR 0003):**
  - El servicio de inferencia corre en la caja (`/opt/bob`), lee `v_ai_*` como `bob_ai_ro` y sale solo por el drone.
  - Catálogo cerrado: el modelo elige el id de una consulta y parámetros de listas cerradas. Nunca llega texto del modelo al SQL.
  - La pregunta del usuario pasa por Presidio antes de salir.
  - `bob_ai_ro` pasa a LOGIN en el mismo PR del servicio, con dos tests vistos fallar y luego pasar: uno de base, que intenta el salto de tenant, y uno de integración, con dos tenants sobre la misma conexión del pool.
- **Anomalías (ADR 0004):**
  - Detector: `anomaly_rules` con nombre en BOb, sobre una línea base de las celdas selladas y observadas, por el ciclo de `bob_evaluate`. Las detecciones de Flink entran a `proj_detections` cuando lleguen, y no te bloquean.
  - `bob_evaluate` lo llama un timer de systemd en `/opt/bob`, por organización, con un rol de un solo uso que es el único con EXECUTE sobre `bob_evaluate`. Nada de `pg_cron`.
  - Slice 8, fase 1: se ejecutan desde el outbox solo las acciones `mutative = false`. Las mutativas siguen escribiendo solo la intención.
- **Temas, P1 a P12 (ADR 0005):**
  - Sin `proj_terms` en v1. El único texto en `bob` son `topics.label` y `topic_rejections.label_norm`, redactados y con un filtro de forma que rechaza `@` y secuencias de siete o más dígitos.
  - El «analicé N» del drone se guarda como `metric_id` `topics_analyzed` en `proj_metric_counts`.
  - P2, P5, P6, P7, P8 y P10: las recomendadas de la spec. En P3, `text_rules` pasa a `topic_id`. P11 no aplica en v1.
  - Retención: 13 meses. La baja de una organización la hace una función con nombre que corre como dueño.
- **Coherencia y alucinaciones (ADR 0006):** la verdad de referencia son notas de conocimiento firmadas por una persona del cliente (D-29). Sin notas firmadas, la métrica sigue «no configurada». Coherencia es un conteo de contradicciones dentro de una conversación.
- **Proceso (ADR 0007):**
  - Cada PR trae su `changes/<rama>.md`.
  - Si cambias en el motor algo que lee la web, abres tú el PR de Bob-New que mueve el pin `BOB_ENGINE_REF*`.
  - Cada PR lleva una revisión independiente y Henry fusiona.

### Sigue abierto

- **Riesgo legal** de enviar texto de clientes a un proveedor extranjero. Henry lo cierra antes de encender cualquier fuente. No bloquea construir con el interruptor apagado.
- **Los cambios de contrato de Temas** quedan como propuesta para Federico: dos proyecciones nuevas, `topics_analyzed`, tres capacidades nuevas, `text_rules` y el nuevo significado de `coherence`. La parte de Temas que los necesita espera su firma.
- **La regla MECA** de sentimiento, que tiene que dar Federico.
- **Cuenta de Claude del cliente:** sin ella no se puede correr el banco de pruebas ni encender nada.
- **El flujo de aprobación de las acciones mutativas** de AutoBotz.
- **La spec de coherencia y alucinaciones:** dónde viven las notas, quién las firma y cómo se versionan.
- **El guard de los fragmentos `changes/*.md`**, que todavía no existe.

## 7. Cómo se trabaja en estos repos

- **Una tarea por rama y por PR.**
  - Commits en inglés, con la forma `scope(area): summary`.
  - Staging por rutas explícitas; nunca `git add -A`.
  - **Sin atribución de IA**: nada de `Co-Authored-By` ni «Generated with».
- **Migraciones:**
  - Solo se añaden; nunca se edita una que ya se aplicó.
  - Todo va en el esquema `bob`.
  - Para corregir una función SQL, haz una migración nueva con `CREATE OR REPLACE`.
- **Tests:**
  - Escribe el test primero y míralo fallar.
  - Los guards descubren en vez de enumerar.
  - Todo test nuevo necesita su paso en `.github/workflows/ci.yml`, o falla `ci-coverage`.
- **Los repos son públicos:** nada de `.env`, llaves, datos reales ni nombres de clientes.
- **Producción y cajas las ejecuta Henry.** Tú trabajas en local, en ramas y en PRs.
- **Cada cambio de contrato** va en `Documentation/contract-amendments.md` en el mismo PR, y cada término nuevo, en `CONTEXT.md`.
