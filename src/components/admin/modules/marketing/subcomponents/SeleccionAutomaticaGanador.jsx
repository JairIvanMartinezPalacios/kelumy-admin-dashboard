// ========================================
// SUBCOMPONENTE - Selección Automática del Ganador
// ========================================

import React, { useState, useEffect } from 'react'
import { Zap, CheckCircle, AlertCircle, Clock } from 'lucide-react'

/**
 * Componente para gestionar la selección automática del ganador de una prueba A/B
 * 
 * @param {Object} props
 * @param {Object} props.prueba - Datos de la prueba A/B
 * @param {Object} props.resultados - Resultados actuales de la prueba
 * @param {Function} props.onSeleccionarGanador - Función cuando se selecciona un ganador
 * @returns {JSX.Element} Selección automática del ganador
 */
const SeleccionAutomaticaGanador = ({ prueba, resultados, onSeleccionarGanador }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado para controlar si la selección automática está activa
  const [seleccionAutomatica, setSeleccionAutomatica] = useState(prueba?.seleccionAutomatica || false)
  
  // Estado para el ganador seleccionado
  const [ganador, setGanador] = useState(null)
  
  // Estado para el nivel de confianza
  const [nivelConfianza, setNivelConfianza] = useState(0)

  // ========================================
  // CÁLCULOS Y LÓGICA
  // ========================================

  /**
   * Calcula el nivel de confianza estadístico de la prueba
   * 
   * @param {Object} resultados - Resultados de la prueba
   * @returns {number} Nivel de confianza (0-100)
   */
  const calcularNivelConfianza = (resultados) => {
    if (!resultados || !resultados.varianteA || !resultados.varianteB) return 0
    
    const criterio = prueba?.criterioGanador || 'tasa_apertura'
    const valorA = resultados.varianteA[criterio] || 0
    const valorB = resultados.varianteB[criterio] || 0
    const enviosA = resultados.varianteA.envios || 0
    const enviosB = resultados.varianteB.envios || 0
    
    // Cálculo simplificado de confianza estadística
    // En producción, se usaría una prueba estadística real (t-test, chi-square, etc.)
    if (enviosA === 0 || enviosB === 0) return 0
    
    const diferencia = Math.abs(valorA - valorB)
    const promedio = (valorA + valorB) / 2
    const tamañoMuestra = Math.min(enviosA, enviosB)
    
    // Fórmula simplificada para nivel de confianza
    const confianza = Math.min(95, (diferencia / (promedio + 1)) * 100 * Math.log10(tamañoMuestra + 1))
    
    return Math.round(confianza)
  }

  /**
   * Determina el ganador basándose en el criterio y resultados
   * 
   * @param {Object} resultados - Resultados de la prueba
   * @returns {string|null} 'A', 'B' o null si no hay ganador claro
   */
  const determinarGanador = (resultados) => {
    if (!resultados || !resultados.varianteA || !resultados.varianteB) return null
    
    const criterio = prueba?.criterioGanador || 'tasa_apertura'
    const valorA = resultados.varianteA[criterio] || 0
    const valorB = resultados.varianteB[criterio] || 0
    
    // Diferencia mínima del 5% para considerar un ganador
    const diferenciaMinima = 0.05
    const diferencia = Math.abs(valorA - valorB)
    
    if (diferencia < diferenciaMinima) return null // Empate o diferencia no significativa
    
    return valorA > valorB ? 'A' : 'B'
  }

  // ========================================
  // EFECTOS
  // ========================================

  /**
   * Efecto que calcula el ganador y nivel de confianza cuando cambian los resultados
   */
  useEffect(() => {
    if (resultados && seleccionAutomatica) {
      const ganadorCalculado = determinarGanador(resultados)
      const confianza = calcularNivelConfianza(resultados)
      
      setGanador(ganadorCalculado)
      setNivelConfianza(confianza)
      
      // Si hay un ganador claro (confianza > 80%) y la prueba está completada, seleccionar automáticamente
      if (ganadorCalculado && confianza >= 80 && prueba?.estado === 'completada') {
        onSeleccionarGanador && onSeleccionarGanador(ganadorCalculado)
      }
    }
  }, [resultados, seleccionAutomatica, prueba])

  // ========================================
  // MANEJO DE EVENTOS
  // ========================================

  /**
   * Maneja la selección manual del ganador
   * 
   * @param {string} variante - 'A' o 'B'
   */
  const handleSeleccionarGanador = (variante) => {
    setGanador(variante)
    onSeleccionarGanador && onSeleccionarGanador(variante)
  }

  // ========================================
  // RENDER
  // ========================================

  if (!seleccionAutomatica) {
    return (
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
        <div className="text-center py-8 text-white/50">
          <AlertCircle className="mx-auto mb-2 text-white/30" size={32} />
          <p>La selección automática está desactivada</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-yellow-500/20 rounded-lg">
          <Zap className="text-yellow-400" size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Selección Automática del Ganador</h3>
          <p className="text-sm text-white/70">El sistema seleccionará automáticamente la variante ganadora</p>
        </div>
      </div>

      {/* Estado de la Selección */}
      <div className="space-y-4">
        {/* Nivel de Confianza */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white font-medium">Nivel de Confianza Estadístico</span>
            <span className={`text-lg font-bold ${
              nivelConfianza >= 80 ? 'text-green-400' :
              nivelConfianza >= 60 ? 'text-yellow-400' :
              'text-red-400'
            }`}>
              {nivelConfianza}%
            </span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                nivelConfianza >= 80 ? 'bg-green-500' :
                nivelConfianza >= 60 ? 'bg-yellow-500' :
                'bg-red-500'
              }`}
              style={{ width: `${nivelConfianza}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-white/50">
            {nivelConfianza >= 80 
              ? 'Confianza alta: La diferencia es estadísticamente significativa'
              : nivelConfianza >= 60
              ? 'Confianza media: Se recomienda más tiempo de prueba'
              : 'Confianza baja: Se necesita más datos para determinar un ganador'
            }
          </p>
        </div>

        {/* Ganador Detectado */}
        {ganador ? (
          <div className={`rounded-lg p-6 border ${
            nivelConfianza >= 80 
              ? 'bg-green-500/20 border-green-500/30' 
              : 'bg-yellow-500/20 border-yellow-500/30'
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-white font-semibold mb-1">
                  {nivelConfianza >= 80 ? 'Ganador Detectado' : 'Ganador Tentativo'}
                </h4>
                <p className="text-sm text-white/70">
                  Variante {ganador} está mostrando mejor rendimiento
                </p>
              </div>
              <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                ganador === 'A' ? 'bg-blue-500/30' : 'bg-purple-500/30'
              }`}>
                <span className={`text-2xl font-bold ${
                  ganador === 'A' ? 'text-blue-400' : 'text-purple-400'
                }`}>
                  {ganador}
                </span>
              </div>
            </div>
            
            {nivelConfianza >= 80 && (
              <button
                onClick={() => handleSeleccionarGanador(ganador)}
                className="mt-4 w-full px-4 py-2 bg-green-500/20 hover:bg-green-500/30 border border-green-500/30 rounded-lg text-green-400 font-medium transition-all"
              >
                <CheckCircle className="inline mr-2" size={18} />
                Confirmar Selección del Ganador
              </button>
            )}
          </div>
        ) : (
          <div className="bg-white/5 rounded-lg p-6 border border-white/10">
            <div className="flex items-center gap-3">
              <Clock className="text-white/50" size={24} />
              <div>
                <h4 className="text-white font-semibold mb-1">Esperando Resultados</h4>
                <p className="text-sm text-white/50">
                  No hay un ganador claro aún. La prueba necesita más tiempo o datos.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Información Adicional */}
        <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
          <p className="text-xs text-white/70">
            <strong>Nota:</strong> La selección automática se activará cuando el nivel de confianza alcance el 80% 
            y la prueba esté completada. Puedes seleccionar manualmente el ganador en cualquier momento.
          </p>
        </div>
      </div>
    </div>
  )
}

export default SeleccionAutomaticaGanador


