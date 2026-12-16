# Changelog

Una línea por cambio entregado, en lenguaje de usuario.

## Sin publicar
- «Lo entrega»: un editor de cualquiera de los dos lados puede quitar el vínculo, también desde la tarjeta de destino.
- Cada tarjeta muestra los días sin actividad humana y el tablero filtra las quietas de más de 14 días (ticket 06).
- Vista «Por cerrar» por proyecto: tarjetas con evidencia de haberse hecho, con cierre en lote para Handoffs con «Hecho cuando» (ticket 05).
- Script `pnpm entregas`: propone los vínculos «Lo entrega» que ya se citan en las tarjetas e inserta solo la lista firmada (ticket 04).
- «Lo entrega»: una tarjeta de Implementación se vincula con las del Producto que hacen su código (web y MCP) y avisa cuando todas terminan; no se cierra sola (ADR 0009, ticket 03).
- El aviso de cierre de una tarjeta sale solo si un PR fusionado dice `Cierra CLAVE` (o `Closes`, `Fixes`, `Resolves`) en el título o el cuerpo, y muestra su «Hecho cuando»; una mención solo enlaza (ticket 02 de ordenar tarjetas).
- Tickets para ordenar tarjetas hechas sin cerrar (`docs/tickets/ordenar-tarjetas/`): historial sin ruido del resync, palabra de cierre, «Lo entrega», carga de vínculos, «Por cerrar» y quietas; más lo que solo hace Henry.
- El resync diario de GitHub ya no repite `git_vinculado` en el historial: solo se registra un vínculo nuevo o un cambio de estado del PR o del CI (ticket 01 de ordenar tarjetas).
- Tickets de construcción del arnés (`docs/tickets/arnes/`): migración, bloques y `ver_lote`, cliente OAuth, núcleo y `abrir`, `cerrar`, adaptadores; más lo que solo hace Henry.
- Spec de construcción del arnés (migración, `ver_lote`, cliente OAuth y script `abrir`/`cerrar`), firmada por Henry el 11 dic.
- El arnés abre los agentes por lote firmado en Relevo, con topes y asignación aplicados por un script sin IA (ADR 0007, enmienda a la spec firmada por Henry el 11 dic).
- Zerrano se alinea a la ADR 0005: eyeSITE pasa a ser Producto de Boss (EYE), los proyectos se llaman "Bzzz Zerrano" y "eyeSITE Zerrano" y conservan sus prefijos ZBX y ZES (ADR 0006).
- MIBZ pasa a la empresa MIMP con el nombre "Bzzz MIMP"; la empresa "Bzzz MIMP", creada por error al cruzar los campos, se borra al quedar vacía.
- Clientes que usan productos de Boss: cada producto que implementa un cliente es un proyecto de Implementación en la empresa del cliente (p. ej. "Bzzz MIMP", `MIBZ`); el código sigue en el Producto (ADR 0005).
- MOTS pasa a la empresa Boss; la empresa Boss.Technology, creada por error, se borra al quedar vacía.
- Permisos de Claude Code: la regla `deny` `git add .*` bloqueaba cualquier ruta con punto (`.claude/`, `.github/`); ahora solo bloquea `git add .`, `./`, `--all` y `-u`.
- Fuerza de Fuerza sale de Relevo: se borran su proyecto TBT, sus tareas e historial y la empresa (ADR 0004).
- Aviso cuando el MCP o el webhook de GitHub devuelven más de 3 errores 5xx en 5 minutos (monitor de Vercel en `ops/vercel/`).
- Miembros lectores: cada miembro de un proyecto es Editor o Lector. Un lector ve todo su proyecto (también por el MCP) y descarga adjuntos, pero no cambia nada ni puede tener el turno; el proyecto muestra "Solo lectura".
- En los ajustes del proyecto se ve el acceso de cada miembro; un editor lo cambia, suma personas como Editor o Lector y quita miembros. Cualquiera puede salirse del proyecto.
- Al crear un proyecto se elige Editor o Lector para cada persona que se suma (por defecto, nadie se suma y el acceso es Lector).
- Proyectos TBT (Fuerza de Fuerza, 4 categorías con el historial de su Doc) y JobRun (Pinch).
- Los proyectos se agrupan por empresa (Boss, Fuerza de Fuerza, Pinch) en la barra lateral y en la vista de proyectos.
- Categorías dentro de un proyecto: se gestionan en sus ajustes, filtran el tablero y se pueden asignar al crear o editar una tarea, también desde el MCP.
