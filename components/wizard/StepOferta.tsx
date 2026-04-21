'use client'
import { useState } from 'react'
import { useWizard } from './WizardContext'
import { filtrarPlanes, calcularInstalacion, TipoVenta } from '@/lib/admisibilidad'
import { PRECIO_MESH } from '@/lib/planes'

const SCORING_INFO = {
  verde: { label: 'Perfil excelente', emoji: '🟢', text: 'text-accent' },
  amarillo: { label: 'Perfil válido', emoji: '🟡', text: 'text-yellow-400' },
  rojo: { label: 'Perfil aceptado', emoji: '🟠', text: 'text-orange-400' },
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
    <div>
      <button onClick={prevStep} className="text-white/40 hover:text-white text-sm mb-6 flex items-center gap-1">
        ← Volver
      </button>

      <h2 className="text-3xl font-black text-white mb-2">Tu oferta personalizada</h2>

      {/* Scoring badge */}
      <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 bg-white/5 border border-white/10 mb-6">
        <span>{scoringInfo.emoji}</span>
        <span className={`text-sm font-semibold ${scoringInfo.text}`}>{scoringInfo.label}</span>
        <span className="text-white/40 text-sm">· Tu perfil está listo</span>
      </div>

      {/* Tipo de venta toggle */}
      <div className="flex gap-2 mb-8 bg-dark-2 rounded-xl p-1">
        {(['alta_nueva', 'porta'] as TipoVenta[]).map(tipo => (
          <button
            key={tipo}
            onClick={() => setTipoVenta(tipo)}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors ${
              tipoVenta === tipo
                ? 'bg-primary text-white'
                : 'text-white/50 hover:text-white'
            }`}
          >
            {tipo === 'alta_nueva' ? '🆕 Cliente nuevo' : '🔄 Portabilidad'}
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
              className={`w-full rounded-2xl p-5 border text-left transition-all ${
                selected
                  ? 'border-primary bg-primary/10 ring-2 ring-primary/30'
                  : 'border-white/10 bg-dark-2 hover:border-white/30'
              } ${plan.destacado ? 'relative' : ''}`}
            >
              {plan.destacado && (
                <span className="absolute -top-2 right-4 bg-primary text-white text-xs font-bold px-3 py-0.5 rounded-full">
                  RECOMENDADO
                </span>
              )}
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-black text-white">
                    {plan.velocidad >= 1000 ? `${plan.velocidad / 1000} Gbps` : `${plan.velocidad} Mbps`}
                  </div>
                  <p className="text-white/50 text-sm">{plan.descripcion}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">S/{plan.precioPromo.toFixed(2)}</div>
                  <div className="text-white/40 text-xs">4 meses · luego S/{plan.precioNormal.toFixed(2)}</div>
                </div>
              </div>
              <div className="mt-3 flex gap-3 text-xs">
                <span className={`px-2 py-1 rounded-full ${costoInstalacion === 0 ? 'bg-accent/20 text-accent' : 'bg-white/10 text-white/60'}`}>
                  {costoInstalacion === 0 ? '✅ Instalación gratis' : `Instalación S/${costoInstalacion}`}
                </span>
                <span className="bg-white/10 text-white/60 px-2 py-1 rounded-full">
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
        className="w-full bg-primary hover:bg-primary-dark disabled:bg-white/10 disabled:text-white/30 text-white font-bold py-4 rounded-xl transition-colors text-lg"
      >
        Continuar con este plan →
      </button>
    </div>
  )
}
