'use client'
import { useState } from 'react'
import { useWizard } from './WizardContext'
import { PLANES } from '@/lib/planes'
import { calcularInstalacion } from '@/lib/admisibilidad'
import { PagoYape } from '@/components/pago/PagoYape'
import { PagoPlin } from '@/components/pago/PagoPlin'
import { PagoTarjeta } from '@/components/pago/PagoTarjeta'
import { PagoTransferencia } from '@/components/pago/PagoTransferencia'

type MetodoPago = 'yape' | 'plin' | 'visa' | 'bcp' | 'interbank'

const METODOS = [
  { id: 'yape', label: 'Yape', emoji: '💜', desc: 'Pago con QR' },
  { id: 'plin', label: 'Plin', emoji: '🔵', desc: 'Pago con QR' },
  { id: 'visa', label: 'Tarjeta', emoji: '💳', desc: 'Visa / Mastercard' },
  { id: 'bcp', label: 'BCP', emoji: '🏦', desc: 'Transferencia' },
  { id: 'interbank', label: 'Interbank', emoji: '🏦', desc: 'Transferencia' },
]

export function StepPago() {
  const { data, updateData, nextStep, prevStep } = useWizard()
  const [metodo, setMetodo] = useState<MetodoPago | null>(null)

  const plan = PLANES.find(p => p.id === data.planId)!
  const costoInstalacion = calcularInstalacion(data.zona!, data.scoring!)
  const monto = plan.precioPromo + costoInstalacion

  const handleApproved = () => {
    const ordenId = `MF-2026-${Math.floor(1000 + Math.random() * 9000)}`
    updateData({ metodoPago: metodo!, ordenId })
    nextStep()
  }

  return (
    <div>
      <button onClick={prevStep} className="text-white/40 hover:text-white text-sm mb-6">← Volver</button>

      <h2 className="text-3xl font-black text-white mb-2">Elige cómo pagar</h2>

      {/* Order summary */}
      <div className="bg-dark-2 border border-white/10 rounded-xl p-4 mb-6">
        <div className="flex justify-between text-white/60 text-sm mb-1">
          <span>Plan {plan.velocidad >= 1000 ? `${plan.velocidad / 1000} Gbps` : `${plan.velocidad} Mbps`}</span>
          <span>S/{plan.precioPromo.toFixed(2)}</span>
        </div>
        {costoInstalacion > 0 && (
          <div className="flex justify-between text-white/60 text-sm mb-1">
            <span>Instalación</span>
            <span>S/{costoInstalacion.toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between text-white font-bold border-t border-white/10 mt-2 pt-2">
          <span>Total primer mes</span>
          <span className="text-primary">S/{monto.toFixed(2)}</span>
        </div>
      </div>

      {!metodo ? (
        <div className="space-y-3">
          {METODOS.map(m => (
            <button
              key={m.id}
              onClick={() => setMetodo(m.id as MetodoPago)}
              className="w-full flex items-center gap-4 bg-dark-2 border border-white/10 hover:border-primary/50 rounded-xl px-5 py-4 text-left transition-colors"
            >
              <span className="text-2xl">{m.emoji}</span>
              <div>
                <p className="text-white font-semibold">{m.label}</p>
                <p className="text-white/40 text-sm">{m.desc}</p>
              </div>
              <span className="ml-auto text-white/30">›</span>
            </button>
          ))}
        </div>
      ) : (
        <div>
          <button
            onClick={() => setMetodo(null)}
            className="text-white/40 hover:text-white text-sm mb-6 flex items-center gap-1"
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
  )
}
