# 00: Lo que solo hace Henry

Ninguna sesión de construcción hace esto (CLAUDE.md: producción, migraciones en producción y firmas las ejecuta Henry; spec §4.1 y §4.4).

## H1: Revisar a mano las 22 tarjetas de OPR con PR de su propia rama

**Bloqueado por:** ninguno (puede hacerse ya; conviene antes de aplicar H3 del ticket 02 para comparar).
- OPR-74, 69, 68, 67, 66, 64, 41, 38, 33, 24, 3, 2, 50, 49, 47, 46, 40, 37, 36, 21, 18, 17 (ESTADO.md, 15 dic).
- En cada una: leer el «Hecho cuando» y cerrarla desde la web solo si se cumple. No se construye nada para esto (spec §4.1).

## H2: Firmar la lista de vínculos «Lo entrega» que propone el ticket 04

**Bloqueado por:** 03 en producción y 04 fusionado.
- El script de 04 deja una lista de pares origen→destino; no inserta nada.
- Henry la revisa, quita lo que sobre y la firma. Recién entonces se corre la inserción (spec §4.4).

## H3: Aplicar las migraciones en producción

Una por ticket, después de fusionar. Ojo: hoy `relevo-staging` (`gtyjlrdqafpbvnjnzjqp`) **es** producción (RUNBOOK.md, PLAN.md §6); no hay un staging aparte, así que "probar en staging" es aplicar en producción. Antes, backup con `backup.yml`.
- **01** (historial sin ruido del resync): reemplaza la función `log_git_link`. Sin datos que migrar. **Hecho el 16 dic** (con OK de Henry): backup run 49725424240, `db push` desde `a1fd561`, función nueva verificada.
- **02** (`cierra` en `task_git_links`): agrega la columna y la calcula para el pasado. Desplegar el código de 02 solo después de aplicarla (el board lee la columna).
- **03** (`task_links`): tabla, RLS y funciones del MCP. Igual: migración antes que el código.
- **06**, si llega a tener migración (índice para días sin actividad).

Comprobar después de cada una lo que diga el «Hecho cuando» del ticket y anotarlo en `ESTADO.md`.
