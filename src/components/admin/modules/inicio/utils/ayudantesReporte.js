// ========================================
// AYUDANTES - Utilidades para generación de reportes
// ========================================

import { 
  formatearMoneda, 
  formatearFecha, 
  formatearMesAnio,
  obtenerNombreMes,
  formatearNumero
} from './formateadores'

/**
 * Obtiene las fechas de inicio y fin para un período específico
 * @param {string} periodo - Tipo de período
 * @param {Date} fechaInicio - Fecha de inicio (para período personalizado)
 * @param {Date} fechaFin - Fecha de fin (para período personalizado)
 * @returns {Object} - Objeto con fechaInicio y fechaFin
 */
export const obtenerRangoFechas = (periodo, fechaInicio = null, fechaFin = null) => {
  const hoy = new Date()
  let inicio, fin

  switch (periodo) {
    case 'mes_actual':
      inicio = new Date(hoy.getFullYear(), hoy.getMonth(), 1)
      fin = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0, 23, 59, 59)
      break
    case 'mes_anterior':
      inicio = new Date(hoy.getFullYear(), hoy.getMonth() - 1, 1)
      fin = new Date(hoy.getFullYear(), hoy.getMonth(), 0, 23, 59, 59)
      break
    case 'trimestre':
      inicio = new Date(hoy.getFullYear(), hoy.getMonth() - 2, 1)
      fin = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0, 23, 59, 59)
      break
    case 'ano_actual':
      inicio = new Date(hoy.getFullYear(), 0, 1)
      fin = new Date(hoy.getFullYear(), 11, 31, 23, 59, 59)
      break
    case 'personalizado':
      inicio = fechaInicio ? new Date(fechaInicio) : new Date()
      fin = fechaFin ? new Date(fechaFin) : new Date()
      fin.setHours(23, 59, 59, 999)
      break
    default:
      inicio = new Date(hoy.getFullYear(), hoy.getMonth(), 1)
      fin = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0, 23, 59, 59)
  }

  return { inicio, fin }
}

/**
 * Genera los datos del reporte mensual basado en las métricas
 * @param {Array} metricas - Array de métricas del dashboard
 * @param {string} periodo - Período del reporte
 * @param {Date} fechaInicio - Fecha de inicio (opcional)
 * @param {Date} fechaFin - Fecha de fin (opcional)
 * @returns {Object} - Objeto con todos los datos del reporte
 */
export const generarDatosReporte = (metricas, periodo, fechaInicio = null, fechaFin = null) => {
  const { inicio, fin } = obtenerRangoFechas(periodo, fechaInicio, fechaFin)
  
  // Extraer valores numéricos de las métricas
  const usuariosActivos = extraerValorNumerico(metricas.find(m => m.title === 'Usuarios Activos')?.value || '0')
  const cursosPublicados = extraerValorNumerico(metricas.find(m => m.title === 'Cursos Publicados')?.value || '0')
  const ingresosMensuales = extraerValorMonetario(metricas.find(m => m.title === 'Ingresos Mensuales')?.value || '$0')
  const tasaConversion = extraerValorPorcentaje(metricas.find(m => m.title === 'Tasa de Conversión')?.value || '0%')
  const certificados = extraerValorNumerico(metricas.find(m => m.title === 'Certificados Emitidos')?.value || '0')
  const ventas = extraerValorNumerico(metricas.find(m => m.title === 'Ventas del Mes')?.value || '0')

  // Calcular cambios porcentuales
  const cambiosPorcentuales = metricas.reduce((acc, metrica) => {
    const cambio = extraerValorPorcentaje(metrica.change || '0%')
    acc[metrica.title] = cambio
    return acc
  }, {})

  return {
    periodo: {
      tipo: periodo,
      fechaInicio: formatearFecha(inicio),
      fechaFin: formatearFecha(fin),
      mesAnio: formatearMesAnio(inicio)
    },
    metricas: {
      usuariosActivos: {
        valor: usuariosActivos,
        cambio: cambiosPorcentuales['Usuarios Activos'] || 0,
        formateado: formatearNumero(usuariosActivos)
      },
      cursosPublicados: {
        valor: cursosPublicados,
        cambio: cambiosPorcentuales['Cursos Publicados'] || 0,
        formateado: formatearNumero(cursosPublicados)
      },
      ingresosMensuales: {
        valor: ingresosMensuales,
        cambio: cambiosPorcentuales['Ingresos Mensuales'] || 0,
        formateado: formatearMoneda(ingresosMensuales)
      },
      tasaConversion: {
        valor: tasaConversion,
        cambio: cambiosPorcentuales['Tasa de Conversión'] || 0,
        formateado: `${tasaConversion}%`
      },
      certificados: {
        valor: certificados,
        cambio: cambiosPorcentuales['Certificados Emitidos'] || 0,
        formateado: formatearNumero(certificados)
      },
      ventas: {
        valor: ventas,
        cambio: cambiosPorcentuales['Ventas del Mes'] || 0,
        formateado: formatearNumero(ventas)
      }
    },
    fechaGeneracion: formatearFecha(new Date()),
    horaGeneracion: new Date().toLocaleTimeString('es-MX')
  }
}

/**
 * Extrae el valor numérico de una cadena (elimina comas y espacios)
 * @param {string} valor - Valor a extraer
 * @returns {number} - Valor numérico
 */
const extraerValorNumerico = (valor) => {
  if (typeof valor === 'number') return valor
  const numero = valor.toString().replace(/[^\d.]/g, '')
  return parseFloat(numero) || 0
}

/**
 * Extrae el valor monetario de una cadena (elimina símbolos de moneda)
 * @param {string} valor - Valor a extraer
 * @returns {number} - Valor numérico
 */
const extraerValorMonetario = (valor) => {
  if (typeof valor === 'number') return valor
  const numero = valor.toString().replace(/[^\d.]/g, '')
  return parseFloat(numero) || 0
}

/**
 * Extrae el valor porcentual de una cadena
 * @param {string} valor - Valor a extraer (ej: "+12%", "-5.3%")
 * @returns {number} - Valor numérico del porcentaje
 */
const extraerValorPorcentaje = (valor) => {
  if (typeof valor === 'number') return valor
  const numero = valor.toString().replace(/[^\d.-]/g, '')
  return parseFloat(numero) || 0
}


/**
 * Convierte los datos del reporte a formato CSV
 * @param {Object} datosReporte - Datos del reporte
 * @returns {string} - Contenido CSV
 */
export const convertirACSV = (datosReporte) => {
  let csv = 'Reporte Mensual - KELUMY\n'
  csv += `Período: ${datosReporte.periodo.mesAnio}\n`
  csv += `Fecha de Generación: ${datosReporte.fechaGeneracion}\n\n`
  csv += 'Métrica,Valor,Cambio (%)\n'
  
  Object.entries(datosReporte.metricas).forEach(([key, metrica]) => {
    const nombre = key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
    csv += `${nombre},${metrica.valor},${metrica.cambio}%\n`
  })
  
  return csv
}

/**
 * Convierte los datos del reporte a formato JSON
 * @param {Object} datosReporte - Datos del reporte
 * @returns {string} - Contenido JSON
 */
export const convertirAJSON = (datosReporte) => {
  return JSON.stringify(datosReporte, null, 2)
}

/**
 * Descarga un archivo con el contenido proporcionado
 * @param {string} contenido - Contenido del archivo
 * @param {string} nombreArchivo - Nombre del archivo
 * @param {string} tipoMime - Tipo MIME del archivo
 */
export const descargarArchivo = (contenido, nombreArchivo, tipoMime) => {
  const blob = new Blob([contenido], { type: tipoMime })
  const url = window.URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = nombreArchivo
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  window.URL.revokeObjectURL(url)
}

