'use client'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

export function FooterResetLogo() {
  const router = useRouter()

  const handleReset = () => {
    localStorage.removeItem('mifibra_wizard')
    localStorage.removeItem('mifibra_wizard_step')
    localStorage.removeItem('mifibra_callback')
    router.push('/')
  }

  return (
    <button onClick={handleReset} className="focus:outline-none" aria-label="Volver al inicio">
      <Image
        src="/images/logo-transparent.png"
        alt="MiFibra"
        width={130}
        height={44}
        className="object-contain brightness-0 invert"
      />
    </button>
  )
}
