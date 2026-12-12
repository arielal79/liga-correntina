import request from 'supertest'
import { beforeEach, describe, expect, it } from 'vitest'
import { app, fixture } from '../src/app.js'

const FECHA_LIBRE = 4
const FECHA_OCUPADA = 1
const ID_NUEVO = 13
const ID_EQUIPO_INEXISTENTE = 'no-existe'

const PARTIDO_FECHA_1 = { id: 1, fecha: 1, local: 'camba-cua', visitante: 'river', golesLocal: 2, golesVisitante: 1 }
const PARTIDO_FECHA_2 = { id: 6, fecha: 2, local: 'boca', visitante: 'camba-cua', golesLocal: 2, golesVisitante: 2 }
const PARTIDO_FECHA_3 = { id: 9, fecha: 3, local: 'camba-cua', visitante: 'mandiyu', golesLocal: null, golesVisitante: null }

function copiarPartidos(partidos: typeof fixture) {
  return partidos.map((partido) => ({ ...partido }))
}

const FIXTURE_INICIAL = copiarPartidos(fixture)

beforeEach(() => {
  fixture.splice(0, fixture.length, ...copiarPartidos(FIXTURE_INICIAL))
})

describe('POST /partidos', () => {
  it('CA-1: dado un partido jugado valido en fecha libre, cuando se hace POST, entonces responde 201 con el partido y su id nuevo', async () => {
    const partido = { fecha: FECHA_LIBRE, local: 'camba-cua', visitante: 'mandiyu', golesLocal: 2, golesVisitante: 0 }

    const res = await request(app).post('/partidos').send(partido)

    expect(res.status).toBe(201)
    expect(res.body).toEqual({ id: ID_NUEVO, ...partido })
  })

  it('CA-2: dado un equipo que ya juega esa fecha, cuando se hace POST, entonces responde 400 con un error', async () => {
    const partido = { fecha: FECHA_OCUPADA, local: 'camba-cua', visitante: 'mandiyu', golesLocal: 1, golesVisitante: 0 }

    const res = await request(app).post('/partidos').send(partido)

    expect(res.status).toBe(400)
    expect(res.body).toEqual({ error: expect.any(String) })
  })
})

describe('GET /equipos/:id/partidos', () => {
  it('CA-3: dado el fixture desordenado, cuando se consulta camba-cua, entonces responde 200 con sus partidos ordenados por fecha, incluido el pendiente', async () => {
    fixture.reverse()

    const res = await request(app).get('/equipos/camba-cua/partidos')

    expect(res.status).toBe(200)
    expect(res.body).toEqual([PARTIDO_FECHA_1, PARTIDO_FECHA_2, PARTIDO_FECHA_3])
  })

  it('CA-4: dado un equipo que no existe, cuando se consulta, entonces responde 404 con un error', async () => {
    const res = await request(app).get(`/equipos/${ID_EQUIPO_INEXISTENTE}/partidos`)

    expect(res.status).toBe(404)
    expect(res.body).toEqual({ error: expect.any(String) })
  })
})
