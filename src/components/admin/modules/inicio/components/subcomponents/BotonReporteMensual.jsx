// ========================================
// SUBCOMPONENTE - Botón para Generar Reporte Mensual
// ========================================

import React from 'react'
import { FileText, Download } from 'lucide-react'

/**
 * Componente de botón para abrir el modal de generación de reporte mensual
 * @param {Object} props - Propiedades del componente
 * @param {Function} props.onClick - Función que se ejecuta al hacer clic
 * @returns {JSX.Element} Botón de reporte mensual
 */
const BotonReporteMensual = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 animate-fadeIn"
    >
      <FileText size={18} />
      <span>Reporte Mensual</span>
      <Download size={16} className="opacity-80" />
    </button>
  )
}

export default BotonReporteMensual

