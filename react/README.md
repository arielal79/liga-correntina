# React: tarjeta de resultado

**Pedido:** "Quiero ver cada partido en una tarjeta, y que se note quién ganó."

- Datos: `src/data/partidos.json` y `src/data/equipos.json`.
- Dónde: un componente nuevo `src/components/TarjetaPartido.tsx`, mostrado en `src/App.tsx`.
- Ejemplo a seguir: `src/components/ListaEquipos.tsx` y su test.
- E2E: en `e2e/`.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev`

## Tarjeta de partido

`src/components/TarjetaPartido.tsx` muestra cada partido en una tarjeta con fecha, marcador y resultado: "Ganó <equipo>" (con el ganador en negrita), "Empate" o "Por jugar" si los goles son `null`. `App.tsx` muestra las 12 tarjetas en la sección "Partidos".

Probar: `npm test` (unitarios), `npm run e2e` (E2E) y `npm run dev` para verlo en el navegador.
