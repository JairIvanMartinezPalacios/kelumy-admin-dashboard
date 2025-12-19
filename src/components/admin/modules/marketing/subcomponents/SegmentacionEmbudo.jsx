// ========================================
// SUBCOMPONENTE - Segmentación por Etapa del Embudo
// ========================================

import React, { useState } from 'react'
import { Filter, Users, ShoppingCart, Target, TrendingUp, Repeat } from 'lucide-react'
import { ETAPAS_EMBUDO } from '../utils'

/**
 * Componente para segmentación por etapa del embudo
 * 
 * @param {Object} props
 * @param {Function} props.onCambioSegmentacion - Función cuando cambia la segmentación
 * @returns {JSX.Element} Segmentación por etapa del embudo
 */
const SegmentacionEmbudo = ({ onCambioSegmentacion }) => {
  const [criterios, setCriterios] = useState({
    etapa: {
      activo: false,
      etapas: []
    },
    tiempoEnEtapa: {
      activo: false,
      minimo: 0, // en días
      maximo: null
    },
    progreso: {
      activo: false,
      minimo: 0, // porcentaje
      maximo: 100
    }
  })

  const etapasDisponibles = [
    { id: ETAPAS_EMBUDO.VISITANTE, nombre: 'Visitante', icon: Users, descripcion: 'Usuarios que han visitado el sitio' },
    { id: ETAPAS_EMBUDO.LEAD, nombre: 'Lead', icon: Target, descripcion: 'Usuarios que han dejado información de contacto' },
    { id: ETAPAS_EMBUDO.PROSPECTO, nombre: 'Prospecto', icon: TrendingUp, descripcion: 'Usuarios interesados en comprar' },
    { id: ETAPAS_EMBUDO.CLIENTE, nombre: 'Cliente', icon: ShoppingCart, descripcion: 'Usuarios que han realizado al menos una compra' },
    { id: ETAPAS_EMBUDO.CLIENTE_RECURRENTE, nombre: 'Cliente Recurrente', icon: Repeat, descripcion: 'Usuarios con múltiples compras' }
  ]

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
    onCambioSegmentacion && onCambioSegmentacion({ tipo: 'embudo', criterios: nuevosCriterios })
  }

  const toggleCriterio = (criterio) => {
    actualizarCriterio(criterio, 'activo', !criterios[criterio].activo)
  }

  const toggleEtapa = (etapaId) => {
    const etapasActuales = criterios.etapa.etapas || []
    const nuevasEtapas = etapasActuales.includes(etapaId)
      ? etapasActuales.filter(e => e !== etapaId)
      : [...etapasActuales, etapaId]
    actualizarCriterio('etapa', 'etapas', nuevasEtapas)
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-orange-500/20 rounded-lg">
          <Filter className="text-orange-400" size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Segmentación por Etapa del Embudo</h3>
          <p className="text-sm text-white/70">Segmenta según la etapa del embudo de conversión</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Etapas */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Filter className="text-white/70" size={20} />
              <div>
                <h4 className="text-white font-semibold">Etapas del Embudo</h4>
                <p className="text-xs text-white/50">Selecciona las etapas a incluir en el segmento</p>
              </div>
            </div>
            <button
              onClick={() => toggleCriterio('etapa')}
              className={`px-4 py-2 rounded-lg transition-all ${
                criterios.etapa.activo
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-white/10 text-white/50 border border-white/20'
              }`}
            >
              {criterios.etapa.activo ? 'Activo' : 'Inactivo'}
            </button>
          </div>
          {criterios.etapa.activo && (
            <div className="mt-3 pt-3 border-t border-white/10 animate-fadeInUp">
              <div className="space-y-2">
                {etapasDisponibles.map((etapa) => {
                  const Icon = etapa.icon
                  const estaSeleccionada = criterios.etapa.etapas.includes(etapa.id)
                  return (
                    <button
                      key={etapa.id}
                      onClick={() => toggleEtapa(etapa.id)}
                      className={`w-full p-3 rounded-lg border transition-all flex items-start gap-3 text-left ${
                        estaSeleccionada
                          ? 'bg-purple-600/20 border-purple-500/50'
                          : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      <div className={`p-2 rounded-lg ${
                        estaSeleccionada ? 'bg-purple-600/30' : 'bg-white/10'
                      }`}>
                        <Icon className={estaSeleccionada ? 'text-purple-300' : 'text-white/70'} size={20} />
                      </div>
                      <div className="flex-1">
                        <h5 className={`font-semibold mb-1 ${
                          estaSeleccionada ? 'text-purple-300' : 'text-white'
                        }`}>
                          {etapa.nombre}
                        </h5>
                        <p className="text-xs text-white/50">{etapa.descripcion}</p>
                      </div>
                      {estaSeleccionada && (
                        <div className="w-5 h-5 rounded-full bg-purple-600 flex items-center justify-center">
                          <span className="text-white text-xs">✓</span>
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* Tiempo en Etapa */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Target className="text-white/70" size={20} />
              <div>
                <h4 className="text-white font-semibold">Tiempo en Etapa</h4>
                <p className="text-xs text-white/50">Días que el usuario lleva en la etapa actual</p>
              </div>
            </div>
            <button
              onClick={() => toggleCriterio('tiempoEnEtapa')}
              className={`px-4 py-2 rounded-lg transition-all ${
                criterios.tiempoEnEtapa.activo
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-white/10 text-white/50 border border-white/20'
              }`}
            >
              {criterios.tiempoEnEtapa.activo ? 'Activo' : 'Inactivo'}
            </button>
          </div>
          {criterios.tiempoEnEtapa.activo && (
            <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t border-white/10 animate-fadeInUp">
              <div>
                <label className="block text-xs text-white/70 mb-1">Mínimo (días)</label>
                <input
                  type="number"
                  value={criterios.tiempoEnEtapa.minimo}
                  onChange={(e) => actualizarCriterio('tiempoEnEtapa', 'minimo', parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-xs text-white/70 mb-1">Máximo (días, opcional)</label>
                <input
                  type="number"
                  value={criterios.tiempoEnEtapa.maximo || ''}
                  onChange={(e) => actualizarCriterio('tiempoEnEtapa', 'maximo', e.target.value ? parseInt(e.target.value) : null)}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  min="0"
                  placeholder="Sin límite"
                />
              </div>
            </div>
          )}
        </div>

        {/* Progreso en Embudo */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <TrendingUp className="text-white/70" size={20} />
              <div>
                <h4 className="text-white font-semibold">Progreso en el Embudo</h4>
                <p className="text-xs text-white/50">Porcentaje de avance en el embudo de conversión</p>
              </div>
            </div>
            <button
              onClick={() => toggleCriterio('progreso')}
              className={`px-4 py-2 rounded-lg transition-all ${
                criterios.progreso.activo
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-white/10 text-white/50 border border-white/20'
              }`}
            >
              {criterios.progreso.activo ? 'Activo' : 'Inactivo'}
            </button>
          </div>
          {criterios.progreso.activo && (
            <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t border-white/10 animate-fadeInUp">
              <div>
                <label className="block text-xs text-white/70 mb-1">Progreso Mínimo (%)</label>
                <input
                  type="number"
                  value={criterios.progreso.minimo}
                  onChange={(e) => actualizarCriterio('progreso', 'minimo', parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  min="0"
                  max="100"
                />
              </div>
              <div>
                <label className="block text-xs text-white/70 mb-1">Progreso Máximo (%)</label>
                <input
                  type="number"
                  value={criterios.progreso.maximo}
                  onChange={(e) => actualizarCriterio('progreso', 'maximo', parseInt(e.target.value) || 100)}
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

export default SegmentacionEmbudo

