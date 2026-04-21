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
    <div>
      <button onClick={prevStep} className="text-white/40 hover:text-white text-sm mb-6">← Volver</button>

      <h2 className="text-3xl font-black text-white mb-2">Datos del titular</h2>
      <p className="text-white/50 mb-8">Necesitamos estos datos para tu contrato de servicio.</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Pre-filled from step 1 */}
        <div className="bg-dark-2 border border-white/10 rounded-xl p-4">
          <p className="text-white/40 text-xs mb-1">Nombre completo</p>
          <p className="text-white font-semibold">{data.nombre}</p>
        </div>

        <div>
          <label className="block text-white/70 text-sm mb-1">DNI</label>
          <input
            type="text"
            value={form.dni}
            onChange={e => set('dni', e.target.value.replace(/\D/g, '').slice(0, 8))}
            placeholder="12345678"
            maxLength={8}
            className="w-full bg-dark-2 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-white/70 text-sm mb-1">Fecha de nacimiento</label>
          <input
            type="date"
            value={form.fechaNacimiento}
            onChange={e => set('fechaNacimiento', e.target.value)}
            className="w-full bg-dark-2 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:outline-none"
          />
        </div>

        {/* Pre-filled address */}
        <div className="bg-dark-2 border border-white/10 rounded-xl p-4">
          <p className="text-white/40 text-xs mb-1">Dirección de instalación</p>
          <p className="text-white font-semibold">{data.direccion || 'Dirección marcada en el mapa'}</p>
        </div>

        <div>
          <label className="block text-white/70 text-sm mb-1">Piso / Departamento (opcional)</label>
          <input
            type="text"
            value={form.piso}
            onChange={e => set('piso', e.target.value)}
            placeholder="Piso 3, Dpto 301"
            className="w-full bg-dark-2 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-white/70 text-sm mb-1">Referencia (opcional)</label>
          <input
            type="text"
            value={form.referencia}
            onChange={e => set('referencia', e.target.value)}
            placeholder="Frente al parque, casa amarilla..."
            className="w-full bg-dark-2 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-white/70 text-sm mb-1">Horario preferido de instalación</label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {HORARIOS.map(h => (
              <button
                key={h}
                type="button"
                onClick={() => set('horario', h)}
                className={`py-2 rounded-xl text-sm font-medium border transition-colors ${
                  form.horario === h
                    ? 'bg-primary border-primary text-white'
                    : 'bg-dark-2 border-white/10 text-white/60 hover:border-white/30'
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
          className="w-full bg-primary hover:bg-primary-dark disabled:bg-white/10 disabled:text-white/30 text-white font-bold py-4 rounded-xl transition-colors text-lg"
        >
          Ir al pago →
        </button>
      </form>
    </div>
  )
}
