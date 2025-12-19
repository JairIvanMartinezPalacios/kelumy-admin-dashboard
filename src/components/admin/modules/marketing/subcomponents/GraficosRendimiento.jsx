// ========================================
// SUBCOMPONENTE - Gráficos de Rendimiento de Campañas
// ========================================

import React, { useMemo } from 'react'
import { LineChart, BarChart3, Calendar } from 'lucide-react'
import { formatearMoneda, formatearPorcentaje, formatearNumero, formatearFechaCorta } from '../utils'

/**
 * Componente para mostrar gráficos de rendimiento de campañas
 * 
 * @param {Object} props
 * @param {Array} props.campanas - Lista de campañas
 * @param {string} props.periodo - Período seleccionado para el análisis
 * @returns {JSX.Element} Gráficos de rendimiento
 */
const GraficosRendimiento = ({ campanas = [], periodo = 'ultimos_30_dias' }) => {
  // ========================================
  // PREPARACIÓN DE DATOS PARA GRÁFICOS
  // ========================================
  
  const datosGrafico = useMemo(() => {
    // Ordenar campañas por fecha
    const campanasOrdenadas = [...campanas]
      .filter(c => c.status === 'active' || c.status === 'completed')
      .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
      .slice(0, 10) // Últimas 10 campañas
    
    return campanasOrdenadas.map(campana => ({
      nombre: campana.name,
      fecha: formatearFechaCorta(campana.startDate),
      roi: campana.roi || 0,
      tasaApertura: campana.openRate || 0,
      tasaClics: campana.clickRate || 0,
      conversiones: campana.conversions || 0,
      ingresos: (campana.conversions || 0) * 1500,
      costo: campana.spent || campana.budget || 0
    }))
  }, [campanas])
  
  // Calcular máximos para escalado
  const maxROI = Math.max(...datosGrafico.map(d => d.roi), 100)
  const maxTasa = Math.max(...datosGrafico.map(d => Math.max(d.tasaApertura, d.tasaClics)), 100)
  const maxConversiones = Math.max(...datosGrafico.map(d => d.conversiones), 100)
  
  // ========================================
  // RENDER
  // ========================================
  
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Gráfico de ROI */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <LineChart className="text-green-400" size={20} />
            </div>
            <h3 className="text-xl font-bold text-white">ROI por Campaña</h3>
          </div>
          <div className="flex items-center gap-2 text-sm text-white/70">
            <Calendar size={16} />
            <span>Últimas 10 campañas</span>
          </div>
        </div>
        
        <div className="space-y-3">
          {datosGrafico.map((dato, index) => (
            <div key={index} className="animate-fadeInUp" style={{ animationDelay: `${index * 50}ms` }}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex-1">
                  <p className="text-white font-medium text-sm">{dato.nombre}</p>
                  <p className="text-white/50 text-xs">{dato.fecha}</p>
                </div>
                <div className="text-right">
                  <p className={`text-lg font-bold ${
                    dato.roi > 0 ? 'text-green-400' : dato.roi < 0 ? 'text-red-400' : 'text-white/70'
                  }`}>
                    {formatearPorcentaje(dato.roi)}
                  </p>
                </div>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    dato.roi > 0 
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
                      : dato.roi < 0 
                      ? 'bg-gradient-to-r from-red-500 to-orange-500'
                      : 'bg-white/20'
                  }`}
                  style={{ width: `${Math.min(Math.abs(dato.roi) / maxROI * 100, 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Gráfico de Tasas */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-500/20 rounded-lg">
            <BarChart3 className="text-blue-400" size={20} />
          </div>
          <h3 className="text-xl font-bold text-white">Tasas de Apertura y Clics</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {datosGrafico.map((dato, index) => (
            <div key={index} className="bg-white/5 rounded-lg p-4 animate-fadeInUp" style={{ animationDelay: `${index * 50}ms` }}>
              <p className="text-white font-medium text-sm mb-3 truncate">{dato.nombre}</p>
              
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white/70 text-xs">Tasa de Apertura</span>
                    <span className="text-white font-semibold text-sm">{formatearPorcentaje(dato.tasaApertura)}</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-500"
                      style={{ width: `${(dato.tasaApertura / maxTasa) * 100}%` }}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white/70 text-xs">Tasa de Clics</span>
                    <span className="text-white font-semibold text-sm">{formatearPorcentaje(dato.tasaClics)}</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
                      style={{ width: `${(dato.tasaClics / maxTasa) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Gráfico de Conversiones */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-purple-500/20 rounded-lg">
            <BarChart3 className="text-purple-400" size={20} />
          </div>
          <h3 className="text-xl font-bold text-white">Conversiones por Campaña</h3>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {datosGrafico.map((dato, index) => (
            <div key={index} className="text-center animate-fadeInUp" style={{ animationDelay: `${index * 50}ms` }}>
              <div className="bg-white/5 rounded-lg p-4 mb-2">
                <p className="text-white/50 text-xs mb-2 truncate">{dato.nombre}</p>
                <p className="text-2xl font-bold text-purple-400">{formatearNumero(dato.conversiones)}</p>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
                  style={{ width: `${(dato.conversiones / maxConversiones) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default GraficosRendimiento

