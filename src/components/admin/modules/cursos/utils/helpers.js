// ========================================
// HELPERS - Módulo de Cursos
// ========================================

import { CheckCircle, Clock, Trash2 } from 'lucide-react'

/**
 * Obtiene las clases CSS correspondientes al estado de un curso
 * @param {string} status - Estado del curso (published, draft, archived)
 * @returns {string} - Clases CSS de Tailwind
 */
export const getStatusColor = (status) => {
  switch (status) {
    case 'published': return 'text-green-400 bg-green-500/20 border border-green-400/30'
    case 'draft': return 'text-yellow-400 bg-yellow-500/20 border border-yellow-400/30'
    case 'archived': return 'text-white/70 bg-white/10 border border-white/20'
    default: return 'text-white/70 bg-white/10 border border-white/20'
  }
}

/**
 * Obtiene el texto del estado en español
 * @param {string} status - Estado del curso
 * @returns {string} - Texto del estado
 */
export const getStatusText = (status) => {
  switch (status) {
    case 'published': return 'Publicado'
    case 'draft': return 'Borrador'
    case 'archived': return 'Archivado'
    default: return 'Desconocido'
  }
}

/**
 * Obtiene el icono correspondiente al estado
 * @param {string} status - Estado del curso
 * @returns {React.Component} - Componente de icono
 */
export const getStatusIcon = (status) => {
  switch (status) {
    case 'published': return CheckCircle
    case 'draft': return Clock
    case 'archived': return Trash2
    default: return Clock
  }
}

/**
 * Obtiene las clases CSS correspondientes al nivel de dificultad
 * @param {string} level - Nivel del curso (Principiante, Intermedio, Avanzado)
 * @returns {string} - Clases CSS de Tailwind
 */
export const getLevelColor = (level) => {
  switch (level) {
    case 'Principiante': return 'text-green-400 bg-green-500/20 border border-green-400/30'
    case 'Intermedio': return 'text-yellow-400 bg-yellow-500/20 border border-yellow-400/30'
    case 'Avanzado': return 'text-red-400 bg-red-500/20 border border-red-400/30'
    default: return 'text-white/70 bg-white/10 border border-white/20'
  }
}

/**
 * Extrae las horas de duración de un string o número
 * @param {string|number} duration - Duración del curso
 * @returns {number} - Horas de duración
 */
export const getDurationHours = (duration) => {
  if (typeof duration === 'number') return duration
  if (typeof duration === 'string') {
    const match = duration.match(/\d+/)
    return match ? parseInt(match[0], 10) : 0
  }
  return 0
}

