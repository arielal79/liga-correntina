# Estándares: node/

Stack: Express, TypeScript, Vitest. Además de [general.md](general.md).

## Nombres

| Qué                   | Formato                       | Ejemplo                 |
| --------------------- | ----------------------------- | ----------------------- |
| Archivos de código    | `camelCase.ts`                | `tabla.ts`              |
| Rutas                 | `<recurso>.routes.ts`         | `equipos.routes.ts`     |
| Test                  | `tests/<tema>.test.ts`        | `equipos.test.ts`       |
| E2E                   | `e2e/<tema>.e2e.test.ts`      | `equipos.e2e.test.ts`   |
| Variables y funciones | `camelCase`                   | `buscarEquipo`          |
| Tipos                 | `PascalCase`                  | `Partido`               |
| Constantes            | `UPPER_SNAKE_CASE`            | `PUERTO_POR_DEFECTO`    |
| URLs                  | plural, minúscula, sin verbos | `/equipos`, `/partidos` |

## Arquitectura

```
src/
  app.ts        crea y exporta `app` (sin `listen`)
  server.ts     solo `app.listen`
  data/         JSON de ejemplo
  <recurso>.routes.ts   handlers de un recurso
tests/          pruebas con supertest sobre `app`
e2e/            servidor levantado de verdad
```

- `app.ts` nunca llama a `listen`: así los tests importan `app`.
- Handler: valida entrada, llama a una función de lógica, responde. Sin cálculos adentro.
- Datos en memoria; se reinician con el servidor.

## API

- JSON siempre. Status correctos: 200, 201, 400 (entrada inválida), 404 (no existe).
- Error: `{ "error": "mensaje en español" }`.
- Se valida el body y los parámetros antes de usarlos.
- Handler: máximo 15 líneas.

## TypeScript

- `strict` activo. Prohibido `any`.
- Parámetros no usados con guion bajo (`_req`).

## Tests

- Vitest + supertest contra `app`, sin abrir puerto.
- Comandos: `npm test`, `npm run e2e`.

## Reglas agregadas

### Archivos

- Excepción a `<recurso>.routes.ts`: en tareas chicas las rutas van en `src/app.ts`,
  junto a `GET /equipos`. Así se respeta un archivo de código por tarea y no hay
  import circular con `fixture`.

### Errores

- Todo error responde `{ "error": "mensaje" }` y el mensaje dice qué campo falló.
- Los mensajes viven en constantes (`ERROR_EQUIPO_INEXISTENTE`), no dentro del handler.

### Tests

- Cada test deja `fixture` como lo encontró: se restaura en `beforeEach`.
- Nombre: `CA-<n>: dado ..., cuando ..., entonces ...`.

### Commits (los hace la persona)

- Un commit por fase, con prefijo: `docs:` spec y estándares, `test:` tests en rojo
  y E2E, `feat:` código en verde.
