# Spec: construcción del arnés automático

- **Fecha:** 2026-12-11
- **Estado:** propuesta, sin firmar. Construye lo que decide la ADR 0007; no se construye hasta que Henry firme la enmienda de la spec de la metodología.
- **Fuente:** `docs/adr/0007-arnes-abre-agentes-por-lote-firmado.md` y la sección «Arnés: apertura por lote firmado» de `docs/diseno/spec-metodologia-orquestadores.md`. Lo que la ADR decide no se reabre aquí.

## Problem Statement

Hoy el orquestador de producto administra las tarjetas en Relevo, pero Henry abre a mano cada worktree, cada sesión de agente y su prompt. Eso le cuesta tiempo en cada frente. Además, las reglas que deberían proteger el repo (tope de agentes, un agente por tarjeta, nada se abre sin firma) dependen de que quien abre la sesión se acuerde de ellas.

La ADR 0007 ya decidió la forma: un script sin IA abre los agentes de un lote que Henry firma una vez en Relevo. Falta todo lo que hace falta para que exista: el script, su manera de entrar a Relevo sin la service role, una herramienta del MCP que le entregue el lote en forma que se pueda comprobar y un cambio en la base de datos para saber qué respuesta se firmó.

## Solution

El orquestador escribe un lote en su propia tarjeta de decisión: una respuesta con un bloque `arnes-lote v1` que lista, por agente, la tarjeta, la rama, el modelo, el esfuerzo y el prompt literal. Antes de pedir la firma, comprueba el formato con la herramienta `ver_lote`. Henry lee el lote y lo marca «firmada» desde la web.

Después, el orquestador corre `arnes abrir <tarjeta-lote>`. El script entra a Relevo como cliente OAuth propio del MCP, con el usuario de Henry y `via='mcp'`. Comprueba por su cuenta la firma, que el lote no se haya usado, que no tenga más de 24 h y que no pase el tope del repo. Si algo falla, no abre nada y dice por qué. Si todo está bien, marca el lote como tomado, abre cada agente en un worktree hijo del orquestador con la rama del lote, escribe la asignación en la tarjeta de cada agente y cierra con «lote ejecutado» en la tarjeta del lote.

Cuando un agente termina y su PR se fusiona, el orquestador corre `arnes cerrar <tarjeta>`. El script quita el worktree sin `--force` y anota el resultado en la tarjeta. Si Orca se niega, lo deja escrito para que decida una persona.

## User Stories

1. Como Henry, quiero firmar una sola vez un lote de agentes, para dejar de abrir a mano cada worktree y cada sesión.
2. Como Henry, quiero leer en el lote el prompt literal de cada agente, para saber exactamente qué voy a autorizar.
3. Como Henry, quiero que el texto firmado no pueda cambiar después de mi firma, para que la firma cubra esos prompts y no otros.
4. Como Henry, quiero que solo los firmantes configurados para un repo puedan autorizar un lote de ese repo, para que en `bzzz` durante el piloto solo valga mi firma.
5. Como Henry, quiero que un lote firmado caduque a las 24 h, para que un lote viejo no abra agentes con un contexto que ya cambió.
6. Como Henry, quiero que un lote se use una sola vez, para que correr el script dos veces no duplique agentes.
7. Como Henry, quiero que si quito la firma de un lote el arnés deje de aceptarlo, para poder arrepentirme antes de que se ejecute.
8. Como orquestador de producto, quiero comprobar el formato de mi lote con una herramienta antes de pedir la firma, para no hacer firmar a Henry algo que el arnés va a rechazar.
9. Como orquestador de producto, quiero que el arnés me diga en una línea por qué rechazó un lote, para corregirlo sin adivinar.
10. Como orquestador de producto, quiero correr un solo comando para abrir un lote firmado, para no componer a mano los comandos de Orca.
11. Como orquestador de producto, quiero un modo en seco que haga todas las comprobaciones y muestre los comandos que correría sin abrir ni escribir nada, para revisar un lote antes de ejecutarlo.
12. Como orquestador de producto, quiero que el arnés rechace el lote entero si se pasa del tope, para no quedar con medio lote abierto por una cuenta.
13. Como orquestador de producto, quiero que el tope cuente el número mayor entre las tarjetas con asignación viva y los worktrees vivos del repo, para que ni una tarjeta olvidada ni un worktree abierto a mano dejen pasar un agente de más.
14. Como orquestador de producto, quiero que el arnés rechace un lote si Orca no puede ver todos sus hosts, para que el tope no se calcule con datos incompletos.
15. Como orquestador de producto, quiero que cada agente se abra en un worktree hijo de mi worktree, con el nombre de su tarjeta y la rama del lote, para encontrarlo y supervisarlo con `worker-show`.
16. Como orquestador de producto, quiero que si Orca falla a mitad del lote los agentes ya abiertos sigan y el fallo quede anotado, para no perder trabajo ni matar sesiones solas.
17. Como orquestador de producto, quiero que un lote que falló a mitad quede usado, para que lo que faltó vaya en un lote nuevo firmado y no en un reintento sin firma.
18. Como orquestador de producto, quiero correr `arnes cerrar <tarjeta>` después de la fusión, para quitar el worktree y su rama sin pasos manuales.
19. Como orquestador de producto, quiero que `arnes cerrar` nunca use `--force`, para no perder cambios sin commit ni ramas sin fusionar.
20. Como orquestador de producto, quiero que si Orca se niega a quitar el worktree quede escrito en la tarjeta, para que una persona decida qué hacer.
21. Como Henry, quiero activar un modo urgente con un bloque `arnes-urgente` firmado por mí, con repo, tope y hora de fin, para subir el tope a 5 cuando hace falta.
22. Como Henry, quiero que el arnés ignore el modo urgente pasada su hora de fin, para que la excepción no se quede puesta por olvido.
23. Como Henry, quiero que el modo urgente nunca suba el tope por encima de 5, aunque el bloque diga otra cosa, para que un error de tipeo no abra diez agentes.
24. Como agente, quiero leer con `ver_tarea` una asignación en mi tarjeta que diga mi worktree, rama, dispatch y lote, para saber si soy yo quien debe trabajarla.
25. Como agente que no es el asignado, quiero ver que la tarjeta ya tiene otra asignación viva, para detenerme y avisar al orquestador.
26. Como agente, quiero que mi prompt empiece con un preámbulo fijo del arnés que diga mi tarjeta, mi rama y qué hacer al abrir el PR, para seguir las reglas sin que el orquestador las repita en cada lote.
27. Como agente, quiero que el preámbulo me pida enlazar el PR al worktree con `orca reference add` cuando lo abra, para que el PR quede visible en Orca.
28. Como Henry, quiero que el arnés entre a Relevo con su propio cliente OAuth, para que todo lo que escriba quede con `via='mcp'` y no pueda firmar.
29. Como Henry, quiero autorizar al arnés una vez desde la pantalla de consentimiento de Relevo, para no pegar tokens a mano.
30. Como Henry, quiero que el token del arnés viva en el llavero de la Mac y nunca en el repo, para que no se filtre en un commit.
31. Como Henry, quiero que el arnés refresque su token solo, para no reautorizarlo cada hora.
32. Como Henry, quiero que el arnés me pida volver a autorizar con un mensaje claro cuando el refresco falle, para no quedar con errores crípticos.
33. Como Henry, quiero poder borrar la autorización del arnés con un comando, para revocarla si la Mac cambia de manos.
34. Como Henry, quiero que el evento `marca` del historial diga qué respuesta se firmó, para que el arnés no tenga que adivinar cuál firma corresponde a cuál respuesta.
35. Como persona que revisa el historial de una tarjeta, quiero ver en el evento de marca a qué respuesta se refiere, para auditar firmas sin comparar horas.
36. Como orquestador, quiero que el arnés lea todo lo que necesita con una sola herramienta del MCP, para que el script no dependa de interpretar el texto de `ver_tarea`.
37. Como Henry, quiero que el arnés use una sola copia del script para todos los repos, con la configuración de cada repo en un archivo versionado, para cambiar un tope o un firmante con un PR revisable.
38. Como Henry, quiero que el arnés no entre a `bzzz` antes del 18 dic ni antes de la decisión de BZZ-31, para no ensuciar la medida de BZZ-30.
39. Como Henry, quiero probar el arnés en seco contra Relevo real antes del piloto, para ver que los comandos de Orca que arma son los correctos sin abrir agentes.
40. Como orquestador, quiero que el arnés rechace una tarjeta de agente que ya está terminada o que ya tiene asignación viva, para que no haya dos agentes en la misma tarjeta.
41. Como orquestador, quiero que el arnés rechace un lote cuyas tarjetas de agente no son del mismo proyecto que la tarjeta del lote, para que la cuenta del tope y los permisos se lean de un solo lugar.

## Implementation Decisions

### Piezas y orden de construcción

Cuatro piezas, en este orden, porque cada una necesita la anterior:

1. **Migración:** el evento `marca` guarda el id de la respuesta.
2. **Formato del lote y `ver_lote`:** un módulo puro que interpreta los bloques del arnés, compartido por el servidor del MCP y el script, y la herramienta del MCP que lo usa.
3. **Cliente OAuth del script.**
4. **Script del arnés:** `entrar`, `salir`, `abrir`, `cerrar`.

### 1. Migración: `marca` guarda la respuesta firmada

- `task_events` gana una columna `reply_id`, nula, que apunta a `replies`. Las filas viejas quedan en nulo; no se rellenan.
- `log_task_event` la llena en los eventos que nacen de `replies`: `marca` y también `respuesta`, para que el historial de cada respuesta quede completo. Los demás eventos la dejan en nulo.
- No cambia nada más: `task_events` sigue sin políticas de escritura para usuarios, solo lo escriben los triggers, y la regla de `stamp_reply` (por MCP no se firma) sigue igual.
- Los tipos de la base (`database.types`) se regeneran.
- Mientras esta migración no esté en producción, el arnés no se usa. No se construye el camino de transición de «una sola respuesta firmable por tarjeta» que menciona la ADR, porque la migración va primero.

### 2. Formato de los bloques del arnés

Todos los bloques van como un bloque de código cercado dentro de una respuesta de Relevo, con la etiqueta del bloque como lenguaje y YAML adentro. Se eligió YAML porque Henry tiene que leer los prompts para firmarlos, y en JSON un prompt de varias líneas no se lee. La librería `yaml` ya está en el repo; pasa de dependencia de desarrollo a dependencia normal porque la usa el servidor. La validación usa `zod`, que ya está.

**`arnes-lote v1`** (lo escribe el orquestador; lo firma una persona):

```yaml
repo: bzzz            # clave en la configuración del arnés
agentes:
  - tarjeta: BZZ-41
    rama: bzz-41-alertas-sondeo
    modelo: claude-sonnet-5-5
    esfuerzo: medium
    prompt: |
      Texto literal del prompt.
urgente: BZZ-50       # opcional: tarjeta con un arnes-urgente firmado
```

- Un lote es de un solo repo.
- Las claves de tarjeta van como en Relevo (`BZZ-41`). No se aceptan alias en el lote.
- `rama` sigue el patrón de ramas del repo de destino; el módulo solo comprueba que sea un nombre de rama válido para Git y que no se repita en el lote.
- `modelo` y `esfuerzo` se pasan tal cual a Orca. El módulo no lleva una lista de modelos; si Orca no reconoce uno, falla en la apertura y cuenta como falla parcial (ver abajo). El modo en seco no lo detecta.
- Una tarjeta no puede aparecer dos veces en el mismo lote.
- Campos desconocidos: error. Así un error de tipeo no se ignora en silencio.

**`arnes-urgente v1`** (lo escribe cualquiera; solo vale si lo firma un firmante de urgencia):

```yaml
repo: bzzz
tope: 5
fin: 2026-12-20T22:00:00-05:00   # con zona horaria, obligatoria
```

- El tope efectivo es el menor entre el del bloque y 5.
- Vive en su propia tarjeta. El lote lo cita con `urgente:`. Si el lote no lo cita, no aplica, aunque exista.

**Respuestas que escribe el arnés** (con `responder`, quedan con `via='mcp'`):

| Bloque | Dónde | Contenido |
|---|---|---|
| `arnes-tomado v1` | Tarjeta del lote | id de la respuesta del lote, host, hora |
| `arnes-asignacion v1` | Tarjeta de cada agente | repo, worktree, rama, dispatch, tarjeta del lote, id de la respuesta del lote |
| `arnes-ejecutado v1` | Tarjeta del lote | por agente: abierto (worktree y dispatch) o fallo (mensaje de Orca); total abiertos de total pedidos |
| `arnes-cierre v1` | Tarjeta del agente | worktree quitado o rechazo de Orca, resultado del borrado de la rama |

Cada respuesta lleva arriba una línea en español para personas («Asignada a `bzz-41` · rama `bzz-41-alertas-sondeo` · dispatch `…` · lote BZZ-40») y debajo el bloque para el script.

**Riesgo aceptado:** cualquier IA con acceso de editor puede escribir un bloque `arnes-*` que parezca del arnés, porque Relevo no guarda qué cliente OAuth escribió cada respuesta. No sirve para abrir agentes: la firma solo se pone desde la web. Lo peor que puede pasar es que un `arnes-tomado` falso bloquee un lote (falla segura) o que un `arnes-cierre` falso baje la cuenta de asignaciones vivas. Para eso último, el tope toma el mayor entre esa cuenta y los worktrees vivos de Orca.

### 3. Herramienta MCP `ver_lote`

- Herramienta nueva, solo lectura (`readOnlyHint`). `ver_tarea` no cambia.
- Entrada: la clave de la tarjeta del lote.
- Salida: `structuredContent` en JSON, más un resumen corto en texto para la IA. Todo el texto escrito por personas o por IA que va en el resumen sale envuelto con `userContent`, como en las demás herramientas.
- Contenido de la salida:
  - **Tarjeta:** clave, tipo, estado, proyecto.
  - **Lote:** la respuesta de la tarjeta que tiene un bloque `arnes-lote v1`, con id, autor, `via`, fecha, `mark` actual y el lote ya interpretado o el error de formato. Si la tarjeta tiene cero o más de un bloque de lote, la salida lo dice y no elige.
  - **Firmas:** los eventos `marca` de esa respuesta (por `reply_id`), en orden, con actor (id y nombre), `via`, de, a y fecha.
  - **Usos:** las respuestas `arnes-tomado` y `arnes-ejecutado` de la tarjeta, en orden.
  - **Asignaciones vivas del proyecto:** las tarjetas del mismo proyecto en `en_proceso` cuya última respuesta del arnés es una `arnes-asignacion` sin `arnes-cierre` posterior, con su repo y su worktree.
  - **Tarjetas de los agentes del lote:** por cada una, si existe en el mismo proyecto, su estado y si ya tiene una asignación viva.
- Si el lote cita `urgente:`, la misma llamada devuelve también esa tarjeta, con su bloque interpretado y sus firmas. Así el script hace una sola lectura.
- `ver_lote` no decide nada: no sabe de firmantes, topes ni caducidad. Eso vive solo en el script, para que las reglas estén en un único lugar y se prueben ahí.
- La interpretación de los bloques usa el mismo módulo que el script. El orquestador llama a `ver_lote` antes de pedir la firma para ver si el formato es válido.

### 4. Cliente OAuth del script

- Es un cliente público con PKCE del OAuth 2.1 Server de Supabase, registrado por registro dinámico con el nombre «Relevo arnés». Usa como redirect el loopback `http://127.0.0.1:<puerto>/callback`, que la pantalla de consentimiento ya acepta. No hay que cambiar la lista de redirects.
- `arnes entrar`: registra el cliente si no hay uno guardado, abre el navegador en la pantalla de consentimiento de Relevo, recibe el código en un servidor local de un solo uso con `state` y lo cambia por tokens.
- **Dónde se guarda:**
  - Los tokens (access y refresh) van en el llavero de macOS, con el servicio `relevo-arnes` y como cuenta la URL del MCP. Se leen y escriben con el comando `security` del sistema, sin dependencias nuevas.
  - El `client_id` y la URL del MCP van en un archivo de la carpeta de soporte de la app del usuario (`~/Library/Application Support/relevo-arnes/`). El `client_id` no es secreto en un cliente público.
  - Nada queda en el repo ni en variables de entorno del repo.
- **Refresco:** antes de cada comando, si al token le quedan menos de 5 minutos, el script lo refresca y guarda el par nuevo, porque el refresh token rota. Si el refresco falla, el script se detiene con «Corre `arnes entrar` de nuevo» y no hace nada más.
- `arnes salir` borra los tokens del llavero y el archivo del cliente.
- El script habla con Relevo solo por el MCP, con el SDK cliente oficial (ya está en el repo) y el token como bearer. Usa dos herramientas: `ver_lote` y `responder`. No usa Supabase directo ni la service role.
- La URL del MCP sale de la configuración del arnés, con un valor por defecto para producción y una variable de entorno para apuntar a local o a un preview.

### 5. Configuración por repo

Un archivo versionado junto al script, sin secretos. Por cada repo:

| Campo | Para qué |
|---|---|
| clave | El nombre que usa el lote (`bzzz`, `relevo`) |
| repo de Orca | El selector `id:<repoId>` para `worktree create` y para filtrar `worktree ps` |
| proyecto de Relevo | Clave del proyecto (`BZZ`). Las tarjetas del lote y de los agentes tienen que ser de este proyecto |
| rama base | Base de los worktrees nuevos |
| tope | 3 por defecto; 2 en `bzzz` durante el piloto |
| firmantes | Ids de usuario de Relevo (uuid), con el nombre al lado como comentario |
| firmantes de urgencia | Ids que pueden firmar un `arnes-urgente`. En el piloto, solo Henry |
| habilitado desde | Fecha antes de la cual el arnés se niega a abrir en ese repo |

`bzzz` entra con `habilitado desde` vacío (deshabilitado). Se llena con un PR después del 18 dic y de la decisión de BZZ-31. Esta spec no cambia esa condición.

### 6. `arnes abrir <tarjeta-lote> [--en-seco]`

Pasos, en orden. Cualquier rechazo antes del paso 7 deja todo como estaba: no abre nada y no escribe nada en Relevo.

1. **Leer:** `ver_lote` de la tarjeta.
2. **Formato:** hay exactamente un lote y es válido. El repo existe en la configuración y está habilitado.
3. **Firma:**
   - `mark` actual de la respuesta es `firmada`.
   - El último evento `marca` de esa respuesta va a `firmada`, con `via='web'` y un actor que está entre los firmantes del repo.
   - Si la firma se quitó y se volvió a poner, cuenta la última.
4. **Un solo uso y caducidad:**
   - No hay ningún `arnes-tomado` en la tarjeta.
   - Han pasado menos de 24 h desde el último evento `marca` a `firmada`.
5. **Tarjetas de los agentes:** todas existen en el proyecto del repo, ninguna está `terminado` y ninguna tiene una asignación viva.
6. **Tope:**
   - Tope base: el de la configuración del repo.
   - Si el lote cita `urgente:`, ese bloque cuenta solo si su repo coincide, la hora de fin no ha pasado, y está firmado (misma regla del paso 3, con los firmantes de urgencia). No caduca a las 24 h: vale hasta su `fin`. En ese caso el tope es el menor entre el del bloque y 5.
   - En uso: el mayor entre (a) las asignaciones vivas del proyecto para ese repo, según `ver_lote`, y (b) los worktrees del repo en `orca worktree ps --json` que no son el principal, no están archivados y no son el worktree del orquestador que corre el script.
   - Si `worktree ps` dice que algún host quedó sin cubrir, se rechaza.
   - Si en uso + agentes del lote > tope, se rechaza el lote entero y el mensaje da los tres números.
7. **Tomar:**
   - Escribe `arnes-tomado` en la tarjeta del lote y vuelve a leer con `ver_lote`.
   - Si su `arnes-tomado` no es el primero de la tarjeta, se detiene sin abrir nada: otra corrida ganó.
   - Además, un candado local en la carpeta de soporte evita dos corridas a la vez en la misma Mac.
8. **Abrir:** por cada agente, en el orden del lote:
   1. `orca worktree create --name <tarjeta en minúsculas> --branch <rama> --repo id:<repoId> --base-branch <base> --parent-worktree <worktree del orquestador> --json`, sin agente. Así el worktree es hijo del orquestador y lleva la rama exacta del lote.
   2. `orca orchestration worker-start --worktree id:<worktree creado> --agent claude --model <modelo> --effort <esfuerzo> --spec-file - --task-title "<tarjeta>: <título>" --json`. El prompt entra por stdin: el preámbulo fijo del arnés seguido del prompt literal firmado.
   3. Escribe `arnes-asignacion` en la tarjeta del agente.

   Esto precisa la ADR 0007 («`worker-start --worktree new-child`»). `worker-start` no deja fijar la rama, así que el worktree hijo se crea primero con `worktree create --parent-worktree` y el worker se arranca sobre él. Henry eligió esta forma el 11 dic.
9. **Cerrar el lote:** escribe `arnes-ejecutado` en la tarjeta del lote.

**Falla a mitad del lote:**
- Si uno de los pasos de Orca falla para un agente, el arnés no abre los que siguen y no cierra ni quita los ya abiertos: nada se mata solo.
- Si el worktree se creó pero el worker no arrancó, el worktree se queda y se anota.
- El `arnes-ejecutado` dice qué se abrió y qué falló, con el mensaje de Orca, y lleva la línea «lote parcial».
- El lote queda usado. Lo que falta va en un lote nuevo firmado.
- El script sale con código distinto de cero.

**Falla al escribir en Relevo después de abrir:**
- Si una asignación no se puede escribir, el arnés sigue con los demás y lo anota en `arnes-ejecutado`.
- Si `arnes-ejecutado` no se puede escribir, imprime el resumen completo en la terminal para que el orquestador lo pegue a mano. Igual sale con error.

**Modo en seco (`--en-seco`):**
- Corre los pasos 1 a 6 con lecturas reales, incluido `orca worktree ps`.
- Imprime los comandos de Orca que correría, con los prompts completos.
- No escribe en Relevo ni corre ningún comando de Orca que cambie algo. Responde igual aunque el lote ya esté tomado, y avisa de que lo está.

**Preámbulo fijo:**
- Es texto versionado junto al script; cambiarlo es un PR revisable.
- Dice al agente su tarjeta, su rama y su lote.
- Le pide leer la asignación con `ver_tarea` antes de escribir y detenerse si no es la suya.
- Le pide enlazar el PR al worktree con `orca reference add <url-del-PR> --worktree current` apenas lo abra, avisar con `worker_done` al terminar y escribir su línea de changelog como fragmento.
- No repite reglas que ya están en el `CLAUDE.md` del repo de destino.

### 7. `arnes cerrar <tarjeta>`

1. Lee la tarjeta con `ver_lote`. Con una tarjeta sin lote, la herramienta responde que no hay lote pero igual devuelve las asignaciones vivas del proyecto; ahí el script busca la de esa tarjeta. Si no hay, se detiene.
2. `orca worktree rm --worktree id:<worktree> --delete-branch --json`. Nunca `--force`, nunca `--run-hooks`.
3. Escribe `arnes-cierre` en la tarjeta:
   - Si Orca quitó el worktree: lo dice, con el resultado del borrado de la rama (`branchDeleteOutcome`). Si la rama quedó, lo dice tal cual, sin reintentar.
   - Si Orca se negó: copia el motivo. La asignación sigue viva y el arnés no vuelve a intentarlo solo. Decide una persona.
- `arnes cerrar` no comprueba si el PR está fusionado. Esa comprobación la hace Orca al borrar la rama, y la fusión sigue la receta de la ADR 0003.
- No cambia el estado de la tarjeta: eso lo hace el orquestador o la persona, como hoy.

### 8. Límites del script

- Un solo punto de entrada con los cuatro comandos. Corre con Node y TypeScript, como los demás scripts del repo, con `pnpm arnes <comando>`.
- El script se divide en un núcleo de reglas que recibe dos puertos y nada más:
  - **Relevo:** `verLote`, `responder`.
  - **Orca:** `worktreeActual`, `worktreesVivos`, `crearWorktree`, `arrancarWorker`, `quitarWorktree`.
- Los adaptadores reales de los puertos son delgados: uno es el cliente MCP y el otro corre `orca` con `--json` y valida la salida con `zod`.
- Si la salida de Orca no tiene la forma esperada, el adaptador falla con el texto crudo. Así un cambio de versión de Orca se ve en la primera corrida.
- Toda llamada a `orca` va con un tiempo máximo. Si se agota, cuenta como falla de ese paso.

## Testing Decisions

### Qué es un buen test aquí

- Prueba comportamiento visible desde afuera: qué se abre, qué se escribe en Relevo, qué rechaza y con qué mensaje. No prueba cómo está armado por dentro.
- Los guards de firma y de tope se ven fallar una vez antes de darlos por buenos (PLAN.md §1.5): se quita la comprobación, se ve el test en rojo y se vuelve a poner.
- No se abren agentes, worktrees ni sesiones reales en ningún test automático.

### Seams

1. **Núcleo del script con puertos falsos (el seam principal).**
   - `abrir` y `cerrar` se prueban en Vitest con un Relevo falso (en memoria: tarjetas, respuestas, eventos `marca`) y un Orca falso (lista de worktrees, hosts sin cubrir, fallas programables por paso). Los tests leen lo que quedó escrito en el Relevo falso y lo que se pidió al Orca falso.
   - Casos mínimos:
     - Lote firmado y bajo el tope: abre todos y escribe asignaciones y `arnes-ejecutado`.
     - Sin firma, firma por MCP, firmante no permitido, firma quitada después: no abre nada.
     - Firma con más de 24 h: rechaza.
     - Lote ya tomado, o dos corridas que escriben `arnes-tomado` casi a la vez: rechaza la segunda.
     - Tope pasado por asignaciones vivas, tope pasado por worktrees vivos (con asignaciones en cero), host sin cubrir: rechaza.
     - Urgente vigente, vencido, de otro repo, firmado por un firmante normal, o con tope 9: usa 5.
     - Tarjeta de agente terminada, con asignación viva o de otro proyecto: rechaza.
     - Falla de Orca en el segundo agente: el primero sigue, el tercero no se abre, sale «lote parcial» y no se pide ningún `rm`.
     - Falla al escribir una asignación: sigue con los demás.
     - `--en-seco`: no escribe nada ni pide mutaciones a Orca.
     - `cerrar` con rechazo de Orca: anota y no pasa `--force`.
   - Prueba que se ve fallar: el test de «firmante no permitido» se corre una vez con la comprobación de firmantes quitada.
2. **Módulo de bloques (unit, Vitest).** Interpreta y rechaza `arnes-lote v1`, `arnes-urgente v1` y las respuestas del arnés: campos que faltan, campos desconocidos, tarjeta repetida, rama inválida, `fin` sin zona horaria, cero o dos bloques en una respuesta. Ejemplo previo: `tests/unit/mcp.test.ts` y `tests/unit/repo-input.test.ts`.
3. **Adaptador de Orca (unit, Vitest).** Se le pasa un ejecutor de comandos falso. Se prueba que arma los argumentos esperados (sin `--force` nunca), que valida la salida JSON y que falla con el texto crudo si la forma cambia. Ejemplo previo: `tests/unit/github-app.test.ts`.
4. **`ver_lote` (e2e, Playwright, con token OAuth real).** Contra Supabase local, con el helper de token MCP que ya existe. Siembra una tarjeta de decisión con un lote, la firma como persona por la vía web del helper y comprueba que `ver_lote` devuelve el lote interpretado, la firma con `reply_id` y `via='web'`, los usos y las asignaciones vivas. También que un lector ve el lote pero no puede usar `responder`. Ejemplo previo: `tests/e2e/mcp.spec.ts`.
5. **Migración (pgTAP).**
   - Al firmar una respuesta desde la web, el evento `marca` lleva su `reply_id`. Al crear una respuesta, el evento `respuesta` también.
   - Los eventos de tarea siguen con `reply_id` nulo.
   - Por MCP se sigue sin poder firmar.
   - El test se escribe antes que la migración y se ve en rojo contra la base sin la columna.
   - Ejemplo previo: `supabase/tests/datos.test.sql`.
6. **Cliente OAuth.** El registro, el intercambio de código y el refresco se prueban en e2e contra el OAuth Server local, con el mismo flujo que el helper de token MCP. El llavero va detrás de un puerto pequeño (`leer`, `guardar`, `borrar`), con un doble en los tests. El adaptador real de `security` se prueba solo en la prueba manual.

### Prueba manual antes del piloto

Henry la corre en su Mac, en un repo que no es `bzzz` (por ejemplo `relevo`), y su resultado queda en `ESTADO.md`:

1. `arnes entrar` contra producción.
2. `arnes abrir --en-seco` sobre un lote firmado de prueba. Henry revisa los comandos y prompts impresos.
3. Una corrida real de un lote de un agente en ese repo, con una tarjeta de prueba.
4. `arnes cerrar` después de fusionar o cerrar su PR.

Ninguna sesión de construcción corre los pasos 3 y 4: los corre Henry.

### CI

- Los tests nuevos entran en los jobs que ya existen (unit, db, e2e).
- El guard de cobertura de CI (`tests/unit/ci-coverage.test.ts`) los descubre desde el disco, como a los demás.

## Out of Scope

- Bots de Orca (avisos `pr_merged`, `ci_failed` y `pr_conflicted`, APTO del bot Pull request review, VIGÍA de Unreviewed agent work). Son piezas del piloto, después de la semana de medida de BZZ-30.
- Habilitar el arnés en `bzzz`. Va en un PR aparte, después del 18 dic y de la decisión de BZZ-31.
- Que el arnés fusione PRs, cambie el estado o el turno de las tarjetas, detenga agentes trabados o reintente aperturas. Todo eso lo deciden el orquestador o una persona.
- Un campo «asignado» en `tasks`. La asignación es una respuesta (ADR 0007).
- Guardar en Relevo qué cliente OAuth escribió cada respuesta. Se acepta el riesgo descrito arriba.
- Ver o firmar lotes desde una vista especial de la web. Se firman como cualquier respuesta.
- Agentes que no sean Claude, hosts remotos de Orca (`--on`, `--environment`) y otras máquinas fuera de la Mac de Henry.
- Lotes de varios repos.
- El tope de 2 frentes por orquestador de cliente, que sigue como convención.
- Linux, Windows o cualquier llavero que no sea el de macOS.

## Further Notes

- **Dependencia de firma:** la enmienda de la spec de la metodología (ADR 0007) está sin firmar. Esta spec la construye, pero los tickets no empiezan hasta que Henry la firme.
- **Versión de Orca:** se revisó contra la CLI de Orca 1.4.304. `worktree ps --json` trae `repoId`, `isMainWorktree`, `isArchived` y `branch` por worktree. `worktree rm --delete-branch` solo borra ramas que Orca prueba fusionadas y lo informa en `branchDeleteOutcome`. Si Orca cambia esa salida, el adaptador falla en la primera corrida en seco.
- **Vigilar el sello automático (ADR 0007):** si en el piloto los lotes se firman sin leer, el control desaparece. El orquestador debe mantener los lotes cortos (pocos agentes, prompts que se puedan leer) y el `ESTADO.md` del piloto anota cuántos lotes se firmaron y cuántos se rechazaron.
- **Siguiente paso:** `/to-tickets` sobre esta spec, en una sesión nueva con Sonnet.
