// ========================================
// CONSTANTES - Valores constantes para CourseAnalytics
// ========================================

/**
 * Opciones de rango de tiempo para las analíticas
 */
export const TIME_RANGE_OPTIONS = [
  { value: '7d', label: 'Últimos 7 días' },
  { value: '30d', label: 'Últimos 30 días' },
  { value: '90d', label: 'Últimos 90 días' },
  { value: '1y', label: 'Último año' }
]

/**
 * Valor por defecto del rango de tiempo
 */
export const DEFAULT_TIME_RANGE = '30d'

/**
 * Configuración de colores para las métricas
 */
export const METRIC_COLORS = {
  purple: 'purple',
  green: 'green',
  blue: 'blue'
}

/**
 * Configuración de tipos de gráficos
 */
export const CHART_TYPES = {
  LINE: 'line',
  BAR: 'bar',
  PIE: 'pie'
}

