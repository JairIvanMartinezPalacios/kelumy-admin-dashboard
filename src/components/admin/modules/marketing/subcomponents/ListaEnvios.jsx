// ========================================
// SUBCOMPONENTE - Lista de Envíos Masivos
// ========================================

import React, { useState, useMemo } from 'react'
import { Plus, Search, Send, Eye, Edit, Trash2, Play, Pause, Clock } from 'lucide-react'
import { ESTADOS_EMAIL } from '../utils'
import { formatearFechaCorta, formatearPorcentaje, formatearNumero, obtenerColorEstadoEmail, obtenerTextoEstadoEmail } from '../utils'

/**
 * Componente para gestionar envíos masivos de emails
 * 
 * @param {Object} props
 * @param {Array} props.envios - Lista de envíos
 * @param {Function} props.onCrear - Función para crear nuevo envío
 * @param {Function} props.onEditar - Función para editar envío
 * @param {Function} props.onEliminar - Función para eliminar envío
 * @param {Function} props.onVer - Función para ver detalles del envío
 * @param {Function} props.onPausarReanudar - Función para pausar/reanudar envío
 * @returns {JSX.Element} Lista de envíos
 */
const ListaEnvios = ({
  envios,
  onCrear,
  onEditar,
  onEliminar,
  onVer,
  onPausarReanudar
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterEstado, setFilterEstado] = useState('all')

  const enviosFiltrados = useMemo(() => {
    return envios.filter(envio => {
      // Filtro por búsqueda
      if (searchTerm) {
        const termino = searchTerm.toLowerCase()
        const nombreMatch = envio.subject?.toLowerCase().includes(termino)
        if (!nombreMatch) {
          return false
        }
      }
      
      // Filtro por estado
      if (filterEstado !== 'all' && envio.status !== filterEstado) {
        return false
      }
      
      return true
    })
  }, [envios, searchTerm, filterEstado])


  return (
    <div className="pb-8">
      {/* Header con acciones */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 animate-fadeInDown">
        <div>
          <h3 className="text-2xl font-bold text-white mb-2">Envíos Masivos</h3>
          <p className="text-white/70 text-sm">
            Gestiona y monitorea todos tus envíos de emails masivos
          </p>
        </div>
        <button
          onClick={onCrear}
          className="btn-primary flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
        >
          <Plus size={18} />
          Nuevo Envío
        </button>
      </div>

      {/* Filtros */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-4 border border-white/20 mt-6 animate-fadeIn">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
            <input
              type="text"
              placeholder="Buscar envíos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <select
            value={filterEstado}
            onChange={(e) => setFilterEstado(e.target.value)}
            className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
            style={{ color: 'white' }}
          >
            <option value="all" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Todos los estados</option>
            <option value={ESTADOS_EMAIL.BORRADOR} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Borrador</option>
            <option value={ESTADOS_EMAIL.PROGRAMADO} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Programado</option>
            <option value={ESTADOS_EMAIL.ENVIANDO} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Enviando</option>
            <option value={ESTADOS_EMAIL.ENVIADO} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Enviado</option>
            <option value={ESTADOS_EMAIL.PAUSADO} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Pausado</option>
            <option value={ESTADOS_EMAIL.CANCELADO} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Cancelado</option>
          </select>
        </div>
      </div>

      {/* Lista de envíos */}
      <div className="grid gap-6 mt-6">
        {enviosFiltrados.length === 0 ? (
          <div className="bg-white/10 backdrop-blur-xl rounded-xl p-12 border border-white/20 text-center animate-fadeIn">
            <Send className="mx-auto mb-4 text-white/50" size={48} />
            <p className="text-white/70 text-lg">No se encontraron envíos</p>
            <p className="text-white/50 text-sm mt-2">
              {searchTerm || filterEstado !== 'all'
                ? 'Intenta ajustar los filtros de búsqueda'
                : 'Crea tu primer envío masivo para comenzar'}
            </p>
          </div>
        ) : (
          enviosFiltrados.map((envio, index) => (
            <div
              key={envio.id}
              className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-200 hover-lift animate-fadeInUp"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-green-500/20 rounded-lg">
                        <Send className="text-green-400" size={20} />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-white">{envio.subject}</h4>
                        <p className="text-sm text-white/60">
                          {envio.recipientsCount ? `${formatearNumero(envio.recipientsCount)} destinatarios` : 'Sin destinatarios'}
                        </p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${obtenerColorEstadoEmail(envio.status)}`}>
                      {obtenerTextoEstadoEmail(envio.status)}
                    </span>
                  </div>

                  {/* Métricas */}
                  {envio.status === ESTADOS_EMAIL.ENVIADO && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-white/50 mb-1">Tasa de Apertura</p>
                        <p className="text-white font-semibold">
                          {formatearPorcentaje(envio.openRate || 0)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-white/50 mb-1">Tasa de Clics</p>
                        <p className="text-white font-semibold">
                          {formatearPorcentaje(envio.clickRate || 0)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-white/50 mb-1">Aperturas</p>
                        <p className="text-white font-semibold">
                          {formatearNumero(envio.opens || 0)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-white/50 mb-1">Clics</p>
                        <p className="text-white font-semibold">
                          {formatearNumero(envio.clicks || 0)}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Fechas */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-white/70">
                    {envio.scheduledDate && (
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>Programado: {formatearFechaCorta(envio.scheduledDate)}</span>
                      </div>
                    )}
                    {envio.sentDate && (
                      <div className="flex items-center gap-1">
                        <Send size={14} />
                        <span>Enviado: {formatearFechaCorta(envio.sentDate)}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Acciones */}
                <div className="flex lg:flex-col items-center gap-2 lg:border-l lg:border-white/10 lg:pl-6">
                  <button
                    onClick={() => onVer(envio)}
                    className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                    title="Ver detalles"
                  >
                    <Eye size={18} />
                  </button>
                  <button
                    onClick={() => onEditar(envio)}
                    className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                    title="Editar"
                  >
                    <Edit size={18} />
                  </button>
                  {(envio.status === ESTADOS_EMAIL.PROGRAMADO || envio.status === ESTADOS_EMAIL.PAUSADO) && (
                    <button
                      onClick={() => onPausarReanudar(envio)}
                      className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                      title={envio.status === ESTADOS_EMAIL.PAUSADO ? 'Reanudar' : 'Pausar'}
                    >
                      {envio.status === ESTADOS_EMAIL.PAUSADO ? <Play size={18} /> : <Pause size={18} />}
                    </button>
                  )}
                  <button
                    onClick={() => onEliminar(envio.id)}
                    className="p-2 text-white/70 hover:text-red-400 hover:bg-red-500/20 rounded-lg transition-all"
                    title="Eliminar"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default ListaEnvios



