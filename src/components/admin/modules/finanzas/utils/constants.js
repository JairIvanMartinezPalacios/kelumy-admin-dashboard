// ========================================
// CONSTANTES - Módulo de Finanzas
// ========================================

// Estados de transacciones
export const ESTADOS_TRANSACCION = {
  COMPLETADA: 'completed',
  PENDIENTE: 'pending',
  CANCELADA: 'cancelled',
  REEMBOLSADA: 'refunded'
}

// Tipos de transacciones
export const TIPOS_TRANSACCION = {
  INGRESO: 'ingreso',
  EGRESO: 'egreso',
  TRANSFERENCIA: 'transferencia'
}

// Configuración de tabs
export const TABS_FINANZAS = [
  { id: 'overview', label: 'Resumen', icon: 'BarChart3' },
  { id: 'transactions', label: 'Transacciones', icon: 'DollarSign' },
  { id: 'reports', label: 'Reportes', icon: 'TrendingUp' }
]

