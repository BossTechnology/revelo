# 00: Lo que solo hace Henry

Ninguna sesión de construcción hace esto (CLAUDE.md: producción, migraciones y SQL en producción los ejecuta Henry; la spec: los pasos 3 y 4 de la prueba manual son suyos).

## H1: Aplicar la migración `reply_id` en producción

**Bloqueado por:** 01 fusionado.
- Revisar la migración y aplicarla en producción.
- Comprobar que las filas viejas quedaron con `reply_id` nulo y que una firma nueva desde la web guarda su `reply_id`.
- Mientras H1 no esté hecho, el arnés no se usa (spec §1). Nota: `ver_lote` (02) se despliega con el código; si llega a producción antes que la migración, falla al leer `reply_id`; fusionar 02 solo después de H1, o aplicar H1 primero.

## H2: Prueba manual en `relevo` (no en `bzzz`)

**Bloqueado por:** H1 y 06 fusionado.
En su Mac, con un repo que no es `bzzz`; el resultado va a `ESTADO.md`:
1. `arnes entrar` contra producción (prueba el adaptador real de `security` y el consentimiento).
2. `arnes abrir --en-seco` sobre un lote firmado de prueba; revisar comandos y prompts impresos.
3. Una corrida real de un lote de **un** agente en `relevo`, con una tarjeta de prueba.
4. `arnes cerrar` después de fusionar o cerrar su PR.

Anotar: comandos que Orca rechazó o cambiaron, y si el lote se leyó entero antes de firmar (vigilar el sello automático, ADR 0007).

## H3: PR que habilita `bzzz`

**Bloqueado por:** H2 hecho, **18 dic** pasado y decisión de **BZZ-31** tomada.
- Un PR aparte que llena `habilitado desde` de `bzzz` en la configuración del arnés (tope 2 en el piloto, solo Henry como firmante y firmante de urgencia).
- No se hace antes, para no ensuciar la medida de BZZ-30.
