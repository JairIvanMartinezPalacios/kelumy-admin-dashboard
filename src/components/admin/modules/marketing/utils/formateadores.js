// ========================================
// FORMATEADORES - Formateo de datos para Marketing
// ========================================

// ========================================
// FORMATEO DE MONEDA
// ========================================

/**
 * Formatea un número como moneda mexicana (MXN)
 * @param {number} cantidad - Cantidad a formatear
 * @param {boolean} mostrarSimbolo - Si mostrar el símbolo de moneda
 * @returns {string} Cantidad formateada
 */
export const formatearMoneda = (cantidad, mostrarSimbolo = true) => {
  if (cantidad === null || cantidad === undefined || isNaN(cantidad)) {
    return mostrarSimbolo ? '$0.00' : '0.00'
  }
  
  return new Intl.NumberFormat('es-MX', {
    style: mostrarSimbolo ? 'currency' : 'decimal',
    currency: 'MXN',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(cantidad)
}

/**
 * Formatea un número como moneda sin símbolo
 */
export const formatearMonedaSinSimbolo = (cantidad) => {
  return formatearMoneda(cantidad, false)
}

// ========================================
// FORMATEO DE PORCENTAJES
// ========================================

/**
 * Formatea un número como porcentaje
 * @param {number} valor - Valor a formatear (0-100)
 * @param {number} decimales - Número de decimales
 * @returns {string} Porcentaje formateado
 */
export const formatearPorcentaje = (valor, decimales = 1) => {
  if (valor === null || valor === undefined || isNaN(valor)) {
    return '0%'
  }
  
  return `${Number(valor).toFixed(decimales)}%`
}

/**
 * Formatea un número decimal como porcentaje (0.255 -> 25.5%)
 */
export const formatearDecimalAPorcentaje = (valor, decimales = 1) => {
  if (valor === null || valor === undefined || isNaN(valor)) {
    return '0%'
  }
  
  return `${(Number(valor) * 100).toFixed(decimales)}%`
}

// ========================================
// FORMATEO DE FECHAS
// ========================================

/**
 * Formatea una fecha en formato mexicano
 * @param {Date|string} fecha - Fecha a formatear
 * @param {boolean} incluirHora - Si incluir la hora
 * @returns {string} Fecha formateada
 */
export const formatearFecha = (fecha, incluirHora = false) => {
  if (!fecha) return '-'
  
  const fechaObj = fecha instanceof Date ? fecha : new Date(fecha)
  
  if (isNaN(fechaObj.getTime())) {
    return '-'
  }
  
  const opciones = {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }
  
  if (incluirHora) {
    opciones.hour = '2-digit'
    opciones.minute = '2-digit'
  }
  
  return fechaObj.toLocaleDateString('es-MX', opciones)
}

/**
 * Formatea una fecha en formato corto (DD/MM/YYYY)
 */
export const formatearFechaCorta = (fecha) => {
  if (!fecha) return '-'
  
  const fechaObj = fecha instanceof Date ? fecha : new Date(fecha)
  
  if (isNaN(fechaObj.getTime())) {
    return '-'
  }
  
  return fechaObj.toLocaleDateString('es-MX', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  })
}

/**
 * Formatea una fecha relativa (hace X días)
 */
export const formatearFechaRelativa = (fecha) => {
  if (!fecha) return '-'
  
  const fechaObj = fecha instanceof Date ? fecha : new Date(fecha)
  const ahora = new Date()
  const diferencia = ahora - fechaObj
  const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24))
  
  if (dias === 0) return 'Hoy'
  if (dias === 1) return 'Ayer'
  if (dias < 7) return `Hace ${dias} días`
  if (dias < 30) {
    const semanas = Math.floor(dias / 7)
    return `Hace ${semanas} ${semanas === 1 ? 'semana' : 'semanas'}`
  }
  if (dias < 365) {
    const meses = Math.floor(dias / 30)
    return `Hace ${meses} ${meses === 1 ? 'mes' : 'meses'}`
  }
  
  const años = Math.floor(dias / 365)
  return `Hace ${años} ${años === 1 ? 'año' : 'años'}`
}

/**
 * Formatea solo la hora de una fecha (HH:MM)
 * 
 * @param {Date|string} fecha - Fecha de la cual extraer la hora
 * @returns {string} Hora formateada (HH:MM)
 */
export const formatearHora = (fecha) => {
  if (!fecha) return '-'
  
  const fechaObj = fecha instanceof Date ? fecha : new Date(fecha)
  
  if (isNaN(fechaObj.getTime())) {
    return '-'
  }
  
  return fechaObj.toLocaleTimeString('es-MX', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  })
}

// ========================================
// FORMATEO DE NÚMEROS
// ========================================

/**
 * Formatea un número con separadores de miles
 * @param {number} numero - Número a formatear
 * @returns {string} Número formateado
 */
export const formatearNumero = (numero) => {
  if (numero === null || numero === undefined || isNaN(numero)) {
    return '0'
  }
  
  return new Intl.NumberFormat('es-MX').format(numero)
}

/**
 * Formatea un número grande con abreviación (1.5K, 2.3M)
 */
export const formatearNumeroGrande = (numero) => {
  if (numero === null || numero === undefined || isNaN(numero)) {
    return '0'
  }
  
  if (numero >= 1000000) {
    return `${(numero / 1000000).toFixed(1)}M`
  }
  if (numero >= 1000) {
    return `${(numero / 1000).toFixed(1)}K`
  }
  
  return numero.toString()
}

// ========================================
// FORMATEO DE DURACIÓN
// ========================================

/**
 * Formatea una duración en minutos a formato legible
 * @param {number} minutos - Duración en minutos
 * @returns {string} Duración formateada
 */
export const formatearDuracion = (minutos) => {
  if (!minutos || minutos === 0) return '0 min'
  
  const horas = Math.floor(minutos / 60)
  const mins = minutos % 60
  
  if (horas === 0) {
    return `${mins} min`
  }
  
  if (mins === 0) {
    return `${horas} ${horas === 1 ? 'hora' : 'horas'}`
  }
  
  return `${horas}h ${mins}min`
}

// ========================================
// FORMATEO DE MÉTRICAS
// ========================================

/**
 * Formatea el ROI con color según el valor
 */
export const formatearROI = (roi) => {
  const valor = Number(roi) || 0
  const formateado = formatearPorcentaje(valor, 2)
  
  if (valor > 0) {
    return { texto: `+${formateado}`, color: 'text-green-400' }
  }
  if (valor < 0) {
    return { texto: formateado, color: 'text-red-400' }
  }
  
  return { texto: formateado, color: 'text-white/70' }
}

/**
 * Formatea una tasa de conversión con indicador visual
 */
export const formatearTasaConversion = (tasa) => {
  const valor = Number(tasa) || 0
  
  let color = 'text-white/70'
  if (valor >= 5) color = 'text-green-400'
  else if (valor >= 2) color = 'text-yellow-400'
  else if (valor > 0) color = 'text-orange-400'
  
  return {
    texto: formatearPorcentaje(valor, 2),
    color,
    esBuena: valor >= 5
  }
}

// ========================================
// FORMATEO DE TEXTO
// ========================================

/**
 * Trunca un texto a una longitud máxima
 */
export const truncarTexto = (texto, longitudMaxima = 100) => {
  if (!texto) return ''
  if (texto.length <= longitudMaxima) return texto
  return texto.substring(0, longitudMaxima) + '...'
}

/**
 * Capitaliza la primera letra de un texto
 */
export const capitalizar = (texto) => {
  if (!texto) return ''
  return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase()
}

/**
 * Convierte un texto a formato slug (URL-friendly)
 */
export const crearSlug = (texto) => {
  if (!texto) return ''
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Elimina acentos
    .replace(/[^a-z0-9]+/g, '-') // Reemplaza caracteres especiales con guiones
    .replace(/^-+|-+$/g, '') // Elimina guiones al inicio y final
}

