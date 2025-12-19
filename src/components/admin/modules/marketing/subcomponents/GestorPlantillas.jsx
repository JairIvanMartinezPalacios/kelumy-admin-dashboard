// ========================================
// SUBCOMPONENTE - Gestor de Plantillas Personalizables
// ========================================

import React, { useState } from 'react'
import { 
  FileText, 
  Plus, 
  Copy, 
  Trash2, 
  Edit, 
  Save,
  X,
  Search,
  Filter
} from 'lucide-react'
import { TIPOS_PLANTILLA } from '../utils'

/**
 * Gestor de plantillas personalizables
 * 
 * @param {Object} props
 * @param {Array} props.plantillas - Lista de plantillas disponibles
 * @param {Function} props.onSeleccionarPlantilla - Función al seleccionar una plantilla
 * @param {Function} props.onGuardarPlantilla - Función para guardar una nueva plantilla
 * @param {Function} props.onDuplicarPlantilla - Función para duplicar una plantilla
 * @param {Function} props.onEliminarPlantilla - Función para eliminar una plantilla
 * @returns {JSX.Element} Gestor de plantillas
 */
const GestorPlantillas = ({
  plantillas = [],
  onSeleccionarPlantilla,
  onGuardarPlantilla,
  onDuplicarPlantilla,
  onEliminarPlantilla
}) => {
  const [busqueda, setBusqueda] = useState('')
  const [filtroTipo, setFiltroTipo] = useState('all')
  const [mostrarModalGuardar, setMostrarModalGuardar] = useState(false)
  const [formData, setFormData] = useState({
    nombre: '',
    tipo: TIPOS_PLANTILLA.PERSONALIZADA,
    descripcion: ''
  })

  // ========================================
  // FILTRADO Y BÚSQUEDA
  // ========================================

  const plantillasFiltradas = plantillas.filter(plantilla => {
    const coincideBusqueda = plantilla.name.toLowerCase().includes(busqueda.toLowerCase()) ||
                            plantilla.description?.toLowerCase().includes(busqueda.toLowerCase())
    const coincideTipo = filtroTipo === 'all' || plantilla.type === filtroTipo
    return coincideBusqueda && coincideTipo
  })

  // ========================================
  // MANEJO DE FORMULARIO
  // ========================================

  const handleGuardar = () => {
    if (!formData.nombre.trim()) {
      alert('El nombre de la plantilla es requerido')
      return
    }
    
    onGuardarPlantilla(formData)
    setFormData({ nombre: '', tipo: TIPOS_PLANTILLA.PERSONALIZADA, descripcion: '' })
    setMostrarModalGuardar(false)
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-500/20 rounded-lg">
            <FileText className="text-purple-400" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Plantillas Personalizables</h3>
            <p className="text-sm text-white/70">Gestiona y reutiliza tus plantillas de email</p>
          </div>
        </div>
        <button
          onClick={() => setMostrarModalGuardar(true)}
          className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all hover:scale-110 active:scale-95 text-white font-medium flex items-center gap-2"
        >
          <Plus size={18} />
          Nueva Plantilla
        </button>
      </div>

      {/* Filtros */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
          <input
            type="text"
            placeholder="Buscar plantillas..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
          <select
            value={filtroTipo}
            onChange={(e) => setFiltroTipo(e.target.value)}
            className="pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
            style={{ color: 'white' }}
          >
            <option value="all" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Todos los tipos</option>
            <option value={TIPOS_PLANTILLA.BIENVENIDA} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Bienvenida</option>
            <option value={TIPOS_PLANTILLA.NEWSLETTER} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Newsletter</option>
            <option value={TIPOS_PLANTILLA.PROMOCION} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Promoción</option>
            <option value={TIPOS_PLANTILLA.RECORDATORIO} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Recordatorio</option>
            <option value={TIPOS_PLANTILLA.CONFIRMACION} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Confirmación</option>
            <option value={TIPOS_PLANTILLA.REACTIVACION} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Reactivación</option>
            <option value={TIPOS_PLANTILLA.PERSONALIZADA} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Personalizada</option>
          </select>
        </div>
      </div>

      {/* Lista de plantillas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {plantillasFiltradas.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <FileText className="mx-auto text-white/30 mb-4" size={48} />
            <p className="text-white/70">No se encontraron plantillas</p>
          </div>
        ) : (
          plantillasFiltradas.map((plantilla, index) => (
            <div
              key={plantilla.id}
              className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all cursor-pointer animate-fadeInUp"
              style={{ animationDelay: `${index * 50}ms` }}
              onClick={() => onSeleccionarPlantilla(plantilla)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="text-white font-semibold mb-1">{plantilla.name}</h4>
                  <p className="text-xs text-white/50 mb-2">{plantilla.type}</p>
                  {plantilla.description && (
                    <p className="text-sm text-white/70 line-clamp-2">{plantilla.description}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-white/10">
                <span className="text-xs text-white/50">
                  Usada {plantilla.usageCount || 0} veces
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onDuplicarPlantilla(plantilla)
                    }}
                    className="p-1.5 bg-white/10 hover:bg-white/20 rounded-lg transition-all hover:scale-110 active:scale-95"
                    title="Duplicar"
                  >
                    <Copy className="text-white" size={16} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onEliminarPlantilla(plantilla.id)
                    }}
                    className="p-1.5 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-all hover:scale-110 active:scale-95"
                    title="Eliminar"
                  >
                    <Trash2 className="text-red-400" size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal Guardar Plantilla */}
      {mostrarModalGuardar && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn">
          <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6 max-w-md w-full mx-4 animate-modalFadeIn">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">Guardar como Plantilla</h3>
              <button
                onClick={() => setMostrarModalGuardar(false)}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all"
              >
                <X className="text-white" size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Nombre de la Plantilla *
                </label>
                <input
                  type="text"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Ej: Newsletter Mensual"
                />
              </div>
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
                  <option value={TIPOS_PLANTILLA.PERSONALIZADA} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Personalizada</option>
                  <option value={TIPOS_PLANTILLA.BIENVENIDA} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Bienvenida</option>
                  <option value={TIPOS_PLANTILLA.NEWSLETTER} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Newsletter</option>
                  <option value={TIPOS_PLANTILLA.PROMOCION} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Promoción</option>
                  <option value={TIPOS_PLANTILLA.RECORDATORIO} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Recordatorio</option>
                  <option value={TIPOS_PLANTILLA.CONFIRMACION} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Confirmación</option>
                  <option value={TIPOS_PLANTILLA.REACTIVACION} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Reactivación</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Descripción (Opcional)
                </label>
                <textarea
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                  placeholder="Descripción de la plantilla..."
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 mt-6">
              <button
                onClick={() => setMostrarModalGuardar(false)}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-lg transition-all"
              >
                Cancelar
              </button>
              <button
                onClick={handleGuardar}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all text-white font-medium flex items-center gap-2"
              >
                <Save size={18} />
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default GestorPlantillas

