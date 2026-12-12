# Plan: partidos

**Módulo:** node
**Spec:** `spec.md`

## Archivo de código
Ruta del único archivo de código que se toca (según el estándar del módulo):

- node/src/app.ts

## Enfoque
3 a 5 líneas: cómo se resuelve, sin código.

- Las rutas van en app.ts junto a GET /equipos (excepción de node.md).
- La validación del POST se divide en funciones chicas, una por regla, que devuelven el mensaje de error o nada.
- El handler valida, arma el partido con el id nuevo, lo agrega a fixture y responde. Sin cálculos adentro.
- El GET verifica que el equipo exista, filtra fixture por local o visitante y ordena por fecha.

## Estándares que aplican
Solo los que importan para esta tarea (nombres, límites, arquitectura).

- Handler de máximo 15 líneas, función de máximo 20, archivo de máximo 150. Anidamiento máximo 2.
- Sin any. Mensajes de error en constantes con nombre UPPER_SNAKE_CASE.
- Nombres de dominio en español sin tildes. Booleanos con es/tiene/hay.
- Tests: un test por criterio con su CA-n en el nombre, fixture restaurado en beforeEach.

## Riesgos y casos borde
-
- app.ts tiene que seguir bajo 150 líneas con las 6 reglas de validación: cada regla va en su función corta.
- En Express 5, req.body puede ser undefined si no llega JSON: tratarlo como body vacío.
- Si fixture queda vacío, Math.max da -Infinity: el primer id debe ser 1.
- fixture es un array compartido y exportado: los tests lo restauran en el mismo array, sin reasignarlo.
- Fechas 1 a 3 ocupadas por los 8 equipos: los tests felices usan fecha 4.
