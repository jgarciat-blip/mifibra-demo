// lib/zonas.ts
// Coordinates are [lng, lat] per GeoJSON spec (note: opposite of Leaflet's [lat, lng])

export type ZonaTipo = 'verde' | 'roja'

export interface ZonaPoligono {
  nombre: string
  tipo: ZonaTipo
  coordinates: [number, number][]
}

export interface CiudadCobertura {
  id: string
  nombre: string
  centro: [number, number] // [lat, lng] for Leaflet
  zoom: number
  zonas: ZonaPoligono[]
}

export const CIUDADES: CiudadCobertura[] = [
  {
    id: 'lima',
    nombre: 'Lima',
    centro: [-12.00, -77.07],
    zoom: 12,
    zonas: [
      {
        nombre: 'Los Olivos / San Martín de Porres / Comas',
        tipo: 'verde',
        coordinates: [
          [-77.13, -11.89], [-77.03, -11.89],
          [-77.03, -12.02], [-77.07, -12.03],
          [-77.10, -12.02], [-77.13, -11.97],
          [-77.13, -11.89],
        ],
      },
      {
        nombre: 'San Juan de Lurigancho',
        tipo: 'verde',
        coordinates: [
          [-77.01, -11.95], [-76.94, -11.95],
          [-76.92, -11.99], [-76.93, -12.03],
          [-77.00, -12.04], [-77.01, -11.95],
        ],
      },
      {
        nombre: 'Ate / Santa Anita',
        tipo: 'verde',
        coordinates: [
          [-76.96, -12.04], [-76.89, -12.03],
          [-76.87, -12.07], [-76.92, -12.09],
          [-76.96, -12.07], [-76.96, -12.04],
        ],
      },
      {
        nombre: 'Surquillo / Jesús María',
        tipo: 'roja',
        coordinates: [
          [-77.06, -12.08], [-77.01, -12.08],
          [-77.01, -12.12], [-77.05, -12.13],
          [-77.06, -12.10], [-77.06, -12.08],
        ],
      },
    ],
  },
  {
    id: 'chiclayo',
    nombre: 'Chiclayo',
    centro: [-6.775, -79.844],
    zoom: 13,
    zonas: [
      {
        nombre: 'Centro / JL Ortíz / La Victoria',
        tipo: 'verde',
        coordinates: [
          [-79.872, -6.735], [-79.815, -6.735],
          [-79.810, -6.775], [-79.820, -6.815],
          [-79.860, -6.820], [-79.875, -6.785],
          [-79.872, -6.735],
        ],
      },
      {
        nombre: 'UBB Santa Victoria',
        tipo: 'roja',
        coordinates: [
          [-79.860, -6.820], [-79.845, -6.820],
          [-79.840, -6.840], [-79.855, -6.845],
          [-79.865, -6.835], [-79.860, -6.820],
        ],
      },
    ],
  },
  {
    id: 'lambayeque',
    nombre: 'Lambayeque',
    centro: [-6.702, -79.908],
    zoom: 14,
    zonas: [
      {
        nombre: 'Cercado / URB La Rinconada',
        tipo: 'verde',
        coordinates: [
          [-79.925, -6.678], [-79.892, -6.672],
          [-79.885, -6.695], [-79.892, -6.718],
          [-79.918, -6.720], [-79.928, -6.700],
          [-79.925, -6.678],
        ],
      },
      {
        nombre: 'URB Santa Rosa',
        tipo: 'verde',
        coordinates: [
          [-79.892, -6.672], [-79.870, -6.668],
          [-79.865, -6.688], [-79.878, -6.700],
          [-79.892, -6.695], [-79.892, -6.672],
        ],
      },
    ],
  },
  {
    id: 'piura',
    nombre: 'Piura',
    centro: [-5.194, -80.630],
    zoom: 13,
    zonas: [
      {
        nombre: 'Centro / San Martín / Nueva Esperanza',
        tipo: 'verde',
        coordinates: [
          [-80.660, -5.158], [-80.620, -5.155],
          [-80.608, -5.178], [-80.615, -5.210],
          [-80.638, -5.225], [-80.660, -5.215],
          [-80.668, -5.190], [-80.660, -5.158],
        ],
      },
      {
        nombre: 'Santa Margarita / Miraflores',
        tipo: 'verde',
        coordinates: [
          [-80.620, -5.155], [-80.598, -5.152],
          [-80.590, -5.170], [-80.600, -5.185],
          [-80.615, -5.178], [-80.620, -5.155],
        ],
      },
    ],
  },
  {
    id: 'trujillo',
    nombre: 'Trujillo',
    centro: [-8.112, -79.028],
    zoom: 13,
    zonas: [
      {
        nombre: 'Centro / Las Quintanas',
        tipo: 'verde',
        coordinates: [
          [-79.062, -8.065], [-79.005, -8.062],
          [-78.992, -8.088], [-78.998, -8.115],
          [-79.025, -8.128], [-79.052, -8.120],
          [-79.065, -8.095], [-79.062, -8.065],
        ],
      },
      {
        nombre: 'Buenos Aires / El Porvenir',
        tipo: 'verde',
        coordinates: [
          [-79.005, -8.062], [-78.980, -8.060],
          [-78.972, -8.078], [-78.980, -8.095],
          [-78.998, -8.088], [-79.005, -8.062],
        ],
      },
      {
        nombre: 'Trujillo Premium',
        tipo: 'roja',
        coordinates: [
          [-79.025, -8.065], [-79.010, -8.062],
          [-79.005, -8.075], [-79.012, -8.085],
          [-79.025, -8.080], [-79.025, -8.065],
        ],
      },
    ],
  },
]

export function getCiudad(id: string): CiudadCobertura | undefined {
  return CIUDADES.find(c => c.id === id)
}
