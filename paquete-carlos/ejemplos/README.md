# Ejemplos por módulo

Datos 100 % sintéticos. Cada archivo abre con `_nota` (JSON) o lleva el contrato en el PDF.

| Carpeta | Entra | Sale | Pantalla |
|---|---|---|---|
| `00-comun/` | `eventos_bzzz.json`: el sobre de un evento de negocio | | |
| `01-sentimiento/` | `entrada_turnos_redactados.json` | `salida_etiquetas.json`, `salida_proj_sentiment.csv`, `salida_proj_metric_counts_fallos.csv` | `pantalla_bob_sentiment_panel.json` |
| `02-temas/` | `entrada_conversaciones_redactadas.json` | `salida_drone_temas.json`, `salida_topics.csv`, `salida_topic_rejections.csv`, `salida_proj_topics_conversation.csv`, `salida_topics_analyzed.csv`, `filtro_de_forma.csv` | `pantalla_esperada.json` |
| `03-bobee/` | `entrada_v_ai_cell_state.csv`, `entrada_preguntas.json`, `catalogo_ejemplo.json` | `salida_elecciones.json` | |
| `04-anomalias/` | `entrada_celdas_selladas.csv`, `entrada_anomaly_rules.csv`, `entrada_eventos_deteccion.json` | `salida_alert_log.csv`, `salida_proj_detections.csv`, `salida_outbound_queue.csv` | |
| `05-coherencia/` | `entrada_notas_firmadas.json`, `entrada_turnos_negocio_redactados.json` | `salida_drone_conteos.json`, `salida_proj_metric_counts.csv` | `pantalla_esperada.json` |

"PROPUESTA" en una nota quiere decir que el contrato todavía no fija esa forma.
