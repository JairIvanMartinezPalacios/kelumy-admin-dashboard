// ========================================
// SUBCOMPONENTE - Modal Crear/Editar Envío Masivo
// ========================================

import React from 'react'
import { Plus, X, Save, Calendar, Clock } from 'lucide-react'
import { ESTADOS_EMAIL } from '../utils'
import EditorSimpleEmail from './EditorSimpleEmail'

/**
 * Modal para crear o editar un envío masivo de email
 * 
 * @param {Object} props
 * @param {boolean} props.isOpen - Indica si el modal está abierto
 * @param {boolean} props.isEdit - Indica si es modo edición
 * @param {Object} props.formData - Datos del formulario
 * @param {Object} props.formErrors - Errores de validación
 * @param {Array} props.plantillas - Lista de plantillas disponibles
 * @param {Array} props.segmentos - Lista de segmentos disponibles
 * @param {Function} props.onClose - Función para cerrar el modal
 * @param {Function} props.onSave - Función para guardar el envío
 * @param {Function} props.onInputChange - Función para actualizar los datos del formulario
 * @returns {JSX.Element} Modal de crear/editar envío
 */
const ModalEnvio = ({
  isOpen,
  isEdit,
  formData,
  formErrors,
  plantillas = [],
  segmentos = [],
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
            {isEdit ? 'Editar Envío' : 'Nuevo Envío Masivo'}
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
            {/* Asunto */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Asunto del Email *
              </label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => onInputChange('subject', e.target.value)}
                className={`w-full px-4 py-2 bg-white/10 border rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 ${
                  formErrors.subject 
                    ? 'border-red-500/50 focus:ring-red-500' 
                    : 'border-white/20 focus:ring-purple-500'
                }`}
                placeholder="Ej: Promoción especial de verano"
              />
              {formErrors.subject && (
                <p className="mt-1 text-sm text-red-400">{formErrors.subject}</p>
              )}
            </div>
            
            {/* Plantilla */}
            {plantillas.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Usar Plantilla (Opcional)
                </label>
                <select
                  value={formData.templateId || ''}
                  onChange={(e) => onInputChange('templateId', e.target.value)}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                  style={{ color: 'white' }}
                >
                  <option value="" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Sin plantilla</option>
                  {plantillas.map(plantilla => (
                    <option key={plantilla.id} value={plantilla.id} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>
                      {plantilla.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
            
            {/* Segmento */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Segmento de Audiencia *
              </label>
              <select
                value={formData.segmentId}
                onChange={(e) => onInputChange('segmentId', e.target.value)}
                className={`w-full px-4 py-2 bg-white/10 border rounded-lg text-white focus:outline-none focus:ring-2 [&>option]:bg-gray-800 [&>option]:text-white ${
                  formErrors.segmentId 
                    ? 'border-red-500/50 focus:ring-red-500' 
                    : 'border-white/20 focus:ring-purple-500'
                }`}
                style={{ color: 'white' }}
              >
                <option value="" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Selecciona un segmento</option>
                {segmentos.map(segmento => (
                  <option key={segmento.id} value={segmento.id} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>
                    {segmento.name} ({segmento.membersCount || 0} miembros)
                  </option>
                ))}
              </select>
              {formErrors.segmentId && (
                <p className="mt-1 text-sm text-red-400">{formErrors.segmentId}</p>
              )}
            </div>
            
            {/* Contenido */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Contenido del Email *
              </label>
              <EditorSimpleEmail
                content={formData.content}
                onChange={(value) => onInputChange('content', value)}
                subject={formData.subject}
              />
              {formErrors.content && (
                <p className="mt-2 text-sm text-red-400">{formErrors.content}</p>
              )}
            </div>
            
            {/* Estado y Programación */}
            <div className="grid grid-cols-2 gap-4">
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
                  <option value={ESTADOS_EMAIL.BORRADOR} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Borrador</option>
                  <option value={ESTADOS_EMAIL.PROGRAMADO} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Programado</option>
                </select>
              </div>
              
              {formData.status === ESTADOS_EMAIL.PROGRAMADO && (
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Fecha y Hora de Envío *
                  </label>
                  <input
                    type="datetime-local"
                    value={formData.scheduledDate}
                    onChange={(e) => onInputChange('scheduledDate', e.target.value)}
                    min={new Date().toISOString().slice(0, 16)}
                    className={`w-full px-4 py-2 bg-white/10 border rounded-lg text-white focus:outline-none focus:ring-2 ${
                      formErrors.scheduledDate 
                        ? 'border-red-500/50 focus:ring-red-500' 
                        : 'border-white/20 focus:ring-purple-500'
                    }`}
                  />
                  {formErrors.scheduledDate && (
                    <p className="mt-1 text-sm text-red-400">{formErrors.scheduledDate}</p>
                  )}
                </div>
              )}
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
            {formData.status === ESTADOS_EMAIL.PROGRAMADO ? 'Programar Envío' : 'Guardar Borrador'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ModalEnvio

