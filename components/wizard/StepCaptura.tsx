'use client'
import { useState, useEffect } from 'react'
import { useWizard } from './WizardContext'
import { CIUDADES } from '@/lib/zonas'

export function StepCaptura() {
  const { data, updateData, nextStep } = useWizard()
  const [form, setForm] = useState({
    nombre: data.nombre,
    telefono: data.telefono,
    email: data.email,
    ciudad: data.ciudad,
  })
  const [hasSaved, setHasSaved] = useState(false)

  useEffect(() => {
    if (data.nombre) setHasSaved(true)
  }, [data.nombre])

  const handleChange = (field: string, value: string) => {
    const next = { ...form, [field]: value }
    setForm(next)
    updateData({ [field]: value })
  }

  const valid =
    form.nombre.trim().length >= 2 &&
    /^\d{9}$/.test(form.telefono) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) &&
    form.ciudad !== ''

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (valid) nextStep()
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 md:p-8">
      {hasSaved && (
        <div className="mb-6 bg-primary/10 border border-primary/30 rounded-xl p-4 text-primary text-sm font-medium">
          Continuemos donde lo dejaste, {data.nombre.split(' ')[0]}.
        </div>
      )}

      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">¿Dónde vives?</h2>
      <p className="text-gray-500 text-sm sm:text-base mb-6 sm:mb-8">
        Solo tomará 2 minutos — te mostramos exactamente qué hay disponible en tu zona.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1">Nombre completo</label>
          <input
            type="text"
            value={form.nombre}
            onChange={e => handleChange('nombre', e.target.value)}
            placeholder="Juan García"
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1">Teléfono celular</label>
          <div className="flex">
            <span className="bg-gray-50 border border-r-0 border-gray-200 rounded-l-xl px-3 py-3 text-gray-500 text-sm font-bold flex items-center">+51</span>
            <input
              type="tel"
              value={form.telefono}
              onChange={e => handleChange('telefono', e.target.value.replace(/\D/g, '').slice(0, 9))}
              placeholder="987 654 321"
              className="flex-1 bg-white border border-gray-200 rounded-r-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1">Correo electrónico</label>
          <input
            type="email"
            value={form.email}
            onChange={e => handleChange('email', e.target.value)}
            placeholder="juan@email.com"
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1">Ciudad</label>
          <select
            value={form.ciudad}
            onChange={e => handleChange('ciudad', e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors appearance-none"
          >
            <option value="">Selecciona tu ciudad...</option>
            {CIUDADES.map(c => (
              <option key={c.id} value={c.id}>{c.nombre}</option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={!valid}
          className="w-full bg-primary hover:bg-primary-dark disabled:bg-gray-100 disabled:text-gray-400 text-white font-bold py-3 sm:py-4 rounded-xl transition-colors text-base sm:text-lg"
        >
          Ver mi cobertura →
        </button>
      </form>
    </div>
  )
}
