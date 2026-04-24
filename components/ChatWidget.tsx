'use client'
import { useState, useRef, useEffect } from 'react'

interface Message {
  from: 'user' | 'bot'
  text: string
}

const FAQS = [
  {
    q: '¿Cuánto tarda la instalación?',
    a: 'La instalación se realiza en un plazo de 3 días hábiles. Nuestro técnico se comunicará contigo el día anterior para confirmar el horario. ⏱️',
  },
  {
    q: '¿Qué incluye el router?',
    a: 'Incluye un router WiFi 6 en alquiler por S/5/mes (S/1 en portabilidad). También puedes añadir un mesh para mejor cobertura en toda tu casa. 📡',
  },
  {
    q: '¿Puedo conservar mi número?',
    a: 'MiFibra ofrece internet de fibra, no telefonía móvil. Si tienes alguna otra duda, un asesor puede ayudarte. 😊',
  },
]

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { from: 'bot', text: '👋 Hola! ¿En qué puedo ayudarte hoy?' },
  ])
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const sendFaq = (faq: typeof FAQS[0]) => {
    setMessages(m => [...m, { from: 'user', text: faq.q }])
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages(m => [...m, { from: 'bot', text: faq.a }])
    }, 1000)
  }

  return (
    <>
      <button
        onClick={() => setOpen(o => !o)}
        className="fixed bottom-4 right-4 z-40 bg-primary hover:bg-primary-dark text-white w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shadow-lg shadow-primary/30 transition-colors"
        aria-label="Abrir chat"
      >
        {open ? '×' : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        )}
      </button>

      {open && (
        <div className="fixed bottom-20 right-4 left-4 sm:left-auto sm:w-80 z-40 bg-white border border-gray-200 rounded-2xl shadow-xl flex flex-col overflow-hidden">
          <div className="bg-primary px-4 py-3 flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-white">
                  <circle cx="12" cy="8" r="4"/><path d="M6 20v-2a6 6 0 0 1 12 0v2"/>
                </svg>
              </div>
            <div>
              <p className="text-white font-bold text-sm">Asistente MiFibra</p>
              <p className="text-white/70 text-xs">Responde en segundos</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-60">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-xl px-3 py-2 text-sm ${
                  msg.from === 'user'
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-xl px-3 py-2 text-gray-400 text-sm">
                  Escribiendo...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="p-3 border-t border-gray-100 space-y-2">
            {FAQS.map(faq => (
              <button
                key={faq.q}
                onClick={() => sendFaq(faq)}
                className="w-full text-left text-xs text-gray-600 hover:text-primary bg-gray-50 hover:bg-primary/10 border border-gray-200 hover:border-primary/30 rounded-lg px-3 py-2 transition-colors"
              >
                {faq.q}
              </button>
            ))}
            <a
              href="https://wa.me/51923418300?text=Hola%20MiFibra%2C%20necesito%20hablar%20con%20un%20asesor"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-whatsapp hover:bg-green-600 text-white text-xs font-bold py-2 rounded-lg transition-colors"
            >
              Hablar con un asesor
            </a>
          </div>
        </div>
      )}
    </>
  )
}
