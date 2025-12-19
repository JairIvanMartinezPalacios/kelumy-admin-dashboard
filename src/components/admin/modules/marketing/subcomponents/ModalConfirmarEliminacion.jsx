// ========================================
// SUBCOMPONENTE - Modal Confirmar Eliminación
// ========================================

import React from 'react'
import { AlertCircle, Trash2 } from 'lucide-react'
import { obtenerTextoEstado } from '../utils'

/**
 * Modal de confirmación para eliminar una campaña
 * 
 * @param {Object} props
 * @param {boolean} props.isOpen - Indica si el modal está abierto
 * @param {Object} props.campana - Datos de la campaña a eliminar
 * @param {Function} props.onConfirmar - Función para confirmar la eliminación
 * @param {Function} props.onCancelar - Función para cancelar la eliminación
 * @returns {JSX.Element} Modal de confirmación de eliminación
 */
const ModalConfirmarEliminacion = ({
  isOpen,
  campana,
  onConfirmar,
  onCancelar
}) => {
  if (!isOpen || !campana) return null

  return (
    <div
      className="fixed inset-0 bg-black/90 backdrop-blur-md z-[9999] flex items-center justify-center p-4 animate-backdropFadeIn"
      onClick={onCancelar}
    >
      <div
        className="bg-gradient-to-br from-gray-900/98 via-purple-900/20 to-gray-900/98 backdrop-blur-2xl rounded-3xl border border-red-500/30 w-full max-w-md shadow-2xl animate-modalFadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-white/20 bg-gradient-to-r from-red-900/40 via-pink-900/30 to-red-900/40 rounded-t-3xl">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-500/20 rounded-lg border border-red-500/30">
              <AlertCircle className="text-red-400" size={24} />
            </div>
            <h3 className="text-xl font-bold text-white">Confirmar Eliminación</h3>
          </div>
        </div>
        
        <div className="p-6 space-y-4">
          <p className="text-white/90">
            ¿Estás seguro de que deseas eliminar la campaña <span className="font-semibold text-white">"{campana.name}"</span>?
          </p>
          <div className="bg-white/5 border border-white/10 p-4 rounded-lg">
            <p className="text-sm text-white/70 mb-2">
              <span className="font-semibold text-white">Tipo:</span> <span className="capitalize">{campana.type}</span>
            </p>
            <p className="text-sm text-white/70">
              <span className="font-semibold text-white">Estado:</span> {obtenerTextoEstado(campana.status)}
            </p>
          </div>
          <p className="text-xs text-red-400/80">
            Esta acción no se puede deshacer. Todos los datos de la campaña se perderán permanentemente.
          </p>
        </div>
        
        <div className="px-6 py-5 border-t border-white/20 flex items-center justify-end gap-3">
          <button
            onClick={onCancelar}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-lg transition-all"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirmar}
            className="px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:from-red-700 hover:to-red-800 transition-all shadow-lg flex items-center gap-2"
          >
            <Trash2 size={18} />
            Eliminar Campaña
          </button>
        </div>
      </div>
    </div>
  )
}

export default ModalConfirmarEliminacion

