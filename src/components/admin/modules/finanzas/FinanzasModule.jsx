// ========================================
// IMPORTS - Importaciones de dependencias
// ========================================

// Importa React y el hook useState para manejo de estado del componente
import React, { useState } from 'react'

// Importa componentes compartidos
import FondoGradiente from '../../../common/FondoGradiente'
import EncabezadoModulo from '../../../common/EncabezadoModulo'
import TabsNavegacion from '../../../common/TabsNavegacion'

// Importa iconos de la librería Lucide React para la interfaz de usuario
import { 
  DollarSign,     // Icono de dólar para transacciones y dinero
  BarChart3,      // Icono de gráfico para resumen y analytics
  TrendingUp      // Icono de tendencia para crecimiento y reportes
} from 'lucide-react'

// Importa componentes del módulo de finanzas
import {
  ResumenFinanciero,
  GestionTransacciones,
  ReportesFinancieros
} from './components'

// ========================================
// COMPONENTE PRINCIPAL - FinanzasModule
// ========================================

// Define el componente funcional FinanzasModule que gestiona las finanzas y contabilidad
// Incluye funcionalidades para transacciones, reportes, analytics y gestión de ingresos/gastos
const FinanzasModule = () => {
  
  // ========================================
  // ESTADO DEL COMPONENTE - Hooks de React
  // ========================================
  
  // Estado para controlar qué pestaña está activa en la interfaz
  // 'overview': resumen, 'transactions': transacciones, 'reports': reportes
  const [activeTab, setActiveTab] = useState('overview')
  
  // ========================================
  // DATOS ESTÁTICOS - Configuración de pestañas
  // ========================================
  
  // Array que define las pestañas disponibles en la interfaz
  const tabs = [
    { id: 'overview', label: 'Resumen', icon: BarChart3 },
    { id: 'transactions', label: 'Transacciones', icon: DollarSign },
    { id: 'reports', label: 'Reportes', icon: TrendingUp }
  ]
  
  // ========================================
  // RENDERIZADO DEL COMPONENTE
  // ========================================
  
  return (
    <FondoGradiente>
      <EncabezadoModulo 
        titulo="Finanzas y Contabilidad"
        descripcion="Gestiona las finanzas y contabilidad del sistema"
      />
      
      <TabsNavegacion 
        tabs={tabs}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      
      <div className="min-h-96">
        <div className="animate-fadeIn">
          {activeTab === 'overview' && (
            <div className="animate-slideInUp">
              <ResumenFinanciero />
            </div>
          )}
          {activeTab === 'transactions' && (
            <div className="animate-slideInUp">
              <GestionTransacciones />
            </div>
          )}
          {activeTab === 'reports' && (
            <div className="animate-slideInUp">
              <ReportesFinancieros />
            </div>
          )}
        </div>
      </div>
    </FondoGradiente>
  )
}

export default FinanzasModule
