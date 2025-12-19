// ========================================
// COMPONENTE - Botones de Acción Rápida
// ========================================

import React, { useState } from 'react'
import { FileText, Calendar, Bell } from 'lucide-react'
import ModalReporteAnual from './modales/ModalReporteAnual'
import ModalCalendario from './modales/ModalCalendario'
import ModalAlertas from './modales/ModalAlertas'

const BotonesAccion = () => {
  const [showReporteAnual, setShowReporteAnual] = useState(false)
  const [showCalendario, setShowCalendario] = useState(false)
  const [showAlertas, setShowAlertas] = useState(false)

  const acciones = [
    { 
      label: 'Reporte Mensual', 
      primary: true,
      icon: FileText,
      onClick: () => {
        // TODO: Implementar modal de reporte mensual
        alert('Funcionalidad de Reporte Mensual en desarrollo')
      }
    },
    { 
      label: 'Reporte Anual', 
      primary: false,
      icon: FileText,
      onClick: () => setShowReporteAnual(true)
    },
    { 
      label: 'Calendario', 
      primary: false,
      icon: Calendar,
      onClick: () => setShowCalendario(true)
    },
    { 
      label: 'Alertas', 
      primary: false,
      icon: Bell,
      onClick: () => setShowAlertas(true)
    }
  ]

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-8">
        {acciones.map((accion, index) => {
          const Icon = accion.icon
          return (
            <button
              key={index}
              onClick={accion.onClick}
              className={`text-xs sm:text-sm px-4 sm:px-5 md:px-6 py-2.5 md:py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 backdrop-blur-sm border border-white/20 whitespace-nowrap flex items-center justify-center gap-2 ${
                accion.primary
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700'
                  : 'bg-white/10 text-white border-white/30 hover:bg-white/20 hover:scale-105'
              }`}
            >
              <Icon className="w-4 h-4" />
              {accion.label}
            </button>
          )
        })}
      </div>

      {/* Modales */}
      <ModalReporteAnual 
        isOpen={showReporteAnual} 
        onClose={() => setShowReporteAnual(false)} 
      />
      <ModalCalendario 
        isOpen={showCalendario} 
        onClose={() => setShowCalendario(false)} 
      />
      <ModalAlertas 
        isOpen={showAlertas} 
        onClose={() => setShowAlertas(false)} 
      />
    </>
  )
}

export default BotonesAccion

