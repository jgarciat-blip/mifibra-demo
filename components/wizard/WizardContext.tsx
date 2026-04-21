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
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setData(prev => ({ ...prev, ...parsed }))
      } catch {}
    }
  }, [])

  const updateData = (partial: Partial<WizardData>) => {
    setData(prev => {
      const next = { ...prev, ...partial }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  const nextStep = () => setStep(s => Math.min(s + 1, 6))
  const prevStep = () => setStep(s => Math.max(s - 1, 1))
  const goToStep = (n: number) => setStep(n)
  const reset = () => {
    localStorage.removeItem(STORAGE_KEY)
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
