// ========================================
// HELPERS - Módulo de Notificaciones
// ========================================

import { CheckCircle, AlertCircle, XCircle, Info } from 'lucide-react'

/**
 * Obtiene la información de tipo de notificación
 */
export const getTypeInfo = (type) => {
  const types = {
    success: { icon: CheckCircle, color: 'text-green-400 bg-green-500/20 border-green-500/30', bg: 'bg-green-500/10' },
    warning: { icon: AlertCircle, color: 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30', bg: 'bg-yellow-500/10' },
    error: { icon: XCircle, color: 'text-red-400 bg-red-500/20 border-red-500/30', bg: 'bg-red-500/10' },
    info: { icon: Info, color: 'text-blue-400 bg-blue-500/20 border-blue-500/30', bg: 'bg-blue-500/10' }
  }
  return types[type] || types.info
}

/**
 * Obtiene el estilo del badge según la prioridad
 */
export const getPriorityBadge = (priority) => {
  const priorities = {
    high: 'bg-red-500/20 text-red-400 border-red-500/30',
    medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    low: 'bg-blue-500/20 text-blue-400 border-blue-500/30'
  }
  return priorities[priority] || priorities.low
}



