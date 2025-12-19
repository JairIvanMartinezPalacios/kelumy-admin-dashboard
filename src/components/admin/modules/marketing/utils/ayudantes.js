// ========================================
// AYUDANTES - Funciones auxiliares para Marketing
// ========================================

import { ESTADOS_CAMPANA, TIPOS_CAMPANA, ETAPAS_EMBUDO, TEMPERATURAS_LEAD, ESTADOS_EMAIL } from './constantes'

// ========================================
// VALIDACIONES
// ========================================

/**
 * Valida si un estado de campaña es válido
 */
export const esEstadoValido = (estado) => {
  return Object.values(ESTADOS_CAMPANA).includes(estado)
}

/**
 * Valida si un tipo de campaña es válido
 */
export const esTipoValido = (tipo) => {
  return Object.values(TIPOS_CAMPANA).includes(tipo)
}

/**
 * Valida si un email tiene formato válido
 * 
 * @param {string} email - Email a validar
 * @returns {boolean} Si el email es válido
 */
export const validarEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

/**
 * Valida si un teléfono tiene formato válido
 * Acepta números con o sin espacios, guiones y paréntesis
 * 
 * @param {string} telefono - Teléfono a validar
 * @returns {boolean} Si el teléfono es válido
 */
export const validarTelefono = (telefono) => {
  // Remover espacios, guiones y paréntesis para validar
  const numeroLimpio = telefono.replace(/[\s\-\(\)]/g, '')
  // Validar que tenga entre 10 y 15 dígitos y que sean solo números
  const regex = /^\+?\d{10,15}$/
  return regex.test(numeroLimpio)
}

// ========================================
// CÁLCULOS DE MÉTRICAS
// ========================================

/**
 * Calcula el ROI (Retorno de Inversión)
 * @param {number} ingresos - Ingresos generados
 * @param {number} costo - Costo de la campaña
 * @returns {number} ROI en porcentaje
 */
export const calcularROI = (ingresos, costo) => {
  if (costo === 0) return 0
  return ((ingresos - costo) / costo) * 100
}

/**
 * Calcula el CAC (Costo de Adquisición de Cliente)
 * @param {number} costoTotal - Costo total de marketing
 * @param {number} nuevosClientes - Número de nuevos clientes
 * @returns {number} CAC
 */
export const calcularCAC = (costoTotal, nuevosClientes) => {
  if (nuevosClientes === 0) return 0
  return costoTotal / nuevosClientes
}

/**
 * Calcula el LTV (Valor de Vida del Cliente)
 * @param {number} valorPromedioCompra - Valor promedio de compra
 * @param {number} frecuenciaCompra - Frecuencia de compra por año
 * @param {number} vidaPromedioCliente - Años promedio que permanece el cliente
 * @returns {number} LTV
 */
export const calcularLTV = (valorPromedioCompra, frecuenciaCompra, vidaPromedioCliente) => {
  return valorPromedioCompra * frecuenciaCompra * vidaPromedioCliente
}

/**
 * Calcula la tasa de conversión
 * @param {number} conversiones - Número de conversiones
 * @param {number} visitas - Número de visitas
 * @returns {number} Tasa de conversión en porcentaje
 */
export const calcularTasaConversion = (conversiones, visitas) => {
  if (visitas === 0) return 0
  return (conversiones / visitas) * 100
}

// ========================================
// FILTROS Y BÚSQUEDA
// ========================================

/**
 * Filtra campañas por múltiples criterios
 */
export const filtrarCampanas = (campanas, filtros) => {
  return campanas.filter(campana => {
    // Filtro por estado
    if (filtros.estado && filtros.estado !== 'all' && campana.status !== filtros.estado) {
      return false
    }
    
    // Filtro por tipo
    if (filtros.tipo && filtros.tipo !== 'all' && campana.type !== filtros.tipo) {
      return false
    }
    
    // Filtro por búsqueda de texto
    if (filtros.searchTerm) {
      const termino = filtros.searchTerm.toLowerCase()
      const nombreMatch = campana.name?.toLowerCase().includes(termino)
      const descripcionMatch = campana.description?.toLowerCase().includes(termino)
      if (!nombreMatch && !descripcionMatch) {
        return false
      }
    }
    
    // Filtro por fecha desde
    if (filtros.fechaDesde) {
      const fechaInicioCampana = new Date(campana.startDate)
      const fechaDesde = new Date(filtros.fechaDesde)
      if (fechaInicioCampana < fechaDesde) {
        return false
      }
    }
    
    // Filtro por fecha hasta
    if (filtros.fechaHasta) {
      const fechaInicioCampana = new Date(campana.startDate)
      const fechaHasta = new Date(filtros.fechaHasta)
      if (fechaInicioCampana > fechaHasta) {
        return false
      }
    }
    
    // Filtro por rango de fechas
    if (filtros.fechaInicio && new Date(campana.startDate) < new Date(filtros.fechaInicio)) {
      return false
    }
    
    if (filtros.fechaFin && new Date(campana.endDate) > new Date(filtros.fechaFin)) {
      return false
    }
    
    return true
  })
}

/**
 * Ordena campañas por un criterio específico
 */
export const ordenarCampanas = (campanas, criterio, orden = 'asc') => {
  const copia = [...campanas]
  
  copia.sort((a, b) => {
    let valorA, valorB
    
    switch (criterio) {
      case 'nombre':
        valorA = a.name?.toLowerCase() || ''
        valorB = b.name?.toLowerCase() || ''
        break
      case 'fecha_inicio':
        valorA = new Date(a.startDate)
        valorB = new Date(b.startDate)
        break
      case 'fecha_fin':
        valorA = new Date(a.endDate)
        valorB = new Date(b.endDate)
        break
      case 'destinatarios':
        valorA = a.recipients || 0
        valorB = b.recipients || 0
        break
      case 'tasa_apertura':
        valorA = a.openRate || 0
        valorB = b.openRate || 0
        break
      case 'tasa_clics':
        valorA = a.clickRate || 0
        valorB = b.clickRate || 0
        break
      case 'roi':
        valorA = a.roi || 0
        valorB = b.roi || 0
        break
      default:
        valorA = a.name?.toLowerCase() || ''
        valorB = b.name?.toLowerCase() || ''
    }
    
    if (valorA < valorB) return orden === 'asc' ? -1 : 1
    if (valorA > valorB) return orden === 'asc' ? 1 : -1
    return 0
  })
  
  return copia
}

// ========================================
// GESTIÓN DE LEADS
// ========================================

/**
 * Calcula el score de un lead basado en comportamiento y datos
 */
export const calcularLeadScore = (lead) => {
  let score = 0
  
  // Puntos por comportamiento
  if (lead.cursosVistos > 0) score += 10
  if (lead.cursosCompletados > 0) score += 20
  if (lead.tiempoEnPlataforma > 30) score += 15 // minutos
  if (lead.paginasVisitadas > 5) score += 10
  
  // Puntos por interacciones
  if (lead.emailsAbiertos > 0) score += 5
  if (lead.clicsEnEmails > 0) score += 10
  if (lead.formulariosCompletados > 0) score += 15
  
  // Puntos por datos demográficos
  if (lead.edad >= 18 && lead.edad <= 35) score += 10
  if (lead.ubicacion === 'México') score += 5
  
  // Puntos por etapa del embudo
  const puntosPorEtapa = {
    [ETAPAS_EMBUDO.VISITANTE]: 0,
    [ETAPAS_EMBUDO.LEAD]: 20,
    [ETAPAS_EMBUDO.PROSPECTO]: 40,
    [ETAPAS_EMBUDO.CLIENTE]: 60,
    [ETAPAS_EMBUDO.CLIENTE_RECURRENTE]: 80
  }
  score += puntosPorEtapa[lead.etapa] || 0
  
  return Math.min(score, 100) // Máximo 100 puntos
}

/**
 * Determina la temperatura de un lead basado en su score
 */
export const determinarTemperaturaLead = (score) => {
  if (score >= 70) return TEMPERATURAS_LEAD.CALIENTE
  if (score >= 40) return TEMPERATURAS_LEAD.TIBIO
  return TEMPERATURAS_LEAD.FRIO
}

// ========================================
// SEGMENTACIÓN
// ========================================

/**
 * Verifica si un usuario cumple con los criterios de un segmento
 */
export const cumpleCriteriosSegmento = (usuario, criterios) => {
  // Por comportamiento
  if (criterios.comportamiento) {
    if (criterios.comportamiento.cursosVistosMin && usuario.cursosVistos < criterios.comportamiento.cursosVistosMin) {
      return false
    }
    if (criterios.comportamiento.cursosCompletadosMin && usuario.cursosCompletados < criterios.comportamiento.cursosCompletadosMin) {
      return false
    }
  }
  
  // Por demografía
  if (criterios.demografia) {
    if (criterios.demografia.edadMin && usuario.edad < criterios.demografia.edadMin) {
      return false
    }
    if (criterios.demografia.edadMax && usuario.edad > criterios.demografia.edadMax) {
      return false
    }
    if (criterios.demografia.ubicaciones && !criterios.demografia.ubicaciones.includes(usuario.ubicacion)) {
      return false
    }
  }
  
  // Por intereses
  if (criterios.intereses) {
    if (criterios.intereses.categorias && !criterios.intereses.categorias.some(cat => usuario.intereses?.includes(cat))) {
      return false
    }
  }
  
  // Por etapa del embudo
  if (criterios.etapa && usuario.etapa !== criterios.etapa) {
    return false
  }
  
  return true
}

// ========================================
// UTILIDADES GENERALES
// ========================================

/**
 * Genera un ID único para campañas
 */
export const generarIdCampana = () => {
  const timestamp = Date.now()
  const random = Math.floor(Math.random() * 1000)
  return `CAMP-${timestamp}-${random}`
}

/**
 * Genera un ID único para emails
 */
export const generarIdEmail = () => {
  const timestamp = Date.now()
  const random = Math.floor(Math.random() * 1000)
  return `EMAIL-${timestamp}-${random}`
}

/**
 * Valida formato de email
 */
export const esEmailValido = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

/**
 * Obtiene el color según el estado de la campaña
 */
export const obtenerColorEstado = (estado) => {
  const colores = {
    [ESTADOS_CAMPANA.ACTIVA]: 'text-green-300 bg-green-500/20 border-green-500/30',
    [ESTADOS_CAMPANA.COMPLETADA]: 'text-white/70 bg-white/10 border-white/20',
    [ESTADOS_CAMPANA.PAUSADA]: 'text-yellow-300 bg-yellow-500/20 border-yellow-500/30',
    [ESTADOS_CAMPANA.PROGRAMADA]: 'text-blue-300 bg-blue-500/20 border-blue-500/30'
  }
  return colores[estado] || colores[ESTADOS_CAMPANA.COMPLETADA]
}

/**
 * Obtiene el texto del estado en español
 */
export const obtenerTextoEstado = (estado) => {
  const textos = {
    [ESTADOS_CAMPANA.ACTIVA]: 'Activa',
    [ESTADOS_CAMPANA.COMPLETADA]: 'Completada',
    [ESTADOS_CAMPANA.PAUSADA]: 'Pausada',
    [ESTADOS_CAMPANA.PROGRAMADA]: 'Programada'
  }
  return textos[estado] || 'Desconocido'
}

/**
 * Obtiene el color según el estado del email
 */
export const obtenerColorEstadoEmail = (estado) => {
  const colores = {
    [ESTADOS_EMAIL.BORRADOR]: 'text-gray-400 bg-gray-500/20 border-gray-500/30',
    [ESTADOS_EMAIL.PROGRAMADO]: 'text-blue-400 bg-blue-500/20 border-blue-500/30',
    [ESTADOS_EMAIL.ENVIANDO]: 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30',
    [ESTADOS_EMAIL.ENVIADO]: 'text-green-400 bg-green-500/20 border-green-500/30',
    [ESTADOS_EMAIL.PAUSADO]: 'text-orange-400 bg-orange-500/20 border-orange-500/30',
    [ESTADOS_EMAIL.CANCELADO]: 'text-red-400 bg-red-500/20 border-red-500/30'
  }
  return colores[estado] || colores[ESTADOS_EMAIL.BORRADOR]
}

/**
 * Obtiene el texto del estado de email en español
 */
export const obtenerTextoEstadoEmail = (estado) => {
  const textos = {
    [ESTADOS_EMAIL.BORRADOR]: 'Borrador',
    [ESTADOS_EMAIL.PROGRAMADO]: 'Programado',
    [ESTADOS_EMAIL.ENVIANDO]: 'Enviando',
    [ESTADOS_EMAIL.ENVIADO]: 'Enviado',
    [ESTADOS_EMAIL.PAUSADO]: 'Pausado',
    [ESTADOS_EMAIL.CANCELADO]: 'Cancelado'
  }
  return textos[estado] || 'Desconocido'
}

// ========================================
// VALIDACIONES DE FORMULARIOS
// ========================================

/**
 * Valida los datos de una campaña
 * @param {Object} formData - Datos del formulario
 * @returns {Object} Objeto con errores (vacío si no hay errores)
 */
export const validarFormularioCampana = (formData) => {
  const errores = {}
  
  // Validar nombre
  if (!formData.name || formData.name.trim() === '') {
    errores.name = 'El nombre de la campaña es obligatorio'
  } else if (formData.name.trim().length < 3) {
    errores.name = 'El nombre debe tener al menos 3 caracteres'
  }
  
  // Validar fechas
  if (!formData.startDate) {
    errores.startDate = 'La fecha de inicio es obligatoria'
  }
  
  if (!formData.endDate) {
    errores.endDate = 'La fecha de fin es obligatoria'
  }
  
  // Validar que la fecha de fin sea posterior a la de inicio
  if (formData.startDate && formData.endDate) {
    const fechaInicio = new Date(formData.startDate)
    const fechaFin = new Date(formData.endDate)
    
    if (fechaFin < fechaInicio) {
      errores.endDate = 'La fecha de fin debe ser posterior a la fecha de inicio'
    }
  }
  
  // Validar presupuesto
  if (formData.budget && formData.budget !== '') {
    const presupuesto = parseFloat(formData.budget)
    if (isNaN(presupuesto) || presupuesto < 0) {
      errores.budget = 'El presupuesto debe ser un número válido mayor o igual a 0'
    }
  }
  
  // Validar destinatarios
  if (formData.recipients && formData.recipients !== '') {
    const destinatarios = parseInt(formData.recipients)
    if (isNaN(destinatarios) || destinatarios < 0) {
      errores.recipients = 'Los destinatarios deben ser un número entero válido mayor o igual a 0'
    }
  }
  
  return errores
}

/**
 * Valida los datos de una plantilla de email
 * @param {Object} formData - Datos del formulario
 * @returns {Object} Objeto con errores (vacío si no hay errores)
 */
export const validarPlantilla = (formData) => {
  const errores = {}
  
  if (!formData.name || formData.name.trim() === '') {
    errores.name = 'El nombre de la plantilla es obligatorio'
  } else if (formData.name.trim().length < 3) {
    errores.name = 'El nombre debe tener al menos 3 caracteres'
  }
  
  if (!formData.subject || formData.subject.trim() === '') {
    errores.subject = 'El asunto del email es obligatorio'
  }
  
  if (!formData.content || formData.content.trim() === '') {
    errores.content = 'El contenido del email es obligatorio'
  }
  
  return errores
}

/**
 * Valida los datos de un envío masivo de email
 * @param {Object} formData - Datos del formulario
 * @param {string} estadoEmail - Estado del email (para validaciones condicionales)
 * @returns {Object} Objeto con errores (vacío si no hay errores)
 */
export const validarEnvio = (formData, estadoEmail) => {
  const errores = {}
  
  if (!formData.subject || formData.subject.trim() === '') {
    errores.subject = 'El asunto del email es obligatorio'
  }
  
  if (!formData.segmentId) {
    errores.segmentId = 'Debes seleccionar un segmento de audiencia'
  }
  
  if (!formData.content || formData.content.trim() === '') {
    errores.content = 'El contenido del email es obligatorio'
  }
  
  if (estadoEmail === ESTADOS_EMAIL.PROGRAMADO && !formData.scheduledDate) {
    errores.scheduledDate = 'Debes especificar la fecha y hora de envío'
  }
  
  return errores
}

/**
 * Valida los datos de un segmento de audiencia
 * @param {Object} formData - Datos del formulario
 * @returns {Object} Objeto con errores (vacío si no hay errores)
 */
export const validarSegmento = (formData) => {
  const errores = {}
  
  if (!formData.name || formData.name.trim() === '') {
    errores.name = 'El nombre del segmento es obligatorio'
  } else if (formData.name.trim().length < 3) {
    errores.name = 'El nombre debe tener al menos 3 caracteres'
  }
  
  if (!formData.category) {
    errores.category = 'Debes seleccionar una categoría'
  }
  
  return errores
}

