// lib/planes.ts

export interface Plan {
  id: string
  velocidad: number
  precioPromo: number
  precioNormal: number
  destacado: boolean
  descripcion: string
}

export const PLANES: Plan[] = [
  {
    id: '500',
    velocidad: 500,
    precioPromo: 59.90,
    precioNormal: 79.90,
    destacado: false,
    descripcion: 'Ideal para familias con uso moderado',
  },
  {
    id: '1500',
    velocidad: 1500,
    precioPromo: 59.90,
    precioNormal: 99.90,
    destacado: false,
    descripcion: 'Streaming 4K y videollamadas sin cortes',
  },
  {
    id: '2500',
    velocidad: 2500,
    precioPromo: 69.90,
    precioNormal: 139.90,
    destacado: true,
    descripcion: 'El más elegido — gaming y trabajo remoto',
  },
  {
    id: '5000',
    velocidad: 5000,
    precioPromo: 99.90,
    precioNormal: 199.90,
    destacado: false,
    descripcion: 'Velocidad máxima para hogares exigentes',
  },
]

export const PRECIO_MESH: Record<'alta_nueva' | 'porta', number> = {
  alta_nueva: 5,
  porta: 1,
}
