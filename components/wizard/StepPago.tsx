'use client'
import { useState } from 'react'
import { useWizard } from './WizardContext'
import { PLANES } from '@/lib/planes'
import { calcularInstalacion } from '@/lib/admisibilidad'
import { PagoYape } from '@/components/pago/PagoYape'
import { PagoPlin } from '@/components/pago/PagoPlin'
import { PagoTarjeta } from '@/components/pago/PagoTarjeta'
import { PagoTransferencia } from '@/components/pago/PagoTransferencia'

function addBusinessDays(n: number): string {
  const date = new Date()
  let added = 0
  while (added < n) {
    date.setDate(date.getDate() + 1)
    const day = date.getDay()
    if (day !== 0 && day !== 6) added++
  }
  return date.toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long' })
}

type MetodoPago = 'yape' | 'plin' | 'visa' | 'bcp' | 'interbank'

function IconYape() {
  return (
    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg,#6C1D8A,#9B29B5)' }}>
      <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6">
        <path d="M16 6L8 18h6l-2 8 12-14h-7l3-6z" fill="white" strokeLinejoin="round"/>
      </svg>
    </div>
  )
}

function IconPlin() {
  return (
    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg,#00A9E0,#0078b8)' }}>
      <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6">
        <circle cx="16" cy="16" r="7" fill="white"/>
        <circle cx="16" cy="16" r="3.5" fill="#00A9E0"/>
      </svg>
    </div>
  )
}

function IconTarjeta() {
  return (
    <div className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center shrink-0">
      <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6">
        <rect x="3" y="8" width="26" height="16" rx="2.5" fill="#374151"/>
        <rect x="3" y="12" width="26" height="5" fill="#4B5563"/>
        <rect x="6" y="20" width="6" height="2" rx="1" fill="#9CA3AF"/>
        <rect x="14" y="20" width="4" height="2" rx="1" fill="#9CA3AF"/>
        <rect x="22" y="8" width="4" height="3" rx="0.5" fill="#FBBF24"/>
      </svg>
    </div>
  )
}

function IconBCP() {
  return (
    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: '#00438C' }}>
      <span className="text-white font-black text-[10px] tracking-tight leading-none text-center">BCP</span>
    </div>
  )
}

function IconInterbank() {
  return (
    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg,#F5811F,#E05A00)' }}>
      <span className="text-white font-black text-xs tracking-tight">IB</span>
    </div>
  )
}

const METODOS = [
  { id: 'yape', label: 'Yape', desc: 'Pago con QR', icon: <IconYape /> },
  { id: 'plin', label: 'Plin', desc: 'Pago con QR', icon: <IconPlin /> },
  { id: 'visa', label: 'Tarjeta débito / crédito', desc: 'Visa · Mastercard', icon: <IconTarjeta /> },
  { id: 'bcp', label: 'Transferencia BCP', desc: 'Transferencia bancaria', icon: <IconBCP /> },
  { id: 'interbank', label: 'Transferencia Interbank', desc: 'Transferencia bancaria', icon: <IconInterbank /> },
]

export function StepPago() {
  const { data, updateData, nextStep, prevStep } = useWizard()
  const [metodo, setMetodo] = useState<MetodoPago | null>(null)

  const plan = PLANES.find(p => p.id === data.planId)!
  const costoInstalacion = calcularInstalacion(data.zona!, data.scoring!)
  const monto = plan.precioPromo + costoInstalacion

  const handleApproved = async () => {
    const ordenId = `MF-2026-${Math.floor(1000 + Math.random() * 9000)}`
    updateData({ metodoPago: metodo!, ordenId })

    if (metodo === 'visa') {
      try {
        await fetch('/api/send-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ordenId,
            nombre: data.nombre,
            email: data.email,
            telefono: data.telefono,
            plan: plan ? { velocidad: plan.velocidad, precio: plan.precioPromo, descripcion: plan.descripcion } : null,
            direccion: data.direccion,
            ciudad: data.ciudad,
            fechaInstalacion: addBusinessDays(3),
            horario: data.horario,
          }),
        })
      } catch {
        // Email failure is non-blocking — order proceeds regardless
      }
    }

    nextStep()
  }

  return (
    <div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 md:p-8">
        <button onClick={prevStep} className="text-gray-400 hover:text-gray-700 text-sm mb-4 sm:mb-6">← Volver</button>

        <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">Elige cómo pagar</h2>

        {/* Order summary */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6">
          <p className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-3">Resumen del pedido</p>
          <div className="flex justify-between text-gray-600 text-sm mb-1">
            <span>Plan {plan.velocidad >= 1000 ? `${plan.velocidad / 1000} Gbps` : `${plan.velocidad} Mbps`}</span>
            <span>S/{plan.precioPromo.toFixed(2)}</span>
          </div>
          {costoInstalacion > 0 && (
            <div className="flex justify-between text-gray-600 text-sm mb-1">
              <span>Instalación</span>
              <span>S/{costoInstalacion.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between font-bold border-t border-gray-200 mt-2 pt-2">
            <span className="text-gray-900">Total primer mes</span>
            <span className="text-primary text-lg">S/{monto.toFixed(2)}</span>
          </div>
        </div>

        {!metodo ? (
          <div className="space-y-3">
            {METODOS.map(m => (
              <button
                key={m.id}
                onClick={() => setMetodo(m.id as MetodoPago)}
                className="w-full flex items-center gap-3 sm:gap-4 bg-white border border-gray-200 hover:border-primary/40 hover:shadow-sm rounded-xl px-4 sm:px-5 py-3 sm:py-4 text-left transition-all"
              >
                {m.icon}
                <div className="flex-1 min-w-0">
                  <p className="text-gray-900 font-semibold text-sm sm:text-base truncate">{m.label}</p>
                  <p className="text-gray-400 text-xs sm:text-sm">{m.desc}</p>
                </div>
                <span className="text-gray-300 text-xl shrink-0">›</span>
              </button>
            ))}
          </div>
        ) : (
          <div>
            <button
              onClick={() => setMetodo(null)}
              className="text-gray-400 hover:text-gray-700 text-sm mb-6 flex items-center gap-1"
            >
              ← Cambiar método
            </button>
            {metodo === 'yape' && <PagoYape monto={monto} onApproved={handleApproved} />}
            {metodo === 'plin' && <PagoPlin monto={monto} onApproved={handleApproved} />}
            {metodo === 'visa' && <PagoTarjeta monto={monto} onApproved={handleApproved} />}
            {metodo === 'bcp' && <PagoTransferencia banco="bcp" monto={monto} onApproved={handleApproved} />}
            {metodo === 'interbank' && <PagoTransferencia banco="interbank" monto={monto} onApproved={handleApproved} />}
          </div>
        )}
      </div>

      <p className="text-center text-gray-400 text-xs mt-4">🔒 Pago 100% seguro y simulado — sin cargos reales</p>
    </div>
  )
}
