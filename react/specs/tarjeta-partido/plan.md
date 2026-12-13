# Plan: Tarjeta de partido

**Módulo:** react
**Spec:** `spec.md`

## Archivo de código
Ruta del único archivo de código que se toca (según el estándar del módulo):

- `react/src/components/TarjetaPartido.tsx` (más, solo para montarlo, un cambio mínimo en `react/src/App.tsx`)

## Enfoque
- Dos funciones puras exportadas en el mismo archivo: `buscarNombreEquipo` y `obtenerResultado` (devuelve `local`, `visitante`, `empate` o `pendiente`).
- El componente `TarjetaPartido` recibe `partido` y `equipos` y dibuja un `<article aria-label="Local vs Visitante">`.
- Si el resultado es `pendiente` muestra "Por jugar"; si no, el marcador y "Ganó <nombre>" o "Empate".
- `App.tsx` recorre `partidos.json` y muestra una tarjeta por partido, con `key={partido.id}`.

## Estándares que aplican
- `import type` y tipo `Partido` desde `types.ts`; sin `any`.
- Componente de 60 líneas o menos, funciones de 20 o menos, archivo de 150 o menos.
- Nombres de dominio en español, sin tildes en identificadores.
- Test al lado: `TarjetaPartido.test.tsx`, con datos declarados dentro del test.
- E2E en `e2e/partidos.spec.ts`.

## Riesgos y casos borde
- `null` no es cero: un 0 - 0 jugado es "Empate", no "Por jugar".
- El ganador no puede depender solo de la negrita: lleva texto "Ganó ...".
- Nunca mostrar el `id` del equipo, siempre el `nombre`.
