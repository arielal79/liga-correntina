import type { Equipo, Partido } from '../types'

type Props = { partido: Partido; equipos: Equipo[] }
type Resultado = 'local' | 'visitante' | 'empate' | 'pendiente'

const TEXTO_PENDIENTE = 'Por jugar'
const TEXTO_EMPATE = 'Empate'
const SEPARADOR_PENDIENTE = 'vs'

export function buscarNombreEquipo(equipos: Equipo[], id: string): string {
  return equipos.find((equipo) => equipo.id === id)?.nombre ?? ''
}

export function obtenerResultado({ golesLocal, golesVisitante }: Partido): Resultado {
  if (golesLocal === null || golesVisitante === null) return 'pendiente'
  if (golesLocal > golesVisitante) return 'local'
  if (golesLocal < golesVisitante) return 'visitante'
  return 'empate'
}

export function formatearMarcador({ golesLocal, golesVisitante }: Partido): string {
  if (golesLocal === null || golesVisitante === null) return SEPARADOR_PENDIENTE
  return `${golesLocal} - ${golesVisitante}`
}

export function describirResultado(resultado: Resultado, local: string, visitante: string): string {
  if (resultado === 'pendiente') return TEXTO_PENDIENTE
  if (resultado === 'empate') return TEXTO_EMPATE
  return `Ganó ${resultado === 'local' ? local : visitante}`
}

export function TarjetaPartido({ partido, equipos }: Props) {
  const local = buscarNombreEquipo(equipos, partido.local)
  const visitante = buscarNombreEquipo(equipos, partido.visitante)
  const resultado = obtenerResultado(partido)

  return (
    <article aria-label={`${local} vs ${visitante}`}>
      <p>Fecha {partido.fecha}</p>
      <p>
        {resultado === 'local' ? <strong>{local}</strong> : local} {formatearMarcador(partido)}{' '}
        {resultado === 'visitante' ? <strong>{visitante}</strong> : visitante}
      </p>
      <p>{describirResultado(resultado, local, visitante)}</p>
    </article>
  )
}
