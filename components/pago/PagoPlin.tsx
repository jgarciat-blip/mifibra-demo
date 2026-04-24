'use client'
import { useState, useEffect } from 'react'

interface Props {
  monto: number
  onApproved: () => void
}

export function PagoPlin({ monto, onApproved }: Props) {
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
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="bg-[#00A9E0] px-6 py-4 flex items-center justify-between">
        <span className="text-white font-bold text-lg">Plin</span>
        <span className="text-white/80 text-sm">S/{monto.toFixed(2)}</span>
      </div>
      <div className="p-6 text-center">
        <div className="inline-block bg-[#00A9E0] rounded-2xl p-5 mb-4">
          <div className="w-44 h-44 bg-white rounded-xl grid grid-cols-7 gap-0.5 p-2">
            {Array.from({ length: 49 }).map((_, i) => (
              <div
                key={i}
                className={`rounded-sm ${
                  [0,2,4,6,8,12,14,16,18,20,24,28,30,32,36,40,42,44,46,48,7,21,35].includes(i)
                    ? 'bg-[#00A9E0]'
                    : 'bg-transparent'
                }`}
              />
            ))}
          </div>
        </div>
        <p className="text-gray-500 text-sm mb-4">Escanea con tu app Plin · <strong className="text-gray-900">S/{monto.toFixed(2)}</strong></p>
        {aprobando ? (
          <div className="bg-primary/10 border border-primary/30 rounded-xl p-4 text-primary font-bold">
            ✅ Pago confirmado — redirigiendo...
          </div>
        ) : (
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-3">
            <p className="text-gray-400 text-xs mb-1">El QR expira en</p>
            <p className="text-[#00A9E0] font-mono text-2xl font-bold">{min}:{sec}</p>
          </div>
        )}
      </div>
    </div>
  )
}
