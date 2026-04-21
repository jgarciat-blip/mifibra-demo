'use client'
import { useState, useEffect } from 'react'

export function InactividadModal() {
  const [visible, setVisible] = useState(false)
  const [telefono, setTelefono] = useState('')
  const [enviado, setEnviado] = useState(false)

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>

    const resetTimer = () => {
      clearTimeout(timer)
      if (!enviado) {
        timer = setTimeout(() => setVisible(true), 10_000)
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
      <div className="relative bg-dark-2 border border-white/10 rounded-2xl p-6 w-full max-w-sm">
        <button
          onClick={() => setVisible(false)}
          className="absolute top-4 right-4 text-white/40 hover:text-white text-xl"
        >
          ×
        </button>

        <div className="text-3xl mb-3">🤔</div>
        <h3 className="text-white font-black text-xl mb-1">¿Tienes algún problema con el proceso?</h3>
        <p className="text-white/50 text-sm mb-5">
          Déjanos tu número y uno de nuestros agentes te llamará de inmediato.
        </p>

        <div className="flex gap-2 mb-3">
          <span className="bg-dark border border-white/10 rounded-l-xl px-3 py-3 text-white/50 text-sm flex items-center">+51</span>
          <input
            type="tel"
            value={telefono}
            onChange={e => setTelefono(e.target.value.replace(/\D/g, '').slice(0, 9))}
            placeholder="987 654 321"
            className="flex-1 bg-dark border border-white/10 rounded-r-xl px-4 py-3 text-white placeholder-white/30 focus:border-primary focus:outline-none"
          />
        </div>

        <button
          onClick={handleLlamar}
          disabled={telefono.length < 9}
          className="w-full bg-primary hover:bg-primary-dark disabled:bg-white/10 disabled:text-white/30 text-white font-bold py-3 rounded-xl transition-colors mb-3"
        >
          📞 Un agente me llama ahora
        </button>

        <a
          href="https://wa.me/51923418300?text=Hola%20MiFibra%2C%20necesito%20ayuda%20con%20mi%20contratación"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full bg-whatsapp hover:bg-green-600 text-white font-bold py-3 rounded-xl transition-colors"
        >
          💬 Hablar por WhatsApp
        </a>
      </div>
    </div>
  )
}
