// ========================================
// SUBCOMPONENTE - Métricas Principales de Marketing
// ========================================

import React, { useMemo } from 'react'
import { DollarSign, Users, TrendingUp, Target, ArrowUp, ArrowDown } from 'lucide-react'
import { calcularROI, calcularCAC, calcularLTV, calcularTasaConversion } from '../utils'
import { formatearMoneda, formatearPorcentaje, formatearNumero } from '../utils'

/**
 * Componente para mostrar las métricas principales del dashboard
 * 
 * @param {Object} props
 * @param {Array} props.campanas - Lista de campañas
 * @param {Object} props.metricasPeriodoAnterior - Métricas del período anterior para comparación
 * @returns {JSX.Element} Dashboard de métricas principales
 */
const MetricasPrincipales = ({ campanas = [], metricasPeriodoAnterior = null }) => {
  // ========================================
  // CÁLCULO DE MÉTRICAS
  // ========================================
  
  const metricas = useMemo(() => {
    const campanasActivas = campanas.filter(c => c.status === 'active' || c.status === 'completed')
    
    // Calcular ingresos totales (simulado basado en conversiones)
    const ingresosTotales = campanasActivas.reduce((sum, c) => {
      const ingresosCampana = (c.conversions || 0) * 1500 // Valor promedio por conversión
      return sum + ingresosCampana
    }, 0)
    
    // Calcular costos totales
    const costosTotales = campanasActivas.reduce((sum, c) => sum + (c.spent || c.budget || 0), 0)
    
    // Calcular nuevos clientes (conversiones)
    const nuevosClientes = campanasActivas.reduce((sum, c) => sum + (c.conversions || 0), 0)
    
    // Calcular visitas totales (simulado)
    const visitasTotales = campanasActivas.reduce((sum, c) => {
      return sum + (c.recipients || 0) * 1.5 // Factor de multiplicación estimado
    }, 0)
    
    // Calcular ROI
    const roi = calcularROI(ingresosTotales, costosTotales)
    
    // Calcular CAC
    const cac = calcularCAC(costosTotales, nuevosClientes)
    
    // Calcular LTV (simulado)
    const valorPromedioCompra = 1500
    const frecuenciaCompra = 2.5 // veces por año
    const vidaPromedioCliente = 3 // años
    const ltv = calcularLTV(valorPromedioCompra, frecuenciaCompra, vidaPromedioCliente)
    
    // Calcular tasa de conversión
    const tasaConversion = calcularTasaConversion(nuevosClientes, visitasTotales)
    
    return {
      roi,
      cac,
      ltv,
      tasaConversion,
      ingresosTotales,
      costosTotales,
      nuevosClientes,
      visitasTotales
    }
  }, [campanas])
  
  // ========================================
  // CÁLCULO DE VARIACIONES
  // ========================================
  
  const calcularVariacion = (valorActual, valorAnterior) => {
    if (!valorAnterior || valorAnterior === 0) return null
    const variacion = ((valorActual - valorAnterior) / valorAnterior) * 100
    return {
      porcentaje: Math.abs(variacion),
      esPositiva: variacion >= 0
    }
  }
  
  const variacionROI = metricasPeriodoAnterior 
    ? calcularVariacion(metricas.roi, metricasPeriodoAnterior.roi)
    : null
  
  const variacionCAC = metricasPeriodoAnterior 
    ? calcularVariacion(metricas.cac, metricasPeriodoAnterior.cac)
    : null
  
  const variacionLTV = metricasPeriodoAnterior 
    ? calcularVariacion(metricas.ltv, metricasPeriodoAnterior.ltv)
    : null
  
  const variacionConversion = metricasPeriodoAnterior 
    ? calcularVariacion(metricas.tasaConversion, metricasPeriodoAnterior.tasaConversion)
    : null
  
  // ========================================
  // RENDER
  // ========================================
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fadeInDown">
      {/* ROI */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all hover-lift">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-green-500/20 rounded-lg">
            <DollarSign className="text-green-400" size={24} />
          </div>
          {variacionROI && (
            <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium ${
              variacionROI.esPositiva 
                ? 'bg-green-500/20 text-green-400' 
                : 'bg-red-500/20 text-red-400'
            }`}>
              {variacionROI.esPositiva ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
              {formatearPorcentaje(variacionROI.porcentaje)}
            </div>
          )}
        </div>
        <p className="text-white/70 text-sm mb-1">ROI</p>
        <p className={`text-3xl font-bold mb-2 ${
          metricas.roi > 0 ? 'text-green-400' : metricas.roi < 0 ? 'text-red-400' : 'text-white'
        }`}>
          {formatearPorcentaje(metricas.roi)}
        </p>
        <p className="text-white/50 text-xs">
          Ingresos: {formatearMoneda(metricas.ingresosTotales)}
        </p>
      </div>
      
      {/* CAC */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all hover-lift">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-blue-500/20 rounded-lg">
            <Users className="text-blue-400" size={24} />
          </div>
          {variacionCAC && (
            <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium ${
              !variacionCAC.esPositiva 
                ? 'bg-green-500/20 text-green-400' 
                : 'bg-red-500/20 text-red-400'
            }`}>
              {!variacionCAC.esPositiva ? <ArrowDown size={14} /> : <ArrowUp size={14} />}
              {formatearPorcentaje(variacionCAC.porcentaje)}
            </div>
          )}
        </div>
        <p className="text-white/70 text-sm mb-1">CAC</p>
        <p className="text-3xl font-bold text-white mb-2">
          {formatearMoneda(metricas.cac)}
        </p>
        <p className="text-white/50 text-xs">
          {formatearNumero(metricas.nuevosClientes)} nuevos clientes
        </p>
      </div>
      
      {/* LTV */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all hover-lift">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-purple-500/20 rounded-lg">
            <TrendingUp className="text-purple-400" size={24} />
          </div>
          {variacionLTV && (
            <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium ${
              variacionLTV.esPositiva 
                ? 'bg-green-500/20 text-green-400' 
                : 'bg-red-500/20 text-red-400'
            }`}>
              {variacionLTV.esPositiva ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
              {formatearPorcentaje(variacionLTV.porcentaje)}
            </div>
          )}
        </div>
        <p className="text-white/70 text-sm mb-1">LTV</p>
        <p className="text-3xl font-bold text-purple-400 mb-2">
          {formatearMoneda(metricas.ltv)}
        </p>
        <p className="text-white/50 text-xs">
          Valor de vida del cliente
        </p>
      </div>
      
      {/* Tasa de Conversión */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all hover-lift">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-yellow-500/20 rounded-lg">
            <Target className="text-yellow-400" size={24} />
          </div>
          {variacionConversion && (
            <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium ${
              variacionConversion.esPositiva 
                ? 'bg-green-500/20 text-green-400' 
                : 'bg-red-500/20 text-red-400'
            }`}>
              {variacionConversion.esPositiva ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
              {formatearPorcentaje(variacionConversion.porcentaje)}
            </div>
          )}
        </div>
        <p className="text-white/70 text-sm mb-1">Tasa de Conversión</p>
        <p className="text-3xl font-bold text-yellow-400 mb-2">
          {formatearPorcentaje(metricas.tasaConversion)}
        </p>
        <p className="text-white/50 text-xs">
          {formatearNumero(metricas.nuevosClientes)} de {formatearNumero(metricas.visitasTotales)} visitas
        </p>
      </div>
    </div>
  )
}

export default MetricasPrincipales

