// ========================================
// SUBCOMPONENTE - Creador de Segmentos Personalizados
// ========================================

import React, { useState } from 'react'
import { Plus, Save, X, Code, FileText } from 'lucide-react'
import { TIPOS_SEGMENTACION, CATEGORIAS_SEGMENTACION } from '../utils'
import { generarIdCampana } from '../utils'

/**
 * Componente para crear segmentos personalizados con lógica avanzada
 * 
 * @param {Object} props
 * @param {Function} props.onGuardarSegmento - Función para guardar el segmento
 * @returns {JSX.Element} Creador de segmentos personalizados
 */
const CreadorSegmentosPersonalizados = ({ onGuardarSegmento }) => {
  const [mostrarModal, setMostrarModal] = useState(false)
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    tipo: TIPOS_SEGMENTACION.PERSONALIZADO,
    categoria: CATEGORIAS_SEGMENTACION.POR_INTERES,
    condiciones: [],
    operadorLogico: 'AND' // 'AND' | 'OR'
  })

  // ========================================
  // MANEJO DE FORMULARIO
  // ========================================

  const handleGuardar = () => {
    if (!formData.nombre.trim()) {
      alert('El nombre del segmento es requerido')
      return
    }

    const nuevoSegmento = {
      id: generarIdCampana(),
      ...formData,
      createdAt: new Date().toISOString(),
      membersCount: 0
    }

    onGuardarSegmento(nuevoSegmento)
    setFormData({
      nombre: '',
      descripcion: '',
      tipo: TIPOS_SEGMENTACION.PERSONALIZADO,
      categoria: CATEGORIAS_SEGMENTACION.POR_INTERES,
      condiciones: [],
      operadorLogico: 'AND'
    })
    setMostrarModal(false)
    alert(`Segmento "${nuevoSegmento.nombre}" creado correctamente`)
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <>
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <Code className="text-purple-400" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Segmentos Personalizados</h3>
              <p className="text-sm text-white/70">Crea segmentos con lógica avanzada y múltiples condiciones</p>
            </div>
          </div>
          <button
            onClick={() => setMostrarModal(true)}
            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all hover:scale-110 active:scale-95 text-white font-medium flex items-center gap-2"
          >
            <Plus size={18} />
            Nuevo Segmento
          </button>
        </div>

        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-start gap-3">
            <FileText className="text-white/50 mt-1" size={20} />
            <div>
              <h4 className="text-white font-semibold mb-2">Características de Segmentos Personalizados</h4>
              <ul className="space-y-1 text-sm text-white/70">
                <li>• Combina múltiples criterios de segmentación</li>
                <li>• Usa operadores lógicos (AND/OR) entre condiciones</li>
                <li>• Guarda segmentos para reutilización</li>
                <li>• Actualización automática según criterios</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Crear Segmento */}
      {mostrarModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn">
          <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto animate-modalFadeIn">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Crear Segmento Personalizado</h3>
              <button
                onClick={() => setMostrarModal(false)}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all"
              >
                <X className="text-white" size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Nombre del Segmento *
                </label>
                <input
                  type="text"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Ej: Usuarios Activos de Marketing"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Descripción
                </label>
                <textarea
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                  placeholder="Describe el propósito de este segmento..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Tipo
                  </label>
                  <select
                    value={formData.tipo}
                    onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                    style={{ color: 'white' }}
                  >
                    <option value={TIPOS_SEGMENTACION.PERSONALIZADO} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Personalizado</option>
                    <option value={TIPOS_SEGMENTACION.COMPORTAMIENTO} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Comportamiento</option>
                    <option value={TIPOS_SEGMENTACION.DEMOGRAFIA} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Demografía</option>
                    <option value={TIPOS_SEGMENTACION.INTERESES} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Intereses</option>
                    <option value={TIPOS_SEGMENTACION.EMBUDO} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Embudo</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Categoría
                  </label>
                  <select
                    value={formData.categoria}
                    onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                    style={{ color: 'white' }}
                  >
                    <option value={CATEGORIAS_SEGMENTACION.POR_INTERES} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Por Interés</option>
                    <option value={CATEGORIAS_SEGMENTACION.ESTUDIANTES_ACTIVOS} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Estudiantes Activos</option>
                    <option value={CATEGORIAS_SEGMENTACION.ESTUDIANTES_INACTIVOS} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Estudiantes Inactivos</option>
                    <option value={CATEGORIAS_SEGMENTACION.COMPRADORES} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Compradores</option>
                    <option value={CATEGORIAS_SEGMENTACION.NO_COMPRADORES} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>No Compradores</option>
                    <option value={CATEGORIAS_SEGMENTACION.POR_CURSO} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Por Curso</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Operador Lógico
                </label>
                <select
                  value={formData.operadorLogico}
                  onChange={(e) => setFormData({ ...formData, operadorLogico: e.target.value })}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                  style={{ color: 'white' }}
                >
                  <option value="AND" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>AND - Todas las condiciones deben cumplirse</option>
                  <option value="OR" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>OR - Al menos una condición debe cumplirse</option>
                </select>
                <p className="mt-2 text-xs text-white/50">
                  Los criterios de segmentación activos se combinarán usando este operador lógico.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 mt-6">
              <button
                onClick={() => setMostrarModal(false)}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-lg transition-all"
              >
                Cancelar
              </button>
              <button
                onClick={handleGuardar}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all text-white font-medium flex items-center gap-2"
              >
                <Save size={18} />
                Guardar Segmento
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default CreadorSegmentosPersonalizados

