// ========================================
// SUBCOMPONENTE - Segmentación por Comportamiento
// ========================================

import React, { useState } from 'react'
import { Activity, Eye, CheckCircle, Clock, TrendingUp } from 'lucide-react'

/**
 * Componente para segmentación por comportamiento
 * 
 * @param {Object} props
 * @param {Function} props.onCambioSegmentacion - Función cuando cambia la segmentación
 * @returns {JSX.Element} Segmentación por comportamiento
 */
const SegmentacionComportamiento = ({ onCambioSegmentacion }) => {
  const [criterios, setCriterios] = useState({
    cursosVistos: {
      activo: false,
      minimo: 0,
      maximo: null
    },
    cursosCompletados: {
      activo: false,
      minimo: 0,
      maximo: null
    },
    tiempoActividad: {
      activo: false,
      minimo: 0, // en días
      tipo: 'ultimos' // 'ultimos' | 'total'
    },
    tasaCompletacion: {
      activo: false,
      minimo: 0, // porcentaje
      maximo: 100
    }
  })

  // ========================================
  // MANEJO DE CAMBIOS
  // ========================================

  const actualizarCriterio = (criterio, campo, valor) => {
    const nuevosCriterios = {
      ...criterios,
      [criterio]: {
        ...criterios[criterio],
        [campo]: valor
      }
    }
    setCriterios(nuevosCriterios)
    onCambioSegmentacion && onCambioSegmentacion({ tipo: 'comportamiento', criterios: nuevosCriterios })
  }

  const toggleCriterio = (criterio) => {
    actualizarCriterio(criterio, 'activo', !criterios[criterio].activo)
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-500/20 rounded-lg">
          <Activity className="text-blue-400" size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Segmentación por Comportamiento</h3>
          <p className="text-sm text-white/70">Segmenta según la actividad y comportamiento de los usuarios</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Cursos Vistos */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Eye className="text-white/70" size={20} />
              <div>
                <h4 className="text-white font-semibold">Cursos Vistos</h4>
                <p className="text-xs text-white/50">Número de cursos que el usuario ha visto</p>
              </div>
            </div>
            <button
              onClick={() => toggleCriterio('cursosVistos')}
              className={`px-4 py-2 rounded-lg transition-all ${
                criterios.cursosVistos.activo
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-white/10 text-white/50 border border-white/20'
              }`}
            >
              {criterios.cursosVistos.activo ? 'Activo' : 'Inactivo'}
            </button>
          </div>
          {criterios.cursosVistos.activo && (
            <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t border-white/10 animate-fadeInUp">
              <div>
                <label className="block text-xs text-white/70 mb-1">Mínimo</label>
                <input
                  type="number"
                  value={criterios.cursosVistos.minimo}
                  onChange={(e) => actualizarCriterio('cursosVistos', 'minimo', parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-xs text-white/70 mb-1">Máximo (opcional)</label>
                <input
                  type="number"
                  value={criterios.cursosVistos.maximo || ''}
                  onChange={(e) => actualizarCriterio('cursosVistos', 'maximo', e.target.value ? parseInt(e.target.value) : null)}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  min="0"
                  placeholder="Sin límite"
                />
              </div>
            </div>
          )}
        </div>

        {/* Cursos Completados */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <CheckCircle className="text-white/70" size={20} />
              <div>
                <h4 className="text-white font-semibold">Cursos Completados</h4>
                <p className="text-xs text-white/50">Número de cursos que el usuario ha completado</p>
              </div>
            </div>
            <button
              onClick={() => toggleCriterio('cursosCompletados')}
              className={`px-4 py-2 rounded-lg transition-all ${
                criterios.cursosCompletados.activo
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-white/10 text-white/50 border border-white/20'
              }`}
            >
              {criterios.cursosCompletados.activo ? 'Activo' : 'Inactivo'}
            </button>
          </div>
          {criterios.cursosCompletados.activo && (
            <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t border-white/10 animate-fadeInUp">
              <div>
                <label className="block text-xs text-white/70 mb-1">Mínimo</label>
                <input
                  type="number"
                  value={criterios.cursosCompletados.minimo}
                  onChange={(e) => actualizarCriterio('cursosCompletados', 'minimo', parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-xs text-white/70 mb-1">Máximo (opcional)</label>
                <input
                  type="number"
                  value={criterios.cursosCompletados.maximo || ''}
                  onChange={(e) => actualizarCriterio('cursosCompletados', 'maximo', e.target.value ? parseInt(e.target.value) : null)}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  min="0"
                  placeholder="Sin límite"
                />
              </div>
            </div>
          )}
        </div>

        {/* Tiempo de Actividad */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Clock className="text-white/70" size={20} />
              <div>
                <h4 className="text-white font-semibold">Tiempo de Actividad</h4>
                <p className="text-xs text-white/50">Días de actividad del usuario</p>
              </div>
            </div>
            <button
              onClick={() => toggleCriterio('tiempoActividad')}
              className={`px-4 py-2 rounded-lg transition-all ${
                criterios.tiempoActividad.activo
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-white/10 text-white/50 border border-white/20'
              }`}
            >
              {criterios.tiempoActividad.activo ? 'Activo' : 'Inactivo'}
            </button>
          </div>
          {criterios.tiempoActividad.activo && (
            <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t border-white/10 animate-fadeInUp">
              <div>
                <label className="block text-xs text-white/70 mb-1">Mínimo (días)</label>
                <input
                  type="number"
                  value={criterios.tiempoActividad.minimo}
                  onChange={(e) => actualizarCriterio('tiempoActividad', 'minimo', parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-xs text-white/70 mb-1">Tipo</label>
                <select
                  value={criterios.tiempoActividad.tipo}
                  onChange={(e) => actualizarCriterio('tiempoActividad', 'tipo', e.target.value)}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                  style={{ color: 'white' }}
                >
                  <option value="ultimos" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Últimos días</option>
                  <option value="total" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Total acumulado</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Tasa de Completación */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <TrendingUp className="text-white/70" size={20} />
              <div>
                <h4 className="text-white font-semibold">Tasa de Completación</h4>
                <p className="text-xs text-white/50">Porcentaje de cursos completados vs vistos</p>
              </div>
            </div>
            <button
              onClick={() => toggleCriterio('tasaCompletacion')}
              className={`px-4 py-2 rounded-lg transition-all ${
                criterios.tasaCompletacion.activo
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-white/10 text-white/50 border border-white/20'
              }`}
            >
              {criterios.tasaCompletacion.activo ? 'Activo' : 'Inactivo'}
            </button>
          </div>
          {criterios.tasaCompletacion.activo && (
            <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t border-white/10 animate-fadeInUp">
              <div>
                <label className="block text-xs text-white/70 mb-1">Mínimo (%)</label>
                <input
                  type="number"
                  value={criterios.tasaCompletacion.minimo}
                  onChange={(e) => actualizarCriterio('tasaCompletacion', 'minimo', parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  min="0"
                  max="100"
                />
              </div>
              <div>
                <label className="block text-xs text-white/70 mb-1">Máximo (%)</label>
                <input
                  type="number"
                  value={criterios.tasaCompletacion.maximo}
                  onChange={(e) => actualizarCriterio('tasaCompletacion', 'maximo', parseInt(e.target.value) || 100)}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  min="0"
                  max="100"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SegmentacionComportamiento

