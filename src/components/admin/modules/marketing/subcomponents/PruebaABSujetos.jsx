// ========================================
// SUBCOMPONENTE - Prueba A/B de Sujetos (Asuntos de Email)
// ========================================

import React, { useState } from 'react'
import { Mail, Plus, X, Target, Users } from 'lucide-react'

/**
 * Componente para configurar pruebas A/B de sujetos (asuntos de email)
 * 
 * @param {Object} props
 * @param {Object} props.prueba - Datos de la prueba A/B existente
 * @param {Function} props.onCambio - Función cuando cambia la configuración
 * @returns {JSX.Element} Prueba A/B de sujetos
 */
const PruebaABSujetos = ({ prueba, onCambio }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado que almacena la configuración de la prueba A/B de sujetos
  // Se inicializa con los valores de la prueba pasada como prop o valores por defecto
  const [configuracion, setConfiguracion] = useState({
    activo: prueba?.activo || false, // Si la prueba está activa
    sujetoA: prueba?.sujetoA || '', // Primer asunto a probar (Variante A)
    sujetoB: prueba?.sujetoB || '', // Segundo asunto a probar (Variante B)
    tamanoMuestra: prueba?.tamanoMuestra || 20, // Porcentaje de la audiencia a incluir en la prueba
    duracion: prueba?.duracion || 24, // Duración de la prueba en horas
    criterioGanador: prueba?.criterioGanador || 'tasa_apertura', // Métrica para determinar el ganador
    seleccionAutomatica: prueba?.seleccionAutomatica || true // Si se selecciona automáticamente el ganador
  })

  // ========================================
  // MANEJO DE CAMBIOS
  // ========================================

  /**
   * Actualiza un campo específico de la configuración de la prueba
   * 
   * @param {string} campo - Nombre del campo a actualizar
   * @param {any} valor - Nuevo valor para el campo
   */
  const actualizarCampo = (campo, valor) => {
    // Crear nueva configuración copiando la actual y actualizando solo el campo especificado
    const nuevaConfig = { ...configuracion, [campo]: valor }
    
    // Actualizar el estado local del componente
    setConfiguracion(nuevaConfig)
    
    // Notificar al componente padre del cambio (si existe la función onCambio)
    onCambio && onCambio({ tipo: 'sujeto', ...nuevaConfig })
  }

  /**
   * Alterna el estado activo/inactivo de la prueba
   */
  const toggleActivo = () => {
    // Invertir el valor actual de 'activo' y actualizar la configuración
    actualizarCampo('activo', !configuracion.activo)
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/20 rounded-lg">
            <Mail className="text-blue-400" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Prueba A/B de Sujetos</h3>
            <p className="text-sm text-white/70">Compara diferentes asuntos de email para encontrar el mejor</p>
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
          {/* Variantes de Sujeto */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Variante A */}
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-blue-400 font-bold">A</span>
                </div>
                <h4 className="text-white font-semibold">Variante A</h4>
              </div>
              <label className="block text-sm font-medium text-white mb-2">
                Asunto del Email
              </label>
              <input
                type="text"
                value={configuracion.sujetoA}
                onChange={(e) => actualizarCampo('sujetoA', e.target.value)}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Ej: ¡Oferta especial solo para ti!"
              />
            </div>

            {/* Variante B */}
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-purple-400 font-bold">B</span>
                </div>
                <h4 className="text-white font-semibold">Variante B</h4>
              </div>
              <label className="block text-sm font-medium text-white mb-2">
                Asunto del Email
              </label>
              <input
                type="text"
                value={configuracion.sujetoB}
                onChange={(e) => actualizarCampo('sujetoB', e.target.value)}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Ej: Descuento exclusivo del 50%"
              />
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
              <p className="mt-2 text-xs text-white/50">
                Porcentaje de la audiencia que recibirá cada variante
              </p>
            </div>

            {/* Duración */}
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <label className="block text-sm font-medium text-white mb-2">
                Duración (horas)
              </label>
              <input
                type="number"
                value={configuracion.duracion}
                onChange={(e) => actualizarCampo('duracion', parseInt(e.target.value) || 24)}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                min="1"
                max="168"
              />
              <p className="mt-2 text-xs text-white/50">
                Tiempo que durará la prueba antes de seleccionar el ganador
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
              <div>
                <span className="text-white font-medium">Selección Automática del Ganador</span>
                <p className="text-xs text-white/50">
                  El sistema seleccionará automáticamente la variante ganadora al finalizar la prueba
                </p>
              </div>
            </label>
          </div>

          {/* Resumen */}
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Target className="text-blue-400 mt-1" size={20} />
              <div>
                <h4 className="text-blue-300 font-semibold mb-1">Resumen de la Prueba</h4>
                <p className="text-sm text-white/70">
                  Se enviarán dos variantes de asunto a {configuracion.tamanoMuestra}% de la audiencia cada una.
                  La prueba durará {configuracion.duracion} horas y el ganador se determinará por {configuracion.criterioGanador.replace('_', ' ')}.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PruebaABSujetos


