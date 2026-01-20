// ========================================
// CONSTANTES - Reporte Mensual
// ========================================

// Formatos de exportación disponibles
export const FORMATOS_EXPORTACION = {
  PDF: 'pdf',
  EXCEL: 'excel',
  CSV: 'csv',
  JSON: 'json'
}

// Opciones de período para el reporte
export const PERIODOS_REPORTE = {
  MES_ACTUAL: 'mes_actual',
  MES_ANTERIOR: 'mes_anterior',
  TRIMESTRE: 'trimestre',
  ANO_ACTUAL: 'ano_actual',
  PERSONALIZADO: 'personalizado'
}

// Etiquetas para los períodos
export const ETIQUETAS_PERIODO = {
  [PERIODOS_REPORTE.MES_ACTUAL]: 'Mes Actual',
  [PERIODOS_REPORTE.MES_ANTERIOR]: 'Mes Anterior',
  [PERIODOS_REPORTE.TRIMESTRE]: 'Últimos 3 Meses',
  [PERIODOS_REPORTE.ANO_ACTUAL]: 'Año Actual',
  [PERIODOS_REPORTE.PERSONALIZADO]: 'Período Personalizado'
}

// Tipos de datos para el reporte
export const TIPOS_DATOS_REPORTE = {
  METRICAS: 'metricas',
  GRAFICOS: 'graficos',
  DETALLE: 'detalle',
  RESUMEN: 'resumen'
}

