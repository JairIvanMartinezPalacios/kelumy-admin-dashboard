// ========================================
// COMPONENTE - ModalSubida
// ========================================

import React from 'react'
import { X } from 'lucide-react'
import { getTypeText } from '../utils/ayudantes'

/**
 * Componente modal para subir archivos de contenido
 * @param {Object} props - Propiedades del componente
 * @param {string} props.uploadType - Tipo de contenido a subir
 * @param {Function} props.setUploadType - Función para cambiar el tipo
 * @param {string|number} props.selectedModule - ID del módulo seleccionado
 * @param {Function} props.setSelectedModule - Función para cambiar el módulo
 * @param {Array} props.modules - Lista de módulos disponibles
 * @param {Function} props.handleFileUpload - Función para manejar la subida
 * @param {boolean} props.isUploading - Estado de subida
 * @param {number} props.uploadProgress - Progreso de la subida (0-100)
 * @param {Function} props.onClose - Función para cerrar el modal
 */
const ModalSubida = ({
  uploadType,
  setUploadType,
  selectedModule,
  setSelectedModule,
  modules,
  handleFileUpload,
  isUploading,
  uploadProgress,
  onClose
}) => {
  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
          Subir {getTypeText(uploadType)}
        </h3>
        <button
          onClick={onClose}
          className="p-2 text-gray-600 dark:text-white/60 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-colors"
          disabled={isUploading}
        >
          <X size={20} />
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-900 dark:text-white/90 mb-2">
            Tipo de Contenido
          </label>
          <select
            value={uploadType}
            onChange={(e) => setUploadType(e.target.value)}
            className="w-full px-4 py-2 bg-gray-50 dark:bg-white/10 border border-gray-200/60 dark:border-white/20 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:focus:border-purple-500 [&>option]:bg-gray-50 [&>option]:text-gray-900 dark:[&>option]:bg-gray-800 dark:[&>option]:text-white"
            style={{ color: 'inherit' }}
          >
            <option value="video" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Video</option>
            <option value="pdf" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>PDF/Documento</option>
            <option value="quiz" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Quiz</option>
            <option value="exercise" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Ejercicio</option>
            <option value="scorm" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Contenido SCORM</option>
            <option value="audio" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Audio</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-900 dark:text-white/90 mb-2">
            Módulo
          </label>
          <select
            value={selectedModule || ''}
            onChange={(e) => setSelectedModule(e.target.value)}
            className="w-full px-4 py-2 bg-gray-50 dark:bg-white/10 border border-gray-200/60 dark:border-white/20 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:focus:border-purple-500 [&>option]:bg-gray-50 [&>option]:text-gray-900 dark:[&>option]:bg-gray-800 dark:[&>option]:text-white"
            style={{ color: 'inherit' }}
          >
            <option value="" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Seleccionar módulo</option>
            {modules.map(module => (
              <option key={module.id} value={module.id} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>
                {module.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-900 dark:text-white/90 mb-2">
            Archivo
          </label>
          <input
            type="file"
            accept={
              uploadType === 'video' ? 'video/*' :
              uploadType === 'pdf' ? '.pdf' :
              uploadType === 'quiz' ? '.json' :
              uploadType === 'exercise' ? '.md' :
              uploadType === 'scorm' ? '.zip' :
              'audio/*'
            }
            onChange={(e) => {
              const file = e.target.files[0]
              if (file) {
                handleFileUpload(file, uploadType, selectedModule)
              }
            }}
            className="w-full px-4 py-2 bg-gray-50 dark:bg-white/10 border border-gray-200/60 dark:border-white/20 rounded-lg text-gray-900 dark:text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-500 file:text-white hover:file:bg-purple-600"
          />
        </div>

        {isUploading && (
          <div>
            <div className="flex justify-between text-sm text-gray-600 dark:text-white/80 mb-2">
              <span>Subiendo archivo...</span>
              <span>{uploadProgress}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-white/10 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full transition-all duration-300 progress-bar"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={onClose}
          className="px-4 py-2 bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-700 dark:text-white rounded-lg transition-colors"
          disabled={isUploading}
        >
          Cancelar
        </button>
      </div>
    </>
  )
}

export default ModalSubida

