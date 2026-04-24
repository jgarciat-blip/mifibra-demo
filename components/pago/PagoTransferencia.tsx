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
    color: 'bg-blue-600',
    cuenta: '191-98765432-0-01',
    cci: '002-191-009876543201-14',
    titular: 'QINAYA TELECOMUNICACIONES SAC',
  },
  interbank: {
    nombre: 'Interbank',
    color: 'bg-amber-500',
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
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 text-center">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">✅</div>
        <p className="text-gray-900 font-bold text-lg">Pago verificado</p>
        <p className="text-gray-400 text-sm mt-1">Redirigiendo a tu confirmación...</p>
      </div>
    )
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
      <div className={`${info.color} px-6 py-4 flex items-center justify-between`}>
        <span className="text-white font-bold text-lg">{info.nombre}</span>
        <span className="text-white/80 text-sm font-mono">S/{monto.toFixed(2)}</span>
      </div>
      <div className="p-6 space-y-4">
        <p className="text-gray-500 text-xs uppercase tracking-wider font-medium">Datos para la transferencia</p>

        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-3">
          <div className="flex justify-between items-start">
            <span className="text-gray-400 text-xs">Monto a transferir</span>
            <span className="text-gray-900 font-bold text-lg">S/{monto.toFixed(2)}</span>
          </div>
          <div className="border-t border-gray-200" />
          <div className="flex justify-between items-start">
            <span className="text-gray-400 text-xs">Titular</span>
            <span className="text-gray-700 font-medium text-sm text-right max-w-[200px]">{info.titular}</span>
          </div>
          <div className="flex justify-between items-start">
            <span className="text-gray-400 text-xs">N° de cuenta</span>
            <span className="text-gray-900 font-mono text-sm">{info.cuenta}</span>
          </div>
          <div className="flex justify-between items-start">
            <span className="text-gray-400 text-xs">CCI</span>
            <span className="text-gray-900 font-mono text-sm">{info.cci}</span>
          </div>
        </div>

        <p className="text-gray-400 text-sm text-center">
          Una vez realizada la transferencia, presiona el botón para continuar.
        </p>

        <button
          onClick={handleConfirmar}
          disabled={confirmando}
          className="w-full bg-primary hover:bg-primary-dark disabled:bg-gray-100 disabled:text-gray-400 text-white font-bold py-3.5 rounded-lg transition-colors"
        >
          {confirmando ? 'Verificando pago...' : 'Ya realicé la transferencia'}
        </button>
      </div>
    </div>
  )
}
