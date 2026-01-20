// ========================================
// DASHBOARD INICIO - Módulo de inicio para administradores
// ========================================
// Componente que contiene las métricas principales y gráficos del dashboard

import React from 'react'
import FondoGradiente from '@/admin/components/kelumy/common/FondoGradiente'
import EncabezadoModulo from '@/admin/components/kelumy/common/EncabezadoModulo'
import {
  TarjetaMetrica,
  BotonesAccion,
  GraficoIngresos,
  GraficoDistribucion
} from './components'
import {
  Users,
  BookOpen,
  DollarSign,
  TrendingUp,
  Award,
  ShoppingCart
} from 'lucide-react'
import { METRICAS_DASHBOARD } from './utils/constants'

// Mapeo de iconos
const iconosMap = {
  Users,
  BookOpen,
  DollarSign,
  TrendingUp,
  Award,
  ShoppingCart
}

const DashboardInicio = () => {
  // Mapear métricas con iconos reales
  const metrics = METRICAS_DASHBOARD.map(metric => ({
    ...metric,
    icon: iconosMap[metric.icon]
  }))

  return (
    <FondoGradiente>
      <EncabezadoModulo 
        titulo="Dashboard"
        descripcion="Bienvenido al panel de administración de KELUMY"
      />

      <BotonesAccion />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-6 gap-4 sm:gap-5 md:gap-6 mb-8">
        {metrics.map((metric, index) => (
          <TarjetaMetrica key={index} metric={metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        <GraficoIngresos />
        <GraficoDistribucion />
      </div>
    </FondoGradiente>
  )
}

export default DashboardInicio
