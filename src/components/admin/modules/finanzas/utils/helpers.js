// ========================================
// FUNCIONES AUXILIARES - Módulo de Finanzas
// ========================================

/**
 * Formatea un monto como moneda mexicana
 * @param {number} monto - Monto a formatear
 * @param {string} moneda - Código de moneda (default: 'MXN')
 * @returns {string} Monto formateado
 */
export const formatearMoneda = (monto, moneda = 'MXN') => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: moneda,
    minimumFractionDigits: 2
  }).format(monto)
}

/**
 * Formatea una fecha a formato legible
 * @param {string|Date} fecha - Fecha a formatear
 * @returns {string} Fecha formateada
 */
export const formatearFecha = (fecha) => {
  if (!fecha) return 'N/A'
  const fechaObj = typeof fecha === 'string' ? new Date(fecha) : fecha
  return new Intl.DateTimeFormat('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(fechaObj)
}

/**
 * Formatea una fecha corta (solo fecha)
 * @param {string|Date} fecha - Fecha a formatear
 * @returns {string} Fecha formateada
 */
export const formatearFechaCorta = (fecha) => {
  if (!fecha) return 'N/A'
  const fechaObj = typeof fecha === 'string' ? new Date(fecha) : fecha
  return new Intl.DateTimeFormat('es-MX', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(fechaObj)
}

/**
 * Obtiene el color según el estado de la transacción
 * @param {string} estado - Estado de la transacción
 * @returns {string} Clase de color de Tailwind
 */
export const getEstadoColor = (estado) => {
  const colores = {
    completada: 'bg-green-100 text-green-800 border-green-200',
    pendiente: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    cancelada: 'bg-red-100 text-red-800 border-red-200',
    reembolsada: 'bg-purple-100 text-purple-800 border-purple-200',
    en_proceso: 'bg-blue-100 text-blue-800 border-blue-200'
  }
  return colores[estado] || 'bg-gray-100 text-gray-800 border-gray-200'
}

/**
 * Obtiene el texto legible del estado
 * @param {string} estado - Estado de la transacción
 * @returns {string} Texto del estado
 */
export const getEstadoTexto = (estado) => {
  const textos = {
    completada: 'Completada',
    pendiente: 'Pendiente',
    cancelada: 'Cancelada',
    reembolsada: 'Reembolsada',
    en_proceso: 'En Proceso'
  }
  return textos[estado] || estado
}

/**
 * Obtiene el color según el tipo de transacción
 * @param {string} tipo - Tipo de transacción (ingreso, egreso, transferencia)
 * @returns {string} Clase de color de Tailwind
 */
export const getTipoColor = (tipo) => {
  const colores = {
    ingreso: 'text-green-600',
    egreso: 'text-red-600',
    transferencia: 'text-blue-600'
  }
  return colores[tipo] || 'text-gray-600'
}

/**
 * Obtiene el icono según el tipo de transacción
 * @param {string} tipo - Tipo de transacción
 * @returns {string} Nombre del icono
 */
export const getTipoIcono = (tipo) => {
  const iconos = {
    ingreso: 'TrendingUp',
    egreso: 'TrendingDown',
    transferencia: 'ArrowLeftRight'
  }
  return iconos[tipo] || 'DollarSign'
}

/**
 * Calcula el total de ingresos
 * @param {Array} transacciones - Array de transacciones
 * @returns {number} Total de ingresos
 */
export const calcularIngresosTotales = (transacciones) => {
  return transacciones
    .filter(t => t.tipo === 'ingreso' && t.estado === 'completada')
    .reduce((total, t) => total + (t.monto || 0), 0)
}

/**
 * Calcula el total de gastos
 * @param {Array} transacciones - Array de transacciones
 * @returns {number} Total de gastos
 */
export const calcularGastosTotales = (transacciones) => {
  return transacciones
    .filter(t => t.tipo === 'egreso' && t.estado === 'completada')
    .reduce((total, t) => total + Math.abs(t.monto || 0), 0)
}

/**
 * Calcula el beneficio neto
 * @param {Array} transacciones - Array de transacciones
 * @returns {number} Beneficio neto
 */
export const calcularBeneficioNeto = (transacciones) => {
  const ingresos = calcularIngresosTotales(transacciones)
  const gastos = calcularGastosTotales(transacciones)
  return ingresos - gastos
}

/**
 * Calcula el margen de ganancia
 * @param {Array} transacciones - Array de transacciones
 * @returns {number} Margen de ganancia en porcentaje
 */
export const calcularMargen = (transacciones) => {
  const ingresos = calcularIngresosTotales(transacciones)
  const gastos = calcularGastosTotales(transacciones)
  if (ingresos === 0) return 0
  return ((ingresos - gastos) / ingresos) * 100
}

/**
 * Filtra transacciones según criterios
 * @param {Array} transacciones - Array de transacciones
 * @param {Object} filtros - Objeto con filtros a aplicar
 * @returns {Array} Transacciones filtradas
 */
export const filtrarTransacciones = (transacciones, filtros) => {
  return transacciones.filter(transaccion => {
    // Filtro por tipo
    if (filtros.tipo && filtros.tipo !== 'todos' && transaccion.tipo !== filtros.tipo) {
      return false
    }

    // Filtro por estado
    if (filtros.estado && filtros.estado !== 'todos' && transaccion.estado !== filtros.estado) {
      return false
    }

    // Filtro por categoría
    if (filtros.categoria && filtros.categoria !== 'todas' && transaccion.categoria !== filtros.categoria) {
      return false
    }

    // Filtro por método de pago
    if (filtros.metodoPago && filtros.metodoPago !== 'todos' && transaccion.metodoPago !== filtros.metodoPago) {
      return false
    }

    // Filtro por rango de fechas
    if (filtros.fechaDesde) {
      const fechaDesde = new Date(filtros.fechaDesde)
      const fechaTransaccion = new Date(transaccion.fecha)
      if (fechaTransaccion < fechaDesde) return false
    }

    if (filtros.fechaHasta) {
      const fechaHasta = new Date(filtros.fechaHasta)
      fechaHasta.setHours(23, 59, 59, 999)
      const fechaTransaccion = new Date(transaccion.fecha)
      if (fechaTransaccion > fechaHasta) return false
    }

    // Filtro por rango de montos
    if (filtros.montoMinimo !== undefined && Math.abs(transaccion.monto) < filtros.montoMinimo) {
      return false
    }

    if (filtros.montoMaximo !== undefined && Math.abs(transaccion.monto) > filtros.montoMaximo) {
      return false
    }

    // Filtro por búsqueda de texto
    if (filtros.busqueda) {
      const busqueda = filtros.busqueda.toLowerCase()
      const textoBusqueda = [
        transaccion.id,
        transaccion.descripcion,
        transaccion.cliente,
        transaccion.referencia
      ].join(' ').toLowerCase()
      
      if (!textoBusqueda.includes(busqueda)) {
        return false
      }
    }

    return true
  })
}

/**
 * Ordena transacciones según campo y dirección
 * @param {Array} transacciones - Array de transacciones
 * @param {string} campo - Campo por el cual ordenar
 * @param {string} direccion - Dirección de ordenamiento ('asc' o 'desc')
 * @returns {Array} Transacciones ordenadas
 */
export const ordenarTransacciones = (transacciones, campo, direccion = 'desc') => {
  return [...transacciones].sort((a, b) => {
    let valorA = a[campo]
    let valorB = b[campo]

    // Manejo especial para fechas
    if (campo === 'fecha' || campo === 'fechaCompletada') {
      valorA = new Date(valorA || 0)
      valorB = new Date(valorB || 0)
    }

    // Manejo especial para montos
    if (campo === 'monto' || campo === 'neto') {
      valorA = Math.abs(valorA || 0)
      valorB = Math.abs(valorB || 0)
    }

    // Comparación
    if (valorA < valorB) return direccion === 'asc' ? -1 : 1
    if (valorA > valorB) return direccion === 'asc' ? 1 : -1
    return 0
  })
}

/**
 * Agrupa transacciones por período (día, semana, mes, año)
 * @param {Array} transacciones - Array de transacciones
 * @param {string} periodo - Período de agrupación ('dia', 'semana', 'mes', 'año')
 * @returns {Object} Transacciones agrupadas
 */
export const agruparPorPeriodo = (transacciones, periodo = 'mes') => {
  const agrupadas = {}

  transacciones.forEach(transaccion => {
    const fecha = new Date(transaccion.fecha)
    let clave

    switch (periodo) {
      case 'dia':
        clave = fecha.toISOString().split('T')[0]
        break
      case 'semana':
        const inicioSemana = new Date(fecha)
        inicioSemana.setDate(fecha.getDate() - fecha.getDay())
        clave = inicioSemana.toISOString().split('T')[0]
        break
      case 'mes':
        clave = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}`
        break
      case 'año':
        clave = fecha.getFullYear().toString()
        break
      default:
        clave = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}`
    }

    if (!agrupadas[clave]) {
      agrupadas[clave] = []
    }
    agrupadas[clave].push(transaccion)
  })

  return agrupadas
}

/**
 * Genera estadísticas de transacciones
 * @param {Array} transacciones - Array de transacciones
 * @returns {Object} Objeto con estadísticas
 */
export const generarEstadisticas = (transacciones) => {
  const ingresos = calcularIngresosTotales(transacciones)
  const gastos = calcularGastosTotales(transacciones)
  const beneficio = calcularBeneficioNeto(transacciones)
  const margen = calcularMargen(transacciones)

  const porEstado = transacciones.reduce((acc, t) => {
    acc[t.estado] = (acc[t.estado] || 0) + 1
    return acc
  }, {})

  const porTipo = transacciones.reduce((acc, t) => {
    acc[t.tipo] = (acc[t.tipo] || 0) + 1
    return acc
  }, {})

  const porCategoria = transacciones.reduce((acc, t) => {
    acc[t.categoria] = (acc[t.categoria] || 0) + 1
    return acc
  }, {})

  return {
    ingresos,
    gastos,
    beneficio,
    margen: margen.toFixed(2),
    totalTransacciones: transacciones.length,
    porEstado,
    porTipo,
    porCategoria
  }
}

