# Spec: metodología de orquestadores y arnés

Estado: **firmada por Henry el 10 dic 2026.** La firma de Federico está pendiente y no bloquea el avance (decisión de Henry). Sale del `/grill-me` del paso 4 y de una revisión externa del mismo día. Casos de contraste: bzzz#607, opsRUN#132, bzzz#603, `gallant-shaw` y las ramas `respaldo/`. ADR: `docs/adr/0003-orquestadores-y-fusion-sin-ok.md`.

**Enmienda del 11 dic, pendiente de firma:** el arnés pasa a abrir los agentes por lote firmado (ADR 0007). Lo marcado como enmienda no vale hasta que Henry la firme; el resto sigue firmado.

## Problem Statement

Henry y Federico trabajan con muchas sesiones de Claude a la vez (en una semana: ~67 de relevo, ~30 de Bzzz, 12 de turnOS, 11 de Utilia). Nadie decide quién escribe dónde. Eso produce:

- PRs que chocan con main, como bzzz#607 y opsRUN#132, donde el arreglo ya estaba en main.
- Dos sesiones sobre la misma tarea, como bzzz#603.
- Trabajo sin commit que solo vive en un worktree, como el de `gallant-shaw`.
- Unas 15 ramas `respaldo/` sin dueño ni fecha.
- Sesiones largas, que son la fuga real de tokens: 16.500 M de caché leídos en una semana.

La excepción de fusionar sin OK se improvisó para una entrega (BOb, 2 dic). No es una regla.

## Solution

Una metodología corta:

- Un orquestador por producto y uno por cliente.
- Agentes con una tarjeta, una rama y un PR.
- Carriles vigilados por un guard de CI.
- Zonas con candado.
- Una regla permanente para fusionar sin OK, con exclusiones fijas.
- Un tope de frentes abiertos.
- Un ciclo de vida para el trabajo suelto.

Esta spec separa lo que se cumple solo (automático) de lo que depende de que el agente obedezca (convención). Para cada regla de convención nombra quién la revisa y cada cuánto. Todo lo que cambia el contrato lo firma una persona.

## Implementation Decisions

### Qué se cumple solo y qué es convención

| Regla | Tipo | Quién lo revisa y cada cuánto |
|---|---|---|
| Un agente no sale de su carril | Aviso automático (el guard de CI se pone en rojo); no bloquea mientras no haya protección de ramas | El orquestador de producto no fusiona un PR con el guard en rojo |
| Nada entra a main sin CI verde ni PR | Convención durante el piloto: la organización está en el plan gratuito y la protección de ramas en repos privados pide GitHub Team | El orquestador de producto, en cada fusión. En `bzzz` no hubo push directo a main en los 14 días previos (133 de 133 commits entraron por PR) |
| Fusión sin OK solo si cumple la receta | Automática en parte: `--match-head-commit` y CI; el APTO independiente es convención | El orquestador de producto, en cada fusión |
| Tope de 3 agentes por repo | Automático (enmienda, ADR 0007): el arnés no abre un lote que lo pase | El arnés, en cada lote |
| Tope de 2 frentes por cliente | Convención | VIGÍA: consulta en Relevo las tarjetas "En curso" por cliente, al arrancar cada orquestador |
| Un agente por tarjeta | Automático en parte (enmienda, ADR 0007): el arnés escribe la asignación en la tarjeta; el agente que no es el asignado se detiene | El arnés, al abrir; el agente, antes de escribir |
| Solo se abren agentes con lote firmado | Automático (enmienda, ADR 0007): el arnés verifica la firma en Relevo | El arnés, en cada lote |
| Sesión viva con cambios sin commit cuenta como frente | Convención | Orquestador de producto: recorre los worktrees de Orca con `git status` una vez al día |
| Candado de zona = tarjeta "En curso" | Convención | Orquestador de producto, en cada fusión |
| PR sin actividad 7 días → `respaldo/` | Convención | VIGÍA: lista los PRs sin actividad, una vez al día |
| Modo urgente caduca solo | Convención | VIGÍA: compara la hora de fin con `ESTADO.md` al arrancar cada sesión |
| Revisión de `respaldo/` a 30 días | Convención | Orquestador de producto: tarjeta recurrente mensual |

### Roles
- **Orquestador de producto**: uno por producto (bzzz, opsRUN, BOb, relevo). Es el único que manda agentes a su repo, y el único que escribe `ESTADO.md`. Edita el mapa de carriles solo con OK de una persona.
- **Orquestador de cliente**: es **opcional**. Se crea solo cuando un cliente tiene varios frentes en más de un repo y alguien tiene que cuidar la entrega completa. Nunca toca un repo: solo crea tarjetas. El piloto mide si hace falta.
- Un orquestador es una sesión de Claude en su propio workspace de Orca, con una tarjeta fija en Relevo. Los agentes que lanza son workers de Orca con una tarjeta, una rama y un PR, y terminan al cerrar el PR. **Enmienda (ADR 0007):** no los lanza el orquestador directamente; propone un lote y el arnés lo abre cuando está firmado.
- **Delegar no es obligatorio.** El orquestador de producto puede hacer él mismo un cambio pequeño, con su propia tarjeta, rama y PR. Lanza un agente cuando el trabajo es largo o cuando conviene que avance en paralelo. La regla "una tarjeta, una rama, un PR" aplica igual, y el APTO lo sigue dando otro agente.
- Motivo: según el post "Unhobbling agent harnesses" (Anthropic, 8 dic 2026), la delegación obligatoria y los roles fijos que copian el organigrama encarecen sin mejorar el resultado. Los roles de esta spec existen para que dos sesiones no escriban el mismo repo a la vez, no para repartir especialidades.

### Asignación y tope
- **Enmienda (ADR 0007):** Relevo no tiene campo "asignado". La asignación es la última respuesta del arnés en la tarjeta del agente ("Asignada a `<worktree>` · rama · dispatch · lote"). El agente la lee con `ver_tarea` antes de escribir. Si llega una segunda sesión a la misma tarjeta, se detiene y avisa al orquestador. Una sesión retomada tras `/clear` sobre la misma tarjeta cuenta como el mismo agente.
- Tope: 3 agentes escribiendo por repo y 2 frentes abiertos por orquestador de cliente. Pasado el tope, la tarjeta espera en cola. Una sesión viva con cambios sin commit cuenta como un frente.

### Arnés: apertura por lote firmado (enmienda del 11 dic, pendiente de firma; ADR 0007)
- El arnés es un script sin IA en `relevo/scripts/arnes/`, una sola copia para todos los repos. Lo corre el orquestador y el script verifica la firma por su cuenta.
- **Lote:** una sola respuesta del orquestador en su propia tarjeta de decisión, con un bloque `arnes-lote v1` (tarjeta, repo, rama, modelo, esfuerzo y prompt literal por agente). Henry la marca "firmada" desde la web; como el texto no cambia, la firma cubre esos prompts exactos. Se usa una vez y caduca a las 24 h.
- **Firmantes** por repo en la configuración del arnés. En `bzzz`, solo Henry durante el piloto.
- **Lectura:** el script es un cliente OAuth propio del MCP (`via='mcp'`, con RLS, sin poder firmar). Nunca usa la service role.
- **Topes:** 3 agentes por repo (2 en `bzzz` en el piloto). Cuenta el número mayor entre las tarjetas "En curso" y los worktrees vivos de Orca (`orca worktree ps`). Si el lote se pasa, no abre ninguno.
- **Apertura:** `orca orchestration worker-start --worktree new-child`, con el worktree nombrado como la tarjeta y el PR enlazado (`orca reference add`). El arnés responde en la tarjeta del agente con la asignación y en la del lote con "lote ejecutado".
- **Cierre:** el agente avisa con `worker_done` y la fusión sigue la receta de abajo. Después, `arnes cerrar <tarjeta>` corre `orca worktree rm --delete-branch`, nunca `--force`. Si Orca se niega, queda en la tarjeta para que decida una persona. Un agente trabado lo ve el orquestador con `orca orchestration worker-show`; nada se mata solo.
- **Estado:** Relevo es la fuente de verdad. Los Runs, las tareas y el tablero de Orca son operativos y desechables.
- **Bots de Orca**, como piezas del piloto después del 18 dic: primero los avisos al orquestador (`github.pr_merged`, `github.ci_failed`, `github.pr_conflicted`); después el APTO del bot Pull request review, que dice que lo dio el bot porque en GitHub aparece como Henry, y el VIGÍA diario de Unreviewed agent work. Antes, confirmar en qué repos está instalada la app de GitHub de Orca.

### ESTADO.md y CHANGELOG.md
- En noviembre, 276 de 328 commits fusionados en `bzzz` (84 %) tocaron uno de estos dos archivos. Con candado, el trabajo en paralelo se vuelve una fila. Por eso:
  - Cada agente escribe su línea de changelog en un fragmento con el nombre de la tarjeta (`changelog.d/<tarjeta>.md`). Dos agentes nunca escriben el mismo archivo.
  - La nota de relevo del agente va en su tarjeta de Relevo, no en `ESTADO.md`.
  - Solo el orquestador de producto escribe `ESTADO.md` y junta los fragmentos en `CHANGELOG.md`.
  - Los fragmentos se juntan por lotes, no en cada fusión: en un PR del orquestador sin fragmento propio, antes de cortar versión y al cerrar la semana. Juntarlos en cada fusión haría que cada PR volviera a tocar `CHANGELOG.md` y devolvería los choques. En `bzzz` lo hace `scripts/juntar-changelog.sh` (decisión de Henry, 11 dic, BZZ-30).
- El cambio al agent-kit que esto exige se hace **solo en `bzzz`** mientras dura el piloto. Se copia a otros repos únicamente si el piloto pasa.

### Carriles y zonas con candado
- Un carril es un conjunto de rutas con un solo dueño. Lo que no está en ningún carril es zona compartida.
- El guard de CI descubre las rutas del diff; no enumera archivos. Se da por bueno solo después de verlo fallar una vez.
- **Forma del guard: decidida el 10 dic con la regla que puso Henry**: si el cruce baja de ~20 %, carriles por carpeta; si no, rutas declaradas por tarjeta. Recuentos de noviembre en `bzzz` (328 commits fusionados):
  - Sin `ESTADO.md` ni `CHANGELOG.md`, y dejando pasar `docs/`, `evidence/` y `pruebas/`: 89 commits (27 %) cruzan dos o más carpetas de primer nivel. Casi todos los cruces son de infraestructura.
  - Además, agrupando `.github`, `scripts`, `config` y `compose` en un **carril de infraestructura** y dejando pasar los docs de la raíz (`CONTEXT.md`, `PROJECT_STATE.md`, `.gitleaksignore`): **61 commits (18,6 %)**.
- Por eso: **carriles por carpeta, con un carril de infraestructura y la excepción del propio tema.** El tema se ve en la ruta (`docs/<carril>/`, `evidence/<carril>/`, `pruebas/<carril>/`), así el guard no enumera archivos. Si en el piloto los falsos positivos pasan de uno por semana, se cambia a rutas declaradas por tarjeta: el guard falla si el diff se sale de lo declarado o se cruza con las rutas de otro PR "En curso".
- Zonas con candado: migraciones, lockfiles y flujos de CI. `ESTADO.md` y `CHANGELOG.md` ya no lo necesitan (ver arriba). El candado es la tarjeta en "En curso".
- Los números (ADR, migración, tarjeta) los reserva el orquestador de producto antes de lanzar al agente.

### Choques y trabajo suelto
- El agente rebasa sobre main antes de pedir el APTO. Si el choque toca más de 3 archivos o una zona con candado, lo devuelve al orquestador.
- Al rebasar, el agente anota en su tarjeta si hubo conflicto y en qué archivos, también cuando no lo hubo. Motivo: un rebase no deja rastro en GitHub, y sin esa nota el piloto escondería sus propios choques.
- Un PR sin actividad por 7 días se cierra a una rama `respaldo/<tarjeta>-<tema>` y se cierra la tarjeta, con el motivo en una línea.
- Las ramas `respaldo/` se revisan cada mes. Una rama sin tarjeta o sin decisión a los 30 días se propone para borrar, y el borrado lo confirma siempre Henry.

### Fusión sin OK
- Condiciones: el PR está CLEAN, el CI está verde, hay un APTO independiente publicado sobre el head exacto y se usa `--match-head-commit`. Desde el APTO solo entró main o una resolución revisada.
- El APTO lo da un agente distinto del que escribió el código.
- Exclusiones, que siempre piden OK de una persona:
  - producción, cajas y firmas
  - `release/*` y migraciones
  - auth, RLS, permisos y secretos
  - el guard de CI y las propias listas de exclusión
- Cada repo lista sus exclusiones en su `CLAUDE.md`.
- Se registran los bugs post-fusión que el APTO debió atrapar. Si aparece uno en zonas cercanas a auth, RLS, permisos o secretos, el APTO pasa a darlo un segundo modelo.

### Modo urgente
- Solo lo activa Henry, por tarjeta y con fecha de fin. **Enmienda (ADR 0007):** se activa con un bloque `arnes-urgente` (repo, tope 5, fin) firmado por Henry; el arnés lo ignora pasada la hora de fin. Sube el tope a 5 agentes por repo y amplía el OK permanente. Caduca solo y queda en `ESTADO.md` con hora de inicio y fin. Las exclusiones nunca se relajan.

### Vida del orquestador
- Una tarea por sesión. El orquestador cierra al terminarla o cuando avisa el VIGÍA. El relevo es una nota corta en su tarjeta, y la sesión siguiente lee esa nota y `ESTADO.md`.
- Modelo: Opus cuando el orquestador de producto decide; Sonnet para vigilar, fusionar y actualizar tarjetas.

### Firmas
- Firman personas: la propia spec, el mapa de carriles, las listas de exclusión y todo lo de producción, cajas y firmas. Los orquestadores solo proponen, por tarjeta.
- El dueño de la tarjeta firma lo suyo (Henry o Federico). Lo que cruza empresas o toca producción lo firman los dos.

### Prerrequisitos del piloto
- Firma de Henry (hecha). La de Federico puede llegar durante el piloto.
- Forma del guard (cerrada: carriles por carpeta, con un carril de infraestructura).
- Líneas base de noviembre en `bzzz` (hechas y aceptadas por Henry el 10 dic; detalle en BZZ-29). Se miden como tasa para que una semana de entrega no deforme la comparación:
  - **Choques por PR:** 23 de 318 PRs (7,2 %), sin contar ESTADO.md ni CHANGELOG.md. Con esos dos archivos: 153 de 318 (48 %). Un PR cuenta si al traer main hubo conflicto real; se comprobó repitiendo cada merge con `git merge-tree`. Los PRs que se rebasaron no dejan rastro, así que la cifra se queda corta.
  - **Tokens por PR fusionado:** 19,6 M (5.927 M entre el 2 y el 29 nov, 302 PRs fusionados). Se mide igual que en el paso 1, con los transcripts de Claude Code de `bzzz`. El 97 % es lectura de caché.

### Orden del piloto
- Primero va solo la pieza de los fragmentos de changelog y de `ESTADO.md` escrito solo por el orquestador, durante una semana. En noviembre, 130 de los 153 choques fueron solo en esos dos archivos.
- Al cerrar esa semana se miden las dos tasas. Con ese resultado Henry decide si el mapa de carriles y el guard valen su costo. Si no se hacen, los criterios 2 y 4 no aplican.
- Las piezas de exclusiones de fusión y de la pasada de `harness-audit` / `prompt-audit` no dependen de esa decisión.
- Pasada de `harness-audit` / `prompt-audit` sobre el `CLAUDE.md` y el agent-kit de `bzzz`, antes y después de los cambios del piloto. Se quitan reglas viejas y énfasis como "Nunca" o "IMPORTANT", y en las reglas que quedan se dice cuándo aplican y por qué.
- Prerrequisitos de Henry: conectar GitHub en los bots de Orca y decidir si BOb-engine sigue en GitHub CI. La cola de fusión es recomendada, no obligatoria.
- Protección de ramas: el piloto arranca sin ella (decisión de Henry, 10 dic), porque la organización está en el plan gratuito y el token de `gh` no tiene admin. Si el piloto pasa, se decide con datos si se paga GitHub Team para que el guard bloquee.

## Testing Decisions

- Un buen test mira el comportamiento externo: qué pasa con un PR o una tarjeta real, no cómo está escrito el guard por dentro.
- **Seam único:** un PR abierto contra `bzzz`. Ahí se prueban el guard, la regla de fusión, el candado y el tope.
- **El guard se ve fallar una vez:** un PR que invade a propósito un carril ajeno debe quedar en rojo.
- **Escenarios de aceptación con los casos del rescate. En cada uno, esto habría pasado con la regla:**
  - bzzz#607: arreglo ya presente en main. El rebase habría mostrado que no había nada que hacer.
  - opsRUN#132: el mismo caso, en L8 de `alertas.spec.ts`.
  - bzzz#603: dos sesiones sobre la misma tarea. La segunda se habría detenido por el campo "asignado".
  - `gallant-shaw`: sesión viva con un archivo sin commit. El barrido diario la cuenta como frente y no se lanza un cuarto agente.
  - Ramas `respaldo/`: cada una tiene tarjeta y motivo; sin eso entra a la revisión de 30 días.
- **El piloto pasa solo si se cumplen los cinco criterios, comparados contra la línea base:**
  1. Menos choques por PR que en noviembre (7,2 % sin ESTADO.md ni CHANGELOG.md). Durante el piloto, los choques salen de las notas de rebase en las tarjetas y de los merges de main en las ramas.
  2. El guard se vio fallar una vez.
  3. Dos agentes trabajaron en paralelo sin pisarse.
  4. El guard bloqueó PRs legítimos (falsos positivos) como mucho una vez por semana.
  5. Menos tokens por PR fusionado en `bzzz` que en noviembre (19,6 M).
- Además, el piloto registra cuántas veces el orquestador de cliente hizo falta y cuántos cambios hizo el orquestador de producto él mismo. Con eso se decide si el orquestador de cliente sigue en la spec.
- Si el piloto falla, se ajusta la spec y no se copia a otros repos.
- Prior art: el principio del `CLAUDE.md` de relevo, según el cual los guards descubren en vez de enumerar y se ven fallar una vez antes de darlos por buenos.

## Out of Scope

- La implementación concreta del guard, el mapa de carriles y los candados (paso 6, piloto en `bzzz`).
- La construcción del arnés: el script, el cliente OAuth, la herramienta MCP que devuelve el lote estructurado y la migración que guarda en el evento `marca` qué respuesta se firmó (ADR 0007; va por `/to-spec` → `/to-tickets`). El arnés entra a `bzzz` después de la medida de BZZ-30 y de la decisión de BZZ-31.
- El CI en Hetzner y su velocidad (paso 5).
- El inventario de las sesiones del app y su migración a Orca (paso 3).
- La copia a opsRUN, BOb-engine, Bob-New, relevo y momentum (paso 7).
- bzzz#603 y `gallant-shaw`: los llevan sesiones vivas. La spec solo los usa como casos.

## Further Notes

**Términos nuevos:** están en `CONTEXT.md`, en la sección "Metodología de trabajo con agentes".

**ADR:** `docs/adr/0003-orquestadores-y-fusion-sin-ok.md`.

**Sin proyecto en Relevo:** Relevo no tiene un proyecto propio dentro de Relevo. Las tarjetas de esta metodología van al proyecto del repo afectado; para el piloto, BZZ.

### Anexo A: confirmado

| Pregunta | Respuesta | Cómo se confirmó |
|---|---|---|
| ¿Dónde va JR? | En el repo de opsRUN | Henry, 10 dic |
| ¿`CHS` es Chass1s? | Sí, repo `BossTechnology/CHS` | Revisión externa; el repo se comprobó con `gh` |
| ¿Qué es `CredSys`? | StartupBoss (nombre de negocio), repo `BossTechnology/CredSys` | Revisión externa; el repo se comprobó con `gh` |
| ¿TBT tiene repo? | Sí, dos: `hdgarzon/tbt` (backend Forms) y `hdgarzon/tbt.cafe` (frontend) | Comprobado con `gh` |
| ¿Momentum tiene repo? | Sí: `BossTechnology/momentum` | Comprobado con `gh` |

`jobRUN/jobrun` existe pero no es JR. Su papel queda sin definir.

### Anexo B: por confirmar (no bloquea la firma)
- Si Sentient, Machina y Flashboards existen como producto.
- Si Febor se crea como empresa en Relevo.
- Si Zerrano y la relación dueña/clientes entran al glosario de `CONTEXT.md`.

### Anexo C: historias de usuario

1. Como Henry, quiero que cada producto tenga un solo orquestador que mande agentes a su repo, para saber a quién pedirle cuentas.
2. Como Henry, quiero que cada cliente tenga un orquestador que cuide la entrega y pida por tarjeta, para que nadie toque un repo desde la conversación con el cliente.
3. Como orquestador de cliente, quiero crear una tarjeta en Relevo cuando el cliente necesita código, para que el orquestador de producto la reciba sin ambigüedad.
4. Como orquestador de producto, quiero lanzar un agente por tarjeta, con una rama y un PR, para que cada cambio se revise por separado.
5. Como agente, quiero leer mi tarjeta antes de escribir, para saber que soy el asignado.
6. Como agente, quiero detenerme si otro agente ya está asignado a mi tarjeta, para no repetir lo de bzzz#603.
7. Como agente que retoma una tarjeta tras `/clear`, quiero contar como el mismo agente, para no bloquearme a mí mismo.
8. Como Henry, quiero un tope de 3 agentes escribiendo por repo, para reducir choques.
9. Como orquestador de cliente, quiero un tope de 2 frentes abiertos, para poder cuidarlos de verdad.
10. Como Henry, quiero que una sesión viva con cambios sin commit cuente como frente y que un barrido diario la detecte, para no perderla de vista.
11. Como agente, quiero escribir mi línea de changelog en `changelog.d/<tarjeta>.md`, para no chocar con otros agentes.
12. Como orquestador de producto, quiero ser el único que escribe `ESTADO.md` y junta los fragmentos, para que esos archivos dejen de ser cuello de botella.
13. Como agente, quiero que un guard de CI me falle el PR si salgo de mi carril o de mis rutas declaradas, para enterarme antes de la revisión.
14. Como Henry, quiero ver el guard fallar una vez y medir sus falsos positivos, para saber que detecta y que no estorba.
15. Como agente, quiero que migraciones, lockfiles y flujos de CI tengan candado vía la tarjeta "En curso", para que solo uno las escriba a la vez.
16. Como orquestador de producto, quiero reservar los números antes de lanzar al agente, para que dos agentes no usen el mismo.
17. Como agente, quiero rebasar sobre main antes del APTO y devolver al orquestador los choques grandes, para no resolver a ciegas.
18. Como orquestador, quiero cerrar a `respaldo/` un PR sin actividad por 7 días, para no dejar trabajo a medias.
19. Como orquestador de producto, quiero fusionar sin OK cuando el PR cumple la receta, para ahorrarle tiempo a Henry.
20. Como Henry, quiero que auth, RLS, permisos, secretos, producción, cajas, firmas, `release/*`, migraciones, el guard y las exclusiones siempre pidan mi OK, para que lo peligroso tenga persona.
21. Como Henry, quiero registrar los bugs que el APTO debió atrapar, para saber cuándo hace falta un segundo modelo.
22. Como Henry, quiero activar yo solo el modo urgente, con fecha de fin, y que caduque solo, para que no se vuelva rutina.
23. Como orquestador, quiero cerrar mi sesión al terminar una tarea o al avisar el VIGÍA, y dejar el relevo en la tarjeta, para frenar la fuga de tokens.
24. Como Henry, quiero que las ramas `respaldo/` tengan tarjeta, motivo y revisión mensual, y que nunca se borren sin mi confirmación, para no perder trabajo.
25. Como Federico, quiero que las reglas apliquen igual a mis sesiones y firmar lo de mis tarjetas, para no ser una excepción.
26. Como Henry, quiero un piloto en `bzzz` con línea base y cinco criterios, para no copiar a otros repos algo que no funciona.
