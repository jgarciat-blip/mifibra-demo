import Link from 'next/link'
import Image from 'next/image'
import { PLANES } from '@/lib/planes'

function PlanCardRef({ plan }: { plan: typeof PLANES[0] }) {
  return (
    <div className={`relative rounded-2xl p-6 border ${
      plan.destacado
        ? 'border-primary bg-primary/10'
        : 'border-white/10 bg-dark-2'
    }`}>
      {plan.destacado && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
          MÁS POPULAR
        </span>
      )}
      <div className="text-4xl font-black text-white mb-1">
        {plan.velocidad >= 1000
          ? `${plan.velocidad / 1000} Gbps`
          : `${plan.velocidad} Mbps`}
      </div>
      <p className="text-white/60 text-sm mb-4">{plan.descripcion}</p>
      <div className="mb-1">
        <span className="text-3xl font-bold text-primary">S/{plan.precioPromo.toFixed(2)}</span>
        <span className="text-white/50 text-sm">/mes</span>
      </div>
      <p className="text-white/40 text-xs mb-1">
        Primeros 4 meses · luego S/{plan.precioNormal.toFixed(2)}/mes
      </p>
      <p className="text-accent text-xs font-semibold">Instalación incluida</p>
    </div>
  )
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-dark">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-dark/90 backdrop-blur border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Image
            src="/images/logo-mifibra.png"
            alt="MiFibra"
            width={140}
            height={40}
            className="object-contain"
          />
          <Link
            href="/contratar"
            className="bg-primary hover:bg-primary-dark text-white font-bold px-5 py-2 rounded-full text-sm transition-colors"
          >
            Contratar ahora
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 text-center">
        <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/30 rounded-full px-4 py-2 mb-6">
          <span className="text-accent text-sm font-semibold">🏆 Ookla Speedtest Awards 2025</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-white mb-4 leading-tight">
          Internet de fibra<br/>
          <span className="text-primary">más rápido de Perú</span>
        </h1>
        <p className="text-white/60 text-xl mb-4 max-w-2xl mx-auto">
          Simétrico, estable, sin cortes. Disponible en Lima, Trujillo, Chiclayo, Piura y Lambayeque.
        </p>
        <p className="text-white/40 text-sm mb-10">
          4 meses de promoción · sin permanencia · instalación gratis
        </p>
        <Link
          href="/contratar"
          className="inline-block bg-primary hover:bg-primary-dark text-white font-black text-lg px-10 py-4 rounded-full transition-colors shadow-lg shadow-primary/30"
        >
          Ver mi oferta personalizada →
        </Link>
      </section>

      {/* Plan reference cards */}
      <section className="max-w-6xl mx-auto px-4 pb-24">
        <p className="text-center text-white/40 text-sm mb-8 uppercase tracking-widest">
          Planes disponibles — tu oferta exacta depende de tu dirección
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PLANES.map(plan => (
            <PlanCardRef key={plan.id} plan={plan} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/contratar"
            className="inline-block bg-primary hover:bg-primary-dark text-white font-bold px-8 py-3 rounded-full transition-colors"
          >
            Ver mi oferta personalizada →
          </Link>
        </div>
      </section>
    </main>
  )
}
