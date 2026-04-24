'use client'
import { useState } from 'react'
import { useWizard } from './WizardContext'
import { filtrarPlanes, calcularInstalacion, TipoVenta } from '@/lib/admisibilidad'
import { PRECIO_MESH } from '@/lib/planes'

const SCORING_INFO = {
  verde: { label: 'Perfil excelente', emoji: '🟢', text: 'text-primary' },
  amarillo: { label: 'Perfil válido', emoji: '🟡', text: 'text-yellow-600' },
  rojo: { label: 'Perfil aceptado', emoji: '🟠', text: 'text-orange-500' },
}

export function StepOferta() {
  const { data, updateData, nextStep, prevStep } = useWizard()
  const [tipoVenta, setTipoVenta] = useState<TipoVenta>(data.tipoVenta)
  const [planId, setPlanId] = useState<string | null>(data.planId)

  const zona = data.zona!
  const scoring = data.scoring!
  const planes = filtrarPlanes(zona, scoring, tipoVenta)
  const costoInstalacion = calcularInstalacion(zona, scoring)
  const costoMesh = PRECIO_MESH[tipoVenta]
  const scoringInfo = SCORING_INFO[scoring]

  const handleContinue = () => {
    if (!planId) return
    updateData({ planId, tipoVenta })
    nextStep()
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 md:p-8">
      <button onClick={prevStep} className="text-gray-400 hover:text-gray-700 text-sm mb-4 sm:mb-6 flex items-center gap-1">
        ← Volver
      </button>

      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">Tu oferta personalizada</h2>

      {/* Scoring badge */}
      <div className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 sm:px-4 sm:py-2 bg-gray-50 border border-gray-200 mb-4 sm:mb-6">
        <span className={`text-xs sm:text-sm font-semibold ${scoringInfo.text}`}>{scoringInfo.label}</span>
        <span className="text-gray-400 text-xs sm:text-sm">· Tu perfil está listo</span>
      </div>

      {/* Tipo de venta toggle */}
      <div className="flex gap-2 mb-6 sm:mb-8 bg-gray-100 rounded-xl p-1">
        {(['alta_nueva', 'porta'] as TipoVenta[]).map(tipo => (
          <button
            key={tipo}
            onClick={() => setTipoVenta(tipo)}
            className={`flex-1 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
              tipoVenta === tipo
                ? 'bg-primary text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            {tipo === 'alta_nueva' ? 'Cliente nuevo' : 'Portabilidad'}
          </button>
        ))}
      </div>

      {/* Plan cards */}
      <div className="space-y-4 mb-6">
        {planes.map(plan => {
          const selected = planId === plan.id
          return (
            <button
              key={plan.id}
              onClick={() => setPlanId(plan.id)}
              className={`w-full rounded-2xl p-4 sm:p-5 border text-left transition-all ${
                selected
                  ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
              } ${plan.destacado ? 'relative' : ''}`}
            >
              {plan.destacado && (
                <span className="absolute -top-2 right-4 bg-primary text-white text-xs font-bold px-3 py-0.5 rounded-full">
                  RECOMENDADO
                </span>
              )}
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xl sm:text-2xl font-black text-gray-900">
                    {plan.velocidad >= 1000 ? `${plan.velocidad / 1000} Gbps` : `${plan.velocidad} Mbps`}
                  </div>
                  <p className="text-gray-500 text-xs sm:text-sm">{plan.descripcion}</p>
                </div>
                <div className="text-right">
                  <div className="text-xl sm:text-2xl font-bold text-primary">S/{plan.precioPromo.toFixed(2)}</div>
                  <div className="text-gray-400 text-xs">4m · luego S/{plan.precioNormal.toFixed(2)}</div>
                </div>
              </div>
              <div className="mt-3 flex gap-3 text-xs">
                <span className={`px-2 py-1 rounded-full font-medium ${costoInstalacion === 0 ? 'bg-primary/10 text-primary' : 'bg-gray-100 text-gray-600'}`}>
                  {costoInstalacion === 0 ? 'Instalación gratis' : `Instalación S/${costoInstalacion}`}
                </span>
                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                  Mesh S/{costoMesh}/mes
                </span>
              </div>
            </button>
          )
        })}
      </div>

      <button
        onClick={handleContinue}
        disabled={!planId}
        className="w-full bg-primary hover:bg-primary-dark disabled:bg-gray-100 disabled:text-gray-400 text-white font-bold py-3 sm:py-4 rounded-xl transition-colors text-base sm:text-lg"
      >
        Continuar con este plan →
      </button>
    </div>
  )
}
