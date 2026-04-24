'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export function HeaderScrolling() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-md' : 'bg-primary'
    }`}>
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <Image
            src="/images/logo-transparent.png"
            alt="MiFibra"
            width={130}
            height={44}
            className={`object-contain transition-all duration-300 ${scrolled ? '' : 'brightness-0 invert'}`}
          />
        </Link>
        <div className="flex items-center gap-5">
          <span className={`font-black text-sm sm:text-xl whitespace-nowrap transition-colors duration-300 tracking-wide ${scrolled ? 'text-gray-800' : 'text-white'}`}>
            0 800 74 007
          </span>
          <Link
            href="/contratar"
            className={`font-bold px-5 py-2.5 rounded-full text-sm transition-all duration-300 ${
              scrolled
                ? 'bg-primary hover:bg-primary-dark text-white'
                : 'bg-white hover:bg-gray-100 text-primary'
            }`}
          >
            Contratar ahora
          </Link>
        </div>
      </div>
    </header>
  )
}
