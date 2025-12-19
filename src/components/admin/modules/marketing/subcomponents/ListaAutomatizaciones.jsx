// ========================================
// SUBCOMPONENTE - Lista de Automatizaciones
// ========================================

import React, { useState } from 'react'
import { Settings, Play, Pause, Edit, Trash2, Eye, ToggleLeft, ToggleRight } from 'lucide-react'
import { TIPOS_AUTOMATIZACION } from '../utils'
import { formatearFechaCorta } from '../utils'

/**
 * Componente para listar y gestionar automatizaciones
 * 
 * @param {Object} props
 * @param {Array} props.automatizaciones - Lista de automatizaciones
 * @param {Function} props.onToggleActivo - Función para activar/desactivar
 * @param {Function} props.onEditar - Función para editar
 * @param {Function} props.onEliminar - Función para eliminar
 * @param {Function} props.onVer - Función para ver detalles
 * @returns {JSX.Element} Lista de automatizaciones
 */
const ListaAutomatizaciones = ({
  automatizaciones = [],
  onToggleActivo,
  onEditar,
  onEliminar,
  onVer
}) => {
  // Estado que controla el filtro de automatizaciones por estado
  const [filtroActivo, setFiltroActivo] = useState('all') // 'all' | 'activo' | 'inactivo'

  // ========================================
  // FILTRADO
  // ========================================

  /**
   * Filtra las automatizaciones según el estado seleccionado
   * Retorna todas las automatizaciones que coinciden con el filtro
   */
  const automatizacionesFiltradas = automatizaciones.filter(auto => {
    // Si el filtro es 'activo', solo mostrar automatizaciones activas
    if (filtroActivo === 'activo') return auto.activo
    // Si el filtro es 'inactivo', solo mostrar automatizaciones inactivas
    if (filtroActivo === 'inactivo') return !auto.activo
    // Si el filtro es 'all', mostrar todas
    return true
  })

  // ========================================
  // OBTENER ICONO Y COLOR POR TIPO
  // ========================================

  /**
   * Obtiene la información de estilo y nombre según el tipo de automatización
   * Retorna un objeto con color, nombre y clases CSS para el badge
   * 
   * @param {string} tipo - Tipo de automatización
   * @returns {Object} Objeto con información del tipo
   */
  const obtenerInfoTipo = (tipo) => {
    const info = {
      [TIPOS_AUTOMATIZACION.BIENVENIDA]: { 
        color: 'green', 
        nombre: 'Bienvenida',
        clases: 'bg-green-500/20 text-green-400 border-green-500/30'
      },
      [TIPOS_AUTOMATIZACION.SEGUIMIENTO_CURSO]: { 
        color: 'blue', 
        nombre: 'Seguimiento',
        clases: 'bg-blue-500/20 text-blue-400 border-blue-500/30'
      },
      [TIPOS_AUTOMATIZACION.CARRITO_ABANDONADO]: { 
        color: 'orange', 
        nombre: 'Carrito',
        clases: 'bg-orange-500/20 text-orange-400 border-orange-500/30'
      },
      [TIPOS_AUTOMATIZACION.REACTIVACION]: { 
        color: 'purple', 
        nombre: 'Reactivación',
        clases: 'bg-purple-500/20 text-purple-400 border-purple-500/30'
      },
      [TIPOS_AUTOMATIZACION.UPSELLING]: { 
        color: 'pink', 
        nombre: 'Upselling',
        clases: 'bg-pink-500/20 text-pink-400 border-pink-500/30'
      },
      [TIPOS_AUTOMATIZACION.CROSS_SELLING]: { 
        color: 'cyan', 
        nombre: 'Cross-selling',
        clases: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30'
      },
      [TIPOS_AUTOMATIZACION.NURTURING]: { 
        color: 'indigo', 
        nombre: 'Nurturing',
        clases: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30'
      }
    }
    return info[tipo] || { color: 'gray', nombre: 'Personalizado', clases: 'bg-gray-500/20 text-gray-400 border-gray-500/30' }
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-500/20 rounded-lg">
            <Settings className="text-indigo-400" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Automatizaciones Configuradas</h3>
            <p className="text-sm text-white/70">Gestiona y controla tus workflows automáticos</p>
          </div>
        </div>
        <select
          value={filtroActivo}
          onChange={(e) => setFiltroActivo(e.target.value)}
          className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
          style={{ color: 'white' }}
        >
          <option value="all" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Todas</option>
          <option value="activo" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Activas</option>
          <option value="inactivo" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Inactivas</option>
        </select>
      </div>

      {/* Lista */}
      <div className="space-y-3">
        {automatizacionesFiltradas.length === 0 ? (
          <div className="text-center py-12 text-white/50">
            <Settings className="mx-auto mb-2 text-white/30" size={48} />
            <p>No hay automatizaciones configuradas</p>
          </div>
        ) : (
          automatizacionesFiltradas.map((automatizacion, index) => {
            const infoTipo = obtenerInfoTipo(automatizacion.tipo)
            return (
              <div
                key={automatizacion.id}
                className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all animate-fadeInUp"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    {/* Estado */}
                    <button
                      onClick={() => onToggleActivo && onToggleActivo(automatizacion.id)}
                      className={`p-2 rounded-lg transition-all ${
                        automatizacion.activo
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-gray-500/20 text-gray-400'
                      }`}
                    >
                      {automatizacion.activo ? (
                        <ToggleRight size={24} />
                      ) : (
                        <ToggleLeft size={24} />
                      )}
                    </button>

                    {/* Información */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-white font-semibold">{automatizacion.nombre}</h4>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium border ${infoTipo.clases}`}>
                          {infoTipo.nombre}
                        </span>
                      </div>
                      {automatizacion.descripcion && (
                        <p className="text-sm text-white/70 mb-1">{automatizacion.descripcion}</p>
                      )}
                      <div className="flex items-center gap-4 text-xs text-white/50">
                        <span>Creado: {formatearFechaCorta(automatizacion.createdAt)}</span>
                        {automatizacion.estadisticas && (
                          <span>Ejecutado: {automatizacion.estadisticas.ejecuciones || 0} veces</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Acciones */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onVer && onVer(automatizacion)}
                      className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all"
                      title="Ver detalles"
                    >
                      <Eye className="text-white" size={18} />
                    </button>
                    <button
                      onClick={() => onEditar && onEditar(automatizacion)}
                      className="p-2 bg-blue-500/20 hover:bg-blue-500/30 rounded-lg transition-all"
                      title="Editar"
                    >
                      <Edit className="text-blue-400" size={18} />
                    </button>
                    <button
                      onClick={() => onEliminar && onEliminar(automatizacion.id)}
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

export default ListaAutomatizaciones

