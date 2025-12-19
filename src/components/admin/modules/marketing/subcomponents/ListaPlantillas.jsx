// ========================================
// SUBCOMPONENTE - Lista de Plantillas de Email
// ========================================

import React, { useState, useMemo } from 'react'
import { Plus, Search, FileText, Eye, Edit, Trash2, Copy } from 'lucide-react'
import { TIPOS_PLANTILLA, ESTADOS_EMAIL } from '../utils'
import { formatearFechaCorta } from '../utils'

/**
 * Componente para gestionar plantillas de email
 * 
 * @param {Object} props
 * @param {Array} props.plantillas - Lista de plantillas
 * @param {Function} props.onCrear - Función para crear nueva plantilla
 * @param {Function} props.onEditar - Función para editar plantilla
 * @param {Function} props.onEliminar - Función para eliminar plantilla
 * @param {Function} props.onDuplicar - Función para duplicar plantilla
 * @param {Function} props.onVer - Función para ver plantilla
 * @returns {JSX.Element} Lista de plantillas
 */
const ListaPlantillas = ({
  plantillas,
  onCrear,
  onEditar,
  onEliminar,
  onDuplicar,
  onVer
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterTipo, setFilterTipo] = useState('all')

  const plantillasFiltradas = useMemo(() => {
    return plantillas.filter(plantilla => {
      // Filtro por búsqueda
      if (searchTerm) {
        const termino = searchTerm.toLowerCase()
        const nombreMatch = plantilla.name?.toLowerCase().includes(termino)
        const descripcionMatch = plantilla.description?.toLowerCase().includes(termino)
        if (!nombreMatch && !descripcionMatch) {
          return false
        }
      }
      
      // Filtro por tipo
      if (filterTipo !== 'all' && plantilla.type !== filterTipo) {
        return false
      }
      
      return true
    })
  }, [plantillas, searchTerm, filterTipo])

  return (
    <div className="pb-8">
      {/* Header con acciones */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 animate-fadeInDown">
        <div>
          <h3 className="text-2xl font-bold text-white mb-2">Plantillas de Email</h3>
          <p className="text-white/70 text-sm">
            Crea y gestiona plantillas reutilizables para tus emails
          </p>
        </div>
        <button
          onClick={onCrear}
          className="btn-primary flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
        >
          <Plus size={18} />
          Nueva Plantilla
        </button>
      </div>

      {/* Filtros */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-4 border border-white/20 mt-6 animate-fadeIn">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
            <input
              type="text"
              placeholder="Buscar plantillas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <select
            value={filterTipo}
            onChange={(e) => setFilterTipo(e.target.value)}
            className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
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
      <div className="grid gap-6 mt-6">
        {plantillasFiltradas.length === 0 ? (
          <div className="bg-white/10 backdrop-blur-xl rounded-xl p-12 border border-white/20 text-center animate-fadeIn">
            <FileText className="mx-auto mb-4 text-white/50" size={48} />
            <p className="text-white/70 text-lg">No se encontraron plantillas</p>
            <p className="text-white/50 text-sm mt-2">
              {searchTerm || filterTipo !== 'all'
                ? 'Intenta ajustar los filtros de búsqueda'
                : 'Crea tu primera plantilla para comenzar'}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plantillasFiltradas.map((plantilla, index) => (
              <div
                key={plantilla.id}
                className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-200 hover-lift animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-500/20 rounded-lg">
                      <FileText className="text-purple-400" size={20} />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white">{plantilla.name}</h4>
                      <p className="text-sm text-white/60 capitalize">{plantilla.type}</p>
                    </div>
                  </div>
                </div>

                {plantilla.description && (
                  <p className="text-white/70 text-sm mb-4 line-clamp-2">{plantilla.description}</p>
                )}

                <div className="flex items-center justify-between text-xs text-white/50 mb-4">
                  <span>Creada: {formatearFechaCorta(plantilla.createdAt)}</span>
                  {plantilla.usageCount !== undefined && (
                    <span>Usada {plantilla.usageCount} veces</span>
                  )}
                </div>

                <div className="flex items-center gap-2 pt-4 border-t border-white/10">
                  <button
                    onClick={() => onVer(plantilla)}
                    className="flex-1 p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all text-sm"
                    title="Ver plantilla"
                  >
                    <Eye size={16} className="mx-auto" />
                  </button>
                  <button
                    onClick={() => onEditar(plantilla)}
                    className="flex-1 p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all text-sm"
                    title="Editar"
                  >
                    <Edit size={16} className="mx-auto" />
                  </button>
                  <button
                    onClick={() => onDuplicar(plantilla)}
                    className="flex-1 p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all text-sm"
                    title="Duplicar"
                  >
                    <Copy size={16} className="mx-auto" />
                  </button>
                  <button
                    onClick={() => onEliminar(plantilla.id)}
                    className="flex-1 p-2 text-white/70 hover:text-red-400 hover:bg-red-500/20 rounded-lg transition-all text-sm"
                    title="Eliminar"
                  >
                    <Trash2 size={16} className="mx-auto" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ListaPlantillas



