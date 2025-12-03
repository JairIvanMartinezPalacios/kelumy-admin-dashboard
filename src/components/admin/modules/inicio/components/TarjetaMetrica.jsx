// ========================================
// COMPONENTE - Tarjeta de Métrica
// ========================================

import React from 'react'
import { getColorClasses } from '../utils/helpers'

const TarjetaMetrica = ({ metric }) => {
  const Icon = metric.icon

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-7 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-white/70 mb-1 truncate drop-shadow-sm">{metric.title}</p>
          <p className="text-lg font-semibold text-white truncate drop-shadow-lg">{metric.value}</p>
          <p className="text-xs text-green-400 mt-1 drop-shadow-sm">{metric.change}</p>
        </div>
        <div className={`p-2 rounded-lg ${getColorClasses(metric.color)} shadow-lg flex-shrink-0 ml-2`}>
          <Icon size={16} />
        </div>
      </div>
    </div>
  )
}

export default TarjetaMetrica

