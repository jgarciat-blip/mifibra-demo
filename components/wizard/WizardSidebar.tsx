'use client'
import { useState } from 'react'
import { useWizard } from './WizardContext'
import { PLANES } from '@/lib/planes'
import { calcularInstalacion, filtrarPlanes } from '@/lib/admisibilidad'

const STEP_LABELS: Record<number, string> = {
  1: 'Cuéntanos dónde vives',
  2: 'Verifica tu cobertura',
  3: 'Elige tu plan',
  4: 'Completa tus datos',
  5: 'Pago seguro',
}

const TRUST = [
  { icon: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4 shrink-0">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
    </svg>
  ), text: 'Proceso 100% seguro' },
  { icon: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4 shrink-0">
      <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"/>
    </svg>
  ), text: 'Sin permanencia mínima' },
  { icon: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4 shrink-0">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>
    </svg>
  ), text: 'Instalación en 3 días hábiles' },
  { icon: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4 shrink-0">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V17a2 2 0 01-2 2h-1C9.716 19 3 12.284 3 6V5z"/>
    </svg>
  ), text: 'Soporte 24/7 incluido' },
]

function TrustBadges() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 space-y-2.5">
      {TRUST.map(t => (
        <div key={t.text} className="flex items-center gap-2.5 text-sm font-semibold text-gray-600">
          {t.icon}
          <span>{t.text}</span>
        </div>
      ))}
    </div>
  )
}

function CallMeBack() {
  const [open, setOpen] = useState(false)
  const [telefono, setTelefono] = useState('')
  const [enviado, setEnviado] = useState(false)

  const handleSubmit = () => {
    if (telefono.length < 9) return
    localStorage.setItem('mifibra_callback', telefono)
    setEnviado(true)
  }

  if (enviado) {
    return (
      <div className="bg-primary/10 border border-primary/30 rounded-2xl p-4 text-center">
        <p className="text-primary font-bold text-sm">Te llamamos en breve</p>
        <p className="text-gray-500 text-xs mt-1">Un asesor se pondrá en contacto contigo</p>
      </div>
    )
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-xl transition-colors text-sm"
      >
        Necesitas ayuda — Te llamamos
      </button>
    )
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 space-y-3">
      <div className="flex items-center justify-between">
        <p className="font-bold text-gray-900 text-sm">Te llamamos ahora</p>
        <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-600 text-lg leading-none">×</button>
      </div>
      <p className="text-gray-500 text-xs">Déjanos tu número y un asesor te contactará en minutos.</p>
      <div className="flex gap-2">
        <span className="bg-gray-50 border border-r-0 border-gray-200 rounded-l-lg px-3 py-2.5 text-gray-600 text-sm font-bold flex items-center">+51</span>
        <input
          type="tel"
          value={telefono}
          onChange={e => setTelefono(e.target.value.replace(/\D/g, '').slice(0, 9))}
          placeholder="987 654 321"
          className="flex-1 bg-white border border-gray-200 rounded-r-lg px-3 py-2.5 text-gray-900 placeholder-gray-400 text-sm focus:border-primary focus:outline-none"
        />
      </div>
      <button
        onClick={handleSubmit}
        disabled={telefono.length < 9}
        className="w-full bg-primary hover:bg-primary-dark disabled:bg-gray-100 disabled:text-gray-400 text-white font-bold py-2.5 rounded-lg transition-colors text-sm"
      >
        Un agente me llama ahora
      </button>
    </div>
  )
}

export function WizardSidebar() {
  const { step, data } = useWizard()
  const plan = PLANES.find(p => p.id === data.planId)
  const costoInstalacion = data.zona && data.scoring
    ? calcularInstalacion(data.zona, data.scoring)
    : null

  // Step 1 — no plan pre-selected: only trust
  if (step === 1 && !data.planId) {
    return (
      <div className="sticky top-4 space-y-4">
        <div className="bg-primary rounded-2xl p-5 text-white">
          <p className="text-white/70 text-xs font-bold uppercase tracking-wider mb-1">Paso 1 de 5</p>
          <p className="font-bold text-lg">{STEP_LABELS[1]}</p>
        </div>
        <TrustBadges />
        <CallMeBack />
      </div>
    )
  }

  // Step 2 — show available plans for the detected zone
  if (step === 2) {
    const zonaLabel = data.zona === 'verde'
      ? 'Zona con cobertura completa'
      : data.zona === 'roja'
      ? 'Cobertura disponible'
      : null

    const planesDisponibles = data.zona
      ? filtrarPlanes(data.zona, 'verde', data.tipoVenta)
      : PLANES

    const instalacionEstimada = data.zona
      ? calcularInstalacion(data.zona, 'verde')
      : null

    return (
      <div className="sticky top-4 space-y-4">
        <div className="bg-primary rounded-2xl p-5 text-white">
          <p className="text-white/70 text-xs font-bold uppercase tracking-wider mb-1">Paso 2 de 5</p>
          <p className="font-bold text-lg">{STEP_LABELS[2]}</p>
        </div>

        {data.zona ? (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
            <p className="text-primary font-bold text-sm mb-3">{zonaLabel}</p>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-3">
              Planes disponibles en tu zona
            </p>
            <div className="space-y-2">
              {planesDisponibles.map(p => (
                <div key={p.id} className={`flex items-center justify-between rounded-xl px-3 py-2.5 ${
                  p.destacado ? 'bg-primary/10 border border-primary/30' : 'bg-gray-50'
                }`}>
                  <div>
                    <span className="font-bold text-gray-900 text-sm">
                      {p.velocidad >= 1000 ? `${p.velocidad / 1000} Gbps` : `${p.velocidad} Mbps`}
                    </span>
                    {p.destacado && (
                      <span className="ml-2 text-xs text-primary font-bold">Popular</span>
                    )}
                  </div>
                  <div className="text-right">
                    <span className="font-black text-primary text-sm">S/{p.precioPromo.toFixed(2)}</span>
                    <span className="text-gray-400 text-xs">/mes</span>
                  </div>
                </div>
              ))}
            </div>
            {instalacionEstimada !== null && (
              <p className={`text-xs mt-3 font-bold text-center ${instalacionEstimada === 0 ? 'text-primary' : 'text-gray-500'}`}>
                {instalacionEstimada === 0 ? 'Instalación gratuita en tu zona' : `Instalación: S/${instalacionEstimada}`}
              </p>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 text-center text-gray-500 text-sm font-semibold">
            Haz clic en el mapa para ver los planes disponibles en tu dirección
          </div>
        )}

        <TrustBadges />
        <CallMeBack />
      </div>
    )
  }

  // Step 3+ — selected plan with full pricing
  if (plan) {
    return (
      <div className="sticky top-4 space-y-4">
        <div className="bg-primary rounded-2xl p-5 text-white">
          <p className="text-white/70 text-xs font-bold uppercase tracking-wider mb-1">Paso {step} de 5</p>
          <p className="font-bold text-lg leading-tight">{STEP_LABELS[step]}</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 space-y-3">
          <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Tu pedido</p>
          <div className="flex justify-between items-center">
            <div>
              <p className="font-black text-gray-900 text-xl">
                {plan.velocidad >= 1000 ? `${plan.velocidad / 1000} Gbps` : `${plan.velocidad} Mbps`}
              </p>
              <p className="text-gray-500 text-xs font-semibold">{plan.descripcion}</p>
            </div>
            <div className="text-right">
              <p className="text-primary font-bold text-lg">S/{plan.precioPromo.toFixed(2)}</p>
              <p className="text-gray-400 text-xs">/mes</p>
            </div>
          </div>

          {costoInstalacion !== null && (
            <div className="pt-2 border-t border-gray-100 space-y-1.5 text-sm">
              <div className="flex justify-between text-gray-600 font-semibold">
                <span>Plan base</span>
                <span>S/{plan.precioPromo.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600 font-semibold">
                <span>Instalación</span>
                <span className={costoInstalacion === 0 ? 'text-primary font-bold' : ''}>
                  {costoInstalacion === 0 ? 'Gratis' : `S/${costoInstalacion}`}
                </span>
              </div>
              {data.zona && (
                <div className="flex justify-between text-gray-500 text-xs font-semibold">
                  <span>Zona</span>
                  <span>{data.zona === 'verde' ? 'Cobertura completa' : 'Cobertura disponible'}</span>
                </div>
              )}
              {data.tipoVenta && (
                <div className="flex justify-between text-gray-500 text-xs font-semibold">
                  <span>Tipo</span>
                  <span>{data.tipoVenta === 'porta' ? 'Portabilidad' : 'Alta nueva'}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-gray-900 pt-1.5 border-t border-gray-100">
                <span>Total primer mes</span>
                <span className="text-primary">S/{(plan.precioPromo + costoInstalacion).toFixed(2)}</span>
              </div>
            </div>
          )}
        </div>

        <TrustBadges />
        <CallMeBack />
      </div>
    )
  }

  // Step 1 with plan pre-selected
  return (
    <div className="sticky top-4 space-y-4">
      <div className="bg-primary rounded-2xl p-5 text-white">
        <p className="text-white/70 text-xs font-bold uppercase tracking-wider mb-1">Paso {step} de 5</p>
        <p className="font-bold text-lg">{STEP_LABELS[step] ?? ''}</p>
      </div>
      <TrustBadges />
      <CallMeBack />
    </div>
  )
}
