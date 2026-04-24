'use client'
import { useWizard } from './WizardContext'

const STEPS = ['Tus datos', 'Cobertura', 'Tu oferta', 'Titular', 'Pago']

export function WizardProgress() {
  const { step } = useWizard()
  const displayStep = Math.min(step, STEPS.length)

  return (
    <div className="w-full max-w-3xl mx-auto px-4 pt-5 pb-4 sm:pb-10">
      <div className="relative flex items-center justify-between">
        <div className="absolute left-0 right-0 h-0.5 bg-white/30 rounded-full" />
        <div
          className="absolute left-0 h-0.5 bg-white rounded-full transition-all duration-500"
          style={{ width: `${((displayStep - 1) / (STEPS.length - 1)) * 100}%` }}
        />
        {STEPS.map((label, i) => {
          const n = i + 1
          const done = n < step
          const active = n === step
          return (
            <div key={n} className="relative flex flex-col items-center">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold z-10 transition-all ${
                done
                  ? 'bg-white text-primary'
                  : active
                  ? 'bg-white text-primary ring-4 ring-white/30 shadow-lg'
                  : 'bg-white/20 border-2 border-white/40 text-white/60'
              }`}>
                {done ? '✓' : n}
              </div>
              <span className={`hidden sm:block absolute top-11 text-xs whitespace-nowrap font-medium ${
                active ? 'text-white' : done ? 'text-white/80' : 'text-white/50'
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
