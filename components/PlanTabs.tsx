'use client'
import { useState } from 'react'
import Link from 'next/link'

type Plan = {
  mbps: number
  mbpsPromo: number
  promoDuracion: string
  precioPromo: number
  precioNormal: number
  destacado?: boolean
  features: string[]
  wifi: string
}

const INTERNET: Plan[] = [
  {
    mbps: 500,
    mbpsPromo: 1000,
    promoDuracion: '× 4 meses',
    precioPromo: 59.90,
    precioNormal: 79.90,
    wifi: 'WiFi 5',
    features: ['1 Mesh en alquiler', 'Instalación gratis'],
  },
  {
    mbps: 1500,
    mbpsPromo: 2000,
    promoDuracion: '× 6 meses',
    precioPromo: 59.90,
    precioNormal: 99.90,
    wifi: 'WiFi 6',
    features: ['1 Mesh en alquiler', 'Instalación gratis'],
  },
  {
    mbps: 2500,
    mbpsPromo: 3000,
    promoDuracion: '× 12 meses',
    precioPromo: 69.90,
    precioNormal: 139.90,
    destacado: true,
    wifi: 'WiFi 6',
    features: ['Plan incluye L1MAX', '2 Mesh en alquiler', 'Atención técnica en 2h', 'Instalación gratis'],
  },
  {
    mbps: 5000,
    mbpsPromo: 5000,
    promoDuracion: '',
    precioPromo: 99.90,
    precioNormal: 199.90,
    wifi: 'WiFi 7',
    features: ['Plan incluye L1MAX', '2 Mesh en alquiler', 'Atención técnica en 2h', 'Call Center 24/7', 'Instalación gratis'],
  },
]

const DUOS: Plan[] = [
  {
    mbps: 500,
    mbpsPromo: 1000,
    promoDuracion: '× 4 meses',
    precioPromo: 60.90,
    precioNormal: 104.90,
    wifi: 'WiFi 5',
    features: ['FibraTV L1MAX', '80 canales digitales', '1 Mesh en alquiler', 'Instalación gratis'],
  },
  {
    mbps: 1500,
    mbpsPromo: 2000,
    promoDuracion: '× 6 meses',
    precioPromo: 60.90,
    precioNormal: 124.90,
    wifi: 'WiFi 6',
    features: ['FibraTV L1MAX', '80 canales digitales', '1 Mesh en alquiler', 'Instalación gratis'],
  },
  {
    mbps: 2500,
    mbpsPromo: 3000,
    promoDuracion: '× 12 meses',
    precioPromo: 69.90,
    precioNormal: 139.90,
    destacado: true,
    wifi: 'WiFi 6',
    features: ['FibraTV L1MAX', '80 canales digitales', '2 Mesh en alquiler', 'Atención técnica en 2h', 'Instalación gratis'],
  },
  {
    mbps: 5000,
    mbpsPromo: 5000,
    promoDuracion: '',
    precioPromo: 99.90,
    precioNormal: 199.90,
    wifi: 'WiFi 7',
    features: ['FibraTV L1MAX', '80 canales digitales', '2 Mesh en alquiler', 'Atención técnica en 2h', 'Call Center 24/7', 'Instalación gratis'],
  },
]

function PlanCard({ plan }: { plan: Plan }) {
  const promoLabel = plan.mbpsPromo >= 1000 ? `${plan.mbpsPromo / 1000} Gbps` : `${plan.mbpsPromo} Mbps`
  const hasPromoSpeed = plan.mbpsPromo !== plan.mbps
  const speedNum = plan.mbps >= 1000 ? plan.mbps / 1000 : plan.mbps
  const speedUnit = plan.mbps >= 1000 ? 'Gbps' : 'Mbps'

  return (
    <div className="relative">
      {plan.destacado && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 bg-white text-primary text-xs font-black px-4 py-1 rounded-full whitespace-nowrap shadow-sm">
          Plan más elegido
        </div>
      )}

      {/* ── MOBILE card (white, horizontal split) ── */}
      <div className={`sm:hidden rounded-2xl overflow-hidden shadow-sm ${plan.destacado ? 'ring-2 ring-white' : ''}`}>
        <div className={`flex gap-0 ${plan.destacado ? 'bg-dark' : 'bg-white'}`}>
          {/* Left: plan info */}
          <div className={`flex-1 p-4 border-r ${plan.destacado ? 'border-white/10' : 'border-gray-100'}`}>
            {hasPromoSpeed && (
              <p className={`text-xs mb-1 ${plan.destacado ? 'text-white/60' : 'text-gray-400'}`}>
                Hasta <strong className={plan.destacado ? 'text-white' : 'text-gray-700'}>{promoLabel}</strong>{plan.promoDuracion ? ` ${plan.promoDuracion}` : ''}
              </p>
            )}
            <div className="flex items-end gap-1 leading-none mb-1">
              <span className={`text-5xl font-black ${plan.destacado ? 'text-white' : 'text-gray-900'}`}>{speedNum}</span>
              <span className={`text-lg font-bold mb-1 ${plan.destacado ? 'text-white/70' : 'text-gray-500'}`}>{speedUnit}</span>
            </div>
            <p className={`text-xs mb-3 ${plan.destacado ? 'text-white/40' : 'text-gray-400'}`}>{plan.wifi} · Simétrica</p>
            <ul className="space-y-1">
              {plan.features.map(f => (
                <li key={f} className={`text-xs flex items-center gap-1.5 ${plan.destacado ? 'text-white/70' : 'text-gray-500'}`}>
                  <span className={`text-[10px] font-black ${f === 'Instalación gratis' ? 'text-primary' : plan.destacado ? 'text-white/40' : 'text-gray-300'}`}>
                    {f === 'Instalación gratis' ? '✓' : '·'}
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
          {/* Right: price */}
          <div className={`shrink-0 w-32 p-4 flex flex-col items-end justify-center ${plan.destacado ? '' : ''}`}>
            <p className={`text-xs line-through mb-0.5 ${plan.destacado ? 'text-white/30' : 'text-gray-300'}`}>
              S/{plan.precioNormal.toFixed(2)}
            </p>
            <div className="flex items-start leading-none">
              <span className={`text-sm font-bold mt-0.5 ${plan.destacado ? 'text-white/60' : 'text-primary/70'}`}>S/</span>
              <span className={`text-4xl font-black ${plan.destacado ? 'text-white' : 'text-primary'}`}>{Math.floor(plan.precioPromo)}</span>
              <span className={`text-base font-bold mt-0.5 ${plan.destacado ? 'text-white/80' : 'text-primary'}`}>.{(plan.precioPromo % 1).toFixed(2).slice(2)}</span>
            </div>
            <p className={`text-xs mt-0.5 ${plan.destacado ? 'text-white/40' : 'text-gray-400'}`}>/mes</p>
            {plan.promoDuracion && (
              <p className={`text-[10px] mt-1 text-center leading-tight ${plan.destacado ? 'text-white/40' : 'text-gray-400'}`}>
                {plan.promoDuracion}<br/>luego S/{plan.precioNormal.toFixed(2)}
              </p>
            )}
          </div>
        </div>
        <div className={`px-4 py-3 ${plan.destacado ? 'bg-dark border-t border-white/10' : 'bg-gray-50 border-t border-gray-100'}`}>
          <Link
            href={`/contratar?plan=${plan.mbps}`}
            className="block w-full py-3 rounded-xl font-bold text-center text-sm bg-primary hover:bg-primary-dark text-white transition-colors"
          >
            Personaliza tu oferta →
          </Link>
        </div>
      </div>

      {/* ── DESKTOP card (current vertical layout) ── */}
      <div className={`hidden sm:flex flex-col h-full rounded-2xl p-6 transition-all hover:scale-[1.02] hover:shadow-2xl ${
        plan.destacado
          ? 'bg-dark text-white'
          : 'bg-white/15 backdrop-blur border border-white/30 text-white'
      }`}>
        <div className="mb-4">
          {hasPromoSpeed && (
            <p className="text-white/60 text-sm mb-0.5">
              Hasta <strong className="text-white">{promoLabel}</strong> {plan.promoDuracion}
            </p>
          )}
          <div className="flex items-end gap-1">
            <span className="text-5xl lg:text-6xl font-black leading-none">{speedNum}</span>
            <span className="text-xl font-bold mb-2 opacity-80">{speedUnit}</span>
          </div>
          <p className={`text-xs font-medium mt-1 ${plan.destacado ? 'text-white/50' : 'text-white/60'}`}>
            {plan.wifi} · Fibra 100% simétrica
          </p>
        </div>

        <div className="mb-5">
          <p className={`text-sm line-through ${plan.destacado ? 'text-white/40' : 'text-white/50'}`}>
            S/{plan.precioNormal.toFixed(2)}
          </p>
          <div className="flex items-end gap-1">
            <span className="text-lg font-bold opacity-70">S/</span>
            <span className="text-4xl lg:text-5xl font-black leading-none">{Math.floor(plan.precioPromo)}</span>
            <span className="text-xl font-bold mb-1">.{(plan.precioPromo % 1).toFixed(2).slice(2)}</span>
          </div>
          <p className="text-sm opacity-60 mt-0.5">× 4 meses · luego S/{plan.precioNormal.toFixed(2)}/mes</p>
        </div>

        <div className="flex flex-col gap-1.5 mb-6 flex-1">
          {plan.features.map(f => (
            <span key={f} className={`text-xs px-2.5 py-1.5 rounded-full font-medium text-center ${
              plan.destacado ? 'bg-white/10 text-white/80' : 'bg-white/20 text-white'
            }`}>
              {f === 'FibraTV L1MAX' ? 'TV ' : f === 'Instalación gratis' ? '✓ ' : '· '}{f}
            </span>
          ))}
        </div>

        <Link
          href={`/contratar?plan=${plan.mbps}`}
          className={`w-full py-3.5 rounded-xl font-bold text-center transition-colors text-sm ${
            plan.destacado
              ? 'bg-primary hover:bg-primary-dark text-white'
              : 'bg-white text-primary hover:bg-gray-100'
          }`}
        >
          Personaliza tu oferta →
        </Link>
      </div>
    </div>
  )
}

export function PlanTabs() {
  const [tab, setTab] = useState<'internet' | 'duos'>('internet')
  const plans = tab === 'internet' ? INTERNET : DUOS

  return (
    <section className="bg-primary py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-black text-white mb-2">Elige tu plan</h2>
          <p className="text-white/70 mb-6">4 meses de promoción · Sin permanencia · Instalación gratis</p>

          {/* Tabs */}
          <div className="inline-flex bg-white/15 rounded-full p-1 gap-1">
            <button
              onClick={() => setTab('internet')}
              className={`flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 md:px-8 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                tab === 'internet' ? 'bg-white text-primary shadow-sm' : 'text-white hover:bg-white/10'
              }`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <circle cx="12" cy="12" r="10"/>
                <path d="M2 12h20"/>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
              Internet
            </button>
            <button
              onClick={() => setTab('duos')}
              className={`flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 md:px-8 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                tab === 'duos' ? 'bg-white text-primary shadow-sm' : 'text-white hover:bg-white/10'
              }`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <rect x="2" y="3" width="20" height="14" rx="2"/>
                <path d="M8 21h8"/>
                <path d="M12 17v4"/>
              </svg>
              Dúos<span className="hidden sm:inline"> (Internet + TV)</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {plans.map(plan => (
            <PlanCard key={plan.mbps} plan={plan} />
          ))}
        </div>

        <p className="text-center text-white/50 text-xs mt-6">
          * Repetidor (Mesh): alquiler mensual S/1.00 portabilidad · S/5.00 alta nueva.
          TV Box: venta a S/180.00, financiado en 6 cuotas de S/30.
        </p>
      </div>
    </section>
  )
}
