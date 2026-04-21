// components/MapaCoberturaClient.tsx
'use client'
import dynamic from 'next/dynamic'
import { CiudadCobertura, ZonaTipo } from '@/lib/zonas'

const MapaCoberturaInner = dynamic(
  () => import('./MapaCobertura').then(m => ({ default: m.MapaCobertura })),
  {
    ssr: false,
    loading: () => <div className="w-full h-80 bg-dark-2 rounded-2xl animate-pulse" />,
  }
)

interface Props {
  ciudad: CiudadCobertura
  markerPos: [number, number] | null
  onMapClick: (lat: number, lng: number, zona: ZonaTipo | null) => void
}

export function MapaCobertura(props: Props) {
  return <MapaCoberturaInner {...props} />
}
