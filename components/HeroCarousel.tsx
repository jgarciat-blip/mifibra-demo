'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'

const IMAGES = [
  { src: '/images/promo-lima.png', alt: 'MiFibra — Promo Lima' },
  { src: '/images/promo-2.png',    alt: 'MiFibra — Promo 2' },
]

const INTERVAL = 3500

interface Props {
  mobile?: boolean
}

export function HeroCarousel({ mobile = false }: Props) {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % IMAGES.length), INTERVAL)
    return () => clearInterval(t)
  }, [])

  const heightClass = mobile ? 'h-72' : 'h-[500px]'

  return (
    <div className={`relative w-full ${heightClass}`}>
      {IMAGES.map((img, i) => (
        <div
          key={img.src}
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: i === idx ? 1 : 0 }}
        >
          <Image
            src={img.src}
            alt={img.alt}
            fill
            className="object-contain object-center drop-shadow-2xl"
            priority={i === 0}
            sizes={mobile ? '100vw' : '50vw'}
          />
        </div>
      ))}
    </div>
  )
}
