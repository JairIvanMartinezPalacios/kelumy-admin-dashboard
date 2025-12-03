// ========================================
// HELPERS - Módulo de Certificaciones
// ========================================

/**
 * Obtiene el color del badge según el estado del certificado
 */
export const getEstadoColor = (estado) => {
  switch (estado) {
    case 'activo':
      return 'bg-green-500/20 text-green-400 border-green-500/30'
    case 'borrador':
      return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
    case 'vencido':
      return 'bg-red-500/20 text-red-400 border-red-500/30'
    default:
      return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
  }
}

/**
 * Obtiene el texto del estado del certificado
 */
export const getEstadoText = (estado) => {
  switch (estado) {
    case 'activo':
      return 'Activo'
    case 'borrador':
      return 'Borrador'
    case 'vencido':
      return 'Vencido'
    default:
      return estado
  }
}

/**
 * Obtiene el color del badge según el resultado de validación
 */
export const getResultadoValidacionColor = (resultado) => {
  switch (resultado) {
    case 'valid':
      return 'bg-green-500/20 text-green-400'
    case 'invalid':
      return 'bg-red-500/20 text-red-400'
    case 'pending':
      return 'bg-yellow-500/20 text-yellow-400'
    default:
      return 'bg-gray-500/20 text-gray-400'
  }
}

/**
 * Obtiene el texto del resultado de validación
 */
export const getResultadoValidacionText = (resultado) => {
  switch (resultado) {
    case 'valid':
      return 'Válido'
    case 'invalid':
      return 'Inválido'
    case 'pending':
      return 'Pendiente'
    default:
      return resultado
  }
}

/**
 * Formatea una fecha a formato legible
 */
export const formatFecha = (fecha) => {
  if (!fecha) return 'N/A'
  const date = new Date(fecha)
  return date.toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

/**
 * Formatea una fecha con hora
 */
export const formatFechaHora = (fecha) => {
  if (!fecha) return 'N/A'
  const date = new Date(fecha)
  return date.toLocaleString('es-MX', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

/**
 * Formatea un precio a formato de moneda
 */
export const formatPrecio = (precio) => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN'
  }).format(precio)
}

