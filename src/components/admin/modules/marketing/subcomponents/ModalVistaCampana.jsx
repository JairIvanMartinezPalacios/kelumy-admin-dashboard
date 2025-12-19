// ========================================
// SUBCOMPONENTE - Modal Vista Detallada de Campaña
// ========================================

import React from 'react'
import { X, Edit } from 'lucide-react'
import {
  obtenerColorEstado,
  obtenerTextoEstado
} from '../utils'
import {
  formatearMoneda,
  formatearPorcentaje,
  formatearFechaCorta,
  formatearNumero
} from '../utils'

/**
 * Modal para ver los detalles completos de una campaña
 * 
 * @param {Object} props
 * @param {boolean} props.isOpen - Indica si el modal está abierto
 * @param {Object} props.campana - Datos de la campaña a mostrar
 * @param {Function} props.onClose - Función para cerrar el modal
 * @param {Function} props.onEditar - Función para editar la campaña
 * @returns {JSX.Element} Modal de vista detallada
 */
const ModalVistaCampana = ({
  isOpen,
  campana,
  onClose,
  onEditar
}) => {
  if (!isOpen || !campana) return null

  return (
    <div
      className="fixed inset-0 bg-black/90 backdrop-blur-md z-[9999] flex items-start justify-center pt-20 md:pt-24 px-4 md:px-6 pb-4 md:pb-6 animate-backdropFadeIn"
      onClick={onClose}
    >
      <div
        className="bg-gradient-to-br from-gray-900/98 via-purple-900/20 to-gray-900/98 backdrop-blur-2xl rounded-3xl border border-white/30 w-[95vw] sm:w-[90vw] max-w-4xl shadow-2xl flex flex-col overflow-hidden animate-modalFadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-white/20 flex items-center justify-between flex-shrink-0 bg-gradient-to-r from-purple-900/40 via-pink-900/30 to-purple-900/40">
          <h3 className="text-2xl font-bold text-white">{campana.name}</h3>
          <button
            onClick={onClose}
            className="p-2.5 hover:bg-white/20 rounded-xl transition-all text-white/70 hover:text-white hover:rotate-90 duration-300"
          >
            <X size={26} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          <div className="space-y-6">
            {/* Información general */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-white/50 mb-1">Tipo</p>
                <p className="text-white capitalize">{campana.type}</p>
              </div>
              <div>
                <p className="text-sm text-white/50 mb-1">Estado</p>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${obtenerColorEstado(campana.status)}`}>
                  {obtenerTextoEstado(campana.status)}
                </span>
              </div>
            </div>
            
            {campana.description && (
              <div>
                <p className="text-sm text-white/50 mb-1">Descripción</p>
                <p className="text-white/70">{campana.description}</p>
              </div>
            )}
            
            {/* Métricas detalladas */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-white/10">
              <div className="bg-white/5 rounded-lg p-4">
                <p className="text-xs text-white/50 mb-2">Destinatarios</p>
                <p className="text-2xl font-bold text-white">{formatearNumero(campana.recipients)}</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <p className="text-xs text-white/50 mb-2">Tasa de Apertura</p>
                <p className="text-2xl font-bold text-green-400">{formatearPorcentaje(campana.openRate)}</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <p className="text-xs text-white/50 mb-2">Tasa de Clics</p>
                <p className="text-2xl font-bold text-blue-400">{formatearPorcentaje(campana.clickRate)}</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <p className="text-xs text-white/50 mb-2">Conversiones</p>
                <p className="text-2xl font-bold text-purple-400">{campana.conversions || 0}</p>
              </div>
            </div>
            
            {/* ROI y Presupuesto */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div className="bg-white/5 rounded-lg p-4">
                <p className="text-xs text-white/50 mb-2">ROI</p>
                <p className={`text-2xl font-bold ${
                  campana.roi > 0 ? 'text-green-400' : campana.roi < 0 ? 'text-red-400' : 'text-white/70'
                }`}>
                  {formatearPorcentaje(campana.roi)}
                </p>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <p className="text-xs text-white/50 mb-2">Presupuesto</p>
                <p className="text-2xl font-bold text-white">{formatearMoneda(campana.budget)}</p>
              </div>
            </div>
            
            {/* Fechas */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div>
                <p className="text-sm text-white/50 mb-1">Fecha de Inicio</p>
                <p className="text-white">{formatearFechaCorta(campana.startDate)}</p>
              </div>
              <div>
                <p className="text-sm text-white/50 mb-1">Fecha de Fin</p>
                <p className="text-white">{formatearFechaCorta(campana.endDate)}</p>
              </div>
            </div>
            
            {campana.targetAudience && (
              <div className="pt-4 border-t border-white/10">
                <p className="text-sm text-white/50 mb-1">Audiencia Objetivo</p>
                <p className="text-white">{campana.targetAudience}</p>
              </div>
            )}
          </div>
        </div>
        
        <div className="px-6 py-5 border-t border-white/20 flex items-center justify-end gap-3 flex-shrink-0">
          <button
            onClick={() => {
              onClose()
              onEditar(campana)
            }}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-lg transition-all flex items-center gap-2"
          >
            <Edit size={18} />
            Editar
          </button>
        </div>
      </div>
    </div>
  )
}

export default ModalVistaCampana

