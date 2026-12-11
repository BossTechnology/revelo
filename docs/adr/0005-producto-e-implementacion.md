# 0005 — Producto en Boss, Implementación en la empresa cliente

- **Fecha:** 2026-12-11
- **Estado:** aceptada

## Contexto
Llega MIMP, la primera empresa cliente que usa productos de Boss: Bzzz (BzzzBX, repo `bzzz`, una caja por cliente) y MetaMAP. Hay dos cosas que seguir por separado:

- el **Producto**: su avance total y los cambios que sirven a todos los clientes (proyectos BZZ y MMAP, en Boss);
- la **Implementación**: la puesta en marcha de ese producto para un cliente y lo que ese cliente pide.

Restricciones del modelo actual:

- Los permisos son por proyecto (ADR 0001, ADR 0002).
- Un repo se conecta a un solo proyecto: `project_repos` tiene llave primaria `(owner, repo)`. El repo `bzzz` ya es de BZZ.
- El prefijo de un proyecto es único y cumple `^[A-Z]{2,5}$`: sin guiones ni números.
- No hay vínculo entre tarjetas de proyectos distintos; solo commits y PRs se vinculan por el ID de la rama.

A Relevo solo entran empleados de Boss con correo de la compañía, así que separar proyectos ordena el trabajo; no protege datos frente al cliente.

## Opciones consideradas
1. **Categoría por cliente dentro del Producto** (BZZ con la categoría "MIMP"). Todo queda en un tablero, pero mezcla el avance del producto con el de cada cliente y no permite miembros distintos por implementación.
2. **Un solo proyecto por cliente con una categoría por producto** ("MIMP", prefijo `MIMP`, categorías Bzzz y MetaMAP). Es lo más simple, pero solo admite un repo, todos los miembros ven todo, y separarlo después no se puede: las tarjetas no cambian de proyecto.
3. **Un proyecto de Implementación por producto dentro de la empresa cliente** ("Bzzz MIMP" y "MetaMAP MIMP"), y el código en el Producto.
4. **Opción 3 más un vínculo en la base de datos** (columna "producto base" en `projects` y vista de implementaciones por producto). Es una migración y una pantalla nuevas para un solo cliente.

## Decisión
La opción 3, elegida por Henry el 11 de diciembre de 2026.

- **Producto:** proyecto de Boss, dueño de su repo y del avance total (BZZ, MMAP).
- **Implementación:** un proyecto por producto dentro de la empresa cliente. El nombre lleva producto y cliente ("Bzzz MIMP", "MetaMAP MIMP") para que no se confunda con el Producto en búsquedas, avisos y el MCP.
- **Prefijo:** dos letras del cliente y dos del producto, cliente primero: `MIBZ`, `MIMM` (y para un cliente futuro, p. ej. `ACBZ`).
- **Regla de dueño:** si lo que pide el cliente toca el código del Producto, la tarjeta de trabajo va en el Producto y la tarjeta de la Implementación cita su clave en el texto ("lo entrega BZZ-41"). En la Implementación solo vive lo del cliente: configuración, puesta en marcha, decisiones y pedidos. Así el avance del Producto está en un solo lugar y no choca con la regla de un repo por proyecto.
- **Repos:** las Implementaciones de MIMP no tienen repo. Si una llega a tener uno propio (p. ej. la configuración de la caja del cliente), se conecta a su proyecto.
- **Miembros:** quienes trabajan la Implementación son editores en ella; si no están ya en el Producto, entran ahí como lectores para seguir lo que se les cita.
- **Solo hacia adelante:** vale para clientes nuevos. Pinch (opsRUN, jobRUN) son productos a medida, no implementaciones, y no se reordenan.

La opción 4 se deja para cuando haya 2 o 3 clientes y se sienta la falta de ver juntas las implementaciones de un producto.

## Consecuencias
- No hace falta código ni migración: la empresa y los proyectos se crean desde "Nuevo proyecto".
- La relación Producto↔Implementación es por convención (empresa, nombre y cita de la clave). Nada impide crear en la Implementación una tarjeta de código del Producto: vigilarlo en revisión.
- Los commits de `bzzz` nunca se vinculan a una Implementación; quien quiera ver el avance técnico de un pedido sigue la tarjeta del Producto citada.
- Cada cliente nuevo suma un proyecto por producto; con muchos clientes la barra lateral crece y la opción 4 pasa a ser necesaria.
