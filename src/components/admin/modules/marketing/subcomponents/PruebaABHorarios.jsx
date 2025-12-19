// ========================================
// SUBCOMPONENTE - Prueba A/B de Horarios
// ========================================

import React, { useState } from 'react'
import { Clock, Target } from 'lucide-react'

/**
 * Componente para configurar pruebas A/B de horarios de envío
 * 
 * @param {Object} props
 * @param {Object} props.prueba - Datos de la prueba A/B existente
 * @param {Function} props.onCambio - Función cuando cambia la configuración
 * @returns {JSX.Element} Prueba A/B de horarios
 */
const PruebaABHorarios = ({ prueba, onCambio }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado que almacena la configuración de la prueba A/B de horarios
  const [configuracion, setConfiguracion] = useState({
    activo: prueba?.activo || false, // Si la prueba está activa
    horarioA: prueba?.horarioA || '09:00', // Primer horario a probar (Variante A)
    horarioB: prueba?.horarioB || '18:00', // Segundo horario a probar (Variante B)
    tamanoMuestra: prueba?.tamanoMuestra || 20, // Porcentaje de la audiencia
    duracion: prueba?.duracion || 72, // Duración en horas (múltiplo de 24 para días completos)
    criterioGanador: prueba?.criterioGanador || 'tasa_apertura', // Métrica para determinar el ganador
    seleccionAutomatica: prueba?.seleccionAutomatica || true // Selección automática
  })

  // ========================================
  // MANEJO DE CAMBIOS
  // ========================================

  /**
   * Actualiza un campo específico de la configuración
   * 
   * @param {string} campo - Nombre del campo a actualizar
   * @param {any} valor - Nuevo valor para el campo
   */
  const actualizarCampo = (campo, valor) => {
    const nuevaConfig = { ...configuracion, [campo]: valor }
    setConfiguracion(nuevaConfig)
    onCambio && onCambio({ tipo: 'horario', ...nuevaConfig })
  }

  /**
   * Alterna el estado activo/inactivo de la prueba
   */
  const toggleActivo = () => {
    actualizarCampo('activo', !configuracion.activo)
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-orange-500/20 rounded-lg">
            <Clock className="text-orange-400" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Prueba A/B de Horarios</h3>
            <p className="text-sm text-white/70">Compara diferentes horarios de envío para optimizar el timing</p>
          </div>
        </div>
        <button
          onClick={toggleActivo}
          className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
            configuracion.activo
              ? 'bg-green-500/20 text-green-400 border border-green-500/30'
              : 'bg-white/10 text-white/50 border border-white/20'
          }`}
        >
          {configuracion.activo ? 'Activo' : 'Inactivo'}
        </button>
      </div>

      {configuracion.activo && (
        <div className="space-y-4 animate-fadeInUp">
          {/* Variantes de Horario */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Variante A */}
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-blue-400 font-bold">A</span>
                </div>
                <h4 className="text-white font-semibold">Horario A</h4>
              </div>
              <label className="block text-sm font-medium text-white mb-2">
                Hora de Envío
              </label>
              <input
                type="time"
                value={configuracion.horarioA}
                onChange={(e) => actualizarCampo('horarioA', e.target.value)}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <p className="mt-2 text-xs text-white/50">
                Hora a la que se enviará la variante A
              </p>
            </div>

            {/* Variante B */}
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-purple-400 font-bold">B</span>
                </div>
                <h4 className="text-white font-semibold">Horario B</h4>
              </div>
              <label className="block text-sm font-medium text-white mb-2">
                Hora de Envío
              </label>
              <input
                type="time"
                value={configuracion.horarioB}
                onChange={(e) => actualizarCampo('horarioB', e.target.value)}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <p className="mt-2 text-xs text-white/50">
                Hora a la que se enviará la variante B
              </p>
            </div>
          </div>

          {/* Configuración de la Prueba */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Tamaño de Muestra */}
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <label className="block text-sm font-medium text-white mb-2">
                Tamaño de Muestra (%)
              </label>
              <select
                value={configuracion.tamanoMuestra}
                onChange={(e) => actualizarCampo('tamanoMuestra', parseInt(e.target.value))}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                style={{ color: 'white' }}
              >
                <option value="10" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>10%</option>
                <option value="20" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>20%</option>
                <option value="30" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>30%</option>
                <option value="50" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>50%</option>
              </select>
            </div>

            {/* Duración */}
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <label className="block text-sm font-medium text-white mb-2">
                Duración (horas)
              </label>
              <input
                type="number"
                value={configuracion.duracion}
                onChange={(e) => actualizarCampo('duracion', parseInt(e.target.value) || 72)}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                min="24"
                max="336"
                step="24"
              />
              <p className="mt-2 text-xs text-white/50">
                Duración mínima recomendada: 72 horas (3 días) para horarios
              </p>
            </div>
          </div>

          {/* Criterio de Ganador */}
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <label className="block text-sm font-medium text-white mb-2">
              Criterio para Determinar el Ganador
            </label>
            <select
              value={configuracion.criterioGanador}
              onChange={(e) => actualizarCampo('criterioGanador', e.target.value)}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
              style={{ color: 'white' }}
            >
              <option value="tasa_apertura" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Tasa de Apertura</option>
              <option value="tasa_clics" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Tasa de Clics</option>
              <option value="tasa_conversion" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Tasa de Conversión</option>
              <option value="ingresos" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Ingresos Generados</option>
            </select>
          </div>

          {/* Selección Automática */}
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={configuracion.seleccionAutomatica}
                onChange={(e) => actualizarCampo('seleccionAutomatica', e.target.checked)}
                className="w-5 h-5 rounded border-white/20 bg-white/10 text-purple-600 focus:ring-purple-500"
              />
              <span className="text-white font-medium">Selección Automática del Ganador</span>
            </label>
          </div>

          {/* Resumen */}
          <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Target className="text-orange-400 mt-1" size={20} />
              <div>
                <h4 className="text-orange-300 font-semibold mb-1">Resumen de la Prueba</h4>
                <p className="text-sm text-white/70">
                  Se enviará el mismo email a {configuracion.tamanoMuestra}% de la audiencia a las {configuracion.horarioA} (Variante A)
                  y a otro {configuracion.tamanoMuestra}% a las {configuracion.horarioB} (Variante B).
                  La prueba durará {configuracion.duracion} horas.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PruebaABHorarios


