'use client'
import { useState, useEffect } from 'react'

export function InactividadModal() {
  const [visible, setVisible] = useState(false)
  const [telefono, setTelefono] = useState('')
  const [enviado, setEnviado] = useState(false)

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>

    const isCompleted = () => {
      try { return !!JSON.parse(localStorage.getItem('mifibra_wizard') ?? '{}').ordenId } catch { return false }
    }

    const resetTimer = () => {
      clearTimeout(timer)
      if (!enviado) {
        timer = setTimeout(() => {
          if (!isCompleted()) setVisible(true)
        }, 10_000)
      }
    }

    const events = ['mousedown', 'keydown', 'scroll', 'touchstart', 'mousemove']
    events.forEach(e => window.addEventListener(e, resetTimer))
    resetTimer()

    return () => {
      clearTimeout(timer)
      events.forEach(e => window.removeEventListener(e, resetTimer))
    }
  }, [enviado])

  const handleLlamar = () => {
    localStorage.setItem('mifibra_callback', telefono)
    setEnviado(true)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center px-4 pb-4">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setVisible(false)}
      />
      <div className="relative bg-primary rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden">
        {/* Header */}
        <div className="px-6 pt-6 pb-5">
          <button
            onClick={() => setVisible(false)}
            className="absolute top-4 right-4 text-white/60 hover:text-white text-xl leading-none"
          >
            ×
          </button>

          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
              <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V17a2 2 0 01-2 2h-1C9.716 19 3 12.284 3 6V5z"/>
            </svg>
          </div>

          <h3 className="text-white font-black text-xl mb-1">¿Necesitas ayuda?</h3>
          <p className="text-white/80 text-sm">
            Déjanos tu número y un agente te llama en menos de 2 minutos.
          </p>
        </div>

        {/* Form */}
        <div className="bg-white px-6 py-5 space-y-3">
          <div className="flex gap-2">
            <span className="bg-gray-50 border border-r-0 border-gray-200 rounded-l-xl px-3 py-3 text-gray-600 text-sm font-bold flex items-center">+51</span>
            <input
              type="tel"
              value={telefono}
              onChange={e => setTelefono(e.target.value.replace(/\D/g, '').slice(0, 9))}
              placeholder="987 654 321"
              className="flex-1 bg-white border border-gray-200 rounded-r-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </div>

          <button
            onClick={handleLlamar}
            disabled={telefono.length < 9}
            className="w-full bg-primary hover:bg-primary-dark disabled:bg-gray-100 disabled:text-gray-400 text-white font-bold py-3.5 rounded-xl transition-colors"
          >
            Un agente me llama ahora
          </button>

          <p className="text-center text-gray-400 text-xs">
            Tiempo de respuesta estimado: &lt; 2 minutos
          </p>
        </div>
      </div>
    </div>
  )
}
