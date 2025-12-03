// ========================================
// CONSTANTES - Módulo de Reportes
// ========================================

// Tipos de reportes
export const TIPOS_REPORTE = {
  FINANCIERO: 'financial',
  USUARIOS: 'users',
  CURSOS: 'courses',
  PERSONALIZADO: 'custom'
}

// Formatos de exportación
export const FORMATOS_EXPORTACION = {
  PDF: 'pdf',
  EXCEL: 'excel',
  CSV: 'csv',
  JSON: 'json'
}

// Configuración de tabs
export const TABS_REPORTES = [
  { id: 'financial', label: 'Financieros', icon: 'DollarSign' },
  { id: 'users', label: 'Usuarios', icon: 'Users' },
  { id: 'courses', label: 'Cursos', icon: 'BookOpen' },
  { id: 'custom', label: 'Personalizados', icon: 'BarChart3' }
]

