'use client'
import Image from 'next/image'
import Link from 'next/link'
import { WizardProvider, useWizard } from '@/components/wizard/WizardContext'
import { WizardProgress } from '@/components/wizard/WizardProgress'
import { StepCaptura } from '@/components/wizard/StepCaptura'
import { StepCobertura } from '@/components/wizard/StepCobertura'
import { StepOferta } from '@/components/wizard/StepOferta'
import { StepDatos } from '@/components/wizard/StepDatos'
import { StepPago } from '@/components/wizard/StepPago'
import { StepConfirmacion } from '@/components/wizard/StepConfirmacion'
import { InactividadModal } from '@/components/InactividadModal'
import { ChatWidget } from '@/components/ChatWidget'
import { WhatsAppButton } from '@/components/WhatsAppButton'

function WizardContent() {
  const { step } = useWizard()
  return (
    <div className="min-h-screen bg-dark flex flex-col">
      {/* Header */}
      <header className="bg-dark/90 backdrop-blur border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <Image src="/images/logo-mifibra.png" alt="MiFibra" width={120} height={36} className="object-contain" />
          </Link>
          <span className="text-white/40 text-sm">📞 0 800 74 007</span>
        </div>
      </header>

      {/* Progress */}
      {step < 6 && (
        <div className="mt-4">
          <WizardProgress />
        </div>
      )}

      {/* Step content */}
      <div className="flex-1 flex flex-col items-center px-4 py-8">
        <div className="w-full max-w-2xl">
          {step === 1 && <StepCaptura />}
          {step === 2 && <StepCobertura />}
          {step === 3 && <StepOferta />}
          {step === 4 && <StepDatos />}
          {step === 5 && <StepPago />}
          {step === 6 && <StepConfirmacion />}
        </div>
      </div>

      {/* Recovery + chat */}
      <InactividadModal />
      <ChatWidget />
      <WhatsAppButton step={step} />
    </div>
  )
}

export default function ContratarPage() {
  return (
    <WizardProvider>
      <WizardContent />
    </WizardProvider>
  )
}
