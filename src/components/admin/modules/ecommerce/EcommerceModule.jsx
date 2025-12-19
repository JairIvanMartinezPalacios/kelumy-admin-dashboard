// ========================================
// IMPORTS - Importaciones de dependencias
// ========================================

import React, { useState, useRef, useEffect } from 'react'
import {
  BarChart3,        // Panel de Ventas
  ShoppingCart,     // Pedidos y Transacciones
  CreditCard,       // Métodos de Pago
  FileText,         // Facturación
  Ticket,           // Cupones y Promociones
  Package,          // Bundles y Paquetes
  Repeat,           // Suscripciones y Membresías
  Users,            // Gestión de Clientes
  TrendingUp,        // Análisis de Conversión
  Bell,             // Notificaciones
  FileBarChart,     // Reportes Avanzados
  TrendingUp as TrendUpIcon,
  DollarSign,
  Calendar,
  Filter,
  Search,
  Download,
  Plus,
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

// Importar constantes y componentes
import { SECCIONES_ECOMMERCE } from './utils/constants'
import {
  SalesPanel,
  OrdersTransactions,
  PaymentMethods,
  BillingMexico,
  CouponsPromotions,
  BundlesPackages,
  SubscriptionsMemberships,
  CustomersManagement,
  ConversionAnalytics,
  NotificationsAlerts,
  AdvancedReports
} from './components'

// Mapeo de nombres de componentes a componentes reales
const componentMap = {
  SalesPanel,
  OrdersTransactions,
  PaymentMethods,
  BillingMexico,
  CouponsPromotions,
  BundlesPackages,
  SubscriptionsMemberships,
  CustomersManagement,
  ConversionAnalytics,
  NotificationsAlerts,
  AdvancedReports
}

// ========================================
// COMPONENTE PRINCIPAL - EcommerceModule
// ========================================

const EcommerceModule = () => {
  const [activeSection, setActiveSection] = useState('sales')
  const scrollContainerRef = useRef(null)
  const tabsContainerRef = useRef(null)
  const indicatorRef = useRef(null)
  const tabRefs = useRef({})
  const [showLeftButton, setShowLeftButton] = useState(false)
  const [showRightButton, setShowRightButton] = useState(false)
  const [indicatorStyle, setIndicatorStyle] = useState({})

  const checkScrollButtons = () => {
    if (scrollContainerRef.current && tabsContainerRef.current) {
      const container = scrollContainerRef.current
      const tabsContainer = tabsContainerRef.current
      
      // Verificar si hay scroll disponible comparando scrollWidth con clientWidth del contenedor con scroll
      const hasHorizontalScroll = tabsContainer.scrollWidth > container.clientWidth
      
      if (hasHorizontalScroll) {
        // Verificar posición del scroll
        const scrollLeft = container.scrollLeft
        const scrollWidth = tabsContainer.scrollWidth
        const clientWidth = container.clientWidth
        const maxScroll = scrollWidth - clientWidth
        
        const isAtStart = scrollLeft <= 5 // Tolerancia de 5px
        const isAtEnd = scrollLeft >= maxScroll - 5 // Tolerancia de 5px
        
        setShowLeftButton(!isAtStart)
        setShowRightButton(!isAtEnd)
      } else {
        // No hay scroll disponible, ocultar ambos botones
        setShowLeftButton(false)
        setShowRightButton(false)
      }
    }
  }

  const scrollTabs = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300
      const currentScroll = scrollContainerRef.current.scrollLeft
      const newScroll = direction === 'left' 
        ? currentScroll - scrollAmount 
        : currentScroll + scrollAmount
      
      scrollContainerRef.current.scrollTo({
        left: newScroll,
        behavior: 'smooth'
      })
      
      // Verificar botones después de un breve delay para permitir que el scroll se complete
      setTimeout(() => {
        checkScrollButtons()
      }, 300)
    }
  }

  // Función para actualizar la posición del indicador
  const updateIndicatorPosition = () => {
    requestAnimationFrame(() => {
      const activeTabElement = tabRefs.current[activeSection]
      if (activeTabElement && tabsContainerRef.current) {
        // Usar offsetLeft y offsetWidth para obtener posición relativa al contenedor padre
        // Esto es más preciso que getBoundingClientRect cuando hay scroll
        const tabLeft = activeTabElement.offsetLeft
        const tabWidth = activeTabElement.offsetWidth
        
        // Obtener el ancho del contenedor interno
        const containerWidth = tabsContainerRef.current.offsetWidth
        
        // Asegurar que el indicador no se salga del contenedor
        // El indicador debe estar dentro del padding del contenedor (p-1 = 4px)
        const maxLeft = containerWidth - tabWidth
        const clampedLeft = Math.max(0, Math.min(tabLeft, maxLeft))
        
        // Asegurar que el ancho no exceda el contenedor
        const clampedWidth = Math.min(tabWidth, containerWidth - clampedLeft)
        
        setIndicatorStyle({
          left: `${clampedLeft}px`,
          width: `${clampedWidth}px`,
          opacity: 1,
          transition: 'left 0.3s ease-out, width 0.3s ease-out'
        })
      }
    })
  }

  // Efecto para actualizar la posición del indicador cuando cambia el tab activo
  useEffect(() => {
    // Múltiples intentos para asegurar que el layout se haya estabilizado
    const updateWithRetry = (attempts = 3) => {
      if (attempts > 0) {
        updateIndicatorPosition()
        setTimeout(() => {
          updateWithRetry(attempts - 1)
        }, 50)
      }
    }
    
    // Delay inicial para asegurar que el DOM se haya renderizado
    const timeoutId1 = setTimeout(() => {
      updateWithRetry()
    }, 10)
    
    // ResizeObserver para detectar cambios en el tamaño del contenedor y los tabs
    let resizeObserver = null
    let observedTab = null
    
    const setupResizeObserver = () => {
      if (window.ResizeObserver && tabsContainerRef.current) {
        // Limpiar observador anterior si existe
        if (resizeObserver) {
          if (observedTab) {
            resizeObserver.unobserve(observedTab)
          }
          resizeObserver.disconnect()
        }
        
        resizeObserver = new ResizeObserver(() => {
          // Debounce para evitar demasiadas actualizaciones
          clearTimeout(resizeObserver.timeoutId)
          resizeObserver.timeoutId = setTimeout(() => {
            updateIndicatorPosition()
            checkScrollButtons()
          }, 100)
        })
        
        resizeObserver.observe(tabsContainerRef.current)
        
        // Observar también el tab activo si existe
        const activeTabElement = tabRefs.current[activeSection]
        if (activeTabElement) {
          resizeObserver.observe(activeTabElement)
          observedTab = activeTabElement
        }
      }
    }
    
    setupResizeObserver()
    
    // Reconfigurar cuando cambia el tab activo
    const timeoutId2 = setTimeout(() => {
      setupResizeObserver()
    }, 50)
    
    // Actualizar también cuando cambia el tamaño de la ventana
    const handleResize = () => {
      // Delay para que el layout se estabilice después del resize
      setTimeout(() => {
        updateIndicatorPosition()
        checkScrollButtons()
      }, 150)
    }
    
    window.addEventListener('resize', handleResize)
    
    return () => {
      clearTimeout(timeoutId1)
      clearTimeout(timeoutId2)
      if (resizeObserver) {
        if (resizeObserver.timeoutId) {
          clearTimeout(resizeObserver.timeoutId)
        }
        resizeObserver.disconnect()
      }
      window.removeEventListener('resize', handleResize)
    }
  }, [activeSection])

  // Efecto para verificar los botones cuando cambia el tamaño de la ventana o los tabs
  useEffect(() => {
    checkScrollButtons()
    
    // Agregar event listeners
    const handleResize = () => {
      checkScrollButtons()
    }
    
    const handleScroll = () => {
      checkScrollButtons()
      // Actualizar el indicador después del scroll
      requestAnimationFrame(() => {
        updateIndicatorPosition()
      })
    }
    
    window.addEventListener('resize', handleResize)
    if (scrollContainerRef.current) {
      scrollContainerRef.current.addEventListener('scroll', handleScroll)
    }
    
    // Verificar después de que el componente se monte completamente
    const timeoutId = setTimeout(() => {
      checkScrollButtons()
      updateIndicatorPosition()
    }, 100)
    
    return () => {
      window.removeEventListener('resize', handleResize)
      if (scrollContainerRef.current) {
        scrollContainerRef.current.removeEventListener('scroll', handleScroll)
      }
      clearTimeout(timeoutId)
    }
  }, [activeSection])

  // Secciones importadas desde utils/constants con componentes mapeados
  const sections = SECCIONES_ECOMMERCE.map(section => ({
    ...section,
    component: componentMap[section.componentName]
  }))

  const activeSectionData = sections.find(s => s.id === activeSection)
  const ActiveComponent = activeSectionData?.component
    
    return (
    <div className="p-3 sm:p-4 md:p-6 min-h-screen relative overflow-x-hidden w-full" style={{background: '#1e081d', maxWidth: '100vw'}}>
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
      
      <div className="relative z-10 w-full max-w-full overflow-x-hidden" style={{maxWidth: '100%'}}>
        {/* Encabezado mejorado */}
        <div className="mb-8 relative">
          <div className="inline-block">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-pink-200 to-purple-200 mb-2 drop-shadow-lg animate-gradient">
              🛒 E-commerce y Ventas
            </h1>
            <div className="h-1 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 rounded-full w-full"></div>
          </div>
          <p className="text-white/80 text-sm sm:text-base md:text-lg mt-3 drop-shadow-md">
            Gestión integral de ventas, pagos, facturación y suscripciones
          </p>
        </div>
        
        {/* Tabs Navigation */}
        <div className="mb-6 relative">
          <div className="flex items-center gap-2">
            {showLeftButton && (
              <button
                onClick={() => scrollTabs('left')}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-300 flex-shrink-0 z-10 hover:scale-110 active:scale-95 hover:shadow-lg hover:shadow-purple-500/30"
              >
                <ChevronLeft className="w-5 h-5 text-white transition-transform duration-300 hover:-translate-x-1" />
              </button>
            )}
            <div
              ref={scrollContainerRef}
              className="flex-1 overflow-x-auto scrollbar-hide"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              <div 
                ref={tabsContainerRef}
                className="flex space-x-1 bg-white/10 backdrop-blur-xl rounded-xl p-1 border border-white/20 relative overflow-hidden"
                style={{ width: 'max-content', minWidth: '100%' }}
              >
                {/* Indicador deslizante */}
                <div
                  ref={indicatorRef}
                  className="absolute top-1 bottom-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg shadow-lg shadow-purple-500/50 z-0"
                  style={{
                    ...indicatorStyle,
                    minWidth: '0px',
                    maxWidth: '100%',
                    willChange: 'left, width'
                  }}
                />
                
                {sections.map((section, index) => {
                  const Icon = section.icon
                  const isActive = activeSection === section.id
                  
                  return (
                    <button
                      key={section.id}
                      ref={(el) => {
                        if (el) {
                          tabRefs.current[section.id] = el
                        }
                      }}
                      onClick={() => setActiveSection(section.id)}
                      className={`relative z-10 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-300 whitespace-nowrap flex-1 min-w-fit hover:scale-105 active:scale-95 ${
                        isActive
                          ? 'text-white scale-105'
                          : 'text-white/70 hover:text-white hover:bg-white/10 hover:shadow-md'
                      }`}
                    >
                      <Icon 
                        className={`w-4 h-4 flex-shrink-0 transition-all duration-300 ${
                          isActive 
                            ? 'scale-110 rotate-0' 
                            : 'group-hover:scale-110'
                        }`} 
                      />
                      <span className="transition-all duration-300">{section.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
            {showRightButton && (
              <button
                onClick={() => scrollTabs('right')}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-300 flex-shrink-0 z-10 hover:scale-110 active:scale-95 hover:shadow-lg hover:shadow-purple-500/30"
              >
                <ChevronRight className="w-5 h-5 text-white transition-transform duration-300 hover:translate-x-1" />
              </button>
            )}
          </div>
        </div>
        
        {/* Contenedor unificado con contenido */}
        <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 shadow-xl overflow-hidden w-full" style={{maxWidth: '100%'}}>

          {/* Contenido de la sección activa */}
          <div className="p-4 sm:p-6 w-full overflow-x-hidden min-w-0" style={{maxWidth: '100%'}}>
            <div className="animate-fadeIn w-full overflow-x-hidden" style={{maxWidth: '100%'}}>
              {ActiveComponent && <ActiveComponent />}
            </div>
          </div>
        </div>
      </div>
      
      {/* Estilos de animación */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }
        
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  )
}

export default EcommerceModule
