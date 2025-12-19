// ========================================
// SUBCOMPONENTE - Modal Crear/Editar Campaña
// ========================================

import React from 'react'
import { Plus, X, Save } from 'lucide-react'
import { ESTADOS_CAMPANA, TIPOS_CAMPANA } from '../utils'

/**
 * Modal para crear o editar una campaña
 * 
 * @param {Object} props
 * @param {boolean} props.isOpen - Indica si el modal está abierto
 * @param {boolean} props.isEdit - Indica si es modo edición
 * @param {Object} props.formData - Datos del formulario
 * @param {Object} props.formErrors - Errores de validación
 * @param {Function} props.onClose - Función para cerrar el modal
 * @param {Function} props.onSave - Función para guardar la campaña
 * @param {Function} props.onInputChange - Función para actualizar los datos del formulario
 * @returns {JSX.Element} Modal de crear/editar campaña
 */
const ModalCrearEditarCampana = ({
  isOpen,
  isEdit,
  formData,
  formErrors,
  onClose,
  onSave,
  onInputChange
}) => {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 bg-black/90 backdrop-blur-md z-[9999] flex items-start justify-center pt-20 md:pt-24 px-4 md:px-6 pb-4 md:pb-6 animate-backdropFadeIn"
      onClick={onClose}
    >
      <div
        className="bg-gradient-to-br from-gray-900/98 via-purple-900/20 to-gray-900/98 backdrop-blur-2xl rounded-3xl border border-white/30 w-[95vw] sm:w-[90vw] max-w-3xl h-[90vh] sm:h-[85vh] shadow-2xl flex flex-col overflow-hidden animate-modalFadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-white/20 flex items-center justify-between flex-shrink-0 bg-gradient-to-r from-purple-900/40 via-pink-900/30 to-purple-900/40">
          <h3 className="text-2xl font-bold text-white flex items-center gap-2">
            <Plus className="w-6 h-6 text-purple-400" />
            {isEdit ? 'Editar Campaña' : 'Nueva Campaña'}
          </h3>
          <button
            onClick={onClose}
            className="p-2.5 hover:bg-white/20 rounded-xl transition-all text-white/70 hover:text-white hover:rotate-90 duration-300"
          >
            <X size={26} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          <div className="space-y-6">
            {/* Nombre */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Nombre de la Campaña *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => onInputChange('name', e.target.value)}
                className={`w-full px-4 py-2 bg-white/10 border rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 ${
                  formErrors.name 
                    ? 'border-red-500/50 focus:ring-red-500' 
                    : 'border-white/20 focus:ring-purple-500'
                }`}
                placeholder="Ej: Promoción de Verano"
              />
              {formErrors.name && (
                <p className="mt-1 text-sm text-red-400">{formErrors.name}</p>
              )}
            </div>
            
            {/* Tipo y Estado */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Tipo de Campaña *
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => onInputChange('type', e.target.value)}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                  style={{ color: 'white' }}
                >
                  <option value={TIPOS_CAMPANA.EMAIL} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Email</option>
                  <option value={TIPOS_CAMPANA.SOCIAL} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Redes Sociales</option>
                  <option value={TIPOS_CAMPANA.DISPLAY} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Display</option>
                  <option value={TIPOS_CAMPANA.RETARGETING} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Retargeting</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Estado *
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => onInputChange('status', e.target.value)}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                  style={{ color: 'white' }}
                >
                  <option value={ESTADOS_CAMPANA.PROGRAMADA} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Programada</option>
                  <option value={ESTADOS_CAMPANA.ACTIVA} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Activa</option>
                  <option value={ESTADOS_CAMPANA.PAUSADA} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Pausada</option>
                  <option value={ESTADOS_CAMPANA.COMPLETADA} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Completada</option>
                </select>
              </div>
            </div>
            
            {/* Descripción */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Descripción
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => onInputChange('description', e.target.value)}
                rows={3}
                maxLength={500}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                placeholder="Describe el objetivo y contenido de la campaña..."
              />
              <p className="mt-1 text-xs text-white/50 text-right">
                {formData.description.length}/500 caracteres
              </p>
            </div>
            
            {/* Fechas */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Fecha de Inicio *
                </label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => onInputChange('startDate', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className={`w-full px-4 py-2 bg-white/10 border rounded-lg text-white focus:outline-none focus:ring-2 ${
                    formErrors.startDate 
                      ? 'border-red-500/50 focus:ring-red-500' 
                      : 'border-white/20 focus:ring-purple-500'
                  }`}
                />
                {formErrors.startDate && (
                  <p className="mt-1 text-sm text-red-400">{formErrors.startDate}</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Fecha de Fin *
                </label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => onInputChange('endDate', e.target.value)}
                  min={formData.startDate || new Date().toISOString().split('T')[0]}
                  className={`w-full px-4 py-2 bg-white/10 border rounded-lg text-white focus:outline-none focus:ring-2 ${
                    formErrors.endDate 
                      ? 'border-red-500/50 focus:ring-red-500' 
                      : 'border-white/20 focus:ring-purple-500'
                  }`}
                />
                {formErrors.endDate && (
                  <p className="mt-1 text-sm text-red-400">{formErrors.endDate}</p>
                )}
              </div>
            </div>
            
            {/* Presupuesto y Destinatarios */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Presupuesto (MXN)
                </label>
                <input
                  type="number"
                  value={formData.budget}
                  onChange={(e) => onInputChange('budget', e.target.value)}
                  min="0"
                  step="0.01"
                  className={`w-full px-4 py-2 bg-white/10 border rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 ${
                    formErrors.budget 
                      ? 'border-red-500/50 focus:ring-red-500' 
                      : 'border-white/20 focus:ring-purple-500'
                  }`}
                  placeholder="50000"
                />
                {formErrors.budget && (
                  <p className="mt-1 text-sm text-red-400">{formErrors.budget}</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Destinatarios
                </label>
                <input
                  type="number"
                  value={formData.recipients}
                  onChange={(e) => onInputChange('recipients', e.target.value)}
                  min="0"
                  step="1"
                  className={`w-full px-4 py-2 bg-white/10 border rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 ${
                    formErrors.recipients 
                      ? 'border-red-500/50 focus:ring-red-500' 
                      : 'border-white/20 focus:ring-purple-500'
                  }`}
                  placeholder="5000"
                />
                {formErrors.recipients && (
                  <p className="mt-1 text-sm text-red-400">{formErrors.recipients}</p>
                )}
              </div>
            </div>
            
            {/* Audiencia objetivo */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Audiencia Objetivo
              </label>
              <input
                type="text"
                value={formData.targetAudience}
                onChange={(e) => onInputChange('targetAudience', e.target.value)}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Ej: Estudiantes activos, Público general"
              />
            </div>
          </div>
        </div>
        
        <div className="px-6 py-5 border-t border-white/20 flex items-center justify-end gap-3 flex-shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-lg transition-all"
          >
            Cancelar
          </button>
          <button
            onClick={onSave}
            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg flex items-center gap-2"
          >
            <Save size={18} />
            Guardar Campaña
          </button>
        </div>
      </div>
    </div>
  )
}

export default ModalCrearEditarCampana

