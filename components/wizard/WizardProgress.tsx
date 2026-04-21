'use client'
import { useWizard } from './WizardContext'

const STEPS = [
  'Tus datos',
  'Cobertura',
  'Tu oferta',
  'Titular',
  'Pago',
  'Confirmación',
]

export function WizardProgress() {
  const { step } = useWizard()
  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-6">
      <div className="relative flex items-center justify-between mb-2">
        <div className="absolute left-0 right-0 h-1 bg-white/10 rounded-full" />
        <div
          className="absolute left-0 h-1 bg-primary rounded-full transition-all duration-500"
          style={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }}
        />
        {STEPS.map((label, i) => {
          const n = i + 1
          const done = n < step
          const active = n === step
          return (
            <div key={n} className="relative flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold z-10 transition-colors ${
                done ? 'bg-primary text-white' :
                active ? 'bg-primary text-white ring-4 ring-primary/30' :
                'bg-dark-2 border border-white/20 text-white/40'
              }`}>
                {done ? '✓' : n}
              </div>
              <span className={`absolute top-10 text-xs whitespace-nowrap ${
                active ? 'text-primary font-semibold' : 'text-white/40'
              }`}>
                {label}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
