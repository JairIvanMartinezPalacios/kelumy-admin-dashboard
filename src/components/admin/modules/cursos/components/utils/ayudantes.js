// ========================================
// UTILIDADES - Funciones auxiliares para CourseMaterials
// ========================================

import {
  Video,
  FileText,
  HelpCircle,
  Target,
  Package,
  Play,
  File,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react'

/**
 * Obtiene el icono correspondiente al tipo de archivo
 * @param {string} type - Tipo de archivo (video, pdf, quiz, etc.)
 * @returns {React.Component} - Componente de icono
 */
export const getFileIcon = (type) => {
  switch (type) {
    case 'video': return Video
    case 'pdf': return FileText
    case 'quiz': return HelpCircle
    case 'exercise': return Target
    case 'scorm': return Package
    case 'audio': return Play
    default: return File
  }
}

/**
 * Obtiene las clases CSS para el color del estado
 * @param {string} status - Estado de la lección (published, draft, error)
 * @returns {string} - Clases CSS
 */
export const getStatusColor = (status) => {
  switch (status) {
    case 'published': return 'text-green-600 dark:text-green-400 bg-green-500/20 border border-green-400/30'
    case 'draft': return 'text-yellow-600 dark:text-yellow-400 bg-yellow-500/20 border border-yellow-400/30'
    case 'error': return 'text-red-600 dark:text-red-400 bg-red-500/20 border border-red-400/30'
    default: return 'text-gray-600 dark:text-white/70 bg-gray-100 dark:bg-white/10 border border-gray-200/60 dark:border-white/20'
  }
}

/**
 * Obtiene el texto del estado
 * @param {string} status - Estado de la lección
 * @returns {string} - Texto del estado
 */
export const getStatusText = (status) => {
  switch (status) {
    case 'published': return 'Publicado'
    case 'draft': return 'Borrador'
    case 'error': return 'Error'
    default: return 'Desconocido'
  }
}

/**
 * Obtiene el icono correspondiente al estado
 * @param {string} status - Estado de la lección
 * @returns {React.Component} - Componente de icono
 */
export const getStatusIcon = (status) => {
  switch (status) {
    case 'published': return CheckCircle
    case 'draft': return Clock
    case 'error': return AlertCircle
    default: return Clock
  }
}

/**
 * Obtiene las clases CSS para el color del tipo
 * @param {string} type - Tipo de contenido
 * @returns {string} - Clases CSS
 */
export const getTypeColor = (type) => {
  switch (type) {
    case 'video': return 'text-blue-600 dark:text-blue-400 bg-blue-500/20 border border-blue-400/30'
    case 'pdf': return 'text-red-600 dark:text-red-400 bg-red-500/20 border border-red-400/30'
    case 'quiz': return 'text-purple-600 dark:text-purple-400 bg-purple-500/20 border border-purple-400/30'
    case 'exercise': return 'text-green-600 dark:text-green-400 bg-green-500/20 border border-green-400/30'
    case 'scorm': return 'text-orange-600 dark:text-orange-400 bg-orange-500/20 border border-orange-400/30'
    case 'audio': return 'text-pink-600 dark:text-pink-400 bg-pink-500/20 border border-pink-400/30'
    default: return 'text-gray-600 dark:text-white/70 bg-gray-100 dark:bg-white/10 border border-gray-200/60 dark:border-white/20'
  }
}

/**
 * Obtiene el texto del tipo de contenido
 * @param {string} type - Tipo de contenido
 * @returns {string} - Texto del tipo
 */
export const getTypeText = (type) => {
  switch (type) {
    case 'video': return 'Video'
    case 'pdf': return 'PDF'
    case 'quiz': return 'Quiz'
    case 'exercise': return 'Ejercicio'
    case 'scorm': return 'SCORM'
    case 'audio': return 'Audio'
    default: return 'Archivo'
  }
}

