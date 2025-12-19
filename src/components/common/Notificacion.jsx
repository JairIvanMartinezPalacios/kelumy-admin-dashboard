// ========================================
// COMPONENTE - Notificacion
// ========================================

import React, { useEffect, useState } from 'react'
import { CheckCircle, AlertCircle, XCircle, Info, X } from 'lucide-react'

const Notificacion = ({ 
  id, 
  tipo = 'info', 
  titulo, 
  mensaje, 
  duracion = 5000, 
  onCerrar 
}) => {
  const [isVisible, setIsVisible] = useState(true)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    if (duracion > 0) {
      const timer = setTimeout(() => {
        handleCerrar()
      }, duracion)
      return () => clearTimeout(timer)
    }
  }, [duracion])

  const handleCerrar = () => {
    setIsExiting(true)
    setTimeout(() => {
      setIsVisible(false)
      if (onCerrar) onCerrar(id)
    }, 400)
  }

  if (!isVisible) return null

  const iconos = {
    success: CheckCircle,
    error: XCircle,
    warning: AlertCircle,
    info: Info
  }

  const colores = {
    success: 'bg-green-500/20 border-green-500/30 text-green-400',
    error: 'bg-red-500/20 border-red-500/30 text-red-400',
    warning: 'bg-yellow-500/20 border-yellow-500/30 text-yellow-400',
    info: 'bg-blue-500/20 border-blue-500/30 text-blue-400'
  }

  const Icono = iconos[tipo] || Info

  return (
    <div 
      className={`notification-enter mb-4 bg-white/10 backdrop-blur-xl rounded-xl border p-4 shadow-lg max-w-md ${
        isExiting ? 'notification-exit' : ''
      }`}
    >
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${colores[tipo]}`}>
          <Icono size={20} />
        </div>
        <div className="flex-1 min-w-0">
          {titulo && (
            <h4 className="font-semibold text-white mb-1">{titulo}</h4>
          )}
          <p className="text-sm text-white/80">{mensaje}</p>
        </div>
        <button
          onClick={handleCerrar}
          className="p-1 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors flex-shrink-0"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  )
}

export default Notificacion

