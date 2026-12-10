# Traspaso: estado de los proyectos al 10 dic 2026 (noche)

Esto lo escribió la sesión orquestadora de Relevo antes del `/clear`. Sirve para que una sesión nueva revise lo que hay.

Los porcentajes son estimaciones de las sesiones, no mediciones. Antes de dar algo por hecho, verifícalo contra GitHub o contra `ESTADO.md`.

## Reglas que siguen vigentes
- Para fusionar un PR hace falta el OK de Henry para ese PR y ese head, con `--match-head-commit`. Si el head cambia, se vuelve a pedir el OK.
- pinch-01 y Febor no los tocan los agentes. Los despliegues y la producción los ejecuta Henry.
- Nada de `.env*`, llaves ni datos reales de clientes.
- Commits sin atribución de IA. El staging va por rutas explícitas.

## opsRUN (entrega a Pinch): los 4 conectores
Estimado del 9 dic. El detalle está en `ESTADO.md` de Relevo, sección «Entrega de opsRUN a Pinch».

| Conector | Avance | Qué falta |
|---|---|---|
| Base de datos | ~85 % | Cierre y QA en pinch-01 |
| IA | ~60 % | bzzz#597 está en main, apagado. Hace falta que Henry firme la D86 y que Renzo pase la llave del modelo (OPR-11). H-4 (el lector de write-back) ya está en main como bzzz#604 (`7a8b32e`), pero falta desplegarlo en pinch-01 con el runbook §8 de `docs/OPERACION_ia_opsrun.md` (lo hace Henry). |
| Correo | ~45 % | Recibir ya funciona. Enviar va en ~10 %: la rama `acciones-gmail-send-email` está subida, sin PR, y espera que Henry responda 3 preguntas de diseño (sesión «Bzzz: envío de correo de opsRUN por Gmail send-as»). |
| SMS | ~20 % | Proveedor confirmado: Twilio. El registro 10DLC con Pinch IT (OPR-13) toma semanas. opsRUN#130 (OPR-17, lectura real de SMS entrantes) está abierto en estado UNSTABLE, sin CI en verde ni revisión. |

Avance global estimado: BOb ≈55 %, la beta de opsRUN ≈60 %, los 4 conectores ≈53 %.

Fusionado hoy:
- opsRUN#131: el arreglo de L10c, el «Atrás» desde Chosen operators. Quedó en main en `2046bd3`, falta desplegarlo en pinch-01.
- bzzz#604: H-4.
- Relevo#38: el ESTADO de los conectores.

Abierto o bloqueado:
- **Assign trabado (OPR-21, modo puerta en pinch-01).** No se reproduce en local. Falta que Henry mande los tiempos de DevTools → Network y los logs de pinch-01. Hay una nota en la rama `opr-21-assign-trabado` de opsRUN (commit `cc732b8`, sin subir).
- **Desalineaciones con Pinch.** El hilo OPR-10 dice que QuickBooks está «entregado», pero JR-19/20/21/42 no han empezado. También hay huecos en el correo del 7 dic a Paola.

## Bzzz / Zerrano
- bzzz#602 (CLEAN): Zerrano en rojo por procesos zombis de Chromium en el Kardex. Es evidencia y diagnóstico, y espera el OK de Henry.
- bzzz#603 (DIRTY): `init: true` en extractor-kardex. Tiene conflicto con main; la sesión «init: true en extractor-kardex» estaba trabajando en él.
- bzzz#566 (UNKNOWN): el correo del contacto de un cliente de Pinch sale como su miembro. Es viejo; hay que revisar si sigue vigente.
- eyeSITE en Zerrano: la sesión «O1: servidor ZBX de eyeSITE en Zerrano» está esperando respuesta de Henry (needs_input).

## BOb (BOb-engine / Febor)
- BOb-engine no tiene PRs abiertos. #103 (cierres del Slice 3), #104 (spec de anomalías / Slice 8 fase 1) y #105 (guard de changes/*.md, ADR 0007) ya están fusionados.
- La sesión «Avance de BOb: porcentaje, faltantes y siguiente pieza» lleva el seguimiento. Allí está la siguiente pieza.
- Hay una guía para Carlos sin confirmar: `BOb-guia-carlos-modulos-ia.md` y `paquete-carlos/`, ambos sin seguimiento en git en el repo de Relevo.

## Infra
- agentes-dev se pasó a un CCX23, `5.222.105.2` ($85.99/mes). El CCX43 viejo se borró y el alias SSH ya apunta al servidor nuevo.
- claude-mem se reparó con `npx claude-mem repair` y está arriba.
- Las sesiones corren en local, así que hay que dejar el Mac despierto y conectado a la corriente.

## Repo Relevo (`BossTechnology/revelo`)
- Rama local `docs-estado-limpieza-3-dic`: tiene `5e7be29` y `b93a26d` (ESTADO) sin subir. `ESTADO.md` además tiene cambios sin commit.
- El commit `7d62b4e` quedó en la rama de PR #38 después de la fusión, así que no está en main. Necesita un PR nuevo o hay que descartarlo.
- PR #39 abierto: ESTADO con el mapa de productos y clientes y el plan de metodología.

## Pendientes de Henry
1. Desplegar en pinch-01 el main de bzzz (H-4) y el de opsRUN (#131).
2. Firmar la D86 y conseguir la llave del modelo de Renzo (OPR-11).
3. Responder las 3 preguntas de diseño del envío por Gmail.
4. Mandar los datos de DevTools y los logs del Assign trabado.
5. Responder a «Lista de cierre 8 dic» sobre el alias SSH y BZZ-13.
6. Dar el OK para bzzz#602, y para #603 cuando quede sin conflicto.
7. Revisar opsRUN#130 cuando su CI quede en verde.
8. Decidir qué hacer con los commits de ESTADO sin subir y con Relevo#39.

## Sesiones vivas que importan
- «Avance de BOb: porcentaje, faltantes y siguiente pieza»: seguimiento de BOb.
- «init: true en extractor-kardex»: bzzz#603.
- «O1: servidor ZBX de eyeSITE en Zerrano»: espera a Henry.
- «Bzzz: envío de correo de opsRUN por Gmail send-as»: espera a Henry.
- «SMS de opsRUN por Twilio»: opsRUN#130.
- «Lista de cierre 8 dic»: espera a Henry.
