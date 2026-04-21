// components/wizard/StepConfirmacion.tsx
'use client'
import { useWizard } from './WizardContext'
import { PLANES } from '@/lib/planes'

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

export function StepConfirmacion() {
  const { data, reset } = useWizard()
  const plan = PLANES.find(p => p.id === data.planId)
  const fechaInstalacion = addBusinessDays(3)

  const waMsg = encodeURIComponent(
    `Hola MiFibra! Mi número de orden es ${data.ordenId}. ¿Pueden confirmarme los detalles de instalación?`
  )

  return (
    <div className="text-center">
      <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6 text-5xl">
        ✅
      </div>

      <h2 className="text-4xl font-black text-white mb-2">¡Todo listo!</h2>
      <p className="text-white/50 mb-8">Tu orden ha sido registrada con éxito.</p>

      <div className="bg-dark-2 border border-white/10 rounded-2xl p-6 text-left mb-6 space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <span className="text-white/50 text-sm">Nº de orden</span>
          <span className="text-primary font-mono font-bold text-lg">{data.ordenId}</span>
        </div>
        {plan && (
          <div className="flex items-center justify-between">
            <span className="text-white/50 text-sm">Plan contratado</span>
            <span className="text-white font-semibold">
              {plan.velocidad >= 1000 ? `${plan.velocidad / 1000} Gbps` : `${plan.velocidad} Mbps`}
              {' '}· S/{plan.precioPromo.toFixed(2)}/mes
            </span>
          </div>
        )}
        <div className="flex items-center justify-between">
          <span className="text-white/50 text-sm">Titular</span>
          <span className="text-white font-semibold">{data.nombre}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-white/50 text-sm">Fecha de instalación</span>
          <span className="text-white font-semibold capitalize">{fechaInstalacion}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-white/50 text-sm">Horario</span>
          <span className="text-white font-semibold">{data.horario}</span>
        </div>
      </div>

      <p className="text-white/40 text-sm mb-6">
        Te enviamos un correo de confirmación a <span className="text-white">{data.email}</span>
      </p>

      <a
        href={`https://wa.me/51923418300?text=${waMsg}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-3 w-full bg-whatsapp hover:bg-green-600 text-white font-bold py-4 rounded-xl transition-colors mb-4"
      >
        <span>📲</span> Confirmar por WhatsApp
      </a>

      <button
        onClick={reset}
        className="text-white/40 hover:text-white text-sm"
      >
        Volver al inicio
      </button>
    </div>
  )
}
