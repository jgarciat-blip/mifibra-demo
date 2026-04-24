'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { ZonaTipo } from '@/lib/zonas'
import { ScoringTipo, TipoVenta } from '@/lib/admisibilidad'

export interface WizardData {
  nombre: string
  telefono: string
  email: string
  ciudad: string
  direccion: string
  lat: number | null
  lng: number | null
  zona: ZonaTipo | null
  scoring: ScoringTipo | null
  tipoVenta: TipoVenta
  planId: string | null
  dni: string
  fechaNacimiento: string
  referencia: string
  piso: string
  horario: string
  metodoPago: string
  ordenId: string
}

const STORAGE_KEY = 'mifibra_wizard'
const STEP_KEY = 'mifibra_wizard_step'

const defaultData: WizardData = {
  nombre: '', telefono: '', email: '', ciudad: '',
  direccion: '', lat: null, lng: null,
  zona: null, scoring: null, tipoVenta: 'alta_nueva',
  planId: null, dni: '', fechaNacimiento: '',
  referencia: '', piso: '', horario: '', metodoPago: '', ordenId: '',
}

interface WizardContextType {
  step: number
  data: WizardData
  updateData: (partial: Partial<WizardData>) => void
  nextStep: () => void
  prevStep: () => void
  goToStep: (n: number) => void
  reset: () => void
}

const WizardContext = createContext<WizardContextType | null>(null)

export function WizardProvider({ children }: { children: ReactNode }) {
  const [step, setStep] = useState(1)
  const [data, setData] = useState<WizardData>(defaultData)

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    const parsed = saved ? JSON.parse(saved) : {}
    const params = new URLSearchParams(window.location.search)
    const planFromUrl = params.get('plan')
    setData(prev => ({
      ...prev,
      ...parsed,
      ...(planFromUrl ? { planId: planFromUrl } : {}),
    }))
    // Restore step — but not confirmation step (6)
    const savedStep = parseInt(localStorage.getItem(STEP_KEY) ?? '1', 10)
    if (savedStep > 1 && savedStep < 6) setStep(savedStep)
  }, [])

  const updateData = (partial: Partial<WizardData>) => {
    setData(prev => {
      const next = { ...prev, ...partial }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  const nextStep = () => setStep(s => { const n = Math.min(s + 1, 6); localStorage.setItem(STEP_KEY, String(n)); return n })
  const prevStep = () => setStep(s => { const n = Math.max(s - 1, 1); localStorage.setItem(STEP_KEY, String(n)); return n })
  const goToStep = (n: number) => { localStorage.setItem(STEP_KEY, String(n)); setStep(n) }
  const reset = () => {
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem(STEP_KEY)
    setData(defaultData)
    setStep(1)
  }

  return (
    <WizardContext.Provider value={{ step, data, updateData, nextStep, prevStep, goToStep, reset }}>
      {children}
    </WizardContext.Provider>
  )
}

export function useWizard() {
  const ctx = useContext(WizardContext)
  if (!ctx) throw new Error('useWizard must be used inside WizardProvider')
  return ctx
}
