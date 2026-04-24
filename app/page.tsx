import Link from 'next/link'
import Image from 'next/image'
import { Footer } from '@/components/Footer'
import { HeaderScrolling } from '@/components/HeaderScrolling'
import { PlanTabs } from '@/components/PlanTabs'
import { LastProductWidget } from '@/components/LastProductWidget'
import { HeroCarousel } from '@/components/HeroCarousel'

function IconFibra() {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-16">
      <rect x="22" y="8" width="10" height="44" rx="3"/>
      <rect x="48" y="8" width="10" height="44" rx="3"/>
      <circle cx="27" cy="60" r="5"/>
      <circle cx="53" cy="60" r="5"/>
      <path d="M32 28 L48 28"/><path d="M32 40 L48 40"/>
    </svg>
  )
}
function IconVelocidad() {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-16">
      <path d="M10 50 A30 30 0 0 1 70 50"/>
      <path d="M40 50 L55 28"/>
      <circle cx="40" cy="50" r="4" fill="white"/>
      <path d="M16 56 L20 52"/><path d="M64 56 L60 52"/>
      <path d="M40 20 L40 16"/><path d="M26 24 L23 21"/><path d="M54 24 L57 21"/>
    </svg>
  )
}
function IconEstabilidad() {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-16">
      <rect x="12" y="18" width="56" height="38" rx="4"/>
      <path d="M28 56 L24 68"/><path d="M52 56 L56 68"/><path d="M20 68 L60 68"/>
      <path d="M32 36 Q36 28 40 36 Q44 44 48 36"/>
      <path d="M24 36 L28 36"/><path d="M52 36 L56 36"/>
    </svg>
  )
}
function IconConectividad() {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-16">
      <circle cx="40" cy="40" r="28"/>
      <path d="M12 40 Q26 28 40 40 Q54 52 68 40"/>
      <path d="M12 40 Q26 52 40 40 Q54 28 68 40"/>
      <path d="M40 12 L40 68"/>
      <path d="M22 22 Q40 32 58 22"/><path d="M22 58 Q40 48 58 58"/>
    </svg>
  )
}

const BENEFITS = [
  { icon: <IconFibra />, title: '100% Fibra óptica', desc: 'Experimenta una conexión sin límites con el verdadero internet fibra óptica.' },
  { icon: <IconVelocidad />, title: '+velocidad', desc: 'Somos el internet más rápido del Perú. Hasta 5000 Mbps de velocidad.' },
  { icon: <IconEstabilidad />, title: '+estabilidad', desc: 'Descarga, transmite y juega con el internet más estable de Latinoamérica.' },
  { icon: <IconConectividad />, title: '+conectividad', desc: 'Conéctate en más dispositivos sin perder calidad ni velocidad.' },
]

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <HeaderScrolling />

      {/* Hero — full pink */}
      <section className="bg-primary pt-16 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
          <div className="pt-14 pb-6 z-10">
            <h1 className="text-4xl sm:text-5xl md:text-[4.5rem] font-black text-white mb-4 leading-[1.05]">
              <span className="whitespace-nowrap">Mereces lo mejor.</span><br/>
              <span className="text-white/90">Cámbiate.</span>
            </h1>
            <p className="text-white/85 text-base sm:text-lg md:text-xl mb-6 sm:mb-8 font-medium leading-relaxed">
              Internet fibra óptica 100% simétrico,<br/>
              estable y sin cortes. El más rápido del Perú.
            </p>
            <Link
              href="/contratar"
              className="inline-block bg-white hover:bg-gray-100 text-primary font-black text-xl px-12 py-5 rounded-full transition-all shadow-2xl hover:scale-105"
            >
              Personaliza tu oferta →
            </Link>
            <div className="flex flex-wrap gap-5 mt-8">
              {['Sin permanencia', 'Instalación gratis', '4 meses de promo'].map(t => (
                <span key={t} className="flex items-center gap-1.5 text-white/85 text-sm font-medium">
                  <span className="text-white font-bold">✓</span> {t}
                </span>
              ))}
            </div>
          </div>

          {/* Hero carousel — desktop */}
          <div className="hidden lg:flex items-center justify-end pt-6 w-full">
            <HeroCarousel />
          </div>
          {/* Hero carousel — mobile */}
          <div className="flex lg:hidden justify-center pb-6 w-full">
            <HeroCarousel mobile />
          </div>
        </div>
      </section>

      {/* Plan tabs — immediately below hero */}
      <PlanTabs />

      {/* Benefits — mifibra.pe style */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-black text-gray-900 text-center mb-12">
            Beneficios de nuestro Internet Fibra Óptica
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 border border-gray-100 rounded-2xl overflow-hidden">
            {BENEFITS.map((b, i) => (
              <div key={b.title} className={`bg-primary flex flex-col items-center text-center p-8 ${
                i < BENEFITS.length - 1 ? 'border-r border-white/20' : ''
              }`}>
                <div className="mb-4 opacity-90">{b.icon}</div>
                <h3 className="text-xl font-black text-white mb-2">{b.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ookla */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-10 justify-center">
          <Image
            src="/images/ookla-awards.png"
            alt="Ookla Speedtest Awards 2025"
            width={520}
            height={400}
            className="object-contain max-h-72 w-auto"
          />
          <div className="text-center md:text-left">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Reconocimiento internacional</p>
            <h2 className="text-4xl font-black text-gray-900 mb-3">
              Ganadores de 4 premios<br/>Ookla Speedtest Awards™
            </h2>
            <p className="text-gray-500 text-lg mb-6">
              Velocidad de descarga promedio: <strong className="text-gray-900">430 Mbps</strong>
            </p>
            <div className="space-y-2 max-w-xs">
              {[
                { label: 'MiFibra', val: 430, pct: 100, color: 'bg-primary' },
                { label: 'Movistar', val: 287, pct: 67, color: 'bg-gray-400' },
                { label: 'Win', val: 280, pct: 65, color: 'bg-gray-400' },
                { label: 'Claro', val: 276, pct: 64, color: 'bg-gray-400' },
              ].map(r => (
                <div key={r.label} className="flex items-center gap-3">
                  <span className="text-sm text-gray-600 w-16">{r.label}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-6 overflow-hidden">
                    <div className={`${r.color} h-full rounded-full flex items-center justify-end pr-2`} style={{ width: `${r.pct}%` }}>
                      <span className="text-white text-xs font-bold">{r.val}</span>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">Mbps</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <LastProductWidget />
    </main>
  )
}
