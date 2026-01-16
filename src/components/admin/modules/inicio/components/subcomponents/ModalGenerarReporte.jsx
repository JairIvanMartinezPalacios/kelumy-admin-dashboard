// ========================================
// SUBCOMPONENTE - Modal para Generar Reporte Mensual
// ========================================

import React, { useState, useEffect } from 'react'
import { X, Calendar, FileText, Download, Loader } from 'lucide-react'
import { 
  FORMATOS_EXPORTACION, 
  PERIODOS_REPORTE, 
  ETIQUETAS_PERIODO 
} from '../../utils'

/**
 * Modal para configurar y generar reporte mensual
 * @param {Object} props - Propiedades del componente
 * @param {boolean} props.isOpen - Indica si el modal está abierto
 * @param {Function} props.onClose - Función para cerrar el modal
 * @param {Function} props.onGenerar - Función que se ejecuta al generar el reporte
 * @returns {JSX.Element} Modal de generación de reporte
 */
const ModalGenerarReporte = ({ isOpen, onClose, onGenerar }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  const [periodo, setPeriodo] = useState(PERIODOS_REPORTE.MES_ACTUAL)
  const [formatoExportacion, setFormatoExportacion] = useState(FORMATOS_EXPORTACION.PDF)
  const [fechaInicio, setFechaInicio] = useState('')
  const [fechaFin, setFechaFin] = useState('')
  const [generando, setGenerando] = useState(false)

  // ========================================
  // EFECTOS
  // ========================================
  
  // Establecer fechas por defecto al cambiar el período
  useEffect(() => {
    const hoy = new Date()
    
    switch (periodo) {
      case PERIODOS_REPORTE.MES_ACTUAL:
        const inicioMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1)
        const finMes = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0)
        setFechaInicio(inicioMes.toISOString().split('T')[0])
        setFechaFin(finMes.toISOString().split('T')[0])
        break
      case PERIODOS_REPORTE.MES_ANTERIOR:
        const inicioMesAnterior = new Date(hoy.getFullYear(), hoy.getMonth() - 1, 1)
        const finMesAnterior = new Date(hoy.getFullYear(), hoy.getMonth(), 0)
        setFechaInicio(inicioMesAnterior.toISOString().split('T')[0])
        setFechaFin(finMesAnterior.toISOString().split('T')[0])
        break
      case PERIODOS_REPORTE.TRIMESTRE:
        const inicioTrimestre = new Date(hoy.getFullYear(), hoy.getMonth() - 2, 1)
        const finTrimestre = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0)
        setFechaInicio(inicioTrimestre.toISOString().split('T')[0])
        setFechaFin(finTrimestre.toISOString().split('T')[0])
        break
      case PERIODOS_REPORTE.ANO_ACTUAL:
        const inicioAno = new Date(hoy.getFullYear(), 0, 1)
        const finAno = new Date(hoy.getFullYear(), 11, 31)
        setFechaInicio(inicioAno.toISOString().split('T')[0])
        setFechaFin(finAno.toISOString().split('T')[0])
        break
      default:
        break
    }
  }, [periodo])

  // ========================================
  // MANEJO DE EVENTOS
  // ========================================
  
  // Manejar generación del reporte
  const handleGenerar = async () => {
    setGenerando(true)
    
    // Simular tiempo de generación
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Llamar a la función de generación
    await onGenerar({
      periodo,
      formatoExportacion,
      fechaInicio: periodo === PERIODOS_REPORTE.PERSONALIZADO ? fechaInicio : null,
      fechaFin: periodo === PERIODOS_REPORTE.PERSONALIZADO ? fechaFin : null
    })
    
    setGenerando(false)
    onClose()
  }

  // Cerrar modal con tecla ESC
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  // ========================================
  // RENDERIZADO
  // ========================================
  
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn">
      {/* Fondo oscuro con blur */}
      <div 
        className="absolute inset-0 bg-gray-900/60 dark:bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-2xl border border-gray-200/60 dark:border-white/20 shadow-2xl w-full max-w-md animate-slideInUp">
        {/* Encabezado */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200/60 dark:border-white/20">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-600/20 rounded-lg">
              <FileText className="text-purple-600 dark:text-purple-300" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white drop-shadow-lg">
                Generar Reporte Mensual
              </h2>
              <p className="text-sm text-gray-600 dark:text-white/70 mt-1">
                Configura los parámetros del reporte
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-all duration-200 text-gray-600 dark:text-white/70 hover:text-gray-900 dark:hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Contenido */}
        <div className="p-6 space-y-6">
          {/* Selección de Período */}
          <div>
            <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <Calendar size={16} className="text-gray-700 dark:text-white" />
              Período del Reporte
            </label>
            <select
              value={periodo}
              onChange={(e) => setPeriodo(e.target.value)}
              className="w-full px-4 py-2 bg-gray-50 dark:bg-white/10 border border-gray-200/60 dark:border-white/20 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-50 [&>option]:text-gray-900 dark:[&>option]:bg-gray-800 dark:[&>option]:text-white"
            >
              {Object.entries(ETIQUETAS_PERIODO).map(([valor, etiqueta]) => (
                <option key={valor} value={valor}>
                  {etiqueta}
                </option>
              ))}
            </select>
          </div>

          {/* Fechas personalizadas (solo si está seleccionado) */}
          {periodo === PERIODOS_REPORTE.PERSONALIZADO && (
            <div className="grid grid-cols-2 gap-4 animate-slideInUp">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-white/80 mb-2">
                  Fecha Inicio
                </label>
                <input
                  type="date"
                  value={fechaInicio}
                  onChange={(e) => setFechaInicio(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-white/10 border border-gray-200/60 dark:border-white/20 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-white/80 mb-2">
                  Fecha Fin
                </label>
                <input
                  type="date"
                  value={fechaFin}
                  onChange={(e) => setFechaFin(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-white/10 border border-gray-200/60 dark:border-white/20 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
          )}

          {/* Formato de Exportación */}
          <div>
            <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <Download size={16} className="text-gray-700 dark:text-white" />
              Formato de Exportación
            </label>
            <select
              value={formatoExportacion}
              onChange={(e) => setFormatoExportacion(e.target.value)}
              className="w-full px-4 py-2 bg-gray-50 dark:bg-white/10 border border-gray-200/60 dark:border-white/20 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-50 [&>option]:text-gray-900 dark:[&>option]:bg-gray-800 dark:[&>option]:text-white"
            >
              <option value={FORMATOS_EXPORTACION.PDF}>
                PDF
              </option>
              <option value={FORMATOS_EXPORTACION.EXCEL}>
                Excel (.xlsx)
              </option>
              <option value={FORMATOS_EXPORTACION.CSV}>
                CSV
              </option>
              <option value={FORMATOS_EXPORTACION.JSON}>
                JSON
              </option>
            </select>
          </div>
        </div>

        {/* Pie del Modal */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200/60 dark:border-white/20">
          <button
            onClick={onClose}
            disabled={generando}
            className="px-4 py-2 bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-700 dark:text-white rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancelar
          </button>
          <button
            onClick={handleGenerar}
            disabled={generando || (periodo === PERIODOS_REPORTE.PERSONALIZADO && (!fechaInicio || !fechaFin))}
            className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg transition-all duration-200 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
          >
            {generando ? (
              <>
                <Loader className="animate-spin" size={18} />
                Generando...
              </>
            ) : (
              <>
                <Download size={18} />
                Generar Reporte
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ModalGenerarReporte

