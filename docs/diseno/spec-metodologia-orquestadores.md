# Spec: metodología de orquestadores y arnés

Estado: **borrador, sin firmar**. Lo firma Henry. Sale del `/grill-me` del paso 4 (10 dic 2026). Casos de contraste: bzzz#607, opsRUN#132, bzzz#603, `gallant-shaw` y las ramas `respaldo/`.

## Problem Statement

Henry y Federico trabajan con muchas sesiones de Claude a la vez (en una semana: ~67 de relevo, ~30 de Bzzz, 12 de turnOS, 11 de Utilia). Nadie decide quién escribe dónde. El resultado:

- PRs que chocan con main, como bzzz#607 y opsRUN#132, donde el arreglo ya estaba hecho.
- Dos sesiones sobre la misma tarea, como bzzz#603.
- Trabajo sin commit que solo vive en un worktree, como el de `gallant-shaw`.
- Unas 15 ramas `respaldo/` sin dueño ni fecha.
- Sesiones largas que son la fuga real de tokens.

Hoy la excepción de fusionar sin OK se improvisó para una entrega (BOb, 2 dic) y no es una regla.

## Solution

Una metodología corta, con un arnés técnico que la hace cumplir sola:

- Un orquestador por producto y uno por cliente, con roles claros.
- Agentes de una tarjeta, una rama y un PR.
- Carriles por carpeta y zonas con candado, vigilados por un guard de CI.
- Una regla de fusión sin OK permanente, con exclusiones fijas.
- Un tope de frentes abiertos.
- Un ciclo de vida para el trabajo suelto.

Todo lo que cambia el contrato lo firma una persona.

## User Stories

1. Como Henry, quiero que cada producto tenga un solo orquestador que mande agentes a su repo, para saber a quién pedirle cuentas.
2. Como Henry, quiero que cada cliente tenga un orquestador que cuide la entrega y pida por tarjeta, para que nadie toque un repo desde la conversación con el cliente.
3. Como orquestador de cliente, quiero crear una tarjeta en Relevo cuando el cliente necesita código, para que el orquestador de producto la reciba sin ambigüedad.
4. Como orquestador de producto, quiero lanzar un agente por tarjeta, con una rama y un PR, para que cada cambio sea revisable por separado.
5. Como agente, quiero leer mi tarjeta con `mi_turno` o `ver_tarea` antes de escribir, para saber que soy el asignado.
6. Como agente, quiero detenerme y avisar si otro agente ya está asignado a mi tarjeta, para no repetir lo de bzzz#603.
7. Como agente que retoma una tarjeta tras `/clear`, quiero contar como el mismo agente, para no bloquearme a mí mismo.
8. Como Henry, quiero que un repo no tenga más de 3 agentes escribiendo a la vez, para reducir choques.
9. Como orquestador de cliente, quiero no tener más de 2 frentes abiertos, para poder cuidarlos de verdad.
10. Como orquestador, quiero que una tarjeta pasada del tope espere en cola, para no lanzar otro agente.
11. Como Henry, quiero que una sesión viva con cambios sin commit cuente como un frente, para no perderla de vista.
12. Como orquestador de producto, quiero un mapa de carriles en el repo (carpeta con dueño), para que cada agente sepa qué puede tocar.
13. Como agente, quiero que un guard de CI me falle el PR si toco rutas de otro carril, para enterarme antes de la revisión.
14. Como Henry, quiero que el guard descubra las rutas del diff y no enumere archivos, para que no se desactualice.
15. Como Henry, quiero ver el guard fallar una vez con un PR que invade a propósito, para darlo por bueno.
16. Como orquestador de producto, quiero que lo que no está en ningún carril sea zona compartida, para no dejar huecos.
17. Como agente, quiero que las zonas compartidas (`ESTADO.md`, `CHANGELOG.md`, migraciones, lockfiles, flujos de CI) tengan candado, para que solo uno las escriba a la vez.
18. Como agente, quiero que el candado sea la tarjeta en "En curso", para no depender de otro sistema.
19. Como orquestador de producto, quiero reservar los números (ADR, migración, tarjeta) antes de lanzar al agente, para que dos agentes no usen el mismo.
20. Como agente, quiero rebasar sobre main antes de pedir el APTO, para entregar un PR que no choque.
21. Como agente, quiero devolver al orquestador un choque que toca más de 3 archivos o una zona con candado, para no resolver a ciegas.
22. Como orquestador, quiero cerrar a una rama `respaldo/` un PR sin actividad por 7 días, y cerrar su tarjeta, para que no quede trabajo a medias.
23. Como orquestador de producto, quiero fusionar sin un OK por PR cuando el PR está CLEAN, con CI verde, APTO independiente sobre el head exacto, `--match-head-commit` y nada nuevo desde el APTO salvo main, para ahorrarle tiempo a Henry.
24. Como Henry, quiero que el APTO lo dé siempre otro agente, no el que escribió el código, para no tener autorevisión.
25. Como Henry, quiero que producción, cajas, firmas, migraciones, el guard de CI y las propias listas de exclusión nunca se fusionen sin mi OK, para que lo peligroso tenga persona.
26. Como Henry, quiero que cada repo liste sus exclusiones en su `CLAUDE.md`, para que sean visibles y revisables.
27. Como Henry, quiero que el modo urgente lo active solo yo, por tarjeta, con fecha de fin, para que no se vuelva rutina.
28. Como orquestador, quiero que en modo urgente el tope suba a 5 agentes por repo y el OK permanente sea más amplio, para llegar a una entrega.
29. Como Henry, quiero que el modo urgente caduque solo y quede en `ESTADO.md` con hora de inicio y fin, para poder auditarlo.
30. Como Henry, quiero que las exclusiones nunca se relajen ni en modo urgente, para no arriesgar producción por apuro.
31. Como orquestador, quiero cerrar mi sesión al terminar una tarea o al avisar el VIGÍA, para frenar la fuga de tokens.
32. Como orquestador, quiero dejar una nota de relevo corta en mi tarjeta, para que la siguiente sesión arranque leyendo solo eso y `ESTADO.md`.
33. Como Henry, quiero Opus para el orquestador de producto cuando decide y Sonnet para vigilar, fusionar y actualizar tarjetas, para no gastar de más.
34. Como Henry, quiero nombrar las ramas de respaldo `respaldo/<tarjeta>-<tema>`, con una línea en la tarjeta con el motivo, para saber qué son.
35. Como orquestador de producto, quiero revisar las ramas `respaldo/` cada mes mediante una tarjeta recurrente, para que no se acumulen.
36. Como Henry, quiero que una `respaldo/` sin tarjeta o sin decisión a los 30 días se proponga para borrar, y que nunca se borre sin mi confirmación, para no perder trabajo.
37. Como Federico, quiero que las reglas apliquen igual a mis sesiones, para no ser una excepción.
38. Como Federico, quiero firmar lo de mis tarjetas, y que lo que cruza empresas o toca producción lo firmemos los dos, para que haya un dueño claro.
39. Como Henry, quiero que cualquier cambio al mapa de carriles, las listas de exclusión o la propia spec sea una decisión en Relevo que firma una persona, para respetar "las IAs proponen, las personas firman".
40. Como Henry, quiero un piloto en `bzzz` con Zerrano, para probar la spec antes de copiarla.
41. Como Henry, quiero que el piloto se dé por bueno solo con: una semana sin choques de PR con main en `bzzz`, el guard visto fallar una vez y dos agentes trabajando en paralelo sin pisarse, para no copiar algo que no funciona.
42. Como Henry, quiero que, si el piloto falla, se ajuste la spec y no se copie a otros repos, para no extender un error.
43. Como Henry, quiero que la spec use solo lo confirmado (Pinch, Zerrano, Fuerza de Fuerza, Febor y los productos activos) y deje el resto en un anexo, para que no se firme algo que no es cierto.
44. Como Henry, quiero que la cola de fusión se marque como "recomendada" y no obligatoria, para poder arrancar el piloto sin ella.

## Implementation Decisions

**Roles**
- Orquestador de producto: uno por producto (bzzz, opsRUN, BOb, relevo). Es el único que manda agentes a su repo. Edita el mapa de carriles solo con OK de Henry.
- Orquestador de cliente: uno por cliente (Pinch, Zerrano, Fuerza de Fuerza, Febor). Nunca toca un repo; solo crea tarjetas.
- Un orquestador es una sesión de Claude en su propio workspace de Orca, con una tarjeta fija en Relevo. Los agentes que lanza son workers de Orca con una tarjeta, una rama y un PR, y terminan al cerrar el PR.

**Asignación**
- El campo "asignado" de la tarjeta lleva el nombre del workspace de Orca. El agente lo lee antes de escribir. Una segunda sesión sobre la misma tarjeta se detiene y avisa.
- Una sesión retomada tras `/clear` sobre la misma tarjeta es el mismo agente.

**Tope de frentes**
- 3 agentes escribiendo por repo, 2 frentes abiertos por orquestador de cliente. Pasado el tope, la tarjeta espera en cola. Una sesión viva con cambios sin commit cuenta como frente.

**Carriles y zonas**
- Un carril es un conjunto de rutas con un solo dueño, declarado en un archivo del repo. Lo que no está en ningún carril es zona compartida.
- Un guard de CI falla el PR si el diff toca rutas de otro carril. Descubre las rutas del diff; no enumera archivos.
- Zonas con candado: `ESTADO.md`, `CHANGELOG.md`, migraciones, lockfiles y flujos de CI. El candado es la tarjeta en "En curso".
- Los números (ADR, migración, tarjeta) los reserva el orquestador de producto antes de lanzar al agente.

**Choques y trabajo suelto**
- El agente rebasa sobre main antes de pedir el APTO. Si el choque toca más de 3 archivos o una zona con candado, lo devuelve al orquestador.
- Un PR sin actividad por 7 días se cierra a una rama `respaldo/<tarjeta>-<tema>` y se cierra la tarjeta. La tarjeta lleva el motivo en una línea.
- Revisión mensual de las `respaldo/` por tarjeta recurrente. Sin tarjeta o sin decisión a los 30 días, se propone para borrar; el borrado lo confirma Henry siempre.

**Fusión sin OK**
- Condiciones: CLEAN, CI verde, APTO independiente publicado sobre el head exacto, `--match-head-commit`, y desde el APTO solo entró main o una resolución revisada.
- El APTO lo da un agente distinto del que escribió el código.
- Exclusiones, que siempre piden OK de Henry: producción, cajas, firmas, `release/*`, migraciones, el guard de CI y las propias listas de exclusión. Cada repo las lista en su `CLAUDE.md`.

**Modo urgente**
- Solo lo activa Henry, por tarjeta, con fecha de fin. Sube el tope a 5 agentes por repo y amplía el OK permanente. Caduca solo. Queda en `ESTADO.md` con hora de inicio y fin. Las exclusiones nunca se relajan.

**Vida del orquestador**
- Una tarea por sesión. Cierra al terminar o al avisar el VIGÍA. El relevo vive en una nota corta en su tarjeta; la sesión siguiente lee esa nota y `ESTADO.md`.
- Modelo: Opus cuando el orquestador de producto decide; Sonnet para vigilar, fusionar y actualizar tarjetas.

**Firmas**
- Firman personas: la propia spec, el mapa de carriles, las listas de exclusión y todo lo de producción, cajas y firmas. Los orquestadores solo proponen por tarjeta. El dueño de la tarjeta firma lo suyo (Henry o Federico); lo que cruza empresas o toca producción lo firman los dos.

**Contrato del arnés**
- La spec fija el contrato (qué es un carril, qué es una zona con candado, qué se prueba para dar un guard por bueno). La implementación concreta va al paso 6, en `bzzz`.

**Prerrequisitos que cierra solo Henry**
- Conectar GitHub en los bots de Orca, activar la protección de ramas, decidir si BOb-engine sigue en GitHub CI. La cola de fusión es recomendada, no obligatoria. El guard de CI y las reglas en `CLAUDE.md` sí lo son.

## Testing Decisions

- Un buen test mira el comportamiento externo: qué pasa con un PR o una tarjeta real, no cómo está escrito el guard por dentro.
- **Seam único:** un PR abierto contra el repo piloto. Todo se prueba así: el guard de carriles, la regla de fusión, el candado y el tope.
- **El guard se ve fallar una vez antes de darlo por bueno:** un PR que invade a propósito un carril ajeno debe quedar en rojo.
- **Escenarios de aceptación con los casos del rescate, escritos como "con esta regla, esto habría pasado":**
  - bzzz#607: arreglo ya presente en main. El rebase habría detectado que no había nada que hacer.
  - opsRUN#132: mismo caso, en L8 de `alertas.spec.ts`.
  - bzzz#603: dos sesiones sobre la misma tarea. La segunda se habría detenido por el campo "asignado".
  - `gallant-shaw`: sesión viva con un archivo sin commit. Cuenta como frente y no se puede lanzar un cuarto agente.
  - Ramas `respaldo/`: cada una tiene tarjeta y motivo; sin eso entra a la revisión de 30 días.
- **Criterio de éxito del piloto:** una semana sin choques de PR con main en `bzzz`, el guard visto fallar una vez y dos agentes en paralelo sin pisarse.
- Prior art: el principio del `CLAUDE.md` de relevo, "los guards descubren en vez de enumerar y se ven fallar una vez antes de darlos por buenos".

## Out of Scope

- La implementación concreta del guard, el mapa de carriles y los candados (paso 6, piloto en `bzzz`).
- CI en Hetzner y la velocidad del CI (paso 5).
- Inventario completo de las sesiones del app y su migración a workspaces de Orca (paso 3).
- La copia a opsRUN, BOb-engine, Bob-New, relevo y momentum (paso 7).
- Conectar GitHub en los bots de Orca, la cola de fusión y la protección de ramas (los hace Henry).
- bzzz#603 y `gallant-shaw`: las llevan sesiones vivas, y la spec solo los usa como casos.

## Further Notes

**Anexo, por confirmar (no bloquea la firma; cada uno se cierra por su tarjeta antes del piloto):**
- Si JR va en el repo `jobRUN`.
- Si `CHS` es Chass1s.
- Qué es `CredSys`.
- Si Sentient, Machina y Flashboards existen como producto.
- Si TBT y Momentum tienen repo.
- Si Febor se crea como empresa en Relevo, y si Zerrano y la relación dueña/clientes entran al glosario de `CONTEXT.md`.

**Términos nuevos para `CONTEXT.md`:** orquestador de producto, orquestador de cliente, carril, zona con candado, frente, modo urgente, APTO. Se agregan al firmar la spec.

**Decisión de arquitectura:** al firmar, esta spec pide una ADR (`docs/adr/`) que registre los roles y la regla de fusión, por ser cara de revertir.
