// ========================================
// HELPERS - Módulo de Inicio
// ========================================

import { COLORES_METRICAS } from './constants'

/**
 * Obtiene las clases CSS correspondientes a un color de métrica
 * @param {string} color - Nombre del color
 * @returns {string} - Clases CSS de Tailwind
 */
export const getColorClasses = (color) => {
  return COLORES_METRICAS[color] || 'bg-primary-500 text-white'
}

