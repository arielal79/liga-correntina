# Revisión: Tarjeta de partido

**Módulo:** react

## Cumplimiento
- HU-1: cumplida. La prueba el E2E `HU-1` en `e2e/partidos.spec.ts` (12 tarjetas, marcador, ganador y "Por jugar").
- CA-1 a CA-4: cumplidos. Cada uno tiene su test en `TarjetaPartido.test.tsx`, con el ID en el nombre.
- T1 a T5 marcadas. La T3 se marcó antes de escribir el E2E, con el OK de la persona.
- Sin cambios fuera de alcance: solo `TarjetaPartido.tsx`, el cambio mínimo en `App.tsx` y los tests.

## Comentarios para la clase
- El plan decía 2 funciones puras y el código tiene 4 (`formatearMarcador` y `describirResultado` se agregaron). El `plan.md` no se actualizó.
- Casos borde sin test: un 0 - 0 jugado (debe ser "Empate", no "Por jugar"), el ganador en negrita y la línea "Fecha N". La spec los decide pero ningún criterio los prueba.
- `buscarNombreEquipo` devuelve `''` si el id no existe. Es un caso fuera de alcance, pero hoy da una tarjeta con nombre vacío.
- El esqueleto vacío de `TarjetaPartido.tsx` viajó en el commit `test:`. Fue necesario para que los tests fallaran por falta de funcionalidad y no por un error de import.
- La plantilla de la spec decía que cada criterio "lo prueba un test e2e". Es un error de la plantilla, porque los criterios los prueban los unitarios y el E2E prueba las historias.
