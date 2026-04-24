// components/MapaCobertura.tsx
'use client'
import { MapContainer, TileLayer, GeoJSON, Marker, Popup, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import { CiudadCobertura, ZonaTipo } from '@/lib/zonas'

// Fix Leaflet default marker icons broken by webpack
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl
L.Icon.Default.mergeOptions({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

interface Props {
  ciudad: CiudadCobertura
  markerPos: [number, number] | null
  onMapClick: (lat: number, lng: number, zona: ZonaTipo | null) => void
}

function ClickHandler({ ciudad, onMapClick }: { ciudad: CiudadCobertura; onMapClick: Props['onMapClick'] }) {
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng
      const zona = detectarZona(lat, lng, ciudad)
      onMapClick(lat, lng, zona)
    },
  })
  return null
}

function detectarZona(lat: number, lng: number, ciudad: CiudadCobertura): ZonaTipo | null {
  for (const zona of ciudad.zonas) {
    if (pointInPolygon([lng, lat], zona.coordinates)) {
      return zona.tipo
    }
  }
  return null
}

function pointInPolygon(point: [number, number], polygon: [number, number][]): boolean {
  const [px, py] = point
  let inside = false
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i]
    const [xj, yj] = polygon[j]
    const intersect = yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi
    if (intersect) inside = !inside
  }
  return inside
}

export function MapaCobertura({ ciudad, markerPos, onMapClick }: Props) {
  const geoJsonData = {
    type: 'FeatureCollection' as const,
    features: ciudad.zonas.map(zona => ({
      type: 'Feature' as const,
      properties: { tipo: zona.tipo, nombre: zona.nombre },
      geometry: {
        type: 'Polygon' as const,
        coordinates: [zona.coordinates],
      },
    })),
  }

  return (
    <MapContainer
      center={ciudad.centro}
      zoom={ciudad.zoom}
      className="w-full rounded-2xl z-0"
      style={{ height: '320px' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <GeoJSON
        data={geoJsonData}
        style={(feature) => ({
          fillColor: feature?.properties.tipo === 'verde' ? '#3b82f6' : '#FF0091',
          fillOpacity: 0.35,
          color: feature?.properties.tipo === 'verde' ? '#3b82f6' : '#FF0091',
          weight: 2,
        })}
      />
      <ClickHandler ciudad={ciudad} onMapClick={onMapClick} />
      {markerPos && (
        <Marker position={markerPos}>
          <Popup>Tu dirección</Popup>
        </Marker>
      )}
    </MapContainer>
  )
}
