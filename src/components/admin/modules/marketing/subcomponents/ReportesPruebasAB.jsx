// ========================================
// SUBCOMPONENTE - Reportes de Pruebas A/B
// ========================================

import React, { useState } from 'react'
import { FileText, Download, Calendar, Filter, BarChart3, TrendingUp, CheckCircle, Clock } from 'lucide-react'
import { FORMATOS_EXPORTACION, PERIODOS_ANALISIS } from '../utils'
import { formatearFechaCorta } from '../utils'

/**
 * Componente para generar y exportar reportes de pruebas A/B
 * 
 * @param {Object} props
 * @param {Array} props.pruebas - Lista de pruebas A/B
 * @returns {JSX.Element} Reportes de pruebas A/B
 */
const ReportesPruebasAB = ({ pruebas = [] }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado para el formato de exportación seleccionado
  const [formatoExportacion, setFormatoExportacion] = useState(FORMATOS_EXPORTACION.PDF)
  
  // Estado para el período del reporte
  const [periodoReporte, setPeriodoReporte] = useState(PERIODOS_ANALISIS.ULTIMOS_30_DIAS)
  
  // Estado para el filtro de tipo de prueba
  const [filtroTipo, setFiltroTipo] = useState('all')
  
  // Estado para indicar si se está generando el reporte
  const [generandoReporte, setGenerandoReporte] = useState(false)

  // ========================================
  // FUNCIONES DE EXPORTACIÓN
  // ========================================

  /**
   * Genera y descarga el reporte de pruebas A/B
   */
  const generarReporte = async () => {
    setGenerandoReporte(true)
    
    // Simular generación de reporte
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Filtrar pruebas según el período y tipo
    const pruebasFiltradas = pruebas.filter(prueba => {
      // Filtrar por tipo
      if (filtroTipo !== 'all' && prueba.tipo !== filtroTipo) {
        return false
      }
      
      // Filtrar por período (lógica simplificada)
      // En producción, se implementaría la lógica real de filtrado por fecha
      return true
    })
    
    // Generar nombre del archivo
    const fecha = new Date().toISOString().split('T')[0]
    const nombreArchivo = `reporte-pruebas-ab-${fecha}.${formatoExportacion}`
    
    // Simular descarga
    console.log(`Generando reporte: ${nombreArchivo}`)
    console.log(`Formato: ${formatoExportacion}`)
    console.log(`Período: ${periodoReporte}`)
    console.log(`Pruebas incluidas: ${pruebasFiltradas.length}`)
    
    // En producción, aquí se generaría el archivo real
    alert(`Reporte ${formatoExportacion.toUpperCase()} generado: ${nombreArchivo}`)
    
    setGenerandoReporte(false)
  }

  // ========================================
  // CÁLCULOS DE ESTADÍSTICAS
  // ========================================

  /**
   * Calcula estadísticas generales de las pruebas
   */
  const estadisticas = {
    total: pruebas.length,
    completadas: pruebas.filter(p => p.estado === 'completada').length,
    enCurso: pruebas.filter(p => p.estado === 'en_curso').length,
    tasaExito: pruebas.length > 0 
      ? (pruebas.filter(p => p.ganador).length / pruebas.length * 100).toFixed(1)
      : 0
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-indigo-500/20 rounded-lg">
          <FileText className="text-indigo-400" size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Reportes de Pruebas A/B</h3>
          <p className="text-sm text-white/70">Genera y exporta reportes detallados de tus pruebas A/B</p>
        </div>
      </div>

      {/* Estadísticas Rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-white/50 mb-1">Total de Pruebas</p>
              <p className="text-2xl font-bold text-white">{estadisticas.total}</p>
            </div>
            <BarChart3 className="text-white/30" size={24} />
          </div>
        </div>
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-white/50 mb-1">Completadas</p>
              <p className="text-2xl font-bold text-green-400">{estadisticas.completadas}</p>
            </div>
            <CheckCircle className="text-green-400/30" size={24} />
          </div>
        </div>
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-white/50 mb-1">En Curso</p>
              <p className="text-2xl font-bold text-yellow-400">{estadisticas.enCurso}</p>
            </div>
            <Clock className="text-yellow-400/30" size={24} />
          </div>
        </div>
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-white/50 mb-1">Tasa de Éxito</p>
              <p className="text-2xl font-bold text-blue-400">{estadisticas.tasaExito}%</p>
            </div>
            <TrendingUp className="text-blue-400/30" size={24} />
          </div>
        </div>
      </div>

      {/* Configuración del Reporte */}
      <div className="space-y-4">
        {/* Filtros */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Período */}
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <label className="block text-sm font-medium text-white mb-2">
              <Calendar className="inline mr-2" size={16} />
              Período del Reporte
            </label>
            <select
              value={periodoReporte}
              onChange={(e) => setPeriodoReporte(e.target.value)}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
              style={{ color: 'white' }}
            >
              <option value={PERIODOS_ANALISIS.HOY} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Hoy</option>
              <option value={PERIODOS_ANALISIS.AYER} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Ayer</option>
              <option value={PERIODOS_ANALISIS.ULTIMOS_7_DIAS} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Últimos 7 días</option>
              <option value={PERIODOS_ANALISIS.ULTIMOS_30_DIAS} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Últimos 30 días</option>
              <option value={PERIODOS_ANALISIS.ULTIMOS_90_DIAS} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Últimos 90 días</option>
              <option value={PERIODOS_ANALISIS.MES_ACTUAL} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Mes actual</option>
              <option value={PERIODOS_ANALISIS.MES_ANTERIOR} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Mes anterior</option>
              <option value={PERIODOS_ANALISIS.AÑO_ACTUAL} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Año actual</option>
            </select>
          </div>

          {/* Tipo de Prueba */}
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <label className="block text-sm font-medium text-white mb-2">
              <Filter className="inline mr-2" size={16} />
              Tipo de Prueba
            </label>
            <select
              value={filtroTipo}
              onChange={(e) => setFiltroTipo(e.target.value)}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
              style={{ color: 'white' }}
            >
              <option value="all" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Todos los tipos</option>
              <option value="sujeto" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Sujetos</option>
              <option value="contenido" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Contenido</option>
              <option value="horario" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Horarios</option>
              <option value="cta" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>CTAs</option>
              <option value="diseno" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Diseño</option>
            </select>
          </div>
        </div>

        {/* Formato de Exportación */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <label className="block text-sm font-medium text-white mb-2">
            <Download className="inline mr-2" size={16} />
            Formato de Exportación
          </label>
          <select
            value={formatoExportacion}
            onChange={(e) => setFormatoExportacion(e.target.value)}
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
            style={{ color: 'white' }}
          >
            <option value={FORMATOS_EXPORTACION.PDF} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>PDF</option>
            <option value={FORMATOS_EXPORTACION.EXCEL} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Excel (.xlsx)</option>
            <option value={FORMATOS_EXPORTACION.CSV} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>CSV</option>
            <option value={FORMATOS_EXPORTACION.JSON} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>JSON</option>
          </select>
        </div>

        {/* Botón de Generar Reporte */}
        <button
          onClick={generarReporte}
          disabled={generandoReporte}
          className="w-full px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-600/50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
        >
          {generandoReporte ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Generando reporte...
            </>
          ) : (
            <>
              <Download size={20} />
              Generar y Descargar Reporte
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default ReportesPruebasAB

