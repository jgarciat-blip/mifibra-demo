import Link from 'next/link'
import { FooterResetLogo } from './FooterResetLogo'

export function Footer() {
  return (
    <footer className="bg-black py-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-3">
            <FooterResetLogo />
            <p className="text-white/40 text-sm">© {new Date().getFullYear()} MiFibra. Todos los derechos reservados.</p>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-sm">
            <Link
              href="https://www.mifibra.pe/politica-de-proteccion-de-datos-personales"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-white transition-colors"
            >
              Política de protección de datos personales
            </Link>
            <Link
              href="https://www.mifibra.pe/terminos-y-condiciones"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-white transition-colors"
            >
              Términos y condiciones
            </Link>
            <a
              href="https://wa.me/51923418300"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-white transition-colors"
            >
              0 800 74 007
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
