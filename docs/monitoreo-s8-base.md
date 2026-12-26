# Línea Base de Monitoreo — Semana 8 

- **Componente:** Módulo de Notificaciones (`ServicioNotificacion`, `FormateadorMensajesClinicos`, estrategias de canal y `GestionCitasController`).
- **Alcance:** Lote de 100 notificaciones clínicas (`CU-01`, `CU-02`, `CU-03`, `CU-04` y `CU-06`), con mezcla de `EMAIL`, `SMS` y `PUSH_MOVIL` y 10 % de destinatarios inválidos o sin token para forzar respaldo.

## Medición inicial (ejecución secuencial de referencia)
- **Tiempo total (local sin red):** ~420 ms.
- **Tiempo proyectado (latencia de 25 ms por envío):** ~2,750 ms (por encima del umbral de referencia de 2,000 ms / `RNF-02`).
- **Latencia promedio por notificación:** ~4.2 ms (local) / ~27.5 ms (simulado).
- **Tiempo proyectado (latencia simulada de 25 ms por envío):** ~2,750 ms (por encima del umbral de referencia de 2,000 ms / `RNF-02`).
- **Latencia promedio por notificación:** ~4.2 ms (local) / ~27.5 ms.
- **Incidencias observadas:** 10 fallos en canal primario (resueltos por respaldo a `EMAIL` cuando estaba habilitado) y 1 caso límite de nombre vacío/espacios.
