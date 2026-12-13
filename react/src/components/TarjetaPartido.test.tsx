import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TarjetaPartido } from './TarjetaPartido'

describe('TarjetaPartido', () => {
  it('CA-1: dado un partido que ganó el local, cuando se muestra la tarjeta, entonces se ven nombres, marcador y "Ganó Camba Cuá FC"', () => {
    const equipos = [
      { id: 'camba-cua', nombre: 'Camba Cuá FC' },
      { id: 'river', nombre: 'River Plate' },
    ]
    const partido = { id: 1, fecha: 1, local: 'camba-cua', visitante: 'river', golesLocal: 2, golesVisitante: 1 }

    render(<TarjetaPartido partido={partido} equipos={equipos} />)

    const tarjeta = screen.getByRole('article', { name: 'Camba Cuá FC vs River Plate' })
    expect(tarjeta).toHaveTextContent('Camba Cuá FC')
    expect(tarjeta).toHaveTextContent('River Plate')
    expect(tarjeta).toHaveTextContent('2 - 1')
    expect(tarjeta).toHaveTextContent('Ganó Camba Cuá FC')
    expect(tarjeta).not.toHaveTextContent('camba-cua')
  })

  it('CA-2: dado un partido que ganó el visitante, cuando se muestra la tarjeta, entonces se ve "Ganó Deportivo Mandiyú"', () => {
    const equipos = [
      { id: 'river', nombre: 'River Plate' },
      { id: 'mandiyu', nombre: 'Deportivo Mandiyú' },
    ]
    const partido = { id: 5, fecha: 2, local: 'river', visitante: 'mandiyu', golesLocal: 0, golesVisitante: 1 }

    render(<TarjetaPartido partido={partido} equipos={equipos} />)

    const tarjeta = screen.getByRole('article', { name: 'River Plate vs Deportivo Mandiyú' })
    expect(tarjeta).toHaveTextContent('Ganó Deportivo Mandiyú')
  })

  it('CA-3: dado un partido empatado, cuando se muestra la tarjeta, entonces se ve "Empate" y ningún "Ganó"', () => {
    const equipos = [
      { id: 'mandiyu', nombre: 'Deportivo Mandiyú' },
      { id: 'boca', nombre: 'Boca Juniors' },
    ]
    const partido = { id: 2, fecha: 1, local: 'mandiyu', visitante: 'boca', golesLocal: 1, golesVisitante: 1 }

    render(<TarjetaPartido partido={partido} equipos={equipos} />)

    const tarjeta = screen.getByRole('article', { name: 'Deportivo Mandiyú vs Boca Juniors' })
    expect(tarjeta).toHaveTextContent('Empate')
    expect(tarjeta).not.toHaveTextContent('Ganó')
  })

  it('CA-4: dado un partido sin jugar (goles null), cuando se muestra la tarjeta, entonces se ve "Por jugar" sin marcador ni ganador', () => {
    const equipos = [
      { id: 'camba-cua', nombre: 'Camba Cuá FC' },
      { id: 'mandiyu', nombre: 'Deportivo Mandiyú' },
    ]
    const partido = { id: 9, fecha: 3, local: 'camba-cua', visitante: 'mandiyu', golesLocal: null, golesVisitante: null }

    render(<TarjetaPartido partido={partido} equipos={equipos} />)

    const tarjeta = screen.getByRole('article', { name: 'Camba Cuá FC vs Deportivo Mandiyú' })
    expect(tarjeta).toHaveTextContent('Por jugar')
    expect(tarjeta).not.toHaveTextContent(/\d\s*-\s*\d/)
    expect(tarjeta).not.toHaveTextContent('Ganó')
    expect(tarjeta).not.toHaveTextContent('Empate')
  })
})
