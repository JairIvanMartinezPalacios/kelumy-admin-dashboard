// ========================================
// CONSTANTES - Módulo de Notificaciones
// ========================================

// Tipos de filtros disponibles
export const FILTROS_NOTIFICACIONES = [
  { id: 'all', label: 'Todas' },
  { id: 'unread', label: 'No leídas' },
  { id: 'success', label: 'Éxito' },
  { id: 'warning', label: 'Advertencias' },
  { id: 'error', label: 'Errores' },
  { id: 'info', label: 'Información' }
]

// Tipos de notificación
export const TIPOS_NOTIFICACION = {
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
  INFO: 'info'
}

// Prioridades de notificación
export const PRIORIDADES_NOTIFICACION = {
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low'
}



