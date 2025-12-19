// ========================================
// SUBCOMPONENTE - Filtros de Campañas
// ========================================

import React from 'react'
import { Search, Calendar } from 'lucide-react'
import { ESTADOS_CAMPANA, TIPOS_CAMPANA } from '../utils'

/**
 * Componente de filtros y búsqueda para campañas
 * 
 * @param {Object} props
 * @param {string} props.searchTerm - Término de búsqueda actual
 * @param {Function} props.setSearchTerm - Función para actualizar el término de búsqueda
 * @param {string} props.filterTipo - Filtro de tipo actual
 * @param {Function} props.setFilterTipo - Función para actualizar el filtro de tipo
 * @param {string} props.filterEstado - Filtro de estado actual
 * @param {Function} props.setFilterEstado - Función para actualizar el filtro de estado
 * @param {string} props.filterFechaDesde - Filtro de fecha desde
 * @param {Function} props.setFilterFechaDesde - Función para actualizar el filtro de fecha desde
 * @param {string} props.filterFechaHasta - Filtro de fecha hasta
 * @param {Function} props.setFilterFechaHasta - Función para actualizar el filtro de fecha hasta
 * @param {string} props.sortBy - Campo de ordenamiento actual
 * @param {Function} props.setSortBy - Función para actualizar el campo de ordenamiento
 * @param {string} props.sortOrder - Orden de ordenamiento actual
 * @param {Function} props.setSortOrder - Función para actualizar el orden de ordenamiento
 * @returns {JSX.Element} Componente de filtros
 */
const FiltrosCampanas = ({
  searchTerm,
  setSearchTerm,
  filterTipo,
  setFilterTipo,
  filterEstado,
  setFilterEstado,
  filterFechaDesde,
  setFilterFechaDesde,
  filterFechaHasta,
  setFilterFechaHasta,
  sortBy,
  setSortBy,
  sortOrder,
  setSortOrder
}) => {
  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-4 border border-white/20 mt-6 animate-fadeIn relative z-0">
      <div className="space-y-4">
        {/* Primera fila: Búsqueda y filtros principales */}
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Búsqueda */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
            <input
              type="text"
              placeholder="Buscar campañas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          
          {/* Filtro por tipo */}
          <select
            value={filterTipo}
            onChange={(e) => setFilterTipo(e.target.value)}
            className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
            style={{ color: 'white' }}
          >
            <option value="all" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Todos los tipos</option>
            <option value={TIPOS_CAMPANA.EMAIL} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Email</option>
            <option value={TIPOS_CAMPANA.SOCIAL} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Redes Sociales</option>
            <option value={TIPOS_CAMPANA.DISPLAY} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Display</option>
            <option value={TIPOS_CAMPANA.RETARGETING} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Retargeting</option>
          </select>
          
          {/* Filtro por estado */}
          <select
            value={filterEstado}
            onChange={(e) => setFilterEstado(e.target.value)}
            className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
            style={{ color: 'white' }}
          >
            <option value="all" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Todos los estados</option>
            <option value={ESTADOS_CAMPANA.ACTIVA} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Activa</option>
            <option value={ESTADOS_CAMPANA.PAUSADA} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Pausada</option>
            <option value={ESTADOS_CAMPANA.PROGRAMADA} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Programada</option>
            <option value={ESTADOS_CAMPANA.COMPLETADA} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Completada</option>
          </select>
          
          {/* Ordenamiento */}
          <select
            value={`${sortBy}-${sortOrder}`}
            onChange={(e) => {
              const [by, order] = e.target.value.split('-')
              setSortBy(by)
              setSortOrder(order)
            }}
            className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
            style={{ color: 'white' }}
          >
            <option value="fecha_inicio-desc" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Fecha: Más reciente</option>
            <option value="fecha_inicio-asc" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Fecha: Más antigua</option>
            <option value="nombre-asc" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Nombre: A-Z</option>
            <option value="nombre-desc" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Nombre: Z-A</option>
            <option value="roi-desc" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>ROI: Mayor</option>
            <option value="roi-asc" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>ROI: Menor</option>
          </select>
        </div>
        
        {/* Segunda fila: Filtros por fecha */}
        <div className="flex flex-col sm:flex-row gap-4 pt-2 border-t border-white/10">
          <div className="flex items-center gap-2 text-white/70 text-sm">
            <Calendar size={16} />
            <span className="font-medium">Filtrar por fecha:</span>
          </div>
          <div className="flex-1 flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <label className="block text-xs text-white/50 mb-1">Desde</label>
              <input
                type="date"
                value={filterFechaDesde}
                onChange={(e) => setFilterFechaDesde(e.target.value)}
                max={filterFechaHasta || undefined}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div className="flex-1">
              <label className="block text-xs text-white/50 mb-1">Hasta</label>
              <input
                type="date"
                value={filterFechaHasta}
                onChange={(e) => setFilterFechaHasta(e.target.value)}
                min={filterFechaDesde || undefined}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            {(filterFechaDesde || filterFechaHasta) && (
              <div className="flex items-end">
                <button
                  onClick={() => {
                    setFilterFechaDesde('')
                    setFilterFechaHasta('')
                  }}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-lg transition-all text-sm"
                >
                  Limpiar fechas
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default FiltrosCampanas

