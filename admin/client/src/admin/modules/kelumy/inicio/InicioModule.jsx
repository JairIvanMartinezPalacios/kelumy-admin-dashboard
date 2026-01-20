// ========================================
// MÓDULO DE INICIO - Dashboard Principal
// ========================================
// Este componente muestra la vista general del dashboard de administración
// con métricas clave, gráficos y resumen de la plataforma

import React from 'react'
import FondoGradiente from '@/admin/components/kelumy/common/FondoGradiente'
import EncabezadoModulo from '@/admin/components/kelumy/common/EncabezadoModulo'
import { 
  Users, 
  BookOpen, 
  DollarSign, 
  TrendingUp, 
  Award, 
  ShoppingCart,
  Activity,
  BarChart3
} from 'lucide-react'
import AnalyticsDashboard from '@/admin/components/kelumy/charts/AnalyticsDashboard'
import { TarjetaMetrica, ActividadReciente } from './components'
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

const InicioModule = () => {
  // Mapear métricas con iconos reales
  const metrics = METRICAS_DASHBOARD.map(metric => ({
    ...metric,
    icon: iconosMap[metric.icon]
  }))

  return (
    <FondoGradiente>
      <EncabezadoModulo 
        titulo="Panel de Control"
        descripcion="Vista general de la plataforma Kelumy"
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {metrics.map((metric, index) => (
          <TarjetaMetrica key={index} metric={metric} />
        ))}
      </div>
      
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 mb-8">
        <div className="flex items-center mb-6">
          <BarChart3 className="w-6 h-6 text-white mr-3" />
          <h3 className="text-xl font-semibold text-white">Analíticas Clave</h3>
        </div>
        <AnalyticsDashboard />
      </div>

      <ActividadReciente />
    </FondoGradiente>
  )
}

export default InicioModule
