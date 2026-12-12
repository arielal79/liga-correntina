# Node: resultados y partidos

**Pedido:** "Quiero cargar resultados y consultar los partidos de un equipo."

## Los 2 endpoints

| Endpoint | Para qué |
|---|---|
| `POST /partidos` | Cargar el resultado de un partido |
| `GET /equipos/{id}/partidos` | Ver los partidos de un equipo |

Forma de un partido:

```json
{ "id": 1, "fecha": 1, "local": "camba-cua", "visitante": "river", "golesLocal": 2, "golesVisitante": 1 }
```

Los datos se guardan en memoria.

- Dónde: los dos endpoints en `src/app.ts`.
- Ejemplo a seguir: `GET /equipos` y `tests/equipos.test.ts`.
- E2E: en `e2e/`. Una sola prueba: cargar un resultado y verlo al consultar el equipo.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev` (puerto 3000)

## Partidos

- `POST /partidos`: carga un partido (`fecha`, `local`, `visitante`; goles opcionales, ambos o ninguno). Responde 201 con el partido y su `id`, o 400 con `{ "error": "..." }`.
- `GET /equipos/:id/partidos`: lista los partidos del equipo ordenados por fecha. Responde 404 si el equipo no existe.
- Los partidos viven en memoria y se reinician con el servidor.
- Probarlo: `npm run dev` y, en otra terminal, `curl -X POST localhost:3000/partidos -H "Content-Type: application/json" -d '{"fecha":4,"local":"camba-cua","visitante":"river"}'` y luego `curl localhost:3000/equipos/camba-cua/partidos`.
- Tests: `npm test` y `npm run e2e`. La spec está en `specs/partidos/`.
