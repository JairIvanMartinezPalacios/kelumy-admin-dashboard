// ========================================
// COMPONENTE - Gráfico de Ingresos vs Egresos
// ========================================

import React from 'react'
import { BarChart3 } from 'lucide-react'

const GraficoIngresos = () => {
  return (
    <div className="bg-white/95 dark:bg-white/10 backdrop-blur-xl rounded-2xl p-6 md:p-8 border border-gray-200/60 dark:border-white/20 shadow-2xl shadow-gray-200/50 dark:shadow-black/20 hover:bg-purple-50/80 dark:hover:bg-white/15 transition-all duration-300">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 drop-shadow-lg">Ingresos vs Egresos</h3>
      <div className="h-48 md:h-56 bg-gray-50/80 dark:bg-white/5 backdrop-blur-sm rounded-lg flex items-center justify-center border border-gray-200/40 dark:border-white/10">
        <div className="text-center">
          <BarChart3 size={32} className="text-gray-400 dark:text-white/60 mx-auto mb-2" />
          <p className="text-gray-600 dark:text-white/70 text-xs drop-shadow-sm">Gráfico de Ingresos vs Egresos</p>
        </div>
      </div>
      <div className="flex justify-center mt-3 space-x-4">
        <div className="flex items-center">
          <div className="w-2 h-2 bg-purple-500 dark:bg-purple-400 rounded-full mr-2"></div>
          <span className="text-xs text-gray-700 dark:text-white/80 drop-shadow-sm">Ingresos</span>
        </div>
        <div className="flex items-center">
          <div className="w-2 h-2 bg-pink-500 dark:bg-pink-400 rounded-full mr-2"></div>
          <span className="text-xs text-gray-700 dark:text-white/80 drop-shadow-sm">Egresos</span>
        </div>
      </div>
    </div>
  )
}

export default GraficoIngresos

