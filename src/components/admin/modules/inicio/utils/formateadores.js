// ========================================
// FORMATEADORES - Utilidades para formateo de datos
// ========================================

/**
 * Formatea un número como moneda en pesos mexicanos
 * @param {number} monto - Monto a formatear
 * @returns {string} - Monto formateado como moneda
 */
export const formatearMoneda = (monto) => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 2
  }).format(monto)
}

/**
 * Formatea una fecha en formato legible
 * @param {Date|string} fecha - Fecha a formatear
 * @returns {string} - Fecha formateada
 */
export const formatearFecha = (fecha) => {
  const fechaObj = fecha instanceof Date ? fecha : new Date(fecha)
  return new Intl.DateTimeFormat('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(fechaObj)
}

/**
 * Formatea una fecha en formato corto (DD/MM/YYYY)
 * @param {Date|string} fecha - Fecha a formatear
 * @returns {string} - Fecha formateada
 */
export const formatearFechaCorta = (fecha) => {
  const fechaObj = fecha instanceof Date ? fecha : new Date(fecha)
  return new Intl.DateTimeFormat('es-MX', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(fechaObj)
}

/**
 * Formatea un porcentaje
 * @param {number} valor - Valor a formatear
 * @param {number} decimales - Número de decimales (por defecto 2)
 * @returns {string} - Porcentaje formateado
 */
export const formatearPorcentaje = (valor, decimales = 2) => {
  return `${valor.toFixed(decimales)}%`
}

/**
 * Formatea un número con separadores de miles
 * @param {number} numero - Número a formatear
 * @returns {string} - Número formateado
 */
export const formatearNumero = (numero) => {
  return new Intl.NumberFormat('es-MX').format(numero)
}

/**
 * Obtiene el nombre del mes en español
 * @param {number} mes - Número del mes (0-11)
 * @returns {string} - Nombre del mes
 */
export const obtenerNombreMes = (mes) => {
  const meses = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ]
  return meses[mes] || ''
}

/**
 * Obtiene el nombre del mes y año en formato legible
 * @param {Date|string} fecha - Fecha a formatear
 * @returns {string} - Mes y año formateado
 */
export const formatearMesAnio = (fecha) => {
  const fechaObj = fecha instanceof Date ? fecha : new Date(fecha)
  const mes = obtenerNombreMes(fechaObj.getMonth())
  const año = fechaObj.getFullYear()
  return `${mes} ${año}`
}

