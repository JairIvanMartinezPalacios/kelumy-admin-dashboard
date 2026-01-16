// ========================================
// COMPONENTE - TarjetaMetrica
// ========================================

import React from 'react'
import { getValueColor, formatChange, getIconColorClasses } from '../utils/colores'

/**
 * Componente para mostrar una tarjeta de métrica
 * @param {Object} props - Propiedades del componente
 * @param {string} props.title - Título de la métrica
 * @param {string|number} props.value - Valor de la métrica
 * @param {number} props.change - Cambio porcentual (opcional)
 * @param {React.Component} props.icon - Componente de icono
 * @param {string} props.color - Color del icono ('purple', 'green', 'blue')
 */
const TarjetaMetrica = ({ title, value, change, icon: Icon, color = 'purple' }) => {
  const iconClasses = getIconColorClasses(color)
  const [bgClass, borderClass, textClass] = iconClasses.split(' ')

  return (
    <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg hover:shadow-xl transition-all duration-300">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 dark:text-white/80 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1 drop-shadow-sm">{value}</p>
          {change !== undefined && change !== null && (
            <p className={`text-sm mt-2 font-medium ${getValueColor(change)}`}>
              {formatChange(change)}
            </p>
          )}
        </div>
        <div className={`p-3 rounded-xl ${bgClass} border ${borderClass}`}>
          <Icon size={24} className={textClass} />
        </div>
      </div>
    </div>
  )
}

export default TarjetaMetrica

