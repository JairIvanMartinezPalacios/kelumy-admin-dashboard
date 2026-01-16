// ========================================
// COMPONENTE - Reporte Mensual
// ========================================
// Componente principal para generar y exportar reportes mensuales del dashboard

import React, { useState } from 'react'
import { BotonReporteMensual, ModalGenerarReporte } from './subcomponents'
import { METRICAS_DASHBOARD } from '../utils/constants'
import {
  generarDatosReporte,
  convertirACSV,
  convertirAJSON,
  descargarArchivo,
  FORMATOS_EXPORTACION
} from '../utils'
import { formatearMesAnio } from '../utils/formateadores'

/**
 * Componente principal para gestionar el reporte mensual
 * @param {Object} props - Propiedades del componente
 * @param {boolean} props.mostrarBoton - Si se debe mostrar el botón (por defecto true)
 * @param {boolean} props.modalAbierto - Control externo del modal (opcional)
 * @param {Function} props.onCloseModal - Callback cuando se cierra el modal (opcional)
 * @returns {JSX.Element} Componente de reporte mensual
 */
const ReporteMensual = ({ 
  mostrarBoton = true, 
  modalAbierto: modalAbiertoExterno = null,
  onCloseModal = null
}) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  const [modalAbiertoInterno, setModalAbiertoInterno] = useState(false)
  
  // Usar control externo si está disponible, sino usar control interno
  const modalAbierto = modalAbiertoExterno !== null ? modalAbiertoExterno : modalAbiertoInterno

  // ========================================
  // FUNCIONES DE MANEJO
  // ========================================
  
  // Abrir modal
  const abrirModal = () => {
    if (onCloseModal) {
      // Si hay control externo, no hacemos nada aquí
      return
    }
    setModalAbiertoInterno(true)
  }

  // Cerrar modal
  const cerrarModal = () => {
    if (onCloseModal) {
      onCloseModal()
    } else {
      setModalAbiertoInterno(false)
    }
  }

  // Generar y exportar reporte
  const generarReporte = async (configuracion) => {
    try {
      // Generar datos del reporte basado en las métricas del dashboard
      const datosReporte = generarDatosReporte(
        METRICAS_DASHBOARD,
        configuracion.periodo,
        configuracion.fechaInicio ? new Date(configuracion.fechaInicio) : null,
        configuracion.fechaFin ? new Date(configuracion.fechaFin) : null
      )

      // Exportar según el formato seleccionado
      switch (configuracion.formatoExportacion) {
        case FORMATOS_EXPORTACION.CSV:
          exportarCSV(datosReporte, configuracion)
          break
        case FORMATOS_EXPORTACION.JSON:
          exportarJSON(datosReporte, configuracion)
          break
        case FORMATOS_EXPORTACION.EXCEL:
          exportarExcel(datosReporte, configuracion)
          break
        case FORMATOS_EXPORTACION.PDF:
        default:
          exportarPDF(datosReporte, configuracion)
          break
      }
    } catch (error) {
      console.error('Error al generar el reporte:', error)
      alert('Error al generar el reporte. Por favor, inténtalo de nuevo.')
    }
  }

  // Exportar a CSV
  const exportarCSV = (datosReporte, configuracion) => {
    const contenido = convertirACSV(datosReporte)
    const nombreArchivo = `reporte-mensual-kelumy-${datosReporte.periodo.mesAnio.replace(/\s+/g, '-').toLowerCase()}.csv`
    descargarArchivo(contenido, nombreArchivo, 'text/csv')
  }

  // Exportar a JSON
  const exportarJSON = (datosReporte, configuracion) => {
    const contenido = convertirAJSON(datosReporte)
    const nombreArchivo = `reporte-mensual-kelumy-${datosReporte.periodo.mesAnio.replace(/\s+/g, '-').toLowerCase()}.json`
    descargarArchivo(contenido, nombreArchivo, 'application/json')
  }

  // Exportar a Excel (simulado - en producción usar librería como ExcelJS)
  const exportarExcel = (datosReporte, configuracion) => {
    // Por ahora, exportamos como CSV pero con extensión .xlsx
    // En producción, aquí se usaría ExcelJS para generar un archivo .xlsx real
    const contenido = convertirACSV(datosReporte)
    const nombreArchivo = `reporte-mensual-kelumy-${datosReporte.periodo.mesAnio.replace(/\s+/g, '-').toLowerCase()}.xlsx`
    
    // Nota: Esto es una implementación temporal
    // Para producción, usar ExcelJS para generar un archivo Excel real
    alert('Exportación a Excel: Esta funcionalidad requiere la librería ExcelJS para generar archivos .xlsx completos. Por ahora se exporta como CSV.')
    descargarArchivo(contenido, nombreArchivo.replace('.xlsx', '.csv'), 'text/csv')
  }

  // Exportar a PDF (simulado - en producción usar librería como jsPDF o react-pdf)
  const exportarPDF = (datosReporte, configuracion) => {
    // Generar contenido HTML para el PDF
    const contenidoHTML = generarHTMLPDF(datosReporte)
    const nombreArchivo = `reporte-mensual-kelumy-${datosReporte.periodo.mesAnio.replace(/\s+/g, '-').toLowerCase()}.pdf`
    
    // Nota: Esto es una implementación temporal
    // Para producción, usar jsPDF o react-pdf para generar un PDF real
    alert('Exportación a PDF: Esta funcionalidad requiere la librería jsPDF o react-pdf para generar archivos PDF completos. Por ahora se muestra la vista previa.')
    
    // Abrir ventana con el contenido HTML (simulación de vista previa)
    const ventanaPDF = window.open('', '_blank')
    ventanaPDF.document.write(contenidoHTML)
    ventanaPDF.document.close()
  }

  // Generar HTML para PDF
  const generarHTMLPDF = (datosReporte) => {
    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Reporte Mensual - KELUMY</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 40px;
      color: #333;
    }
    .header {
      text-align: center;
      border-bottom: 3px solid #9333ea;
      padding-bottom: 20px;
      margin-bottom: 30px;
    }
    .header h1 {
      color: #9333ea;
      margin: 0;
    }
    .info {
      display: flex;
      justify-content: space-between;
      margin-bottom: 30px;
      padding: 15px;
      background: #f3f4f6;
      border-radius: 8px;
    }
    .metricas {
      margin-top: 30px;
    }
    .metrica {
      display: flex;
      justify-content: space-between;
      padding: 15px;
      margin-bottom: 10px;
      background: #f9fafb;
      border-left: 4px solid #9333ea;
      border-radius: 4px;
    }
    .metrica-label {
      font-weight: 600;
      color: #374151;
    }
    .metrica-valor {
      font-size: 18px;
      font-weight: bold;
      color: #9333ea;
    }
    .footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid #e5e7eb;
      text-align: center;
      color: #6b7280;
      font-size: 12px;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>Reporte Mensual - KELUMY</h1>
    <p>Plataforma de Educación STEM</p>
  </div>
  
  <div class="info">
    <div>
      <strong>Período:</strong> ${datosReporte.periodo.mesAnio}<br>
      <strong>Desde:</strong> ${datosReporte.periodo.fechaInicio}<br>
      <strong>Hasta:</strong> ${datosReporte.periodo.fechaFin}
    </div>
    <div>
      <strong>Generado:</strong> ${datosReporte.fechaGeneracion}<br>
      <strong>Hora:</strong> ${datosReporte.horaGeneracion}
    </div>
  </div>
  
  <div class="metricas">
    <h2>Métricas del Período</h2>
    <div class="metrica">
      <span class="metrica-label">Usuarios Activos:</span>
      <span class="metrica-valor">${datosReporte.metricas.usuariosActivos.formateado} (${datosReporte.metricas.usuariosActivos.cambio > 0 ? '+' : ''}${datosReporte.metricas.usuariosActivos.cambio}%)</span>
    </div>
    <div class="metrica">
      <span class="metrica-label">Cursos Publicados:</span>
      <span class="metrica-valor">${datosReporte.metricas.cursosPublicados.formateado} (${datosReporte.metricas.cursosPublicados.cambio > 0 ? '+' : ''}${datosReporte.metricas.cursosPublicados.cambio}%)</span>
    </div>
    <div class="metrica">
      <span class="metrica-label">Ingresos Mensuales:</span>
      <span class="metrica-valor">${datosReporte.metricas.ingresosMensuales.formateado} (${datosReporte.metricas.ingresosMensuales.cambio > 0 ? '+' : ''}${datosReporte.metricas.ingresosMensuales.cambio}%)</span>
    </div>
    <div class="metrica">
      <span class="metrica-label">Tasa de Conversión:</span>
      <span class="metrica-valor">${datosReporte.metricas.tasaConversion.formateado} (${datosReporte.metricas.tasaConversion.cambio > 0 ? '+' : ''}${datosReporte.metricas.tasaConversion.cambio}%)</span>
    </div>
    <div class="metrica">
      <span class="metrica-label">Certificados Emitidos:</span>
      <span class="metrica-valor">${datosReporte.metricas.certificados.formateado} (${datosReporte.metricas.certificados.cambio > 0 ? '+' : ''}${datosReporte.metricas.certificados.cambio}%)</span>
    </div>
    <div class="metrica">
      <span class="metrica-label">Ventas del Mes:</span>
      <span class="metrica-valor">${datosReporte.metricas.ventas.formateado} (${datosReporte.metricas.ventas.cambio > 0 ? '+' : ''}${datosReporte.metricas.ventas.cambio}%)</span>
    </div>
  </div>
  
  <div class="footer">
    <p>Este reporte fue generado automáticamente por el sistema KELUMY</p>
    <p>Para más información, contacta al administrador del sistema</p>
  </div>
</body>
</html>
    `
  }

  // ========================================
  // RENDERIZADO
  // ========================================
  
  return (
    <>
      {mostrarBoton && <BotonReporteMensual onClick={abrirModal} />}
      <ModalGenerarReporte
        isOpen={modalAbierto}
        onClose={cerrarModal}
        onGenerar={generarReporte}
      />
    </>
  )
}

export default ReporteMensual

