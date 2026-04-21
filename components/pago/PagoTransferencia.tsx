'use client'
import { useState } from 'react'

interface Props {
  banco: 'bcp' | 'interbank'
  monto: number
  onApproved: () => void
}

const DATOS_BANCO = {
  bcp: {
    nombre: 'BCP',
    cuenta: '191-98765432-0-01',
    cci: '002-191-009876543201-14',
    titular: 'QINAYA TELECOMUNICACIONES SAC',
  },
  interbank: {
    nombre: 'Interbank',
    cuenta: '200-3087654321',
    cci: '003-200-003087654321-31',
    titular: 'QINAYA TELECOMUNICACIONES SAC',
  },
}

export function PagoTransferencia({ banco, monto, onApproved }: Props) {
  const [confirmando, setConfirmando] = useState(false)
  const [aprobado, setAprobado] = useState(false)
  const info = DATOS_BANCO[banco]

  const handleConfirmar = () => {
    setConfirmando(true)
    setTimeout(() => {
      setAprobado(true)
      setTimeout(onApproved, 1500)
    }, 2000)
  }

  if (aprobado) {
    return (
      <div className="bg-accent/20 border border-accent/40 rounded-xl p-6 text-center text-accent font-bold text-lg animate-pulse">
        ✅ Pago verificado — redirigiendo...
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="bg-dark-2 border border-white/10 rounded-xl p-5 space-y-3">
        <p className="text-white/40 text-xs uppercase tracking-widest">Datos de transferencia {info.nombre}</p>
        <div>
          <p className="text-white/50 text-xs">Monto</p>
          <p className="text-white font-bold text-xl">S/{monto.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-white/50 text-xs">Titular</p>
          <p className="text-white font-semibold text-sm">{info.titular}</p>
        </div>
        <div>
          <p className="text-white/50 text-xs">Número de cuenta</p>
          <p className="text-white font-mono">{info.cuenta}</p>
        </div>
        <div>
          <p className="text-white/50 text-xs">CCI</p>
          <p className="text-white font-mono">{info.cci}</p>
        </div>
      </div>
      <p className="text-white/40 text-sm text-center">
        Una vez realizada la transferencia, presiona el botón para continuar.
      </p>
      <button
        onClick={handleConfirmar}
        disabled={confirmando}
        className="w-full bg-primary hover:bg-primary-dark disabled:bg-white/10 disabled:text-white/30 text-white font-bold py-4 rounded-xl transition-colors"
      >
        {confirmando ? 'Verificando pago...' : 'Ya realicé la transferencia'}
      </button>
    </div>
  )
}
