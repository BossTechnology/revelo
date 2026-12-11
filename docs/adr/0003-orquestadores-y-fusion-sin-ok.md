# 0003 — Orquestadores por producto y por cliente, y fusión sin OK

- **Fecha:** 2026-12-10
- **Estado:** aceptada por Henry. La firma de Federico está pendiente y no bloquea.

## Contexto
Henry y Federico trabajan con muchas sesiones de Claude a la vez (en una semana: ~67 de relevo y ~30 de Bzzz). Nadie decide quién escribe dónde. El rescate del 10 de diciembre mostró las consecuencias:
- PRs que chocaron con main cuando el arreglo ya estaba ahí (bzzz#607, opsRUN#132).
- Dos sesiones sobre la misma tarea (bzzz#603).
- Trabajo sin commit en worktrees vivos (`gallant-shaw`).
- Unas 15 ramas `respaldo/` sin dueño.

La única regla para fusionar sin un OK por PR se improvisó para la entrega de BOb del 2 de diciembre y caducó esa noche.

Detalle completo en `docs/diseno/spec-metodologia-orquestadores.md`.

## Opciones consideradas
1. **Seguir como hoy:** cualquier sesión toca cualquier repo, y Henry da el OK de cada PR.
2. **Un orquestador global** que manda agentes a todos los repos.
3. **Un orquestador por producto y uno por cliente.** El de producto es el único que manda agentes a su repo. El de cliente solo crea tarjetas. Hay una regla permanente para fusionar sin OK, con exclusiones fijas.

## Decisión
Se elige la opción 3 (grill del 10 de diciembre, con revisión externa el mismo día).

**Roles**
- **Orquestador de producto:** uno por producto (bzzz, opsRUN, BOb, relevo). Es el único que manda agentes a su repo y el único que escribe `ESTADO.md`.
- **Orquestador de cliente:** uno por cliente (Pinch, Zerrano, Fuerza de Fuerza, Febor). Nunca toca un repo.
- **Agentes:** cada uno trabaja con una tarjeta, una rama y un PR. Su nombre va en el campo "asignado" de la tarjeta.
- **Tope:** 3 agentes escribiendo por repo y 2 frentes por cliente.

**Fusión sin OK**
El orquestador de producto fusiona sin OK si se cumplen todas estas condiciones:
- el PR está CLEAN y el CI en verde;
- otro agente, que no escribió el código, dio el APTO sobre el head exacto;
- la fusión se hace con `--match-head-commit`;
- desde el APTO solo entró main o una resolución revisada.

**Exclusiones: siempre piden el OK de una persona**
- Producción, cajas y firmas.
- `release/*` y migraciones.
- Auth, RLS, permisos y secretos.
- El guard de CI y las propias listas de exclusión.

Ni el modo urgente relaja estas exclusiones.

## Consecuencias
- Henry deja de dar un OK por cada PR rutinario. Sigue firmando lo peligroso y cualquier cambio a estas reglas.
- El APTO lo da el mismo modelo, así que puede compartir puntos ciegos con quien escribió el código. Por eso se registran los bugs post-fusión que el APTO debió atrapar. Si aparece uno cerca de auth, RLS, permisos o secretos, el APTO pasa a darlo un segundo modelo.
- Casi todo lo demás depende de que el agente obedezca, no de un guard. La spec nombra quién revisa cada regla y cada cuánto.
- Si el piloto en `bzzz` falla, esta ADR se revisa antes de copiar la metodología a otros repos.
