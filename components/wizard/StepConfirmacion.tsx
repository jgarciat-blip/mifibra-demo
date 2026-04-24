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
      <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-5xl">
        ✅
      </div>

      <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-2">¡Todo listo!</h2>
      <p className="text-gray-500 mb-8">Tu orden ha sido registrada con éxito.</p>

      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 text-left mb-6 space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <span className="text-gray-500 text-sm">Nº de orden</span>
          <span className="text-primary font-mono font-bold text-lg">{data.ordenId}</span>
        </div>
        {plan && (
          <div className="flex items-center justify-between">
            <span className="text-gray-500 text-sm">Plan contratado</span>
            <span className="text-gray-900 font-semibold">
              {plan.velocidad >= 1000 ? `${plan.velocidad / 1000} Gbps` : `${plan.velocidad} Mbps`}
              {' '}· S/{plan.precioPromo.toFixed(2)}/mes
            </span>
          </div>
        )}
        <div className="flex items-center justify-between">
          <span className="text-gray-500 text-sm">Titular</span>
          <span className="text-gray-900 font-semibold">{data.nombre}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-500 text-sm">Fecha de instalación</span>
          <span className="text-gray-900 font-semibold capitalize">{fechaInstalacion}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-500 text-sm">Horario</span>
          <span className="text-gray-900 font-semibold">{data.horario}</span>
        </div>
      </div>

      <p className="text-gray-400 text-sm mb-6">
        Te enviamos un correo de confirmación a <span className="text-gray-700 font-medium">{data.email}</span>
      </p>

      <a
        href={`https://wa.me/51923418300?text=${waMsg}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-3 w-full bg-whatsapp hover:bg-green-600 text-white font-bold py-4 rounded-xl transition-colors mb-4"
      >
        Confirmar por WhatsApp
      </a>

      <button
        onClick={reset}
        className="text-gray-400 hover:text-gray-700 text-sm"
      >
        Volver al inicio
      </button>
    </div>
  )
}
