// ========================================
// UTILIDADES - Funciones de colores y estilos
// ========================================

/**
 * Obtiene el color del texto según el valor (positivo/negativo)
 * @param {number} value - Valor a evaluar
 * @param {string} type - Tipo de evaluación ('positive' por defecto)
 * @returns {string} - Clase CSS de color
 */
export const getValueColor = (value, type = 'positive') => {
  if (type === 'positive') {
    return value >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
  }
  return 'text-gray-600 dark:text-white/70'
}

/**
 * Obtiene las clases CSS para el icono según el color
 * @param {string} color - Color del icono ('purple', 'green', 'blue')
 * @returns {string} - Clases CSS
 */
export const getIconColorClasses = (color = 'purple') => {
  switch (color) {
    case 'green':
      return 'bg-green-500/20 border-green-400/30 text-green-600 dark:text-green-400'
    case 'blue':
      return 'bg-blue-500/20 border-blue-400/30 text-blue-600 dark:text-blue-400'
    case 'purple':
    default:
      return 'bg-purple-500/20 border-purple-400/30 text-purple-600 dark:text-purple-400'
  }
}

/**
 * Obtiene las clases CSS para barras de progreso según el tipo
 * @param {string} type - Tipo de barra ('completion', 'retention', 'progress')
 * @returns {string} - Clases CSS del gradiente
 */
export const getProgressBarGradient = (type = 'completion') => {
  switch (type) {
    case 'completion':
      return 'bg-gradient-to-r from-blue-500 to-cyan-500'
    case 'retention':
      return 'bg-gradient-to-r from-green-500 to-emerald-500'
    case 'progress':
      return 'bg-gradient-to-r from-purple-500 to-pink-500'
    case 'age':
      return 'bg-gradient-to-r from-blue-500 to-cyan-500'
    case 'country':
      return 'bg-gradient-to-r from-green-500 to-emerald-500'
    default:
      return 'bg-gradient-to-r from-purple-500 to-pink-500'
  }
}

/**
 * Formatea un cambio porcentual con signo
 * @param {number} change - Cambio porcentual
 * @returns {string} - Cambio formateado con signo
 */
export const formatChange = (change) => {
  return `${change > 0 ? '+' : ''}${change}%`
}

