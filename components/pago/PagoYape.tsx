'use client'
import { useState, useEffect } from 'react'

interface Props {
  monto: number
  onApproved: () => void
}

export function PagoYape({ monto, onApproved }: Props) {
  const [segundos, setSegundos] = useState(180)
  const [aprobando, setAprobando] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setSegundos(s => {
        if (s <= 1) {
          clearInterval(interval)
          setAprobando(true)
          setTimeout(onApproved, 1500)
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [onApproved])

  const min = Math.floor(segundos / 60).toString().padStart(2, '0')
  const sec = (segundos % 60).toString().padStart(2, '0')

  return (
    <div className="text-center">
      <div className="inline-block bg-[#6C1D8A] rounded-2xl p-6 mb-4">
        <div className="w-48 h-48 bg-white rounded-xl grid grid-cols-7 gap-0.5 p-2">
          {Array.from({ length: 49 }).map((_, i) => (
            <div
              key={i}
              className={`rounded-sm ${
                [0,1,2,3,4,5,6,7,13,14,20,21,27,28,34,35,41,42,43,44,45,46,48,10,15,22,36,39].includes(i)
                  ? 'bg-[#6C1D8A]'
                  : 'bg-transparent'
              }`}
            />
          ))}
        </div>
      </div>
      <p className="text-white font-bold text-xl mb-1">S/{monto.toFixed(2)}</p>
      <p className="text-white/50 text-sm mb-4">Escanea con tu app Yape</p>
      {aprobando ? (
        <div className="bg-accent/20 border border-accent/40 rounded-xl p-4 text-accent font-bold animate-pulse">
          ✅ Pago confirmado — redirigiendo...
        </div>
      ) : (
        <div className="bg-dark-2 border border-white/10 rounded-xl p-3">
          <p className="text-white/40 text-xs mb-1">El QR expira en</p>
          <p className="text-primary font-mono text-2xl font-bold">{min}:{sec}</p>
        </div>
      )}
    </div>
  )
}
