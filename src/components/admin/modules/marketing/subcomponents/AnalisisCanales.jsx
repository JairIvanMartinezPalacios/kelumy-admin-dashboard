// ========================================
// SUBCOMPONENTE - Análisis de Canales de Marketing
// ========================================

import React, { useMemo } from 'react'
import { Mail, Facebook, Instagram, Twitter, Linkedin, Search, Globe, Users, BarChart3 } from 'lucide-react'
import { CANALES_MARKETING } from '../utils'
import { formatearMoneda, formatearPorcentaje, formatearNumero } from '../utils'
import { calcularROI } from '../utils'

/**
 * Componente para analizar el rendimiento de diferentes canales de marketing
 * 
 * @param {Object} props
 * @param {Array} props.campanas - Lista de campañas
 * @returns {JSX.Element} Análisis de canales
 */
const AnalisisCanales = ({ campanas = [] }) => {
  // ========================================
  // ICONOS POR CANAL
  // ========================================
  
  const iconosCanales = {
    [CANALES_MARKETING.EMAIL]: Mail,
    [CANALES_MARKETING.FACEBOOK]: Facebook,
    [CANALES_MARKETING.INSTAGRAM]: Instagram,
    [CANALES_MARKETING.TWITTER]: Twitter,
    [CANALES_MARKETING.LINKEDIN]: Linkedin,
    [CANALES_MARKETING.GOOGLE_ADS]: Search,
    [CANALES_MARKETING.DISPLAY]: Globe,
    [CANALES_MARKETING.ORGANICO]: Globe,
    [CANALES_MARKETING.REFERIDOS]: Users
  }
  
  const coloresCanales = {
    [CANALES_MARKETING.EMAIL]: 'blue',
    [CANALES_MARKETING.FACEBOOK]: 'blue',
    [CANALES_MARKETING.INSTAGRAM]: 'pink',
    [CANALES_MARKETING.TWITTER]: 'cyan',
    [CANALES_MARKETING.LINKEDIN]: 'blue',
    [CANALES_MARKETING.GOOGLE_ADS]: 'green',
    [CANALES_MARKETING.DISPLAY]: 'purple',
    [CANALES_MARKETING.ORGANICO]: 'green',
    [CANALES_MARKETING.REFERIDOS]: 'orange'
  }
  
  // ========================================
  // CÁLCULO DE MÉTRICAS POR CANAL
  // ========================================
  
  const metricasPorCanal = useMemo(() => {
    const metricas = {}
    
    campanas.forEach(campana => {
      // Mapear tipo de campaña a canal
      let canal = CANALES_MARKETING.EMAIL
      if (campana.type === 'social') canal = CANALES_MARKETING.FACEBOOK
      if (campana.type === 'display') canal = CANALES_MARKETING.DISPLAY
      if (campana.type === 'retargeting') canal = CANALES_MARKETING.GOOGLE_ADS
      
      if (!metricas[canal]) {
        metricas[canal] = {
          canal,
          campanas: 0,
          destinatarios: 0,
          conversiones: 0,
          ingresos: 0,
          costos: 0,
          roi: 0,
          tasaApertura: 0,
          tasaClics: 0
        }
      }
      
      metricas[canal].campanas++
      metricas[canal].destinatarios += campana.recipients || 0
      metricas[canal].conversiones += campana.conversions || 0
      metricas[canal].ingresos += (campana.conversions || 0) * 1500
      metricas[canal].costos += campana.spent || campana.budget || 0
      metricas[canal].tasaApertura += campana.openRate || 0
      metricas[canal].tasaClics += campana.clickRate || 0
    })
    
    // Calcular promedios y ROI
    Object.keys(metricas).forEach(canal => {
      const m = metricas[canal]
      m.roi = calcularROI(m.ingresos, m.costos)
      m.tasaApertura = m.campanas > 0 ? m.tasaApertura / m.campanas : 0
      m.tasaClics = m.campanas > 0 ? m.tasaClics / m.campanas : 0
    })
    
    // Ordenar por ROI descendente
    return Object.values(metricas).sort((a, b) => b.roi - a.roi)
  }, [campanas])
  
  // Calcular totales
  const totales = useMemo(() => {
    return metricasPorCanal.reduce((acc, m) => ({
      ingresos: acc.ingresos + m.ingresos,
      costos: acc.costos + m.costos,
      conversiones: acc.conversiones + m.conversiones
    }), { ingresos: 0, costos: 0, conversiones: 0 })
  }, [metricasPorCanal])
  
  // ========================================
  // RENDER
  // ========================================
  
  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-green-500/20 rounded-lg">
          <BarChart3 className="text-green-400" size={20} />
        </div>
        <h3 className="text-xl font-bold text-white">Análisis de Canales</h3>
      </div>
      
      {/* Resumen general */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white/5 rounded-lg p-4">
          <p className="text-white/50 text-xs mb-1">Ingresos Totales</p>
          <p className="text-2xl font-bold text-white">{formatearMoneda(totales.ingresos)}</p>
        </div>
        <div className="bg-white/5 rounded-lg p-4">
          <p className="text-white/50 text-xs mb-1">Costos Totales</p>
          <p className="text-2xl font-bold text-white">{formatearMoneda(totales.costos)}</p>
        </div>
        <div className="bg-white/5 rounded-lg p-4">
          <p className="text-white/50 text-xs mb-1">Conversiones Totales</p>
          <p className="text-2xl font-bold text-white">{formatearNumero(totales.conversiones)}</p>
        </div>
      </div>
      
      {/* Lista de canales */}
      <div className="space-y-4">
        {metricasPorCanal.map((metrica, index) => {
          const Icon = iconosCanales[metrica.canal] || Globe
          const color = coloresCanales[metrica.canal] || 'blue'
          const porcentajeIngresos = totales.ingresos > 0 ? (metrica.ingresos / totales.ingresos) * 100 : 0
          
          // Mapeo de colores a clases estáticas
          const obtenerClasesColor = (color) => {
            const clases = {
              blue: { bg: 'bg-blue-500/20', text: 'text-blue-400', gradient: 'from-blue-500 to-blue-600' },
              pink: { bg: 'bg-pink-500/20', text: 'text-pink-400', gradient: 'from-pink-500 to-pink-600' },
              cyan: { bg: 'bg-cyan-500/20', text: 'text-cyan-400', gradient: 'from-cyan-500 to-cyan-600' },
              green: { bg: 'bg-green-500/20', text: 'text-green-400', gradient: 'from-green-500 to-green-600' },
              purple: { bg: 'bg-purple-500/20', text: 'text-purple-400', gradient: 'from-purple-500 to-purple-600' },
              orange: { bg: 'bg-orange-500/20', text: 'text-orange-400', gradient: 'from-orange-500 to-orange-600' }
            }
            return clases[color] || clases.blue
          }
          
          const clasesColor = obtenerClasesColor(color)
          
          return (
            <div
              key={metrica.canal}
              className="bg-white/5 rounded-lg p-4 hover:bg-white/10 transition-all animate-fadeInUp"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 ${clasesColor.bg} rounded-lg`}>
                    <Icon className={clasesColor.text} size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold capitalize">
                      {metrica.canal.replace('_', ' ')}
                    </h4>
                    <p className="text-white/50 text-xs">
                      {metrica.campanas} {metrica.campanas === 1 ? 'campaña' : 'campañas'}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-xl font-bold ${
                    metrica.roi > 0 ? 'text-green-400' : metrica.roi < 0 ? 'text-red-400' : 'text-white/70'
                  }`}>
                    {formatearPorcentaje(metrica.roi)}
                  </p>
                  <p className="text-white/50 text-xs">ROI</p>
                </div>
              </div>
              
              {/* Métricas del canal */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-white/50 text-xs mb-1">Ingresos</p>
                  <p className="text-white font-semibold">{formatearMoneda(metrica.ingresos)}</p>
                </div>
                <div>
                  <p className="text-white/50 text-xs mb-1">Costos</p>
                  <p className="text-white font-semibold">{formatearMoneda(metrica.costos)}</p>
                </div>
                <div>
                  <p className="text-white/50 text-xs mb-1">Conversiones</p>
                  <p className="text-white font-semibold">{formatearNumero(metrica.conversiones)}</p>
                </div>
                <div>
                  <p className="text-white/50 text-xs mb-1">Destinatarios</p>
                  <p className="text-white font-semibold">{formatearNumero(metrica.destinatarios)}</p>
                </div>
              </div>
              
              {/* Barras de progreso */}
              <div className="space-y-2">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white/50 text-xs">Participación en Ingresos</span>
                    <span className="text-white/70 text-xs">{formatearPorcentaje(porcentajeIngresos)}</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${clasesColor.gradient} transition-all duration-500`}
                      style={{ width: `${porcentajeIngresos}%` }}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white/50 text-xs">Tasa Apertura</span>
                      <span className="text-white/70 text-xs">{formatearPorcentaje(metrica.tasaApertura)}</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500 transition-all duration-500"
                        style={{ width: `${metrica.tasaApertura}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white/50 text-xs">Tasa Clics</span>
                      <span className="text-white/70 text-xs">{formatearPorcentaje(metrica.tasaClics)}</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-purple-500 transition-all duration-500"
                        style={{ width: `${metrica.tasaClics}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      
      {metricasPorCanal.length === 0 && (
        <div className="text-center py-12">
          <Globe className="mx-auto mb-4 text-white/50" size={48} />
          <p className="text-white/70 text-lg">No hay datos de canales disponibles</p>
          <p className="text-white/50 text-sm mt-2">
            Crea campañas para comenzar a ver el análisis de canales
          </p>
        </div>
      )}
    </div>
  )
}

export default AnalisisCanales

