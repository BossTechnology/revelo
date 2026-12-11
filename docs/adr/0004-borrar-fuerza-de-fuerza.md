# 0004 — Fuerza de Fuerza sale de Relevo borrando sus datos

- **Fecha:** 2026-12-10
- **Estado:** aceptada

## Contexto
Fuerza de Fuerza (proyecto TBT) es otra empresa, no hace parte de Boss. Sus tareas, hilos, adjuntos y eventos de Git no deben quedarse en la base de Relevo de Boss. La regla de Relevo es que nada se borra: los proyectos se archivan (migración `datos`, ADR 0001).

## Opciones consideradas
1. Archivar TBT (`archived_at`). Se puede revertir, pero los datos del cliente siguen en la base de Boss.
2. Borrar de verdad el proyecto TBT y la empresa con una migración de una sola vez.

## Decisión
Opción 2, decidida por Henry. La migración `20261210120000_borrar_tbt_fuerza_de_fuerza.sql`:
- borra las tareas de TBT (en cascada caen respuestas, adjuntos, eventos y vínculos de Git), sus `git_events`, el proyecto (en cascada caen miembros, repos y categorías) y la empresa;
- se detiene si TBT no es de Fuerza de Fuerza o si la empresa tiene otros proyectos;
- no hace nada donde TBT no existe.

Antes de borrar, el estado de las tareas abiertas quedó en un reporte fuera del repo (tiene datos del cliente), para saber desde dónde se parte si TBT vuelve.

Sigue valiendo que los proyectos se archivan. Esto es una excepción para un cliente que sale, no una función de borrado.

## Consecuencias
- No hay vuelta atrás. El historial de TBT solo queda en el reporte y en los backups de la base.
- Los archivos de Storage no se borran por SQL: la carpeta `{project_id}/` del bucket `attachments` se borra aparte, por la API de Storage.
- El seed local mantiene Fuerza de Fuerza y TBT como datos de ejemplo, porque el e2e de agrupación por empresa los usa.
