'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { PLANES } from '@/lib/planes'

const STEP_LABELS: Record<number, string> = {
  1: 'Tus datos',
  2: 'Verificando cobertura',
  3: 'Eligiendo plan',
  4: 'Datos del titular',
  5: 'Paso de pago',
}

interface SavedData {
  planId: string | null
  nombre: string
  telefono: string
  email: string
  ciudad: string
  direccion: string
  ordenId?: string
}

export function LastProductWidget() {
  const [visible, setVisible] = useState(false)
  const [data, setData] = useState<SavedData | null>(null)
  const [savedStep, setSavedStep] = useState(1)

  useEffect(() => {
    const raw = localStorage.getItem('mifibra_wizard')
    if (!raw) return
    const parsed = JSON.parse(raw) as SavedData
    // Never show if purchase is already completed
    if (parsed.ordenId) return
    // Show widget if user has any meaningful saved data
    const hasData = parsed.nombre || parsed.planId
    if (!hasData) return
    setData(parsed)
    const step = parseInt(localStorage.getItem('mifibra_wizard_step') ?? '1', 10)
    setSavedStep(step > 0 && step < 6 ? step : 1)
    const t = setTimeout(() => setVisible(true), 5000)
    return () => clearTimeout(t)
  }, [])

  if (!visible || !data) return null

  const plan = data.planId ? PLANES.find(p => p.id === data.planId) : null
  const speedLabel = plan
    ? plan.velocidad >= 1000 ? `${plan.velocidad / 1000} Gbps` : `${plan.velocidad} Mbps`
    : null

  const stepLabel = STEP_LABELS[savedStep] ?? 'Tu contratación'

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:bottom-6 sm:w-80 z-50 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
      <div className="bg-primary px-4 py-3 flex items-center justify-between">
        <div>
          <p className="text-white text-xs font-bold uppercase tracking-wider">Tienes una contratación pendiente</p>
          <p className="text-white/70 text-xs mt-0.5">Estabas en: {stepLabel}</p>
        </div>
        <button
          onClick={() => setVisible(false)}
          className="text-white/70 hover:text-white text-lg leading-none ml-3 shrink-0"
          aria-label="Cerrar"
        >
          ×
        </button>
      </div>

      <div className="p-4">
        {data.nombre && (
          <p className="text-gray-500 text-xs font-semibold mb-3">
            Hola <span className="text-gray-900 font-bold">{data.nombre.split(' ')[0]}</span>
            {data.telefono && <span className="text-gray-400"> · {data.telefono.slice(0, 3)}···{data.telefono.slice(-2)}</span>}
          </p>
        )}

        {plan ? (
          <div className="flex items-center justify-between mb-3 bg-gray-50 rounded-xl px-4 py-3">
            <div>
              <p className="font-black text-gray-900 text-xl leading-none">{speedLabel}</p>
              <p className="text-gray-500 text-xs font-semibold mt-0.5">{plan.descripcion}</p>
            </div>
            <div className="text-right">
              <p className="text-primary font-black text-lg">S/{plan.precioPromo.toFixed(2)}</p>
              <p className="text-gray-400 text-xs">/mes</p>
            </div>
          </div>
        ) : (
          <div className="mb-3 bg-gray-50 rounded-xl px-4 py-3 text-gray-500 text-sm font-semibold">
            Aún no elegiste un plan
          </div>
        )}

        {data.direccion && (
          <p className="text-gray-400 text-xs font-semibold mb-3 truncate">
            {data.direccion}
          </p>
        )}

        <Link
          href="/contratar"
          className="block w-full text-center bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-xl transition-colors text-sm"
          onClick={() => setVisible(false)}
        >
          Continuar desde paso {savedStep} →
        </Link>
      </div>
    </div>
  )
}
