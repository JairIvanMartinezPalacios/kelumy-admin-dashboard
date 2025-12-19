// ========================================
// CONSTANTES - Módulo de Finanzas
// ========================================

// Estados de transacciones
export const ESTADOS_TRANSACCION = {
  COMPLETADA: 'completada',
  PENDIENTE: 'pendiente',
  CANCELADA: 'cancelada',
  REEMBOLSADA: 'reembolsada',
  EN_PROCESO: 'en_proceso'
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

// Opciones de filtros
export const FILTROS_TIPO = [
  { value: 'todos', label: 'Todos los Tipos' },
  { value: 'ingreso', label: 'Ingresos' },
  { value: 'egreso', label: 'Egresos' },
  { value: 'transferencia', label: 'Transferencias' }
]

export const FILTROS_ESTADO = [
  { value: 'todos', label: 'Todos los Estados' },
  { value: 'completada', label: 'Completadas' },
  { value: 'pendiente', label: 'Pendientes' },
  { value: 'en_proceso', label: 'En Proceso' },
  { value: 'cancelada', label: 'Canceladas' },
  { value: 'reembolsada', label: 'Reembolsadas' }
]

// Campos de ordenamiento
export const CAMPOS_ORDENAMIENTO = [
  { value: 'fecha', label: 'Fecha' },
  { value: 'monto', label: 'Monto' },
  { value: 'descripcion', label: 'Descripción' },
  { value: 'estado', label: 'Estado' },
  { value: 'categoria', label: 'Categoría' }
]

// Tipos de reportes disponibles
export const TIPOS_REPORTES = [
  { id: 'estado_resultados', nombre: 'Estado de Resultados', icono: 'FileText' },
  { id: 'flujo_efectivo', nombre: 'Flujo de Efectivo', icono: 'TrendingUp' },
  { id: 'balance_general', nombre: 'Balance General', icono: 'BarChart3' },
  { id: 'proyecciones', nombre: 'Proyecciones Financieras', icono: 'Target' },
  { id: 'rentabilidad', nombre: 'Análisis de Rentabilidad', icono: 'PieChart' }
]

// Formatos de exportación
export const FORMATOS_EXPORTACION = [
  { id: 'pdf', nombre: 'PDF', icono: 'FileText' },
  { id: 'excel', nombre: 'Excel', icono: 'FileSpreadsheet' },
  { id: 'csv', nombre: 'CSV', icono: 'File' }
]
