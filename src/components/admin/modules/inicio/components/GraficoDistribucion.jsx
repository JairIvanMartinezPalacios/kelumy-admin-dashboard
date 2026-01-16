// ========================================
// COMPONENTE - Gráfico de Distribución de Costos
// ========================================

import React, { useState } from 'react'

const GraficoDistribucion = () => {
  const [periodo, setPeriodo] = useState('mensual')

  return (
    <div className="bg-white/95 dark:bg-white/10 backdrop-blur-xl rounded-2xl p-6 md:p-8 border border-gray-200/60 dark:border-white/20 shadow-2xl shadow-gray-200/50 dark:shadow-black/20 hover:bg-purple-50/80 dark:hover:bg-white/15 transition-all duration-300">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 drop-shadow-lg">Distribución de Costos</h3>
      <div className="flex justify-center mb-4 space-x-2">
        <button
          onClick={() => setPeriodo('mensual')}
          className={`text-xs px-3 py-1.5 rounded-lg shadow-lg shadow-gray-200/60 dark:shadow-black/20 hover:shadow-xl transition-all duration-300 backdrop-blur-sm border border-gray-200/60 dark:border-white/20 ${
            periodo === 'mensual'
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
              : 'bg-white/90 dark:bg-white/10 text-gray-700 dark:text-white border-gray-200/80 dark:border-white/30 hover:bg-purple-100/80 dark:hover:bg-white/20'
          }`}
        >
          Mensual
        </button>
        <button
          onClick={() => setPeriodo('anual')}
          className={`text-xs px-3 py-1.5 rounded-lg shadow-lg shadow-gray-200/60 dark:shadow-black/20 hover:shadow-xl transition-all duration-300 backdrop-blur-sm border border-gray-200/60 dark:border-white/20 ${
            periodo === 'anual'
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
              : 'bg-white/90 dark:bg-white/10 text-gray-700 dark:text-white border-gray-200/80 dark:border-white/30 hover:bg-purple-100/80 dark:hover:bg-white/20'
          }`}
        >
          Anual
        </button>
      </div>
      <div className="h-48 md:h-56 bg-gray-50/80 dark:bg-white/5 backdrop-blur-sm rounded-lg flex items-center justify-center border border-gray-200/40 dark:border-white/10">
        <div className="text-center">
          <div className="w-20 h-20 bg-gray-100/60 dark:bg-white/10 rounded-full mx-auto mb-2 border border-gray-200/40 dark:border-white/20"></div>
          <p className="text-gray-600 dark:text-white/70 text-xs drop-shadow-sm">Gráfico de Distribución</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-1 mt-3 text-xs">
        <div className="flex items-center">
          <div className="w-2 h-2 bg-purple-600 dark:bg-purple-500 rounded-full mr-2"></div>
          <span className="text-gray-700 dark:text-white/80 drop-shadow-sm">Docentes</span>
        </div>
        <div className="flex items-center">
          <div className="w-2 h-2 bg-purple-500 dark:bg-purple-400 rounded-full mr-2"></div>
          <span className="text-gray-700 dark:text-white/80 drop-shadow-sm">Licencias</span>
        </div>
        <div className="flex items-center">
          <div className="w-2 h-2 bg-pink-500 dark:bg-pink-400 rounded-full mr-2"></div>
          <span className="text-gray-700 dark:text-white/80 drop-shadow-sm">Marketing</span>
        </div>
        <div className="flex items-center">
          <div className="w-2 h-2 bg-pink-600 dark:bg-pink-500 rounded-full mr-2"></div>
          <span className="text-gray-700 dark:text-white/80 drop-shadow-sm">Operación</span>
        </div>
      </div>
    </div>
  )
}

export default GraficoDistribucion

