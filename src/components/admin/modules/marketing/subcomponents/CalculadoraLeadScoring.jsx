// ========================================
// SUBCOMPONENTE - Calculadora de Lead Scoring
// ========================================

import React, { useState, useMemo } from 'react'
import { Target, TrendingUp, Calculator, Info } from 'lucide-react'

/**
 * Componente para calcular y mostrar el score de un lead
 * 
 * @param {Object} props
 * @param {Object} props.lead - Datos del lead
 * @param {Function} props.onScoreCambiado - Función cuando cambia el score
 * @returns {JSX.Element} Calculadora de lead scoring
 */
const CalculadoraLeadScoring = ({ lead, onScoreCambiado }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado para los factores de scoring (pueden ser editados manualmente)
  const [factores, setFactores] = useState({
    actividad: lead?.actividad || 0, // Puntos por actividad (0-30)
    demografia: lead?.demografia || 0, // Puntos por demografía (0-20)
    comportamiento: lead?.comportamiento || 0, // Puntos por comportamiento (0-25)
    interacciones: lead?.interacciones?.length || 0, // Puntos por número de interacciones (0-15)
    fuente: lead?.fuente === 'referido' ? 10 : 0, // Puntos por fuente (0-10)
    valorEstimado: lead?.valorEstimado ? (lead.valorEstimado > 100000 ? 10 : 5) : 0 // Puntos por valor (0-10)
  })

  // ========================================
  // CÁLCULO DEL SCORE
  // ========================================

  /**
   * Calcula el score total del lead basado en todos los factores
   * El score máximo es 100 puntos
   * 
   * @returns {number} Score total del lead (0-100)
   */
  const scoreTotal = useMemo(() => {
    // Sumar todos los factores
    const sumaFactores = Object.values(factores).reduce((suma, valor) => suma + (valor || 0), 0)
    
    // Asegurar que el score no exceda 100
    return Math.min(100, Math.max(0, sumaFactores))
  }, [factores])

  /**
   * Calcula la temperatura del lead basada en el score
   * 
   * @param {number} score - Score del lead
   * @returns {string} Temperatura del lead
   */
  const calcularTemperatura = (score) => {
    if (score >= 70) return 'caliente'
    if (score >= 40) return 'tibio'
    return 'frio'
  }

  // ========================================
  // MANEJO DE CAMBIOS
  // ========================================

  /**
   * Actualiza un factor específico del scoring
   * 
   * @param {string} factor - Nombre del factor a actualizar
   * @param {number} valor - Nuevo valor del factor
   */
  const actualizarFactor = (factor, valor) => {
    const nuevosFactores = { ...factores, [factor]: Math.max(0, Math.min(100, valor || 0)) }
    setFactores(nuevosFactores)
    
    // Calcular nuevo score y temperatura
    const nuevoScore = Object.values(nuevosFactores).reduce((suma, val) => suma + (val || 0), 0)
    const nuevaTemperatura = calcularTemperatura(nuevoScore)
    
    // Notificar al componente padre del cambio
    onScoreCambiado && onScoreCambiado({
      score: Math.min(100, nuevoScore),
      temperatura: nuevaTemperatura,
      factores: nuevosFactores
    })
  }

  // ========================================
  // RENDER
  // ========================================

  const temperatura = calcularTemperatura(scoreTotal)
  const colorTemperatura = {
    caliente: 'text-red-400 bg-red-500/20 border-red-500/30',
    tibio: 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30',
    frio: 'text-blue-400 bg-blue-500/20 border-blue-500/30'
  }

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-purple-500/20 rounded-lg">
          <Calculator className="text-purple-400" size={24} />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white">Lead Scoring</h3>
          <p className="text-sm text-white/70">Puntuación automática basada en múltiples factores</p>
        </div>
      </div>

      {/* Score total */}
      <div className="bg-white/5 rounded-lg p-6 border border-white/10 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-white/50 text-sm mb-1">Score Total</p>
            <p className="text-4xl font-bold text-white">{scoreTotal}/100</p>
          </div>
          <div className={`px-4 py-2 rounded-lg border ${colorTemperatura[temperatura]}`}>
            <div className="flex items-center gap-2">
              <Target size={20} />
              <span className="font-semibold capitalize">{temperatura}</span>
            </div>
          </div>
        </div>
        
        {/* Barra de progreso */}
        <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              temperatura === 'caliente' ? 'bg-gradient-to-r from-red-500 to-orange-500' :
              temperatura === 'tibio' ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
              'bg-gradient-to-r from-blue-500 to-cyan-500'
            }`}
            style={{ width: `${scoreTotal}%` }}
          />
        </div>
      </div>

      {/* Factores de scoring */}
      <div className="space-y-4">
        <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
          <Info size={18} />
          Factores de Puntuación
        </h4>

        {/* Actividad */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center justify-between mb-2">
            <label className="text-white font-medium">Actividad</label>
            <span className="text-white/70 text-sm">{factores.actividad}/30 puntos</span>
          </div>
          <input
            type="range"
            min="0"
            max="30"
            value={factores.actividad}
            onChange={(e) => actualizarFactor('actividad', parseInt(e.target.value))}
            className="w-full"
          />
          <p className="text-xs text-white/50 mt-1">Basado en visitas, descargas, interacciones</p>
        </div>

        {/* Demografía */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center justify-between mb-2">
            <label className="text-white font-medium">Demografía</label>
            <span className="text-white/70 text-sm">{factores.demografia}/20 puntos</span>
          </div>
          <input
            type="range"
            min="0"
            max="20"
            value={factores.demografia}
            onChange={(e) => actualizarFactor('demografia', parseInt(e.target.value))}
            className="w-full"
          />
          <p className="text-xs text-white/50 mt-1">Ubicación, industria, tamaño de empresa</p>
        </div>

        {/* Comportamiento */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center justify-between mb-2">
            <label className="text-white font-medium">Comportamiento</label>
            <span className="text-white/70 text-sm">{factores.comportamiento}/25 puntos</span>
          </div>
          <input
            type="range"
            min="0"
            max="25"
            value={factores.comportamiento}
            onChange={(e) => actualizarFactor('comportamiento', parseInt(e.target.value))}
            className="w-full"
          />
          <p className="text-xs text-white/50 mt-1">Páginas visitadas, tiempo en sitio, contenido visto</p>
        </div>

        {/* Interacciones */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center justify-between mb-2">
            <label className="text-white font-medium">Interacciones</label>
            <span className="text-white/70 text-sm">{factores.interacciones}/15 puntos</span>
          </div>
          <input
            type="range"
            min="0"
            max="15"
            value={factores.interacciones}
            onChange={(e) => actualizarFactor('interacciones', parseInt(e.target.value))}
            className="w-full"
          />
          <p className="text-xs text-white/50 mt-1">Emails abiertos, llamadas, reuniones</p>
        </div>

        {/* Fuente */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center justify-between mb-2">
            <label className="text-white font-medium">Fuente</label>
            <span className="text-white/70 text-sm">{factores.fuente}/10 puntos</span>
          </div>
          <input
            type="range"
            min="0"
            max="10"
            value={factores.fuente}
            onChange={(e) => actualizarFactor('fuente', parseInt(e.target.value))}
            className="w-full"
          />
          <p className="text-xs text-white/50 mt-1">Referidos tienen mayor valor</p>
        </div>

        {/* Valor estimado */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center justify-between mb-2">
            <label className="text-white font-medium">Valor Estimado</label>
            <span className="text-white/70 text-sm">{factores.valorEstimado}/10 puntos</span>
          </div>
          <input
            type="range"
            min="0"
            max="10"
            value={factores.valorEstimado}
            onChange={(e) => actualizarFactor('valorEstimado', parseInt(e.target.value))}
            className="w-full"
          />
          <p className="text-xs text-white/50 mt-1">Valor potencial de la oportunidad</p>
        </div>
      </div>

      {/* Información adicional */}
      <div className="mt-6 bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Info className="text-blue-400 mt-1" size={20} />
          <div>
            <h4 className="text-blue-300 font-semibold mb-1">Sobre el Lead Scoring</h4>
            <p className="text-sm text-white/70">
              El score se calcula automáticamente basado en múltiples factores. Puedes ajustar manualmente cada factor según tu criterio.
              Un score alto indica un lead más calificado y con mayor probabilidad de conversión.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CalculadoraLeadScoring


