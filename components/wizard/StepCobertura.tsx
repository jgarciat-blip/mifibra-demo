'use client'
import { useState } from 'react'
import { useWizard } from './WizardContext'
import { getCiudad, ZonaTipo } from '@/lib/zonas'
import { simularScoring } from '@/lib/admisibilidad'
import { MapaCobertura } from '@/components/MapaCoberturaClient'

export function StepCobertura() {
  const { data, updateData, nextStep, prevStep } = useWizard()
  const ciudad = getCiudad(data.ciudad)
  const [markerPos, setMarkerPos] = useState<[number, number] | null>(
    data.lat && data.lng ? [data.lat, data.lng] : null
  )
  const [zona, setZona] = useState<ZonaTipo | null>(data.zona)
  const [direccion, setDireccion] = useState(data.direccion)
  const [noCobertura, setNoCobertura] = useState(false)
  const [avisoEnviado, setAvisoEnviado] = useState(false)

  if (!ciudad) return <div className="text-gray-900">Ciudad no encontrada</div>

  const handleMapClick = (lat: number, lng: number, z: ZonaTipo | null) => {
    setMarkerPos([lat, lng])
    setZona(z)
    setNoCobertura(z === null)
    updateData({ lat, lng, zona: z })
  }

  const handleContinue = () => {
    if (!zona || !markerPos) return
    const scoring = data.scoring ?? simularScoring()
    updateData({ zona, scoring, direccion })
    nextStep()
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 md:p-8">
      <button onClick={prevStep} className="text-gray-400 hover:text-gray-700 text-sm mb-4 sm:mb-6 flex items-center gap-1">
        ← Volver
      </button>

      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">Verifica tu cobertura</h2>
      <p className="text-gray-500 text-sm sm:text-base mb-4 sm:mb-6">
        Haz clic en el mapa para marcar tu dirección exacta.
      </p>

      <MapaCobertura ciudad={ciudad} markerPos={markerPos} onMapClick={handleMapClick} />

      <div className="mt-4">
        <label className="block text-gray-700 text-sm font-medium mb-1">Dirección (referencia)</label>
        <input
          type="text"
          value={direccion}
          onChange={e => setDireccion(e.target.value)}
          placeholder="Av. Los Olivos 123, Dpto 4B"
          className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
        />
      </div>

      {/* No coverage */}
      {noCobertura && !avisoEnviado && (
        <div className="mt-6 bg-red-50 border border-red-200 rounded-xl p-5">
          <p className="text-gray-900 font-semibold mb-1">Aún no tenemos cobertura en esa zona</p>
          <p className="text-gray-500 text-sm mb-4">Te avisamos en cuanto esté disponible.</p>
          <button
            onClick={() => setAvisoEnviado(true)}
            className="bg-primary hover:bg-primary-dark text-white font-bold px-6 py-2 rounded-full text-sm"
          >
            Avísame cuando haya cobertura
          </button>
        </div>
      )}
      {avisoEnviado && (
        <div className="mt-6 bg-primary/10 border border-primary/30 rounded-xl p-5 text-primary font-semibold">
          ✅ ¡Anotado! Te notificamos al {data.email}
        </div>
      )}

      {/* Coverage confirmed */}
      {zona && (
        <div className="mt-6 border border-primary/30 bg-primary/5 rounded-xl p-5">
          <p className="font-bold text-lg text-primary">
            ✅ {zona === 'verde' ? '¡Tienes cobertura!' : 'Cobertura disponible en tu zona'}
          </p>
          <p className="text-gray-500 text-sm mt-1">
            Zona {zona === 'verde' ? 'Verde — acceso a todos los planes' : 'Roja — planes seleccionados disponibles'}
          </p>
        </div>
      )}

      <button
        onClick={handleContinue}
        disabled={!zona || !markerPos}
        className="w-full mt-6 bg-primary hover:bg-primary-dark disabled:bg-gray-100 disabled:text-gray-400 text-white font-bold py-4 rounded-xl transition-colors text-lg"
      >
        Ver mi oferta personalizada →
      </button>
    </div>
  )
}
