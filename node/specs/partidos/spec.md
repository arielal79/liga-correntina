# Partidos: cargar y consultar

**Módulo:** node
**Estado:** implementada

## Problema
La liga no puede cargar partidos nuevos ni consultar el calendario de un equipo.
Se agregan POST /partidos y GET /equipos/:id/partidos sobre el fixture en memoria.

## Decisiones
Lo que salió del grill-me:

- POST carga partidos jugados o pendientes: los goles son opcionales, pero ambos o ninguno. Sin goles se guardan en null.
- Obligatorios: fecha, local y visitante. fecha es un entero >= 1; los goles son enteros >= 0.
- Todo error de entrada del POST responde 400 con { "error": "..." }, incluso si el equipo no existe.
- local distinto de visitante. Un equipo no juega dos veces en la misma fecha.
- El id lo genera el servidor (máximo + 1) y un id enviado se ignora. POST exitoso: 201 con el partido completo.
- GET: equipo inexistente da 404; equipo sin partidos da 200 con []. Incluye pendientes, ordenados por fecha.
- Supuesto: el orden de validación del POST es campos presentes, fecha, goles, equipos existen, local distinto, fecha libre. El primer error gana.
- Supuesto: con los datos de ejemplo los 8 equipos ya juegan en las fechas 1 a 3, así que un POST válido usa fecha 4 o más.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | Organizador de la liga | Cargar partidos y consultar los de un equipo | Llevar el calendario y los resultados |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | Un partido jugado válido en fecha 4 | POST /partidos | 201 con el partido completo y su id (máximo + 1, o sea 13) |
| CA-2 | HU-1 | Un partido donde un equipo ya juega esa fecha | POST /partidos | 400 con { "error": "..." } |
| CA-3 | HU-1 | El equipo camba-cua | GET /equipos/camba-cua/partidos | 200 con sus partidos como local o visitante, ordenados por fecha, incluido el pendiente con goles null |
| CA-4 | HU-1 | Un equipo que no existe | GET /equipos/:id/partidos | 404 con { "error": "..." } |

## Fuera de alcance
- Editar o borrar partidos, persistencia, paginación, tabla de posiciones.
- Cargar goles a un partido pendiente que ya existe.
