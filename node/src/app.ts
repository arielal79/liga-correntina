import express from 'express'
import equipos from './data/equipos.json' with { type: 'json' }
import partidos from './data/partidos.json' with { type: 'json' }

type Partido = {
  id: number
  fecha: number
  local: string
  visitante: string
  golesLocal: number | null
  golesVisitante: number | null
}

type Cuerpo = Record<string, unknown>

const STATUS_CREADO = 201
const STATUS_ENTRADA_INVALIDA = 400
const STATUS_NO_ENCONTRADO = 404
const FECHA_MINIMA = 1
const GOLES_MINIMOS = 0
const ID_INICIAL = 1
const PASO_ID = 1
const CAMPOS_OBLIGATORIOS = ['fecha', 'local', 'visitante']

const ERROR_CAMPO_FALTANTE = 'Falta el campo'
const ERROR_FECHA_INVALIDA = 'La fecha debe ser un entero mayor o igual a 1'
const ERROR_GOL_FALTANTE = 'Falta un gol: golesLocal y golesVisitante deben venir ambos o ninguno'
const ERROR_GOLES_INVALIDOS = 'Los goles deben ser enteros mayores o iguales a 0'
const ERROR_EQUIPO_INEXISTENTE = 'El equipo no existe'
const ERROR_MISMO_EQUIPO = 'El local y el visitante deben ser distintos'
const ERROR_FECHA_OCUPADA = 'Un equipo ya juega en esa fecha'

export const app = express()
app.use(express.json())

// Partidos en memoria: se reinician al reiniciar el servidor.
export const fixture: Partido[] = [...partidos]

app.get('/equipos', (_req, res) => {
  res.json(equipos)
})

function esEnteroDesde(valor: unknown, minimo: number): boolean {
  return typeof valor === 'number' && Number.isInteger(valor) && valor >= minimo
}

function esEquipo(id: unknown): boolean {
  return equipos.some((equipo) => equipo.id === id)
}

function tienePartidoEnFecha(equipo: unknown, fecha: unknown): boolean {
  return fixture.some(
    (partido) => partido.fecha === fecha && (partido.local === equipo || partido.visitante === equipo),
  )
}

function validarCamposPresentes(cuerpo: Cuerpo): string | undefined {
  const faltante = CAMPOS_OBLIGATORIOS.find((campo) => cuerpo[campo] === undefined)
  return faltante === undefined ? undefined : `${ERROR_CAMPO_FALTANTE}: ${faltante}`
}

function validarFecha(cuerpo: Cuerpo): string | undefined {
  return esEnteroDesde(cuerpo.fecha, FECHA_MINIMA) ? undefined : ERROR_FECHA_INVALIDA
}

function validarGoles(cuerpo: Cuerpo): string | undefined {
  const goles = [cuerpo.golesLocal, cuerpo.golesVisitante]
  if (goles.every((gol) => gol == null)) return undefined
  if (goles.some((gol) => gol == null)) return ERROR_GOL_FALTANTE
  return goles.every((gol) => esEnteroDesde(gol, GOLES_MINIMOS)) ? undefined : ERROR_GOLES_INVALIDOS
}

function validarEquiposExisten(cuerpo: Cuerpo): string | undefined {
  return esEquipo(cuerpo.local) && esEquipo(cuerpo.visitante) ? undefined : ERROR_EQUIPO_INEXISTENTE
}

function validarEquiposDistintos(cuerpo: Cuerpo): string | undefined {
  return cuerpo.local === cuerpo.visitante ? ERROR_MISMO_EQUIPO : undefined
}

function validarFechaLibre(cuerpo: Cuerpo): string | undefined {
  const esFechaOcupada =
    tienePartidoEnFecha(cuerpo.local, cuerpo.fecha) || tienePartidoEnFecha(cuerpo.visitante, cuerpo.fecha)
  return esFechaOcupada ? ERROR_FECHA_OCUPADA : undefined
}

function validarPartido(cuerpo: Cuerpo): string | undefined {
  return (
    validarCamposPresentes(cuerpo) ??
    validarFecha(cuerpo) ??
    validarGoles(cuerpo) ??
    validarEquiposExisten(cuerpo) ??
    validarEquiposDistintos(cuerpo) ??
    validarFechaLibre(cuerpo)
  )
}

function calcularIdNuevo(): number {
  return fixture.reduce((siguiente, partido) => Math.max(siguiente, partido.id + PASO_ID), ID_INICIAL)
}

function crearPartido(cuerpo: Cuerpo): Partido {
  // Los tipos se afirman recien aca porque el cuerpo ya paso la validacion.
  return {
    id: calcularIdNuevo(),
    fecha: cuerpo.fecha as number,
    local: cuerpo.local as string,
    visitante: cuerpo.visitante as string,
    golesLocal: (cuerpo.golesLocal as number | null | undefined) ?? null,
    golesVisitante: (cuerpo.golesVisitante as number | null | undefined) ?? null,
  }
}

function buscarPartidosDe(idEquipo: string): Partido[] {
  return fixture
    .filter((partido) => partido.local === idEquipo || partido.visitante === idEquipo)
    .sort((primero, segundo) => primero.fecha - segundo.fecha)
}

app.post('/partidos', (req, res) => {
  const cuerpo: Cuerpo = req.body ?? {}
  const error = validarPartido(cuerpo)
  if (error !== undefined) {
    res.status(STATUS_ENTRADA_INVALIDA).json({ error })
    return
  }
  const partido = crearPartido(cuerpo)
  fixture.push(partido)
  res.status(STATUS_CREADO).json(partido)
})

app.get('/equipos/:id/partidos', (req, res) => {
  const { id } = req.params
  if (!esEquipo(id)) {
    res.status(STATUS_NO_ENCONTRADO).json({ error: ERROR_EQUIPO_INEXISTENTE })
    return
  }
  res.json(buscarPartidosDe(id))
})
