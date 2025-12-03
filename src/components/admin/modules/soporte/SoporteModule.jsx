import React, { useState, useRef } from 'react'
import {
  MessageCircle,
  MessageSquare,
  HelpCircle,
  BookOpen,
  Users,
  FileText,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

// Importar componentes
import GestionTickets from './components/GestionTickets'
import ChatEnVivo from './components/ChatEnVivo'
import GestionFAQ from './components/GestionFAQ'
import BaseConocimiento from './components/BaseConocimiento'
import AgentesSoporte from './components/AgentesSoporte'
import PlantillasRespuestas from './components/PlantillasRespuestas'
import EstadisticasSoporte from './components/EstadisticasSoporte'
import ConfiguracionSoporte from './components/ConfiguracionSoporte'

const SoporteModule = () => {
  const [activeTab, setActiveTab] = useState('tickets')
  const scrollContainerRef = useRef(null)

  const tabs = [
    { id: 'tickets', label: 'Tickets', icon: MessageCircle },
    { id: 'chat', label: 'Chat en Vivo', icon: MessageSquare },
    { id: 'faq', label: 'FAQ', icon: HelpCircle },
    { id: 'base-conocimiento', label: 'Base de Conocimiento', icon: BookOpen },
    { id: 'agentes', label: 'Agentes', icon: Users },
    { id: 'plantillas', label: 'Plantillas', icon: FileText },
    { id: 'estadisticas', label: 'Estadísticas', icon: BarChart3 },
    { id: 'configuracion', label: 'Configuración', icon: Settings }
  ]

  const scrollTabs = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 200
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'tickets':
        return <GestionTickets />
      case 'chat':
        return <ChatEnVivo />
      case 'faq':
        return <GestionFAQ />
      case 'base-conocimiento':
        return <BaseConocimiento />
      case 'agentes':
        return <AgentesSoporte />
      case 'plantillas':
        return <PlantillasRespuestas />
      case 'estadisticas':
        return <EstadisticasSoporte />
      case 'configuracion':
        return <ConfiguracionSoporte />
      default:
        return <GestionTickets />
    }
  }

  return (
<<<<<<< HEAD
    <div className="min-h-screen relative overflow-hidden p-4 sm:p-6" style={{background: '#1e081d'}}>
      {/* Efectos de fondo */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900/30 via-transparent to-pink-900/20 pointer-events-none"></div>
      <div className="fixed inset-0 bg-gradient-to-tl from-[#e9d1e6]/15 via-transparent to-[#d0008b]/25 pointer-events-none"></div>
      <div className="fixed inset-0 bg-gradient-to-tr from-[#a82ba0]/20 via-transparent to-[#e9d1e6]/10 pointer-events-none"></div>
      
      {/* Partículas flotantes */}
      <div className="fixed top-20 left-20 w-4 h-4 bg-purple-400/40 rounded-full kelumy-float pointer-events-none"></div>
      <div className="fixed top-40 right-32 w-6 h-6 bg-pink-400/50 rounded-full kelumy-pulse delay-1000 pointer-events-none"></div>
      <div className="fixed bottom-32 left-40 w-3 h-3 bg-purple-300/60 rounded-full kelumy-float delay-2000 pointer-events-none"></div>
      <div className="fixed bottom-20 right-20 w-5 h-5 bg-pink-300/45 rounded-full kelumy-pulse delay-500 pointer-events-none"></div>
      <div className="fixed top-60 left-1/3 w-2 h-2 bg-purple-500/50 rounded-full kelumy-float delay-700 pointer-events-none"></div>
      <div className="fixed bottom-40 right-1/3 w-4 h-4 bg-pink-500/40 rounded-full kelumy-pulse delay-300 pointer-events-none"></div>
      <div className="fixed top-1/2 left-10 w-3 h-3 bg-purple-400/55 rounded-full kelumy-float delay-1200 pointer-events-none"></div>
      <div className="fixed bottom-1/3 right-10 w-4 h-4 bg-pink-400/45 rounded-full kelumy-pulse delay-800 pointer-events-none"></div>
      
      <div className="relative z-10">
=======
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 p-4 sm:p-6">
>>>>>>> dbd9ae0ba4ca460387b7817ae80c1c419d47c3bf
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white mb-2">Soporte y Atención al Cliente</h1>
        <p className="text-white/70">Gestiona tickets, chat, FAQ y todo el sistema de soporte</p>
      </div>

      {/* Tabs Navigation */}
      <div className="mb-6 relative">
        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollTabs('left')}
            className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors flex-shrink-0 z-10"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <div
            ref={scrollContainerRef}
            className="flex-1 overflow-x-auto scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <div className="flex space-x-1 bg-white/10 backdrop-blur-xl rounded-xl p-1 border border-white/20 min-w-max">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                        : 'text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>
          <button
            onClick={() => scrollTabs('right')}
            className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors flex-shrink-0 z-10"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="min-h-[calc(100vh-250px)]">
        {renderContent()}
      </div>
<<<<<<< HEAD
      </div>
=======
>>>>>>> dbd9ae0ba4ca460387b7817ae80c1c419d47c3bf
    </div>
  )
}

export default SoporteModule
