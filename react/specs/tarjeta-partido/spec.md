# Tarjeta de partido

**Módulo:** react
**Estado:** implementada

## Problema
Los partidos no se ven en la portada. Hay que mostrarlos en tarjetas, y que se note quién ganó.

## Decisiones
Lo que salió del grill-me.

- La tarjeta muestra "Fecha N" y `Local G - G Visitante`, con los nombres de los equipos (nunca el `id`).
- El ganador se comunica con texto visible ("Ganó <nombre>") y su nombre va en negrita.
- Empate: texto "Empate", sin resaltar a nadie.
- Partido con goles `null`: texto "Por jugar", sin marcador, sin ganador (`null` no es cero).
- Props: `partido` y `equipos`; una función pura exportada busca el nombre.
- `App.tsx` muestra las 12 tarjetas en una sección "Partidos", en el orden del JSON.
- Supuesto: los ids de equipo de `partidos.json` siempre existen en `equipos.json`.

## Historias de usuario
Máximo 2. Lo que prueba el E2E al final: una prueba por historia.

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | hincha | ver cada partido en una tarjeta con su resultado y quién ganó | saber de un vistazo cómo salió cada partido |

## Criterios de aceptación
Máximo 4. Cada uno pertenece a una historia y lo prueba un test.

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | Camba Cuá FC 2 - 1 River Plate (fecha 1) | se muestra la tarjeta | se ven ambos nombres, el marcador 2 - 1 y el texto "Ganó Camba Cuá FC" |
| CA-2 | HU-1 | River Plate 0 - 1 Deportivo Mandiyú (fecha 2) | se muestra la tarjeta | se ve "Ganó Deportivo Mandiyú" |
| CA-3 | HU-1 | Deportivo Mandiyú 1 - 1 Boca Juniors (fecha 1) | se muestra la tarjeta | se ve "Empate" y ningún "Ganó" |
| CA-4 | HU-1 | Camba Cuá FC vs Deportivo Mandiyú, goles `null` (fecha 3) | se muestra la tarjeta | se ve "Por jugar", sin marcador, sin "Ganó" ni "Empate" |

## Fuera de alcance
- Tabla de posiciones.
- Filtros o agrupación por fecha.
- Estilos elaborados.
- Ids de equipo inexistentes.
