# CONTEXT.md — Glosario del dominio

Términos del proyecto y su significado exacto. Úsalos en código, commits, docs y conversación. Si un término no está aquí, no lo inventes: pregunta y agrégalo.

## Términos

| Término | Significado | Dónde aparece |
|---|---|---|
| Empresa | Agrupa proyectos: Boss (productos), Pinch, MIMP y Zerrano (clientes). Todo proyecto pertenece a una. Fuerza de Fuerza (TBT) salió en diciembre de 2026 (ADR 0004). | `companies`, barra lateral, vista de proyectos |
| Proyecto | Un producto con su prefijo de tareas (BOB, BZZ, JR…), sus miembros y sus repos. | `projects` |
| Producto | Proyecto de Boss que lleva el avance total de algo que se vende a varios clientes (BZZ, MMAP, EYE). Es dueño de su repo (ADR 0005). | `projects` en la empresa Boss |
| Implementación | Proyecto dentro de la empresa cliente que lleva la puesta en marcha de un Producto para ese cliente: configuración, decisiones y pedidos. Nombre "Producto Cliente", prefijo cliente+producto (`MIBZ`; Zerrano conserva ZBX y ZES, ADR 0006). El código que pide se hace en el Producto (ADR 0005). | `projects` en la empresa cliente |
| Categoría | Subdivisión opcional de un proyecto; p. ej. cada pestaña de un Doc importado. Una tarea tiene como máximo una. | `categories`, filtro del tablero |
| Tarea | Handoff, pregunta, decisión o pendiente externo, con turno, hilo y adjuntos. Clave `PREFIJO-N`. | `tasks` |
| Turno | Quién tiene que mover la tarea: una persona, un tercero o nadie (terminada). | `tasks.turn` |
| Handoff | Paquete de trabajo que una persona entrega a otra; solo una persona lo cierra, desde la web. | `task_type` |
| Acceso | Lo que un miembro puede hacer en un proyecto: editor o lector. Es por proyecto, no por persona. | `project_members.acceso` |
| Editor | Miembro que lee y escribe en el proyecto, gestiona miembros y puede tener el turno. | `acceso = 'editor'`, `puede_editar()` |
| Lector | Miembro que solo ve el proyecto (tablero, hilos, historial, adjuntos); no escribe nada ni puede tener el turno. Acceso por defecto al sumar a alguien. | `acceso = 'lector'`, etiqueta "Solo lectura" |
| Palabra de cierre | `Cierra CLAVE` (o `Closes`, `Fixes`, `Resolves`) en el título o el cuerpo de un PR. Al fusionarse, la tarjeta muestra el aviso de cierre; una mención sin palabra de cierre solo enlaza. Nada se mueve solo (spec-ordenar-tarjetas). | `task_git_links.cierra` |
| Lo entrega | Vínculo de una tarjeta de Implementación con la tarjeta del Producto que hace su código (JR-31 → BZZ-50). Cuando terminan todas, la de origen avisa; no se cierra sola. | `task_links`, kind `entrega` |
| Por cerrar | Vista de tarjetas abiertas con evidencia de que se hicieron (PR con palabra de cierre o todas las que la entregan terminadas). Una persona las cierra, de a varias si son Handoffs con «Hecho cuando». | vista del proyecto |

## Metodología de trabajo con agentes

Términos de la forma de trabajar en todos los repos, no del producto Relevo. Detalle en `docs/diseno/spec-metodologia-orquestadores.md`.

| Término | Significado |
|---|---|
| Orquestador de producto | Sesión de Claude que es la única que manda agentes a un repo y la única que escribe su `ESTADO.md`. |
| Orquestador de cliente | Sesión de Claude que cuida la entrega a un cliente. Nunca toca un repo: pide trabajo creando tarjetas. |
| Agente | Worker con una tarjeta, una rama y un PR. Termina al cerrar el PR. |
| Frente | Trabajo abierto que cuenta para el tope: un agente escribiendo o una sesión viva con cambios sin commit. |
| Carril | Conjunto de rutas de un repo con un solo dueño. El guard de CI falla si un PR sale de su carril. |
| Zona con candado | Archivos compartidos (migraciones, lockfiles, flujos de CI) que solo escribe a la vez quien tiene la tarjeta en "En curso". |
| Fragmento de changelog | `changelog.d/<tarjeta>.md`: la línea de changelog de un agente, que el orquestador junta por lotes en `CHANGELOG.md`, no en cada fusión. |
| APTO | Revisión que da un agente distinto del que escribió el código, sobre el head exacto del PR. |
| Modo urgente | Excepción por tarjeta que activa solo Henry, con fecha de fin: sube el tope y amplía la fusión sin OK, sin tocar las exclusiones. |
| Arnés | Script sin IA que abre los agentes de un lote firmado: comprueba la firma y los topes, abre los worktrees y escribe la asignación en cada tarjeta. No decide nada (ADR 0007). |
| Lote | Respuesta del orquestador que propone qué agentes abrir, cada uno con su tarjeta, rama, modelo y prompt. Una persona la firma y el arnés la usa una sola vez. |
| Asignación | Respuesta del arnés en la tarjeta de un agente que dice qué worktree la trabaja. El agente que no es el asignado se detiene. |

## Fuera de alcance
Lo que este proyecto explícitamente NO hace.

## Decisiones clave
Enlaces a ADRs en `docs/adr/`.
- [0001 — Empresas encima de los proyectos y categorías dentro](docs/adr/0001-empresas-y-categorias.md)
- [0002 — Miembros lectores por proyecto](docs/adr/0002-miembros-lectores.md)
- [0003 — Orquestadores por producto y por cliente, y fusión sin OK](docs/adr/0003-orquestadores-y-fusion-sin-ok.md)
- [0004 — Fuerza de Fuerza sale de Relevo borrando sus datos](docs/adr/0004-borrar-fuerza-de-fuerza.md)
- [0005 — Producto en Boss, Implementación en la empresa cliente](docs/adr/0005-producto-e-implementacion.md)
- [0006 — Zerrano se alinea a Producto e Implementación](docs/adr/0006-zerrano-producto-e-implementacion.md)
- [0007 — El arnés abre los agentes por lote firmado](docs/adr/0007-arnes-abre-agentes-por-lote-firmado.md)
- [0009 — Vínculo «Lo entrega» entre tareas de proyectos distintos](docs/adr/0009-vinculo-lo-entrega.md)
