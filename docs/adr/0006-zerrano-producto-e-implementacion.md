# 0006 — Zerrano se alinea a Producto e Implementación

- **Fecha:** 2026-12-11
- **Estado:** aceptada

## Contexto
La ADR 0005 vale "solo hacia adelante", pero Zerrano es cliente de dos productos de Boss y se creó antes con proyectos que no siguen el patrón:

- **ZBX** "BzzzBX" (28 abiertas): mezcla lo de Zerrano (dirección de la caja, credenciales, cuenta de IA, accesos) con unas 16 tarjetas de código del repo `bzzz` (captura, Flink, feeder, outbox, Kardex). `bzzz` está conectado a BZZ, así que esas tarjetas no ven su actividad de Git (ZBX-25: bzzz#603 fusionado y "Nada vinculado").
- **ZES** "eyeSITE" (29 abiertas): lleva las decisiones y pendientes de Zerrano y también la construcción de eyeSITE (Build, ZES-15 a ZES-30). No hay proyecto de Producto eyeSITE en Boss. ZES-2 firmó un repo `eyesite-zerrano`, que aún no existe.

Las tarjetas no cambian de proyecto y las claves ZBX/ZES ya se citan en hilos, ramas, PRs de `bzzz` (#603, #606) y documentos.

## Opciones consideradas
1. **Dejar Zerrano como excepción completa.** No cuesta nada, pero el código sigue sin vincularse a Git y eyeSITE no tiene dónde llevar su avance como producto.
2. **Alinear nombres y dueños, mantener prefijos.** Renombrar, crear el Producto eyeSITE y llevar el código al Producto desde que se empieza cada tarjeta.
3. **Alinear todo, prefijos incluidos** (`ZEBZ`, `ZEES`). Migración y referencias externas rotas por una regla de forma.

## Decisión
La opción 2, elegida por Henry el 11 de diciembre de 2026.

- **eyeSITE es un Producto de Boss.** Se crea el proyecto "eyeSITE", prefijo `EYE`, en la empresa Boss.
- **Nombres:** ZBX pasa a "Bzzz Zerrano" y ZES a "eyeSITE Zerrano", como "Bzzz MIMP".
- **Prefijos:** ZBX y ZES se quedan. Son la excepción a la regla cliente+producto de la ADR 0005.
- **Código existente:** las tarjetas de código que ya están en ZBX y ZES no se duplican de golpe. Cuando alguien empieza una, abre su gemela en el Producto (BZZ para ZBX, EYE para ZES), trabaja ahí con su rama y su PR, y la tarjeta de Zerrano la cita ("lo entrega BZZ-N"). El código nuevo va directo al Producto.
- **Repo de eyeSITE:** el código va en un repo del Producto (`eyesite`), conectado a EYE. `eyesite-zerrano` no se crea; si Zerrano llega a necesitar un repo propio de configuración, se conecta a ZES. Esto corrige ZES-2.
- **Lo que queda en ZBX y ZES:** configuración y puesta en marcha de Zerrano, decisiones del cliente, pendientes externos, go-live, resultados de negocio y aceptación.

## Consecuencias
- Sin migración: el renombre y el proyecto EYE se hacen desde la web.
- Por un tiempo conviven en ZBX y ZES tarjetas de código sin gemela; cuentan como deuda hasta que se empiezan o se cierran.
- Las decisiones de producto que hoy están en ZBX (p. ej. ZBX-28, ZBX-6) siguen ahí; las nuevas de ese tipo van en BZZ o EYE.
- Quienes trabajan en Zerrano entran como lectores en BZZ y EYE si no están ya, para seguir lo que se les cita.
