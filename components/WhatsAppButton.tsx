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
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
        <path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.821.487 3.53 1.338 5.003L2.005 22l5.137-1.347A9.96 9.96 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.671 0-3.232-.44-4.579-1.208l-.328-.195-3.048.799.817-2.98-.214-.345A7.956 7.956 0 014 12c0-4.418 3.582-8 8-8s8 3.582 8 8-3.582 8-8 8z"/>
      </svg>
    </a>
  )
}
