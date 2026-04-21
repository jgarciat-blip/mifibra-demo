// lib/admisibilidad.ts
import { PLANES, Plan } from './planes'
import { ZonaTipo } from './zonas'

export type ScoringTipo = 'verde' | 'amarillo' | 'rojo'
export type TipoVenta = 'alta_nueva' | 'porta'

export function simularScoring(): ScoringTipo {
  const r = Math.random()
  if (r < 0.80) return 'verde'
  if (r < 0.95) return 'amarillo'
  return 'rojo'
}

export function calcularInstalacion(
  zona: ZonaTipo,
  scoring: ScoringTipo
): number {
  if (zona === 'verde') {
    return scoring === 'rojo' ? 60 : 0
  }
  return scoring === 'verde' ? 0 : 60
}

export function filtrarPlanes(
  zona: ZonaTipo,
  scoring: ScoringTipo,
  tipoVenta: TipoVenta
): Plan[] {
  return PLANES
}
