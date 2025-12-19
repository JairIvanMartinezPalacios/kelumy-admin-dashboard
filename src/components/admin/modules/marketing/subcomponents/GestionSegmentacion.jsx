// ========================================
// SUBCOMPONENTE - Gestión de Segmentación Básica
// ========================================

import React, { useState, useMemo } from 'react'
import { Plus, Search, Users, Edit, Trash2, Eye } from 'lucide-react'
import { CATEGORIAS_SEGMENTACION, TIPOS_SEGMENTACION } from '../utils'
import { formatearNumero, formatearFechaCorta } from '../utils'

/**
 * Componente para gestionar segmentación básica de audiencia
 * 
 * @param {Object} props
 * @param {Array} props.segmentos - Lista de segmentos
 * @param {Function} props.onCrear - Función para crear nuevo segmento
 * @param {Function} props.onEditar - Función para editar segmento
 * @param {Function} props.onEliminar - Función para eliminar segmento
 * @param {Function} props.onVer - Función para ver detalles del segmento
 * @returns {JSX.Element} Gestión de segmentación
 */
const GestionSegmentacion = ({
  segmentos,
  onCrear,
  onEditar,
  onEliminar,
  onVer
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategoria, setFilterCategoria] = useState('all')

  const segmentosFiltrados = useMemo(() => {
    return segmentos.filter(segmento => {
      // Filtro por búsqueda
      if (searchTerm) {
        const termino = searchTerm.toLowerCase()
        const nombreMatch = segmento.name?.toLowerCase().includes(termino)
        if (!nombreMatch) {
          return false
        }
      }
      
      // Filtro por categoría
      if (filterCategoria !== 'all' && segmento.category !== filterCategoria) {
        return false
      }
      
      return true
    })
  }, [segmentos, searchTerm, filterCategoria])

  return (
    <div className="pb-8">
      {/* Header con acciones */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 animate-fadeInDown">
        <div>
          <h3 className="text-2xl font-bold text-white mb-2">Segmentación de Audiencia</h3>
          <p className="text-white/70 text-sm">
            Crea y gestiona segmentos de audiencia para personalizar tus emails
          </p>
        </div>
        <button
          onClick={onCrear}
          className="btn-primary flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
        >
          <Plus size={18} />
          Nuevo Segmento
        </button>
      </div>

      {/* Filtros */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-4 border border-white/20 mt-6 animate-fadeIn">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
            <input
              type="text"
              placeholder="Buscar segmentos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <select
            value={filterCategoria}
            onChange={(e) => setFilterCategoria(e.target.value)}
            className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
            style={{
              color: 'white'
            }}
          >
            <option value="all" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Todas las categorías</option>
            <option value={CATEGORIAS_SEGMENTACION.ESTUDIANTES_ACTIVOS} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Estudiantes Activos</option>
            <option value={CATEGORIAS_SEGMENTACION.ESTUDIANTES_INACTIVOS} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Estudiantes Inactivos</option>
            <option value={CATEGORIAS_SEGMENTACION.COMPRADORES} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Compradores</option>
            <option value={CATEGORIAS_SEGMENTACION.NO_COMPRADORES} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>No Compradores</option>
            <option value={CATEGORIAS_SEGMENTACION.POR_CURSO} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Por Curso</option>
            <option value={CATEGORIAS_SEGMENTACION.POR_INTERES} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Por Interés</option>
          </select>
        </div>
      </div>

      {/* Lista de segmentos */}
      <div className="grid gap-6 mt-6">
        {segmentosFiltrados.length === 0 ? (
          <div className="bg-white/10 backdrop-blur-xl rounded-xl p-12 border border-white/20 text-center animate-fadeIn">
            <Users className="mx-auto mb-4 text-white/50" size={48} />
            <p className="text-white/70 text-lg">No se encontraron segmentos</p>
            <p className="text-white/50 text-sm mt-2">
              {searchTerm || filterCategoria !== 'all'
                ? 'Intenta ajustar los filtros de búsqueda'
                : 'Crea tu primer segmento para comenzar'}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {segmentosFiltrados.map((segmento, index) => (
              <div
                key={segmento.id}
                className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-200 hover-lift animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-500/20 rounded-lg">
                      <Users className="text-purple-400" size={20} />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white">{segmento.name}</h4>
                      <p className="text-sm text-white/60 capitalize">{segmento.category}</p>
                    </div>
                  </div>
                </div>

                {segmento.description && (
                  <p className="text-white/70 text-sm mb-4">{segmento.description}</p>
                )}

                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs text-white/50 mb-1">Miembros</p>
                    <p className="text-white font-semibold text-lg">
                      {formatearNumero(segmento.membersCount || 0)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-white/50 mb-1">Tipo</p>
                    <p className="text-white/70 text-sm capitalize">{segmento.segmentationType || 'básico'}</p>
                  </div>
                </div>

                <div className="text-xs text-white/50 mb-4">
                  Creado: {formatearFechaCorta(segmento.createdAt)}
                </div>

                <div className="flex items-center gap-2 pt-4 border-t border-white/10">
                  <button
                    onClick={() => onVer(segmento)}
                    className="flex-1 p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all text-sm"
                    title="Ver detalles"
                  >
                    <Eye size={16} className="mx-auto" />
                  </button>
                  <button
                    onClick={() => onEditar(segmento)}
                    className="flex-1 p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all text-sm"
                    title="Editar"
                  >
                    <Edit size={16} className="mx-auto" />
                  </button>
                  <button
                    onClick={() => onEliminar(segmento.id)}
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

export default GestionSegmentacion

