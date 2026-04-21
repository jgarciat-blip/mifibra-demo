// lib/admisibilidad.test.ts
import { describe, it, expect } from 'vitest'
import {
  calcularInstalacion,
  simularScoring,
  filtrarPlanes,
} from './admisibilidad'

describe('calcularInstalacion', () => {
  it('zona verde + scoring verde = gratis', () => {
    expect(calcularInstalacion('verde', 'verde')).toBe(0)
  })
  it('zona verde + scoring amarillo = gratis', () => {
    expect(calcularInstalacion('verde', 'amarillo')).toBe(0)
  })
  it('zona verde + scoring rojo = 60', () => {
    expect(calcularInstalacion('verde', 'rojo')).toBe(60)
  })
  it('zona roja + scoring verde = gratis', () => {
    expect(calcularInstalacion('roja', 'verde')).toBe(0)
  })
  it('zona roja + scoring amarillo = 60', () => {
    expect(calcularInstalacion('roja', 'amarillo')).toBe(60)
  })
  it('zona roja + scoring rojo = 60', () => {
    expect(calcularInstalacion('roja', 'rojo')).toBe(60)
  })
})

describe('simularScoring', () => {
  it('always returns a valid scoring value', () => {
    for (let i = 0; i < 50; i++) {
      const result = simularScoring()
      expect(['verde', 'amarillo', 'rojo']).toContain(result)
    }
  })
})

describe('filtrarPlanes', () => {
  it('returns all 4 plans when scoring verde', () => {
    const planes = filtrarPlanes('verde', 'verde', 'alta_nueva')
    expect(planes).toHaveLength(4)
  })
  it('returns all 4 plans when scoring amarillo zona verde', () => {
    const planes = filtrarPlanes('verde', 'amarillo', 'alta_nueva')
    expect(planes).toHaveLength(4)
  })
  it('returns all 4 plans when scoring rojo (with surcharge)', () => {
    const planes = filtrarPlanes('verde', 'rojo', 'alta_nueva')
    expect(planes).toHaveLength(4)
  })
})
