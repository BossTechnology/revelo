# Spec — Ordenar tarjetas hechas sin cerrar (ideas de Linear)

- **Fecha:** 2026-12-15
- **Estado:** decidido en grill con Henry (P1 a P22). Sin código.
- **Fuera de este spec:** pasarse a Linear.

## 1. Problema

Relevo tiene 356 tarjetas abiertas (15 dic, conteo por MCP en solo lectura). Muchas ya se hicieron y nadie las cerró. Hay dos causas, y ninguna se resuelve con lo que hay hoy:

1. **El aviso «PR mergeado: ¿mover a Terminado?» no sirve.** El webhook vincula cualquier mención de la clave en la rama, el commit, el título o el cuerpo del PR (`lib/github/ids.ts`). La tarjeta toma el PR más reciente vinculado (`lib/relevo/queries.ts:282-286`), y el aviso aparece si ese PR está fusionado (`components/relevo/board/board-columns.tsx:377`). Así, OPR-36 hereda los PR #14, #19, #27, #28 y #29 de otras tarjetas. En OPR, 36 de 53 tarjetas abiertas tienen algún PR fusionado, y solo 22 lo tienen en su propia rama. La revisión del 8 dic (ESTADO.md) encontró además que casi ningún «Hecho cuando» se cumple solo con fusionar.
2. **El trabajo de las Implementaciones vive en otro proyecto.** El repo `bzzz` es de BZZ, y el webhook solo vincula claves del proyecto dueño del repo (PLAN §6, ADR 0005). Por eso JR, MIMM y MIBZ tienen 0 PR vinculados, aunque sus hilos citan PRs fusionados.

Además, el resync diario vuelve a escribir `git_vinculado` en el historial para vínculos que ya existían, así que hoy "actividad" no sirve para medir si una tarjeta está quieta. Medido sin esos eventos: 67 tarjetas llevan más de 14 días quietas, 53 de ellas en JR, y casi todas esperan respuesta de Pinch. Que una tarjeta esté quieta no significa que esté hecha.

## 2. Qué se toma de Linear y qué no

Verificado contra linear.app/docs el 15 dic:

| Función de Linear | Existe | En Relevo |
|---|---|---|
| Palabras de cierre en el PR ("Closes ENG-12" mueve la tarea; "Ref ENG-12" enlaza sin mover a *Done*) | Sí (/docs/github) | **Se toma la distinción entre cerrar y mencionar; no el movimiento automático.** |
| Cierre automático por inactividad | Sí, con exclusiones (/docs/delete-archive-issues) | No. Choca con "las personas firman". |
| Acciones en lote | Sí (/docs/creating-issues, "Select issues") | **Sí, solo en la lista «Por cerrar».** |
| Padre e hijas, con cierre automático del padre (opcional) | Sí (/docs/parent-and-sub-issues) | **Sí, como vínculo «Lo entrega» entre proyectos, sin cierre automático.** |
| Duplicada (pasa a *Canceled*) | Sí (triage) | No por ahora. |
| Bloquea, bloqueada por, relacionada | No aparecen en la documentación actual (404) | No. |
| Triage | Sí (/docs/triage) | No. |

## 3. Principios que se mantienen

- Nada se mueve solo. Relevo **avisa** y una persona cierra desde la web (PLAN §6, principio "las IAs proponen, las personas firman").
- Todo cambio de base va en una migración.
- El MCP nunca usa la service role.

## 4. Decisiones

### 4.1 Palabra de cierre (P2, P3, P7, P8, P9)

- Un PR **cierra** una tarjeta cuando su título o su cuerpo tiene una palabra de cierre seguida de la clave: `cierra|cerrar|closes|close|fixes|fix|resolves|resolve` + espacio y dos puntos opcionales + `CLAVE-N`, sin distinguir mayúsculas. Solo cuenta para el prefijo del proyecto dueño del repo, igual que hoy.
- No se buscan palabras de cierre en los commits ni en la rama. La rama `opr-36-analisis-ia-spec` fusiona solo el spec, no la entrega.
- Cualquier otra mención sigue enlazando como hoy.
- Migración: columna `cierra boolean not null default false` en `task_git_links`. `matched_in` no cambia (el "primero gana" de `linksFor` perdería el dato).
- La misma migración calcula `cierra` para los vínculos que ya existen, leyendo `git_events.payload` (título y cuerpo del PR). Se espera que queden muy pocos avisos, y eso es lo correcto.
- Una sola vez y a mano: Henry revisa las 22 tarjetas de OPR que tienen un PR fusionado de su propia rama. No se construye nada para eso.

### 4.2 Aviso nuevo (P4, P16)

- Aparece cuando la tarjeta no está terminada y tiene al menos un PR fusionado con `cierra = true`. Ya no depende de "el PR más reciente".
- Texto: "PR #N cierra esta tarjeta. Revisa el «Hecho cuando»", con ese texto debajo y el botón para cerrar.
- El «Hecho cuando» se extrae de las instrucciones buscando el encabezado (`Hecho cuando`, `Done when`, en negrita o como título). Si no aparece, el aviso dice "Esta tarjeta no tiene «Hecho cuando»: ábrela antes de cerrar". No se crea un campo nuevo.

### 4.3 Vínculo «Lo entrega» (P5, P11, P12, P13)

- Tabla `task_links (from_task_id, to_task_id, kind, created_by, created_via, created_at)`. Solo existe el tipo `entrega`: la tarjeta **origen** (Implementación, p. ej. JR-31) la entrega la tarjeta **destino** (Producto, p. ej. BZZ-50). Puede tener varias destino. El destino puede estar en otro proyecto.
- Quién lo crea: web (botón "Lo entrega…" con buscador en la tarjeta de origen) y MCP (parámetro `entrega` en `crear_tarea` y una herramienta para vincular dos tarjetas que ya existen). Crear un vínculo no es firmar. Lo quita un editor de cualquiera de los dos lados (cambio del 16 dic, ADR 0009).
- RLS: hay que ser editor en el proyecto de origen y al menos lector en el de destino. Quien solo tiene acceso a uno de los dos ve la clave del otro, pero no su título.
- Cuando **todas** las tarjetas destino están terminadas y la de origen no, la de origen muestra "BZZ-50 y BZZ-51 terminaron: revisa el «Hecho cuando»". El aviso también aparece en `mi_turno` y en `ver_tarea` del MCP. Nunca se cierra sola.
- ADR 0009 (0008 está reservada para las firmas): enmienda ADR 0005 y adelanta su opción 4 en forma de vínculo entre tarjetas, no entre proyectos.

### 4.4 Carga de los vínculos que ya existen (P14)

- Un script de una sola vez lee instrucciones e hilos, busca citas del tipo "lo entrega BZZ-41" y **propone** pares origen→destino en una lista. No inserta nada. Henry firma la lista y recién entonces se insertan.

### 4.5 Vista «Por cerrar» y cierre en lote (P15, P17)

- Vista por proyecto con las tarjetas abiertas que tienen un PR de cierre fusionado (4.1) o todas sus tarjetas destino terminadas (4.3). Cada fila muestra el «Hecho cuando» y la evidencia (PR o tarjetas destino).
- Cierre en lote: una persona marca varias y las cierra juntas, solo desde la web. Solo entran **Handoffs** que tengan «Hecho cuando». Las Decisiones, los Pendientes externos y las tarjetas sin «Hecho cuando» se muestran, pero se cierran una por una.

### 4.6 Historial sin ruido del resync (P10)

- Se registra `git_vinculado` en el historial solo si el vínculo es nuevo o si el PR cambió de estado (open → merged/closed). Los deliveries del resync que repiten un vínculo existente no escriben historial.
- Test que falla primero: un resync con el mismo PR no agrega filas al historial.

### 4.7 Tarjetas quietas (P19)

- La tarjeta muestra los días que lleva sin actividad humana (respuestas, cambios de estado o de turno; sin eventos de `sistema (github)`).
- Filtro "Quietas >14 días" en el board.
- No hay acciones nuevas. Los recordatorios al tercero son otra tarea.

### 4.8 Convención en los repos (P20)

- Cuando 4.1 esté en producción: una tarjeta por repo de producto (opsRUN, bzzz, BOb…), en su Producto, para agregar al `CLAUDE.md` y a la plantilla de PR de los orquestadores la línea: "El cuerpo del PR dice `Cierra CLAVE` solo si la entrega cumple el «Hecho cuando»; si no, `Ref CLAVE`."

## 5. Fuera de alcance

- Movimientos automáticos de estado y cierre por inactividad.
- Triage, duplicadas, "bloquea" y "relacionada".
- Estado «Descartada» (P18): cambia el enum `task_status` y el check de turno. Es la siguiente candidata, en otra tarea.
- Recordatorios a terceros en las tarjetas quietas.

## 6. Tickets, en orden (P21)

1. Historial sin ruido del resync (4.6).
2. `cierra` en `task_git_links`, con cálculo para el pasado y aviso nuevo (4.1, 4.2).
3. `task_links` «Lo entrega»: RLS, web, MCP y ADR 0009 (4.3). Se puede trabajar en paralelo con el 2.
4. Script de carga de los vínculos que ya existen (4.4).
5. Vista «Por cerrar» con cierre en lote (4.5).
6. Días sin actividad y filtro de quietas (4.7).

Cada ticket tiene su rama y su PR, con `pnpm lint`, `pnpm typecheck`, `pnpm test` y `supabase test db` en verde. Las migraciones van primero a `relevo-staging`; producción la aplica Henry.

## 7. Hecho cuando

- En OPR, el aviso solo aparece en tarjetas cuyo PR dice `Cierra CLAVE`, y una tarjeta que solo es mencionada no lo muestra (e2e).
- Una tarjeta de JR con todas sus tarjetas destino de BZZ terminadas aparece en «Por cerrar», y una persona la cierra desde ahí (e2e).
- El MCP no puede cerrar nada: el test de pgTAP o de integración lo intenta y falla.
- Un resync repetido no agrega filas al historial (test que antes falló).
