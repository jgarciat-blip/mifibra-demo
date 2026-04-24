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
import { WizardSidebar } from '@/components/wizard/WizardSidebar'

function WizardContent() {
  const { step } = useWizard()
  const isConfirmacion = step === 6

  return (
    <div className="min-h-screen bg-primary flex flex-col">
      {/* Header */}
      <header className="bg-dark border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <Image
              src="/images/logo-transparent.png"
              alt="MiFibra"
              width={120}
              height={40}
              className="object-contain"
            />
          </Link>
          <div className="flex items-center gap-6">
            <span className="text-white/60 text-sm hidden sm:block font-medium">Proceso seguro</span>
            <span className="text-white font-black text-xl hidden sm:block tracking-wide">0 800 74 007</span>
          </div>
        </div>
      </header>

      {/* Progress */}
      {!isConfirmacion && (
        <div className="bg-primary pb-2">
          <WizardProgress />
        </div>
      )}

      {/* Content area */}
      <div className="flex-1 bg-gray-50 rounded-t-3xl">
        {isConfirmacion ? (
          <div className="max-w-2xl mx-auto px-4 py-6 sm:py-10">
            <StepConfirmacion />
          </div>
        ) : (
          <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
              {/* Main form */}
              <div className="lg:col-span-2">
                {step === 1 && <StepCaptura />}
                {step === 2 && <StepCobertura />}
                {step === 3 && <StepOferta />}
                {step === 4 && <StepDatos />}
                {step === 5 && <StepPago />}
              </div>

              {/* Sticky sidebar */}
              <div className="hidden lg:block">
                <WizardSidebar />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Recovery + chat */}
      <InactividadModal />
      <ChatWidget />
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
