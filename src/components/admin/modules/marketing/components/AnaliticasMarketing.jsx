// ========================================
// COMPONENTE - Analíticas de Marketing
// ========================================

import React, { useState, useMemo } from 'react'
import { BarChart3, Calendar } from 'lucide-react'
import { PERIODOS_ANALISIS } from '../utils'
import { calcularROI, calcularCAC, calcularLTV, calcularTasaConversion } from '../utils'
import {
  MetricasPrincipales,
  GraficosRendimiento,
  EmbudoConversion,
  AnalisisCanales,
  ReportesBasicos,
  ComparativasPeriodos
} from '../subcomponents'

const AnaliticasMarketing = () => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  const [periodoSeleccionado, setPeriodoSeleccionado] = useState(PERIODOS_ANALISIS.ULTIMOS_30_DIAS)
  
  // Datos de campañas (en producción vendrían de un contexto o API)
  const campanas = [
    {
      id: 1,
      name: 'Promoción de Verano',
      type: 'email',
      status: 'active',
      recipients: 5000,
      openRate: 25.5,
      clickRate: 8.2,
      conversions: 125,
      budget: 50000,
      spent: 35000,
      startDate: '2024-01-15',
      endDate: '2024-02-15',
      roi: 45.2
    },
    {
      id: 2,
      name: 'Nuevos Cursos',
      type: 'social',
      status: 'completed',
      recipients: 12000,
      openRate: 18.3,
      clickRate: 5.7,
      conversions: 89,
      budget: 80000,
      spent: 78000,
      startDate: '2024-01-01',
      endDate: '2024-01-31',
      roi: 12.5
    },
    {
      id: 3,
      name: 'Retargeting Abandono',
      type: 'retargeting',
      status: 'paused',
      recipients: 2500,
      openRate: 32.1,
      clickRate: 12.5,
      conversions: 78,
      budget: 30000,
      spent: 22000,
      startDate: '2024-01-20',
      endDate: '2024-02-20',
      roi: 67.8
    },
    {
      id: 4,
      name: 'Newsletter Mensual',
      type: 'email',
      status: 'completed',
      recipients: 8000,
      openRate: 22.4,
      clickRate: 6.8,
      conversions: 95,
      budget: 15000,
      spent: 14500,
      startDate: '2023-12-01',
      endDate: '2023-12-31',
      roi: 28.3
    }
  ]
  
  // ========================================
  // CÁLCULO DE MÉTRICAS ACTUALES
  // ========================================
  
  const metricasActuales = useMemo(() => {
    const campanasActivas = campanas.filter(c => c.status === 'active' || c.status === 'completed')
    
    const ingresosTotales = campanasActivas.reduce((sum, c) => {
      return sum + ((c.conversions || 0) * 1500)
    }, 0)
    
    const costosTotales = campanasActivas.reduce((sum, c) => sum + (c.spent || c.budget || 0), 0)
    const nuevosClientes = campanasActivas.reduce((sum, c) => sum + (c.conversions || 0), 0)
    const visitasTotales = campanasActivas.reduce((sum, c) => sum + (c.recipients || 0) * 1.5, 0)
    
    const roi = calcularROI(ingresosTotales, costosTotales)
    const cac = calcularCAC(costosTotales, nuevosClientes)
    const valorPromedioCompra = 1500
    const frecuenciaCompra = 2.5
    const vidaPromedioCliente = 3
    const ltv = calcularLTV(valorPromedioCompra, frecuenciaCompra, vidaPromedioCliente)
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
  // CÁLCULO DE MÉTRICAS ANTERIORES (SIMULADO)
  // ========================================
  
  const metricasAnteriores = useMemo(() => {
    // Simular métricas del período anterior (en producción vendría de datos históricos)
    return {
      roi: metricasActuales.roi * 0.85, // 15% menos
      cac: metricasActuales.cac * 1.1, // 10% más
      ltv: metricasActuales.ltv * 0.95, // 5% menos
      tasaConversion: metricasActuales.tasaConversion * 0.9, // 10% menos
      ingresosTotales: metricasActuales.ingresosTotales * 0.8,
      costosTotales: metricasActuales.costosTotales * 0.9,
      nuevosClientes: metricasActuales.nuevosClientes * 0.85
    }
  }, [metricasActuales])
  
  // ========================================
  // RENDER
  // ========================================
  
  return (
    <div className="pb-8">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-8 border border-white/20 animate-fadeInDown">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-500/20 rounded-lg">
              <BarChart3 className="text-blue-400" size={32} />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-2">Analíticas de Marketing</h3>
              <p className="text-white/70">
                Dashboard completo con métricas, gráficos y reportes detallados de todas tus campañas.
              </p>
            </div>
          </div>
          
          {/* Selector de período */}
          <div className="flex items-center gap-2">
            <Calendar className="text-white/50" size={18} />
            <select
              value={periodoSeleccionado}
              onChange={(e) => setPeriodoSeleccionado(e.target.value)}
              className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
              style={{ color: 'white' }}
            >
              <option value={PERIODOS_ANALISIS.HOY} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Hoy</option>
              <option value={PERIODOS_ANALISIS.AYER} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Ayer</option>
              <option value={PERIODOS_ANALISIS.ULTIMOS_7_DIAS} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Últimos 7 días</option>
              <option value={PERIODOS_ANALISIS.ULTIMOS_30_DIAS} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Últimos 30 días</option>
              <option value={PERIODOS_ANALISIS.ULTIMOS_90_DIAS} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Últimos 90 días</option>
              <option value={PERIODOS_ANALISIS.MES_ACTUAL} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Mes actual</option>
              <option value={PERIODOS_ANALISIS.MES_ANTERIOR} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Mes anterior</option>
              <option value={PERIODOS_ANALISIS.AÑO_ACTUAL} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Año actual</option>
            </select>
          </div>
        </div>
      </div>

      {/* Métricas principales */}
      <div className="mt-6">
        <MetricasPrincipales
          campanas={campanas}
          metricasPeriodoAnterior={metricasAnteriores}
        />
      </div>

      {/* Comparativas con períodos anteriores */}
      <div className="mt-6">
        <ComparativasPeriodos
          metricasActuales={metricasActuales}
          metricasAnteriores={metricasAnteriores}
          periodoActual={periodoSeleccionado}
        />
      </div>

      {/* Gráficos de rendimiento */}
      <div className="mt-6">
        <GraficosRendimiento
          campanas={campanas}
          periodo={periodoSeleccionado}
        />
      </div>

      {/* Embudo de conversión */}
      <div className="mt-6">
        <EmbudoConversion />
      </div>

      {/* Análisis de canales */}
      <div className="mt-6">
        <AnalisisCanales campanas={campanas} />
      </div>

      {/* Reportes básicos */}
      <div className="mt-6">
        <ReportesBasicos
          campanas={campanas}
          metricas={metricasActuales}
        />
      </div>
    </div>
  )
}

export default AnaliticasMarketing
