import React, { useState, useRef, useEffect } from 'react'
import {
  Package,
  Folder,
  Package2,
  Tag,
  BarChart3,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import FondoGradiente from '@/admin/components/kelumy/common/FondoGradiente'
import EncabezadoModulo from '@/admin/components/kelumy/common/EncabezadoModulo'

// Importar componentes
import {
  GestionProductos,
  GestionCategorias,
  InventarioStock,
  PreciosDescuentos,
  AnaliticasProductos
} from './components'

const ProductosModule = () => {
  const [activeTab, setActiveTab] = useState('productos')
  const scrollContainerRef = useRef(null)
  const tabsContainerRef = useRef(null)
  const indicatorRef = useRef(null)
  const tabRefs = useRef({})
  const [showLeftButton, setShowLeftButton] = useState(false)
  const [showRightButton, setShowRightButton] = useState(false)
  const [indicatorStyle, setIndicatorStyle] = useState({})

  const tabs = [
    { id: 'productos', label: 'Productos', icon: Package },
    { id: 'categorias', label: 'Categorías', icon: Folder },
    { id: 'inventario', label: 'Inventario', icon: Package2 },
    { id: 'precios', label: 'Precios y Descuentos', icon: Tag },
    { id: 'analiticas', label: 'Analíticas', icon: BarChart3 }
  ]

  const checkScrollButtons = () => {
    if (scrollContainerRef.current && tabsContainerRef.current) {
      const container = scrollContainerRef.current
      const tabsContainer = tabsContainerRef.current
      
      // Verificar si hay scroll disponible
      const hasHorizontalScroll = tabsContainer.scrollWidth > container.clientWidth
      
      if (hasHorizontalScroll) {
        // Verificar posición del scroll
        const isAtStart = container.scrollLeft <= 0
        const isAtEnd = container.scrollLeft >= tabsContainer.scrollWidth - container.clientWidth - 1
        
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
      const scrollAmount = 200
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
      
      // Verificar botones después de un breve delay para permitir que el scroll se complete
      setTimeout(checkScrollButtons, 100)
    }
  }

  // Función para actualizar la posición del indicador
  const updateIndicatorPosition = () => {
    requestAnimationFrame(() => {
      const activeTabElement = tabRefs.current[activeTab]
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
        const activeTabElement = tabRefs.current[activeTab]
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
  }, [activeTab])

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
  }, [activeTab])

  const renderContent = () => {
    switch (activeTab) {
      case 'productos':
        return <GestionProductos />
      case 'categorias':
        return <GestionCategorias />
      case 'inventario':
        return <InventarioStock />
      case 'precios':
        return <PreciosDescuentos />
      case 'analiticas':
        return <AnaliticasProductos />
      default:
        return <GestionProductos />
    }
  }

  return (
    <FondoGradiente className="p-4 sm:p-6">
      <EncabezadoModulo 
        titulo="Productos en Línea"
        descripcion="Gestiona tu catálogo de productos digitales y físicos"
      />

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
              className="flex space-x-1 bg-white/10 backdrop-blur-xl rounded-xl p-1 border border-white/20 w-full relative overflow-hidden"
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
              
              {tabs.map((tab, index) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      if (el) {
                        tabRefs.current[tab.id] = el
                      }
                    }}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative z-10 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-300 whitespace-nowrap flex-1 min-w-fit hover:scale-105 active:scale-95 ${
                      activeTab === tab.id
                        ? 'text-white scale-105'
                        : 'text-white/70 hover:text-white hover:bg-white/10 hover:shadow-md'
                    }`}
                  >
                    <Icon 
                      className={`w-4 h-4 flex-shrink-0 transition-all duration-300 ${
                        activeTab === tab.id 
                          ? 'scale-110 rotate-0' 
                          : 'group-hover:scale-110'
                      }`} 
                    />
                    <span className="transition-all duration-300">{tab.label}</span>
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

      {/* Content */}
      <div className="min-h-[calc(100vh-250px)]">
        {renderContent()}
      </div>
    </FondoGradiente>
  )
}

export default ProductosModule
