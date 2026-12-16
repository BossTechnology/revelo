# 0009 — Vínculo «Lo entrega» entre tareas de proyectos distintos

- **Fecha:** 2026-12-16
- **Estado:** aceptada (grill con Henry, 15 dic, P5 y P11 a P13 de `docs/diseno/spec-ordenar-tarjetas.md`)
- **Enmienda:** [0005](0005-producto-e-implementacion.md)

## Contexto

La ADR 0005 pone el código en el Producto y el pedido en la Implementación, que lo cita por su clave. El webhook solo vincula claves del proyecto dueño del repo, así que las tarjetas de Implementación no se enteran cuando su código se entrega y se quedan abiertas.

## Opciones consideradas

1. Dejar solo la cita en el hilo (0005). La tarjeta de origen no se entera de la entrega.
2. Que el webhook del repo vincule claves de otros proyectos. Mezcla la actividad de Git entre clientes.
3. Vínculo entre proyectos. No dice qué tarjeta espera a cuál.
4. Vínculo entre tarjetas.

## Decisión

Vínculo entre **tarjetas** (no entre proyectos) en `task_links`, con un solo tipo, `entrega`: la tarjeta origen la entrega la destino. Retoma, a nivel de tarjetas, el vínculo que la 0005 dejó para después.

- Vincula quien es editor en el proyecto de origen y al menos lector en el de destino, por web o por MCP. No es una firma y no mueve estado ni turno.
- Desvincula quien es editor en cualquiera de los dos lados (16 dic, tras revisar la RLS). Así el vínculo no queda huérfano si quien lo creó pierde el acceso, y el destino puede retirar lo que se ve de él.
- La fila (ids de las dos tarjetas, quién la creó y por dónde) la lee quien es miembro de cualquiera de los dos lados.
- Quien solo ve un lado recibe la clave y el estado del otro (hace falta para el aviso), nunca su título.
- Cuando terminan todas las destino, la origen avisa. Nunca se cierra sola.

## Consecuencias

- Una función `security definer` más (`task_entregas`), acotada a los proyectos de quien llama.
- La clave y el estado de una tarea quedan visibles para quien ve la otra punta del vínculo. Lo decide quien lo crea (basta ser lector del destino); los editores del destino pueden deshacerlo.
- Las citas que ya existen en los hilos se cargan con una lista que firma Henry (spec §4.4).
