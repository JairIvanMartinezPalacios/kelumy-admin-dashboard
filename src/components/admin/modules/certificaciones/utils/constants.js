// ========================================
// CONSTANTES - Módulo de Certificaciones
// ========================================

import { Award, Layers, QrCode, BarChart3, Settings } from 'lucide-react'

// Tabs de navegación
export const TABS_CERTIFICACIONES = [
  { id: 'certificados', label: 'Certificados', icon: Award },
  { id: 'generacion', label: 'Generación', icon: Layers },
  { id: 'validacion', label: 'Validación', icon: QrCode },
  { id: 'estadisticas', label: 'Estadísticas', icon: BarChart3 },
  { id: 'configuracion', label: 'Configuración', icon: Settings }
]

// Estados de certificados
export const ESTADOS_CERTIFICADO = {
  ACTIVO: 'activo',
  BORRADOR: 'borrador',
  VENCIDO: 'vencido'
}

// Categorías de certificados
export const CATEGORIAS_CERTIFICADO = [
  'Ciencias',
  'Tecnología',
  'Educación',
  'Arte',
  'Negocios',
  'Otros'
]

// Plantillas disponibles
export const PLANTILLAS_CERTIFICADO = [
  { id: 'basica', nombre: 'Básica', descripcion: 'Diseño simple y profesional' },
  { id: 'premium', nombre: 'Premium', descripcion: 'Diseño elegante con elementos avanzados' },
  { id: 'corporativa', nombre: 'Corporativa', descripcion: 'Diseño corporativo formal' }
]

// Formatos de exportación
export const FORMATOS_EXPORTACION = ['PDF', 'PNG', 'SVG', 'JPG']

// Tamaños de QR
export const TAMANOS_QR = ['200x200', '300x300', '500x500', '1000x1000']

// Métodos de validación
export const METODOS_VALIDACION = {
  QR: 'QR',
  API: 'API',
  LINK: 'LINK'
}

// Resultados de validación
export const RESULTADOS_VALIDACION = {
  VALID: 'valid',
  INVALID: 'invalid',
  PENDING: 'pending'
}

