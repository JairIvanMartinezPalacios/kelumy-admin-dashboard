// ========================================
// SUBCOMPONENTE - Comparativas con Períodos Anteriores
// ========================================

import React, { useMemo } from 'react'
import { TrendingUp, TrendingDown, Minus, Calendar, ArrowUp, ArrowDown } from 'lucide-react'
import { PERIODOS_ANALISIS } from '../utils'
import { formatearMoneda, formatearPorcentaje, formatearNumero } from '../utils'

/**
 * Componente para comparar métricas con períodos anteriores
 * 
 * @param {Object} props
 * @param {Object} props.metricasActuales - Métricas del período actual
 * @param {Object} props.metricasAnteriores - Métricas del período anterior
 * @param {string} props.periodoActual - Período actual seleccionado
 * @returns {JSX.Element} Comparativas de períodos
 */
const ComparativasPeriodos = ({ 
  metricasActuales = {}, 
  metricasAnteriores = {},
  periodoActual = PERIODOS_ANALISIS.ULTIMOS_30_DIAS 
}) => {
  // ========================================
  // CÁLCULO DE VARIACIONES
  // ========================================
  
  const comparativas = useMemo(() => {
    const calcularVariacion = (actual, anterior) => {
      if (!anterior || anterior === 0) return null
      const variacion = ((actual - anterior) / anterior) * 100
      return {
        valor: variacion,
        porcentaje: Math.abs(variacion),
        esPositiva: variacion >= 0,
        esSignificativa: Math.abs(variacion) >= 5
      }
    }
    
    return {
      roi: calcularVariacion(metricasActuales.roi || 0, metricasAnteriores.roi || 0),
      cac: calcularVariacion(metricasActuales.cac || 0, metricasAnteriores.cac || 0),
      ltv: calcularVariacion(metricasActuales.ltv || 0, metricasAnteriores.ltv || 0),
      tasaConversion: calcularVariacion(metricasActuales.tasaConversion || 0, metricasAnteriores.tasaConversion || 0),
      ingresos: calcularVariacion(metricasActuales.ingresosTotales || 0, metricasAnteriores.ingresosTotales || 0),
      costos: calcularVariacion(metricasActuales.costosTotales || 0, metricasAnteriores.costosTotales || 0),
      conversiones: calcularVariacion(metricasActuales.nuevosClientes || 0, metricasAnteriores.nuevosClientes || 0)
    }
  }, [metricasActuales, metricasAnteriores])
  
  // ========================================
  // OBTENER TEXTO DEL PERÍODO
  // ========================================
  
  const obtenerTextoPeriodo = (periodo) => {
    const textos = {
      [PERIODOS_ANALISIS.HOY]: 'Hoy',
      [PERIODOS_ANALISIS.AYER]: 'Ayer',
      [PERIODOS_ANALISIS.ULTIMOS_7_DIAS]: 'Últimos 7 días',
      [PERIODOS_ANALISIS.ULTIMOS_30_DIAS]: 'Últimos 30 días',
      [PERIODOS_ANALISIS.ULTIMOS_90_DIAS]: 'Últimos 90 días',
      [PERIODOS_ANALISIS.MES_ACTUAL]: 'Mes actual',
      [PERIODOS_ANALISIS.MES_ANTERIOR]: 'Mes anterior',
      [PERIODOS_ANALISIS.AÑO_ACTUAL]: 'Año actual'
    }
    return textos[periodo] || periodo
  }
  
  // ========================================
  // RENDER DE TARJETA DE COMPARATIVA
  // ========================================
  
  const renderTarjetaComparativa = (titulo, comparativa, valorActual, valorAnterior, formatear = (v) => v) => {
    if (!comparativa) {
      return (
        <div className="bg-white/5 rounded-lg p-4">
          <p className="text-white/50 text-xs mb-1">{titulo}</p>
          <p className="text-white font-semibold">{formatear(valorActual)}</p>
          <p className="text-white/50 text-xs mt-2">Sin datos anteriores</p>
        </div>
      )
    }
    
    return (
      <div className="bg-white/5 rounded-lg p-4 hover:bg-white/10 transition-all">
        <div className="flex items-center justify-between mb-2">
          <p className="text-white/50 text-xs">{titulo}</p>
          <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium ${
            comparativa.esPositiva 
              ? comparativa.esSignificativa 
                ? 'bg-green-500/20 text-green-400'
                : 'bg-green-500/10 text-green-300'
              : comparativa.esSignificativa
              ? 'bg-red-500/20 text-red-400'
              : 'bg-red-500/10 text-red-300'
          }`}>
            {comparativa.esPositiva ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
            {formatearPorcentaje(comparativa.porcentaje)}
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <p className="text-xl font-bold text-white">{formatear(valorActual)}</p>
          <p className="text-white/50 text-xs line-through">{formatear(valorAnterior)}</p>
        </div>
        <div className="mt-2 h-1 bg-white/5 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              comparativa.esPositiva 
                ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                : 'bg-gradient-to-r from-red-500 to-orange-500'
            }`}
            style={{ width: `${Math.min(comparativa.porcentaje, 100)}%` }}
          />
        </div>
      </div>
    )
  }
  
  // ========================================
  // RENDER
  // ========================================
  
  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-indigo-500/20 rounded-lg">
          <Calendar className="text-indigo-400" size={20} />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white">Comparativa de Períodos</h3>
          <p className="text-white/50 text-sm">
            {obtenerTextoPeriodo(periodoActual)} vs Período anterior
          </p>
        </div>
      </div>
      
      {/* Métricas principales comparadas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {renderTarjetaComparativa(
          'ROI',
          comparativas.roi,
          metricasActuales.roi || 0,
          metricasAnteriores.roi || 0,
          (v) => formatearPorcentaje(v)
        )}
        
        {renderTarjetaComparativa(
          'CAC',
          comparativas.cac,
          metricasActuales.cac || 0,
          metricasAnteriores.cac || 0,
          (v) => formatearMoneda(v)
        )}
        
        {renderTarjetaComparativa(
          'LTV',
          comparativas.ltv,
          metricasActuales.ltv || 0,
          metricasAnteriores.ltv || 0,
          (v) => formatearMoneda(v)
        )}
        
        {renderTarjetaComparativa(
          'Tasa Conversión',
          comparativas.tasaConversion,
          metricasActuales.tasaConversion || 0,
          metricasAnteriores.tasaConversion || 0,
          (v) => formatearPorcentaje(v)
        )}
      </div>
      
      {/* Métricas secundarias */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {renderTarjetaComparativa(
          'Ingresos Totales',
          comparativas.ingresos,
          metricasActuales.ingresosTotales || 0,
          metricasAnteriores.ingresosTotales || 0,
          (v) => formatearMoneda(v)
        )}
        
        {renderTarjetaComparativa(
          'Costos Totales',
          comparativas.costos,
          metricasActuales.costosTotales || 0,
          metricasAnteriores.costosTotales || 0,
          (v) => formatearMoneda(v)
        )}
        
        {renderTarjetaComparativa(
          'Conversiones',
          comparativas.conversiones,
          metricasActuales.nuevosClientes || 0,
          metricasAnteriores.nuevosClientes || 0,
          (v) => formatearNumero(v)
        )}
      </div>
      
      {/* Resumen de tendencia */}
      {Object.values(comparativas).some(c => c && c.esSignificativa) && (
        <div className="mt-6 pt-6 border-t border-white/10">
          <h4 className="text-white font-semibold mb-3">Resumen de Tendencia</h4>
          <div className="space-y-2">
            {Object.entries(comparativas).map(([key, comparativa]) => {
              if (!comparativa || !comparativa.esSignificativa) return null
              
              const nombres = {
                roi: 'ROI',
                cac: 'CAC',
                ltv: 'LTV',
                tasaConversion: 'Tasa de Conversión',
                ingresos: 'Ingresos',
                costos: 'Costos',
                conversiones: 'Conversiones'
              }
              
              return (
                <div
                  key={key}
                  className="flex items-center justify-between p-2 bg-white/5 rounded-lg"
                >
                  <span className="text-white/70 text-sm">{nombres[key]}</span>
                  <div className="flex items-center gap-2">
                    {comparativa.esPositiva ? (
                      <TrendingUp className="text-green-400" size={16} />
                    ) : (
                      <TrendingDown className="text-red-400" size={16} />
                    )}
                    <span className={`text-sm font-medium ${
                      comparativa.esPositiva ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {comparativa.esPositiva ? 'Mejoró' : 'Empeoró'} {formatearPorcentaje(comparativa.porcentaje)}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default ComparativasPeriodos

