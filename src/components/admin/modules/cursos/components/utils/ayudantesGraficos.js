// ========================================
// UTILIDADES - Funciones para gráficos
// ========================================

import { formatDate } from './formateadores'

/**
 * Prepara los datos de inscripciones para el gráfico
 * @param {Array} enrollmentData - Datos de inscripciones diarias
 * @returns {Array} - Datos formateados para el gráfico
 */
export const prepareEnrollmentChartData = (enrollmentData) => {
  return enrollmentData.map(day => ({
    label: formatDate(day.date, { day: 'numeric', month: 'short' }),
    value: day.count
  }))
}

/**
 * Calcula el total de inscripciones de un período
 * @param {Array} enrollmentData - Datos de inscripciones diarias
 * @returns {number} - Total de inscripciones
 */
export const calculateTotalEnrollments = (enrollmentData) => {
  return enrollmentData.reduce((sum, day) => sum + day.count, 0)
}

/**
 * Calcula el promedio diario de inscripciones
 * @param {Array} enrollmentData - Datos de inscripciones diarias
 * @returns {number} - Promedio diario
 */
export const calculateAverageDailyEnrollments = (enrollmentData) => {
  if (enrollmentData.length === 0) return 0
  const total = calculateTotalEnrollments(enrollmentData)
  return Math.round(total / enrollmentData.length)
}

