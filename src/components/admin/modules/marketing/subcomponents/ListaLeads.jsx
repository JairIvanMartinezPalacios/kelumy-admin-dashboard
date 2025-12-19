// ========================================
// SUBCOMPONENTE - Lista de Leads
// ========================================

import React, { useState, useMemo } from 'react'
import { Users, Search, Filter, Eye, Edit, Trash2, Mail, Phone, MapPin, TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { ESTADOS_LEAD, TEMPERATURAS_LEAD } from '../utils'
import { formatearFechaCorta, formatearMoneda } from '../utils'

/**
 * Componente para mostrar la lista de leads con información completa
 * 
 * @param {Object} props
 * @param {Array} props.leads - Lista de leads
 * @param {Function} props.onVerLead - Función para ver detalles del lead
 * @param {Function} props.onEditarLead - Función para editar el lead
 * @param {Function} props.onEliminarLead - Función para eliminar el lead
 * @returns {JSX.Element} Lista de leads
 */
const ListaLeads = ({ leads = [], onVerLead, onEditarLead, onEliminarLead }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado para el término de búsqueda
  const [busqueda, setBusqueda] = useState('')
  
  // Estado para el filtro de estado
  const [filtroEstado, setFiltroEstado] = useState('all')
  
  // Estado para el filtro de temperatura
  const [filtroTemperatura, setFiltroTemperatura] = useState('all')
  
  // Estado para el ordenamiento
  const [ordenarPor, setOrdenarPor] = useState('fecha') // 'fecha' | 'score' | 'nombre'

  // ========================================
  // FILTRADO Y ORDENAMIENTO
  // ========================================

  /**
   * Filtra y ordena los leads según los criterios seleccionados
   * Retorna la lista de leads filtrada y ordenada
   */
  const leadsFiltrados = useMemo(() => {
    let resultado = [...leads]

    // Filtrar por búsqueda (nombre, email, empresa)
    if (busqueda.trim()) {
      const terminoBusqueda = busqueda.toLowerCase()
      resultado = resultado.filter(lead =>
        lead.nombre?.toLowerCase().includes(terminoBusqueda) ||
        lead.email?.toLowerCase().includes(terminoBusqueda) ||
        lead.empresa?.toLowerCase().includes(terminoBusqueda)
      )
    }

    // Filtrar por estado
    if (filtroEstado !== 'all') {
      resultado = resultado.filter(lead => lead.estado === filtroEstado)
    }

    // Filtrar por temperatura
    if (filtroTemperatura !== 'all') {
      resultado = resultado.filter(lead => lead.temperatura === filtroTemperatura)
    }

    // Ordenar
    resultado.sort((a, b) => {
      switch (ordenarPor) {
        case 'score':
          return (b.score || 0) - (a.score || 0) // Mayor score primero
        case 'nombre':
          return (a.nombre || '').localeCompare(b.nombre || '')
        case 'fecha':
        default:
          return new Date(b.fechaCreacion || 0) - new Date(a.fechaCreacion || 0) // Más reciente primero
      }
    })

    return resultado
  }, [leads, busqueda, filtroEstado, filtroTemperatura, ordenarPor])

  // ========================================
  // OBTENER COLORES Y ESTILOS
  // ========================================

  /**
   * Obtiene el color y estilo según la temperatura del lead
   * 
   * @param {string} temperatura - Temperatura del lead
   * @returns {Object} Objeto con clases CSS y icono
   */
  const obtenerEstiloTemperatura = (temperatura) => {
    const estilos = {
      [TEMPERATURAS_LEAD.CALIENTE]: {
        clases: 'bg-red-500/20 text-red-400 border-red-500/30',
        icon: TrendingUp,
        nombre: 'Caliente'
      },
      [TEMPERATURAS_LEAD.TIBIO]: {
        clases: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
        icon: Minus,
        nombre: 'Tibio'
      },
      [TEMPERATURAS_LEAD.FRIO]: {
        clases: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
        icon: TrendingDown,
        nombre: 'Frío'
      }
    }
    return estilos[temperatura] || estilos[TEMPERATURAS_LEAD.FRIO]
  }

  /**
   * Obtiene el color y estilo según el estado del lead
   * 
   * @param {string} estado - Estado del lead
   * @returns {Object} Objeto con clases CSS
   */
  const obtenerEstiloEstado = (estado) => {
    const estilos = {
      [ESTADOS_LEAD.NUEVO]: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      [ESTADOS_LEAD.CONTACTADO]: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      [ESTADOS_LEAD.CALIFICADO]: 'bg-green-500/20 text-green-400 border-green-500/30',
      [ESTADOS_LEAD.PROSPECTO]: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      [ESTADOS_LEAD.NEGOCIACION]: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      [ESTADOS_LEAD.CONVERTIDO]: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
      [ESTADOS_LEAD.PERDIDO]: 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }
    return estilos[estado] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      {/* Header con filtros */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-500/20 rounded-lg">
            <Users className="text-purple-400" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Lista de Leads</h3>
            <p className="text-sm text-white/70">{leadsFiltrados.length} de {leads.length} leads</p>
          </div>
        </div>

        {/* Búsqueda */}
        <div className="flex items-center gap-3 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
            <input
              type="text"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por nombre, email o empresa..."
              className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Filtro por estado */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">Estado</label>
          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
            style={{ color: 'white' }}
          >
            <option value="all" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Todos los estados</option>
            {Object.values(ESTADOS_LEAD).map(estado => (
              <option key={estado} value={estado} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>
                {estado.charAt(0).toUpperCase() + estado.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Filtro por temperatura */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">Temperatura</label>
          <select
            value={filtroTemperatura}
            onChange={(e) => setFiltroTemperatura(e.target.value)}
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
            style={{ color: 'white' }}
          >
            <option value="all" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Todas las temperaturas</option>
            {Object.values(TEMPERATURAS_LEAD).map(temp => (
              <option key={temp} value={temp} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>
                {temp.charAt(0).toUpperCase() + temp.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Ordenar por */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">Ordenar por</label>
          <select
            value={ordenarPor}
            onChange={(e) => setOrdenarPor(e.target.value)}
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
            style={{ color: 'white' }}
          >
            <option value="fecha" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Fecha (más reciente)</option>
            <option value="score" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Score (mayor primero)</option>
            <option value="nombre" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Nombre (A-Z)</option>
          </select>
        </div>
      </div>

      {/* Lista de leads */}
      <div className="space-y-3">
        {leadsFiltrados.length === 0 ? (
          <div className="text-center py-12 text-white/50">
            <Users className="mx-auto mb-2 text-white/30" size={48} />
            <p>No se encontraron leads</p>
          </div>
        ) : (
          leadsFiltrados.map((lead, index) => {
            const estiloTemp = obtenerEstiloTemperatura(lead.temperatura)
            const IconoTemp = estiloTemp.icon
            return (
              <div
                key={lead.id}
                className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all animate-fadeInUp"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start justify-between">
                  {/* Información principal */}
                  <div className="flex-1">
                    <div className="flex items-start gap-4 mb-3">
                      {/* Avatar */}
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                        {lead.nombre?.charAt(0) || 'L'}
                      </div>

                      {/* Datos del lead */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="text-white font-semibold text-lg">{lead.nombre}</h4>
                          {/* Badge de temperatura */}
                          <span className={`px-2 py-1 rounded text-xs font-medium border flex items-center gap-1 ${estiloTemp.clases}`}>
                            <IconoTemp size={12} />
                            {estiloTemp.nombre}
                          </span>
                          {/* Badge de estado */}
                          <span className={`px-2 py-1 rounded text-xs font-medium border ${obtenerEstiloEstado(lead.estado)}`}>
                            {lead.estado?.charAt(0).toUpperCase() + lead.estado?.slice(1)}
                          </span>
                          {/* Score */}
                          {lead.score !== undefined && (
                            <span className="px-2 py-1 bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded text-xs font-medium">
                              Score: {lead.score}
                            </span>
                          )}
                        </div>

                        {/* Información de contacto */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-white/70">
                          {lead.email && (
                            <div className="flex items-center gap-2">
                              <Mail size={14} />
                              <span>{lead.email}</span>
                            </div>
                          )}
                          {lead.telefono && (
                            <div className="flex items-center gap-2">
                              <Phone size={14} />
                              <span>{lead.telefono}</span>
                            </div>
                          )}
                          {lead.empresa && (
                            <div className="flex items-center gap-2">
                              <MapPin size={14} />
                              <span>{lead.empresa}</span>
                            </div>
                          )}
                          {lead.fuente && (
                            <div className="flex items-center gap-2">
                              <Filter size={14} />
                              <span>Fuente: {lead.fuente}</span>
                            </div>
                          )}
                        </div>

                        {/* Información adicional */}
                        <div className="flex items-center gap-4 mt-3 text-xs text-white/50">
                          <span>Creado: {formatearFechaCorta(lead.fechaCreacion)}</span>
                          {lead.valorEstimado && (
                            <span>Valor estimado: {formatearMoneda(lead.valorEstimado)}</span>
                          )}
                          {lead.interacciones && (
                            <span>{lead.interacciones.length} interacciones</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Acciones */}
                  <div className="flex items-center gap-2 ml-4">
                    <button
                      onClick={() => onVerLead && onVerLead(lead)}
                      className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all"
                      title="Ver detalles"
                    >
                      <Eye className="text-white" size={18} />
                    </button>
                    <button
                      onClick={() => onEditarLead && onEditarLead(lead)}
                      className="p-2 bg-blue-500/20 hover:bg-blue-500/30 rounded-lg transition-all"
                      title="Editar"
                    >
                      <Edit className="text-blue-400" size={18} />
                    </button>
                    <button
                      onClick={() => onEliminarLead && onEliminarLead(lead.id)}
                      className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-all"
                      title="Eliminar"
                    >
                      <Trash2 className="text-red-400" size={18} />
                    </button>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

export default ListaLeads


