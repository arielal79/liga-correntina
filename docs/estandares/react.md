# Estándares: react/

Stack: React, TypeScript, Vite, Vitest. Además de [general.md](general.md).

## Nombres

| Qué | Formato | Ejemplo |
|---|---|---|
| Componente (archivo) | `PascalCase.tsx` | `ListaEquipos.tsx` |
| Test de componente | `<Componente>.test.tsx`, al lado | `ListaEquipos.test.tsx` |
| Hook | `useCamelCase.ts` | `useEquipos.ts` |
| Utilidad / datos | `camelCase.ts` | `tabla.ts` |
| Tipos | `PascalCase`, en `types.ts` | `Equipo` |
| Variables y funciones | `camelCase` | `equiposFiltrados` |
| Constantes | `UPPER_SNAKE_CASE` | `MAX_EQUIPOS` |
| Props | `camelCase`; handlers `onAlgo` | `onSeleccionar` |
| E2E | `e2e/<tema>.spec.ts` | `inicio.spec.ts` |

## Arquitectura

```
src/
  components/   un componente por archivo, con su test al lado
  hooks/        lógica con estado reutilizable
  data/         JSON de ejemplo
  types.ts      tipos compartidos
  App.tsx       arma la pantalla
```

- Solo componentes funcionales. Sin clases.
- El componente recibe datos por props; no hace `fetch` directo (eso va en un hook).
- Lógica pura (cálculos) fuera del componente, en funciones testeables.
- Sin estado global ni librerías nuevas.

## Límites propios

- Componente: máximo 60 líneas de JSX + lógica.
- Props: máximo 5. Más → agrupar en un objeto tipado.

## TypeScript

- `strict` activo. Prohibido `any`; usar `unknown` y estrechar.
- `import type` para tipos.
- Listas con `key` estable (`id`, nunca el índice).

## Tests

- Vitest + Testing Library. Se busca por rol/label (`getByRole`), no por clase CSS.
- E2E con Playwright en `e2e/`.
- Comandos: `npm test`, `npm run e2e`.

## Reglas agregadas

### Archivos
- Excepción a "un archivo de código por tarea": una tarea de componente toca el componente nuevo y, solo para montarlo, `App.tsx` (cambio mínimo).
- Las funciones puras de la tarea viven en el archivo del componente, fuera de la función del componente, y se exportan para testearlas.
- Los tipos compartidos se importan de `types.ts`; no se duplican.

### Datos y estados
- Un `null` en los datos significa "dato todavía no disponible", nunca cero. El componente lo trata como un estado propio, con texto visible.
- Los equipos se muestran con su `nombre`, nunca con su `id`.

### Accesibilidad
- Un estado importante (por ejemplo, quién ganó) se comunica con texto visible, no solo con color o negrita.
- Cada tarjeta tiene rol y nombre accesible (por ejemplo `<article aria-label="...">`), para encontrarla por rol en los tests.

### Tests
- Un test por criterio de aceptación, con el ID en el nombre: `CA-<n>: dado ..., cuando ..., entonces ...`.
- Se busca por rol, label o texto visible (`getByRole`, `getByLabelText`, `getByText`); nunca por clase CSS ni con snapshots.
- Los datos de prueba se declaran dentro del test, sin importar los JSON reales.

### Commits (los hace la persona)
- Un commit por fase, con prefijo: `docs:` spec y estándares, `test:` tests en rojo y E2E, `feat:` código en verde.
