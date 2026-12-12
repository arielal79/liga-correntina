import type { Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { app, fixture } from '../src/app.js'

const FECHA_LIBRE = 4
const ID_NUEVO = 13
const CABECERAS_JSON = { 'Content-Type': 'application/json' }
const PARTIDO_NUEVO = {
  fecha: FECHA_LIBRE,
  local: 'camba-cua',
  visitante: 'mandiyu',
  golesLocal: 3,
  golesVisitante: 1,
}

const FIXTURE_INICIAL = fixture.map((partido) => ({ ...partido }))

let server: Server
let url: string

beforeAll(async () => {
  await new Promise<void>((listo) => {
    server = app.listen(0, () => listo())
  })
  url = `http://localhost:${(server.address() as AddressInfo).port}`
})

afterAll(() => {
  server.close()
})

beforeEach(() => {
  fixture.splice(0, fixture.length, ...FIXTURE_INICIAL.map((partido) => ({ ...partido })))
})

describe('E2E: partidos por HTTP', () => {
  it('HU-1: dado el servidor levantado, cuando se crea un partido y se consulta el equipo local, entonces el partido aparece en su lista', async () => {
    await fetch(`${url}/partidos`, {
      method: 'POST',
      headers: CABECERAS_JSON,
      body: JSON.stringify(PARTIDO_NUEVO),
    })

    const res = await fetch(`${url}/equipos/camba-cua/partidos`)

    expect(res.status).toBe(200)
    expect(await res.json()).toContainEqual({ id: ID_NUEVO, ...PARTIDO_NUEVO })
  })
})
