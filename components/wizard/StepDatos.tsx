'use client'
import { useState } from 'react'
import { useWizard } from './WizardContext'

const HORARIOS = [
  '08:00 - 10:00',
  '10:00 - 12:00',
  '12:00 - 14:00',
  '14:00 - 16:00',
  '16:00 - 18:00',
]

export function StepDatos() {
  const { data, updateData, nextStep, prevStep } = useWizard()
  const [form, setForm] = useState({
    dni: data.dni,
    fechaNacimiento: data.fechaNacimiento,
    referencia: data.referencia,
    piso: data.piso,
    horario: data.horario || HORARIOS[0],
  })

  const set = (field: string, value: string) =>
    setForm(prev => ({ ...prev, [field]: value }))

  const valid =
    /^\d{8}$/.test(form.dni) &&
    form.fechaNacimiento !== '' &&
    form.horario !== ''

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!valid) return
    updateData(form)
    nextStep()
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 md:p-8">
      <button onClick={prevStep} className="text-gray-400 hover:text-gray-700 text-sm mb-4 sm:mb-6">← Volver</button>

      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">Datos del titular</h2>
      <p className="text-gray-500 text-sm sm:text-base mb-6 sm:mb-8">Necesitamos estos datos para tu contrato de servicio.</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Pre-filled from step 1 */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
          <p className="text-gray-400 text-xs mb-1">Nombre completo</p>
          <p className="text-gray-900 font-semibold">{data.nombre}</p>
        </div>

        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1">DNI</label>
          <input
            type="text"
            value={form.dni}
            onChange={e => set('dni', e.target.value.replace(/\D/g, '').slice(0, 8))}
            placeholder="12345678"
            maxLength={8}
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1">Fecha de nacimiento</label>
          <input
            type="date"
            value={form.fechaNacimiento}
            onChange={e => set('fechaNacimiento', e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
          />
        </div>

        {/* Pre-filled address */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
          <p className="text-gray-400 text-xs mb-1">Dirección de instalación</p>
          <p className="text-gray-900 font-semibold">{data.direccion || 'Dirección marcada en el mapa'}</p>
        </div>

        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1">Piso / Departamento (opcional)</label>
          <input
            type="text"
            value={form.piso}
            onChange={e => set('piso', e.target.value)}
            placeholder="Piso 3, Dpto 301"
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1">Referencia (opcional)</label>
          <input
            type="text"
            value={form.referencia}
            onChange={e => set('referencia', e.target.value)}
            placeholder="Frente al parque, casa amarilla..."
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1">Horario preferido de instalación</label>
          <div className="grid grid-cols-2 gap-1.5 sm:gap-2 sm:grid-cols-3">
            {HORARIOS.map(h => (
              <button
                key={h}
                type="button"
                onClick={() => set('horario', h)}
                className={`py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors ${
                  form.horario === h
                    ? 'bg-primary border-primary text-white'
                    : 'bg-white border-gray-200 text-gray-600 hover:border-gray-400'
                }`}
              >
                {h}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={!valid}
          className="w-full bg-primary hover:bg-primary-dark disabled:bg-gray-100 disabled:text-gray-400 text-white font-bold py-3 sm:py-4 rounded-xl transition-colors text-base sm:text-lg"
        >
          Ir al pago →
        </button>
      </form>
    </div>
  )
}
