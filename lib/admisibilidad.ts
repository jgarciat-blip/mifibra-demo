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
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  zona: ZonaTipo,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  scoring: ScoringTipo,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  tipoVenta: TipoVenta
): Plan[] {
  return PLANES
}
