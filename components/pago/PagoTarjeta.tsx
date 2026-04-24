'use client'
import { useState } from 'react'

interface Props {
  monto: number
  onApproved: () => void
}

function formatCard(v: string) {
  return v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
}
function formatExpiry(v: string) {
  const d = v.replace(/\D/g, '').slice(0, 4)
  return d.length >= 3 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
}
function detectBrand(n: string): 'visa' | 'mc' | null {
  const raw = n.replace(/\s/g, '')
  if (raw.startsWith('4')) return 'visa'
  if (/^5[1-5]/.test(raw)) return 'mc'
  return null
}

export function PagoTarjeta({ monto, onApproved }: Props) {
  const [numero, setNumero] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [nombre, setNombre] = useState('')
  const [procesando, setProcesando] = useState(false)
  const [aprobado, setAprobado] = useState(false)

  const valid =
    numero.replace(/\s/g, '').length === 16 &&
    /^\d{2}\/\d{2}$/.test(expiry) &&
    cvv.length >= 3 &&
    nombre.trim().length >= 3

  const brand = detectBrand(numero)

  const handlePagar = () => {
    setProcesando(true)
    setTimeout(() => {
      setProcesando(false)
      setAprobado(true)
      setTimeout(onApproved, 1500)
    }, 2500)
  }

  if (aprobado) {
    return (
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 text-center">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">✅</div>
        <p className="text-gray-900 font-bold text-lg">Pago aprobado</p>
        <p className="text-gray-400 text-sm mt-1">Redirigiendo a tu confirmación...</p>
      </div>
    )
  }

  if (procesando) {
    return (
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 text-center">
        <div className="w-16 h-16 rounded-full border-4 border-primary border-t-transparent animate-spin mx-auto mb-4" />
        <p className="text-gray-900 font-semibold">Procesando pago...</p>
        <p className="text-gray-400 text-sm mt-1">Por favor, no cierres esta ventana</p>
      </div>
    )
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
      {/* Stripe-like header */}
      <div className="bg-gray-50 border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-gray-500 text-sm">🔒</span>
          <span className="text-gray-700 text-sm font-medium">Pago seguro</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400 bg-white border border-gray-200 px-2 py-0.5 rounded font-mono">VISA</span>
          <span className="text-xs text-gray-400 bg-white border border-gray-200 px-2 py-0.5 rounded font-mono">MC</span>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <p className="text-gray-400 text-xs">Número de prueba: <span className="font-mono">4111 1111 1111 1111</span></p>

        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1.5">Número de tarjeta</label>
          <div className="relative">
            <input
              type="text"
              value={numero}
              onChange={e => setNumero(formatCard(e.target.value))}
              placeholder="0000 0000 0000 0000"
              className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 pr-16 text-gray-900 placeholder-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none font-mono transition-colors"
            />
            {brand && (
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                {brand === 'visa' ? 'VISA' : 'MC'}
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1.5">Vencimiento</label>
            <input
              type="text"
              value={expiry}
              onChange={e => setExpiry(formatExpiry(e.target.value))}
              placeholder="MM/AA"
              className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none font-mono transition-colors"
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1.5">
              CVV
              <span className="text-gray-400 font-normal ml-1 text-xs">(?)</span>
            </label>
            <input
              type="text"
              value={cvv}
              onChange={e => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
              placeholder="123"
              className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none font-mono transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1.5">Nombre en la tarjeta</label>
          <input
            type="text"
            value={nombre}
            onChange={e => setNombre(e.target.value.toUpperCase())}
            placeholder="JUAN GARCIA"
            className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors"
          />
        </div>

        <button
          onClick={handlePagar}
          disabled={!valid}
          className="w-full bg-primary hover:bg-primary-dark disabled:bg-gray-100 disabled:text-gray-400 text-white font-bold py-3.5 rounded-lg transition-colors text-base shadow-sm shadow-primary/20"
        >
          Pagar S/{monto.toFixed(2)}
        </button>

        <p className="text-center text-gray-400 text-xs">
          🔒 Encriptación SSL · Sin cargos reales
        </p>
      </div>
    </div>
  )
}
