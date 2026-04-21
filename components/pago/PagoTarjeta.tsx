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
      <div className="bg-accent/20 border border-accent/40 rounded-xl p-6 text-center text-accent font-bold text-lg animate-pulse">
        ✅ Pago aprobado — redirigiendo...
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <p className="text-white/40 text-xs">Número de prueba: 4111 1111 1111 1111</p>
      <div>
        <label className="block text-white/70 text-sm mb-1">Número de tarjeta</label>
        <input
          type="text"
          value={numero}
          onChange={e => setNumero(formatCard(e.target.value))}
          placeholder="0000 0000 0000 0000"
          className="w-full bg-dark-2 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:border-primary focus:outline-none font-mono"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-white/70 text-sm mb-1">Vencimiento</label>
          <input
            type="text"
            value={expiry}
            onChange={e => setExpiry(formatExpiry(e.target.value))}
            placeholder="MM/AA"
            className="w-full bg-dark-2 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:border-primary focus:outline-none font-mono"
          />
        </div>
        <div>
          <label className="block text-white/70 text-sm mb-1">CVV</label>
          <input
            type="text"
            value={cvv}
            onChange={e => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
            placeholder="123"
            className="w-full bg-dark-2 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:border-primary focus:outline-none font-mono"
          />
        </div>
      </div>
      <div>
        <label className="block text-white/70 text-sm mb-1">Nombre en la tarjeta</label>
        <input
          type="text"
          value={nombre}
          onChange={e => setNombre(e.target.value.toUpperCase())}
          placeholder="JUAN GARCIA"
          className="w-full bg-dark-2 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:border-primary focus:outline-none"
        />
      </div>
      <button
        onClick={handlePagar}
        disabled={!valid || procesando}
        className="w-full bg-primary hover:bg-primary-dark disabled:bg-white/10 disabled:text-white/30 text-white font-bold py-4 rounded-xl transition-colors"
      >
        {procesando ? 'Procesando...' : `Pagar S/${monto.toFixed(2)}`}
      </button>
    </div>
  )
}
