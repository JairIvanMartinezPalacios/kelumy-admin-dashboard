// ========================================
// UTILIDADES - Funciones de formateo
// ========================================

/**
 * Formatea un número con separadores de miles según la localización
 * @param {number} num - Número a formatear
 * @param {string} locale - Localización (por defecto 'es-ES')
 * @returns {string} - Número formateado
 */
export const formatNumber = (num, locale = 'es-ES') => {
  return new Intl.NumberFormat(locale).format(num)
}

/**
 * Formatea una fecha según la localización
 * @param {string|Date} date - Fecha a formatear
 * @param {Object} options - Opciones de formateo
 * @param {string} locale - Localización (por defecto 'es-MX')
 * @returns {string} - Fecha formateada
 */
export const formatDate = (date, options = { day: 'numeric', month: 'short', year: 'numeric' }, locale = 'es-MX') => {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return dateObj.toLocaleDateString(locale, options)
}

/**
 * Formatea una fecha corta (solo día, mes y año numéricos)
 * @param {string|Date} date - Fecha a formatear
 * @returns {string} - Fecha formateada
 */
export const formatShortDate = (date) => {
  return formatDate(date, { day: 'numeric', month: 'numeric', year: 'numeric' })
}

/**
 * Formatea una fecha con mes corto
 * @param {string|Date} date - Fecha a formatear
 * @returns {string} - Fecha formateada
 */
export const formatDateWithShortMonth = (date) => {
  return formatDate(date, { day: 'numeric', month: 'short', year: 'numeric' })
}

/**
 * Calcula el promedio de un array de números
 * @param {number[]} numbers - Array de números
 * @returns {number} - Promedio
 */
export const calculateAverage = (numbers) => {
  if (numbers.length === 0) return 0
  const sum = numbers.reduce((acc, num) => acc + num, 0)
  return Math.round(sum / numbers.length)
}

/**
 * Calcula la suma de un array de números
 * @param {number[]} numbers - Array de números
 * @returns {number} - Suma
 */
export const calculateSum = (numbers) => {
  return numbers.reduce((acc, num) => acc + num, 0)
}

/**
 * Formatea un porcentaje
 * @param {number} value - Valor a formatear
 * @param {number} decimals - Número de decimales (por defecto 1)
 * @returns {string} - Porcentaje formateado
 */
export const formatPercentage = (value, decimals = 1) => {
  return `${value.toFixed(decimals)}%`
}

