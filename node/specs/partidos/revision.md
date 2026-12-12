# Revisión: partidos (módulo node)

Revisión hecha por Claude en un chat nuevo y sin contexto, con la definición de `revisor.md`, la spec, los estándares, el código, los tests y el historial de Git. No se usó el subagente `revisor` de Claude Code (no tengo acceso a Claude Code).

## Reporte del revisor

Revisión de `partidos` (módulo node): cumple, con dos observaciones menores.

* HU-1: cumplida. La prueba el E2E `HU-1` (POST y luego GET del equipo local).
* CA-1 a CA-4: cumplidos, cada uno con su test (`CA-1` a `CA-4` en `partidos.test.ts`).
* T3 antes de los E2E: correcto. `af1a3a4` (prueba humana aprobada) viene antes de `89de974` (e2e).
* tasks.md: T1 a T5 marcadas y coherentes con los commits. No pude verificar el README de T5 porque no está en el paquete.
* Casos borde sin test: las decisiones de la spec no tienen ningún test. Faltan: un solo gol, goles negativos o no enteros, local igual a visitante, equipo inexistente en el POST (400), campo faltante, id enviado ignorado, POST sin goles (guarda `null`), equipo sin partidos (200 con `[]`) y body ausente. El estándar pide un test por criterio, así que es discutible, pero la lógica de validación queda sin cubrir.
* Estándar de errores: `node.md` pide que el mensaje diga qué campo falló. `ERROR_EQUIPO_INEXISTENTE`, `ERROR_MISMO_EQUIPO` y `ERROR_FECHA_OCUPADA` no indican si el problema es `local` o `visitante`.
* E2E: no verifica el status del POST. Si el POST fallara, el test fallaría igual por el `toContainEqual`, pero con un mensaje poco claro.
* Código solo para que un test pase: no encontré.
* Fuera de alcance: nada. `app.ts` tiene 139 líneas y los handlers y funciones respetan los límites.

## Comentarios para la clase

- Con la skill `sdd-mini`, el tope de 4 criterios de aceptación deja sin test a la mayoría de las reglas de validación (la revisión lo confirma). Propongo permitir más criterios, o agrupar casos en un solo test con `it.each`.
- La skill pide un E2E por historia y `general.md` pide uno por tarea. Con una sola historia coinciden, pero con dos historias las reglas se contradicen.
- `node.md` pide rutas en `<recurso>.routes.ts`, pero `AGENTS.md` pide un solo archivo de código por tarea, y mover las rutas obligaba a importar `fixture` desde `app.ts` (import circular). Agregué una excepción en `node.md`.
- Al guardar `app.ts` en VS Code, el formateador automático lo pasó de 139 a 162 líneas sin cambiar la lógica, y quedó por encima del límite de 150. Lo detecté con `wc -l` después de cada cambio. Conviene avisar que se desactive el formato al guardar.
- `general.md` dice que los datos de la liga son inventados y que no se usen equipos reales, pero `equipos.json` tiene "River Plate" y "Boca Juniors".
- El mensaje de error de los goles era ambiguo (un solo texto para "falta un gol" y "gol inválido"); lo corregí en un commit aparte. Los mensajes de equipo inexistente y fecha ocupada siguen sin decir si el problema es el local o el visitante, y no los corregí porque la spec no lo exige.
- Hice el flujo en modo chat con Claude, que actuó de planificador, testeador y codeador. Como la spec y el código los escribió el mismo asistente, la revisión la hice en un chat limpio para tener una mirada independiente. Mi primera spec tenía 19 criterios y recién al leer la skill vi que el tope es 4: conviene que las skills estén a la vista desde el principio.
- Un cuerpo JSON malformado responde 400 con una página HTML de Express y no con `{ "error": "..." }`, lo que incumple "JSON siempre" de `node.md`. La spec no lo cubre y no tiene test.
- Tiempo: la mayor parte del tiempo se fue en las pausas humanas y en rehacer la spec (19 criterios cuando el tope era 4), no en escribir código. Leer los límites de la skill antes de redactar la spec evita ese ciclo. [Mi tiempo aproximado por fase: ...]
- Testeo: un test en rojo tiene que fallar por la razón correcta. En CA-4 el status 404 pasaba solo; verificar también el cuerpo del error hizo que el test fallara por falta de código.
- Testeo: la prueba a mano encontró un mensaje de error ambiguo que ningún test detectaba, así que complementa a los tests automáticos y no los reemplaza.
- Orquestación: los roles en orden fijo con pausas (spec aprobada, test en rojo, OK humano) funcionan como puertas de calidad, y `tasks.md` sirve de traspaso entre agentes sin depender de la conversación.
- Orquestación: el revisor con contexto limpio encontró cosas que el autor no vio, pero se le escaparon otras. Conviene darle acceso a `git log` o incluir siempre el historial y el README en su paquete.
