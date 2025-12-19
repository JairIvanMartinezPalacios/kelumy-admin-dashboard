// ========================================
// IMPORTS - Importaciones de dependencias
// ========================================

import React, { useState } from 'react'
import FondoGradiente from '../../../common/FondoGradiente'
import EncabezadoModulo from '../../../common/EncabezadoModulo'
import TabsNavegacion from '../../../common/TabsNavegacion'
import { CampanasMarketing, EmailsMarketing, AnaliticasMarketing, GestionLeads, RedesSociales } from './components'
import { TABS_MARKETING } from './utils'

// ========================================
// COMPONENTE PRINCIPAL - MarketingModule
// ========================================

/**
 * Componente principal del módulo de Marketing y CRM
 * 
 * Este módulo gestiona:
 * - Campañas de marketing (email, social, display, retargeting)
 * - Gestión de emails masivos y plantillas
 * - Analíticas y métricas de marketing
 * - Segmentación de audiencia
 * - Automatización de marketing
 * - Gestión de leads (CRM)
 * 
 * @component
 * @returns {JSX.Element} Componente principal del módulo de Marketing
 */
const MarketingModule = () => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado para controlar qué tab está activa
  const [activeTab, setActiveTab] = useState('campaigns')
  
  // ========================================
  // RENDERIZADO DEL CONTENIDO DE TABS
  // ========================================
  
  /**
   * Renderiza el contenido correspondiente a la tab activa
   * @returns {JSX.Element} Componente de la tab activa
   */
  const renderTabContent = () => {
    switch (activeTab) {
      case 'campaigns':
        return <CampanasMarketing />
      case 'emails':
        return <EmailsMarketing />
      case 'analytics':
        return <AnaliticasMarketing />
      case 'leads':
        return <GestionLeads />
      case 'redes_sociales':
        return <RedesSociales />
      default:
        // Por defecto muestra Campañas
        return <CampanasMarketing />
    }
  }
  
  // ========================================
  // RENDER
  // ========================================
  
  return (
    <FondoGradiente className="p-4 sm:p-6 pb-8">
      <EncabezadoModulo 
        titulo="Marketing y CRM"
        descripcion="Gestiona campañas de marketing y relaciones con clientes"
      />
      
      <div className="animate-fadeInDown">
        <TabsNavegacion 
          tabs={TABS_MARKETING}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </div>
      
      <div className="min-h-[calc(100vh-250px)] mt-6 animate-fadeIn">
        {renderTabContent()}
      </div>
    </FondoGradiente>
  )
}

export default MarketingModule
