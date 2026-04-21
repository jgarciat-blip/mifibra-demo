'use client'

const STEP_MESSAGES: Record<number, string> = {
  1: 'Hola MiFibra! Estoy en el proceso de contratación y tengo una pregunta sobre los planes.',
  2: 'Hola MiFibra! Estoy verificando mi cobertura y necesito ayuda.',
  3: 'Hola MiFibra! Tengo dudas sobre los planes disponibles en mi zona.',
  4: 'Hola MiFibra! Estoy completando mis datos y necesito ayuda.',
  5: 'Hola MiFibra! Tengo una consulta sobre el proceso de pago.',
  6: 'Hola MiFibra! Mi orden fue confirmada y quiero coordinar la instalación.',
}

export function WhatsAppButton({ step }: { step: number }) {
  const msg = encodeURIComponent(STEP_MESSAGES[step] ?? STEP_MESSAGES[1])
  return (
    <a
      href={`https://wa.me/51923418300?text=${msg}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-40 bg-whatsapp hover:bg-green-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 transition-colors text-2xl"
      aria-label="WhatsApp MiFibra"
    >
      📲
    </a>
  )
}
