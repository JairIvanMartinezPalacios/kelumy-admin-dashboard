// ========================================
// SUBCOMPONENTE - Clasificador de Temperatura de Lead
// ========================================

import React from 'react'
import { Thermometer, TrendingUp, Minus, TrendingDown, Info } from 'lucide-react'
import { TEMPERATURAS_LEAD } from '../utils'

/**
 * Componente para mostrar y gestionar la temperatura de un lead
 * 
 * @param {Object} props
 * @param {Object} props.lead - Datos del lead
 * @param {Function} props.onTemperaturaCambiada - Función cuando cambia la temperatura
 * @returns {JSX.Element} Clasificador de temperatura
 */
const ClasificadorTemperatura = ({ lead, onTemperaturaCambiada }) => {
  // ========================================
  // OBTENER INFORMACIÓN DE TEMPERATURA
  // ========================================

  /**
   * Obtiene la información completa de una temperatura específica
   * 
   * @param {string} temperatura - Temperatura del lead
   * @returns {Object} Objeto con información de la temperatura
   */
  const obtenerInfoTemperatura = (temperatura) => {
    const info = {
      [TEMPERATURAS_LEAD.CALIENTE]: {
        nombre: 'Caliente',
        descripcion: 'Lead muy interesado, alta probabilidad de conversión',
        color: 'red',
        icon: TrendingUp,
        clases: 'bg-red-500/20 text-red-400 border-red-500/30',
        clasesBoton: 'bg-red-500/20 hover:bg-red-500/30 border-red-500/30',
        scoreMinimo: 70
      },
      [TEMPERATURAS_LEAD.TIBIO]: {
        nombre: 'Tibio',
        descripcion: 'Lead con interés moderado, necesita seguimiento',
        color: 'yellow',
        icon: Minus,
        clases: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
        clasesBoton: 'bg-yellow-500/20 hover:bg-yellow-500/30 border-yellow-500/30',
        scoreMinimo: 40
      },
      [TEMPERATURAS_LEAD.FRIO]: {
        nombre: 'Frío',
        descripcion: 'Lead con bajo interés, requiere nurturing',
        color: 'blue',
        icon: TrendingDown,
        clases: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
        clasesBoton: 'bg-blue-500/20 hover:bg-blue-500/30 border-blue-500/30',
        scoreMinimo: 0
      }
    }
    return info[temperatura] || info[TEMPERATURAS_LEAD.FRIO]
  }

  // ========================================
  // MANEJO DE CAMBIOS
  // ========================================

  /**
   * Cambia la temperatura del lead
   * 
   * @param {string} nuevaTemperatura - Nueva temperatura a asignar
   */
  const cambiarTemperatura = (nuevaTemperatura) => {
    onTemperaturaCambiada && onTemperaturaCambiada(nuevaTemperatura)
  }

  // ========================================
  // RENDER
  // ========================================

  const temperaturaActual = lead?.temperatura || TEMPERATURAS_LEAD.FRIO
  const infoActual = obtenerInfoTemperatura(temperaturaActual)
  const IconoActual = infoActual.icon

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-orange-500/20 rounded-lg">
          <Thermometer className="text-orange-400" size={24} />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white">Temperatura del Lead</h3>
          <p className="text-sm text-white/70">Clasifica el nivel de interés del lead</p>
        </div>
      </div>

      {/* Temperatura actual */}
      <div className={`rounded-lg p-6 border mb-6 ${infoActual.clases}`}>
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white/10 rounded-lg">
            <IconoActual className={infoActual.clases.split(' ')[1]} size={32} />
          </div>
          <div className="flex-1">
            <h4 className={`text-2xl font-bold ${infoActual.clases.split(' ')[1]} mb-1`}>
              {infoActual.nombre}
            </h4>
            <p className="text-white/70 text-sm">{infoActual.descripcion}</p>
          </div>
        </div>
      </div>

      {/* Opciones de temperatura */}
      <div className="space-y-3">
        <h4 className="text-white font-semibold mb-3">Cambiar Temperatura</h4>
        {Object.values(TEMPERATURAS_LEAD).map((temp) => {
          const info = obtenerInfoTemperatura(temp)
          const IconoTemp = info.icon
          const estaSeleccionada = temp === temperaturaActual
          
          return (
            <button
              key={temp}
              onClick={() => cambiarTemperatura(temp)}
              className={`w-full p-4 rounded-lg border transition-all flex items-center gap-4 text-left ${
                estaSeleccionada
                  ? `${info.clasesBoton} ring-2 ring-offset-2 ring-offset-gray-900 ring-opacity-50`
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
            >
              <div className={`p-2 rounded-lg ${
                estaSeleccionada ? 'bg-white/20' : 'bg-white/10'
              }`}>
                <IconoTemp className={info.clases.split(' ')[1]} size={24} />
              </div>
              <div className="flex-1">
                <h5 className={`font-semibold mb-1 ${
                  estaSeleccionada ? info.clases.split(' ')[1] : 'text-white'
                }`}>
                  {info.nombre}
                </h5>
                <p className="text-xs text-white/50">{info.descripcion}</p>
                <p className="text-xs text-white/40 mt-1">Score mínimo: {info.scoreMinimo}</p>
              </div>
              {estaSeleccionada && (
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
              )}
            </button>
          )
        })}
      </div>

      {/* Información adicional */}
      <div className="mt-6 bg-white/5 border border-white/10 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Info className="text-white/70 mt-1" size={18} />
          <div>
            <h4 className="text-white font-semibold mb-1 text-sm">Guía de Temperaturas</h4>
            <ul className="text-xs text-white/60 space-y-1">
              <li><strong>Caliente:</strong> Score 70+, alta probabilidad de conversión inmediata</li>
              <li><strong>Tibio:</strong> Score 40-69, necesita seguimiento y nurturing</li>
              <li><strong>Frío:</strong> Score 0-39, requiere más información y educación</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ClasificadorTemperatura


