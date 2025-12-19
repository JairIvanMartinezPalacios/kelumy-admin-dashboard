// ========================================
// SUBCOMPONENTE - Reportes Básicos (Exportar PDF/Excel)
// ========================================

import React, { useState } from 'react'
import { Download, FileText, FileSpreadsheet, Calendar, Filter } from 'lucide-react'
import { FORMATOS_EXPORTACION, PERIODOS_ANALISIS } from '../utils'
import { formatearFechaCorta } from '../utils'

/**
 * Componente para generar y exportar reportes básicos
 * 
 * @param {Object} props
 * @param {Array} props.campanas - Lista de campañas
 * @param {Object} props.metricas - Métricas calculadas
 * @returns {JSX.Element} Reportes básicos
 */
const ReportesBasicos = ({ campanas = [], metricas = {} }) => {
  const [formatoExportacion, setFormatoExportacion] = useState(FORMATOS_EXPORTACION.PDF)
  const [periodoReporte, setPeriodoReporte] = useState(PERIODOS_ANALISIS.ULTIMOS_30_DIAS)
  const [generandoReporte, setGenerandoReporte] = useState(false)
  
  // ========================================
  // FUNCIONES DE EXPORTACIÓN
  // ========================================
  
  const generarReporte = async () => {
    setGenerandoReporte(true)
    
    // Simular generación de reporte
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Aquí iría la lógica real de generación de reportes
    const nombreArchivo = `reporte-marketing-${new Date().toISOString().split('T')[0]}.${formatoExportacion}`
    
    // Simular descarga
    console.log(`Generando reporte: ${nombreArchivo}`)
    console.log(`Formato: ${formatoExportacion}`)
    console.log(`Período: ${periodoReporte}`)
    console.log(`Campañas incluidas: ${campanas.length}`)
    
    // En producción, aquí se generaría el archivo real
    alert(`Reporte ${formatoExportacion.toUpperCase()} generado: ${nombreArchivo}`)
    
    setGenerandoReporte(false)
  }
  
  // ========================================
  // RENDER
  // ========================================
  
  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-yellow-500/20 rounded-lg">
          <Download className="text-yellow-400" size={20} />
        </div>
        <h3 className="text-xl font-bold text-white">Reportes Exportables</h3>
      </div>
      
      {/* Configuración del reporte */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-white mb-2">
            <FileText className="inline mr-2" size={16} />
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
        
        <div>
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
            <option value={PERIODOS_ANALISIS.PERSONALIZADO} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Personalizado</option>
          </select>
        </div>
      </div>
      
      {/* Información del reporte */}
      <div className="bg-white/5 rounded-lg p-4 mb-6">
        <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
          <Filter size={16} />
          Contenido del Reporte
        </h4>
        <ul className="space-y-2 text-white/70 text-sm">
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-purple-400 rounded-full"></span>
            Métricas principales (ROI, CAC, LTV, Tasa de Conversión)
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-purple-400 rounded-full"></span>
            Resumen de campañas ({campanas.length} campañas)
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-purple-400 rounded-full"></span>
            Análisis de canales de marketing
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-purple-400 rounded-full"></span>
            Embudo de conversión
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-purple-400 rounded-full"></span>
            Gráficos y visualizaciones
          </li>
        </ul>
      </div>
      
      {/* Botón de generación */}
      <button
        onClick={generarReporte}
        disabled={generandoReporte}
        className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg flex items-center justify-center gap-2 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {generandoReporte ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            Generando reporte...
          </>
        ) : (
          <>
            {formatoExportacion === FORMATOS_EXPORTACION.PDF ? (
              <FileText size={20} />
            ) : formatoExportacion === FORMATOS_EXPORTACION.EXCEL ? (
              <FileSpreadsheet size={20} />
            ) : (
              <Download size={20} />
            )}
            Generar Reporte {formatoExportacion.toUpperCase()}
          </>
        )}
      </button>
      
      {/* Reportes recientes */}
      <div className="mt-6 pt-6 border-t border-white/10">
        <h4 className="text-white font-semibold mb-4">Reportes Recientes</h4>
        <div className="space-y-2">
          {[
            { nombre: 'reporte-marketing-2024-01-15.pdf', fecha: '2024-01-15', formato: 'PDF' },
            { nombre: 'reporte-marketing-2024-01-10.xlsx', fecha: '2024-01-10', formato: 'Excel' },
            { nombre: 'reporte-marketing-2024-01-05.pdf', fecha: '2024-01-05', formato: 'PDF' }
          ].map((reporte, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all animate-fadeInUp"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-3">
                {reporte.formato === 'PDF' ? (
                  <FileText className="text-red-400" size={18} />
                ) : (
                  <FileSpreadsheet className="text-green-400" size={18} />
                )}
                <div>
                  <p className="text-white text-sm">{reporte.nombre}</p>
                  <p className="text-white/50 text-xs">{formatearFechaCorta(reporte.fecha)}</p>
                </div>
              </div>
              <button className="p-2 hover:bg-white/10 rounded-lg transition-all">
                <Download className="text-white/70 hover:text-white" size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ReportesBasicos

