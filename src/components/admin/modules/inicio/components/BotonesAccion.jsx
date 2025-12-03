// ========================================
// COMPONENTE - Botones de Acción Rápida
// ========================================

import React from 'react'

const BotonesAccion = () => {
  const acciones = [
    { label: 'Reporte Mensual', primary: true },
    { label: 'Reporte Anual', primary: false },
    { label: 'Calendario', primary: false },
    { label: 'Alertas', primary: false }
  ]

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-8">
      {acciones.map((accion, index) => (
        <button
          key={index}
          className={`text-xs sm:text-sm px-4 sm:px-5 md:px-6 py-2.5 md:py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 backdrop-blur-sm border border-white/20 whitespace-nowrap ${
            accion.primary
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
              : 'bg-white/10 text-white border-white/30 hover:bg-white/20'
          }`}
        >
          {accion.label}
        </button>
      ))}
    </div>
  )
}

export default BotonesAccion

