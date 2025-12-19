// ========================================
// SUBCOMPONENTE - Análisis de Resultados A/B
// ========================================

import React from 'react'
import { BarChart3, TrendingUp, TrendingDown, Minus, Target, Users, MousePointerClick, DollarSign } from 'lucide-react'
import { formatearPorcentaje, formatearMoneda, formatearNumero } from '../utils'

/**
 * Componente para mostrar el análisis de resultados de una prueba A/B
 * 
 * @param {Object} props
 * @param {Object} props.resultados - Resultados de la prueba A/B
 * @returns {JSX.Element} Análisis de resultados
 */
const AnalisisResultadosAB = ({ resultados }) => {
  // ========================================
  // CÁLCULOS Y ANÁLISIS
  // ========================================

  /**
   * Calcula la diferencia porcentual entre dos valores
   * 
   * @param {number} valorA - Valor de la variante A
   * @param {number} valorB - Valor de la variante B
   * @returns {Object} Objeto con diferencia y si A es mejor
   */
  const calcularDiferencia = (valorA, valorB) => {
    if (valorB === 0) return { diferencia: 0, aEsMejor: valorA > 0 }
    const diferencia = ((valorA - valorB) / valorB) * 100
    return { diferencia: Math.abs(diferencia), aEsMejor: diferencia > 0 }
  }

  /**
   * Determina qué variante es la ganadora basándose en el criterio
   * 
   * @param {Object} resultados - Resultados de la prueba
   * @returns {string} 'A', 'B' o 'empate'
   */
  const determinarGanador = (resultados) => {
    if (!resultados || !resultados.varianteA || !resultados.varianteB) return 'empate'
    
    const criterio = resultados.criterioGanador || 'tasa_apertura'
    const valorA = resultados.varianteA[criterio] || 0
    const valorB = resultados.varianteB[criterio] || 0
    
    if (valorA > valorB) return 'A'
    if (valorB > valorA) return 'B'
    return 'empate'
  }

  // ========================================
  // RENDER
  // ========================================

  if (!resultados) {
    return (
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
        <div className="text-center py-12 text-white/50">
          <BarChart3 className="mx-auto mb-2 text-white/30" size={48} />
          <p>No hay resultados disponibles</p>
        </div>
      </div>
    )
  }

  const ganador = determinarGanador(resultados)
  const varianteA = resultados.varianteA || {}
  const varianteB = resultados.varianteB || {}

  // Calcular diferencias para cada métrica
  const diffApertura = calcularDiferencia(varianteA.tasa_apertura || 0, varianteB.tasa_apertura || 0)
  const diffClics = calcularDiferencia(varianteA.tasa_clics || 0, varianteB.tasa_clics || 0)
  const diffConversion = calcularDiferencia(varianteA.tasa_conversion || 0, varianteB.tasa_conversion || 0)
  const diffIngresos = calcularDiferencia(varianteA.ingresos || 0, varianteB.ingresos || 0)

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-indigo-500/20 rounded-lg">
          <BarChart3 className="text-indigo-400" size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Análisis de Resultados</h3>
          <p className="text-sm text-white/70">Comparación detallada entre las variantes A y B</p>
        </div>
      </div>

      {/* Ganador */}
      <div className={`rounded-lg p-6 border mb-6 ${
        ganador === 'A' ? 'bg-blue-500/20 border-blue-500/30' :
        ganador === 'B' ? 'bg-purple-500/20 border-purple-500/30' :
        'bg-gray-500/20 border-gray-500/30'
      }`}>
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-white font-semibold mb-1">
              {ganador === 'empate' ? 'Empate' : `Variante ${ganador} es la Ganadora`}
            </h4>
            <p className="text-sm text-white/70">
              Basado en: {resultados.criterioGanador?.replace('_', ' ') || 'tasa de apertura'}
            </p>
          </div>
          <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
            ganador === 'A' ? 'bg-blue-500/30' :
            ganador === 'B' ? 'bg-purple-500/30' :
            'bg-gray-500/30'
          }`}>
            <span className={`text-2xl font-bold ${
              ganador === 'A' ? 'text-blue-400' :
              ganador === 'B' ? 'text-purple-400' :
              'text-gray-400'
            }`}>
              {ganador === 'empate' ? '=' : ganador}
            </span>
          </div>
        </div>
      </div>

      {/* Métricas Comparativas */}
      <div className="space-y-4">
        {/* Tasa de Apertura */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Users className="text-white/70" size={18} />
              <h4 className="text-white font-semibold">Tasa de Apertura</h4>
            </div>
            {diffApertura.aEsMejor ? (
              <div className="flex items-center gap-1 text-green-400">
                <TrendingUp size={16} />
                <span className="text-sm">A es mejor</span>
              </div>
            ) : (
              <div className="flex items-center gap-1 text-purple-400">
                <TrendingUp size={16} />
                <span className="text-sm">B es mejor</span>
              </div>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-4 h-4 bg-blue-500 rounded"></div>
                <span className="text-white/70 text-sm">Variante A</span>
              </div>
              <p className="text-2xl font-bold text-white">
                {formatearPorcentaje(varianteA.tasa_apertura || 0)}
              </p>
              <p className="text-xs text-white/50 mt-1">
                {formatearNumero(varianteA.envios || 0)} envíos
              </p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-4 h-4 bg-purple-500 rounded"></div>
                <span className="text-white/70 text-sm">Variante B</span>
              </div>
              <p className="text-2xl font-bold text-white">
                {formatearPorcentaje(varianteB.tasa_apertura || 0)}
              </p>
              <p className="text-xs text-white/50 mt-1">
                {formatearNumero(varianteB.envios || 0)} envíos
              </p>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-white/10">
            <p className="text-xs text-white/50">
              Diferencia: {formatearPorcentaje(diffApertura.diferencia)} {diffApertura.aEsMejor ? 'a favor de A' : 'a favor de B'}
            </p>
          </div>
        </div>

        {/* Tasa de Clics */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <MousePointerClick className="text-white/70" size={18} />
              <h4 className="text-white font-semibold">Tasa de Clics</h4>
            </div>
            {diffClics.aEsMejor ? (
              <div className="flex items-center gap-1 text-green-400">
                <TrendingUp size={16} />
                <span className="text-sm">A es mejor</span>
              </div>
            ) : (
              <div className="flex items-center gap-1 text-purple-400">
                <TrendingUp size={16} />
                <span className="text-sm">B es mejor</span>
              </div>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-2xl font-bold text-white">
                {formatearPorcentaje(varianteA.tasa_clics || 0)}
              </p>
              <p className="text-xs text-white/50 mt-1">
                {formatearNumero(varianteA.clics || 0)} clics
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">
                {formatearPorcentaje(varianteB.tasa_clics || 0)}
              </p>
              <p className="text-xs text-white/50 mt-1">
                {formatearNumero(varianteB.clics || 0)} clics
              </p>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-white/10">
            <p className="text-xs text-white/50">
              Diferencia: {formatearPorcentaje(diffClics.diferencia)} {diffClics.aEsMejor ? 'a favor de A' : 'a favor de B'}
            </p>
          </div>
        </div>

        {/* Tasa de Conversión */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Target className="text-white/70" size={18} />
              <h4 className="text-white font-semibold">Tasa de Conversión</h4>
            </div>
            {diffConversion.aEsMejor ? (
              <div className="flex items-center gap-1 text-green-400">
                <TrendingUp size={16} />
                <span className="text-sm">A es mejor</span>
              </div>
            ) : (
              <div className="flex items-center gap-1 text-purple-400">
                <TrendingUp size={16} />
                <span className="text-sm">B es mejor</span>
              </div>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-2xl font-bold text-white">
                {formatearPorcentaje(varianteA.tasa_conversion || 0)}
              </p>
              <p className="text-xs text-white/50 mt-1">
                {formatearNumero(varianteA.conversiones || 0)} conversiones
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">
                {formatearPorcentaje(varianteB.tasa_conversion || 0)}
              </p>
              <p className="text-xs text-white/50 mt-1">
                {formatearNumero(varianteB.conversiones || 0)} conversiones
              </p>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-white/10">
            <p className="text-xs text-white/50">
              Diferencia: {formatearPorcentaje(diffConversion.diferencia)} {diffConversion.aEsMejor ? 'a favor de A' : 'a favor de B'}
            </p>
          </div>
        </div>

        {/* Ingresos */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <DollarSign className="text-white/70" size={18} />
              <h4 className="text-white font-semibold">Ingresos Generados</h4>
            </div>
            {diffIngresos.aEsMejor ? (
              <div className="flex items-center gap-1 text-green-400">
                <TrendingUp size={16} />
                <span className="text-sm">A es mejor</span>
              </div>
            ) : (
              <div className="flex items-center gap-1 text-purple-400">
                <TrendingUp size={16} />
                <span className="text-sm">B es mejor</span>
              </div>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-2xl font-bold text-white">
                {formatearMoneda(varianteA.ingresos || 0)}
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">
                {formatearMoneda(varianteB.ingresos || 0)}
              </p>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-white/10">
            <p className="text-xs text-white/50">
              Diferencia: {formatearMoneda(Math.abs((varianteA.ingresos || 0) - (varianteB.ingresos || 0)))} {diffIngresos.aEsMejor ? 'a favor de A' : 'a favor de B'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AnalisisResultadosAB


