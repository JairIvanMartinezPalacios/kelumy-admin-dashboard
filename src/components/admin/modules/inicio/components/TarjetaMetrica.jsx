// ========================================
// COMPONENTE - Tarjeta de Métrica
// ========================================

import React from 'react'
import { getColorClasses } from '../utils/helpers'

const TarjetaMetrica = ({ metric }) => {
  const Icon = metric.icon

  return (
    <div className="bg-white/95 dark:bg-white/10 backdrop-blur-xl rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-7 border border-gray-200/60 dark:border-white/20 shadow-2xl shadow-gray-200/50 dark:shadow-black/20 hover:bg-purple-50/80 dark:hover:bg-white/15 transition-all duration-300 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-gray-600 dark:text-white/70 mb-1 truncate drop-shadow-sm">{metric.title}</p>
          <p className="text-lg font-semibold text-gray-900 dark:text-white truncate drop-shadow-lg">{metric.value}</p>
          <p className="text-xs text-emerald-600 dark:text-green-400 mt-1 drop-shadow-sm">{metric.change}</p>
        </div>
        <div className={`p-2 rounded-lg ${getColorClasses(metric.color)} shadow-lg flex-shrink-0 ml-2`}>
          <Icon size={16} />
        </div>
      </div>
    </div>
  )
}

export default TarjetaMetrica

