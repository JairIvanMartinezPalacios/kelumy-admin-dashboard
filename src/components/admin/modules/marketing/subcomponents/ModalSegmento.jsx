// ========================================
// SUBCOMPONENTE - Modal Crear/Editar Segmento
// ========================================

import React from 'react'
import { Plus, X, Save, Users } from 'lucide-react'
import { CATEGORIAS_SEGMENTACION, TIPOS_SEGMENTACION } from '../utils'

/**
 * Modal para crear o editar un segmento de audiencia
 * 
 * @param {Object} props
 * @param {boolean} props.isOpen - Indica si el modal está abierto
 * @param {boolean} props.isEdit - Indica si es modo edición
 * @param {Object} props.formData - Datos del formulario
 * @param {Object} props.formErrors - Errores de validación
 * @param {Function} props.onClose - Función para cerrar el modal
 * @param {Function} props.onSave - Función para guardar el segmento
 * @param {Function} props.onInputChange - Función para actualizar los datos del formulario
 * @returns {JSX.Element} Modal de crear/editar segmento
 */
const ModalSegmento = ({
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
            <Users className="w-6 h-6 text-purple-400" />
            {isEdit ? 'Editar Segmento' : 'Nuevo Segmento'}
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
                Nombre del Segmento *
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
                placeholder="Ej: Estudiantes Activos de Robótica"
              />
              {formErrors.name && (
                <p className="mt-1 text-sm text-red-400">{formErrors.name}</p>
              )}
            </div>
            
            {/* Categoría y Tipo */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Categoría *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => onInputChange('category', e.target.value)}
                  className={`w-full px-4 py-2 bg-white/10 border rounded-lg text-white focus:outline-none focus:ring-2 [&>option]:bg-gray-800 [&>option]:text-white ${
                    formErrors.category 
                      ? 'border-red-500/50 focus:ring-red-500' 
                      : 'border-white/20 focus:ring-purple-500'
                  }`}
                  style={{ color: 'white' }}
                >
                  <option value="" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Selecciona categoría</option>
                  <option value={CATEGORIAS_SEGMENTACION.ESTUDIANTES_ACTIVOS} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Estudiantes Activos</option>
                  <option value={CATEGORIAS_SEGMENTACION.ESTUDIANTES_INACTIVOS} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Estudiantes Inactivos</option>
                  <option value={CATEGORIAS_SEGMENTACION.COMPRADORES} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Compradores</option>
                  <option value={CATEGORIAS_SEGMENTACION.NO_COMPRADORES} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>No Compradores</option>
                  <option value={CATEGORIAS_SEGMENTACION.POR_CURSO} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Por Curso</option>
                  <option value={CATEGORIAS_SEGMENTACION.POR_INTERES} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Por Interés</option>
                </select>
                {formErrors.category && (
                  <p className="mt-1 text-sm text-red-400">{formErrors.category}</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Tipo de Segmentación
                </label>
                <select
                  value={formData.segmentationType}
                  onChange={(e) => onInputChange('segmentationType', e.target.value)}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                  style={{ color: 'white' }}
                >
                  <option value={TIPOS_SEGMENTACION.COMPORTAMIENTO} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Comportamiento</option>
                  <option value={TIPOS_SEGMENTACION.DEMOGRAFIA} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Demografía</option>
                  <option value={TIPOS_SEGMENTACION.INTERESES} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Intereses</option>
                  <option value={TIPOS_SEGMENTACION.EMBUDO} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Embudo</option>
                  <option value={TIPOS_SEGMENTACION.PERSONALIZADO} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Personalizado</option>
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
                placeholder="Describe los criterios de este segmento..."
              />
              <p className="mt-1 text-xs text-white/50 text-right">
                {formData.description?.length || 0}/500 caracteres
              </p>
            </div>
            
            {/* Criterios básicos */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Criterios de Segmentación
              </label>
              <div className="bg-white/5 border border-white/10 rounded-lg p-4 space-y-3">
                <p className="text-sm text-white/70 mb-3">
                  Criterios básicos (se implementarán filtros avanzados en versiones futuras)
                </p>
                <div className="text-xs text-white/50">
                  <p>• Segmentación por categoría seleccionada</p>
                  <p>• Filtros avanzados disponibles en PARTE 6</p>
                </div>
              </div>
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
            Guardar Segmento
          </button>
        </div>
      </div>
    </div>
  )
}

export default ModalSegmento



