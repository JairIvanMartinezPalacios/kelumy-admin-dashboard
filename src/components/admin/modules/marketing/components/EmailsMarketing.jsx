// ========================================
// COMPONENTE - Emails de Marketing
// ========================================

import React, { useState, useMemo, useRef, useEffect } from 'react'
import { Mail } from 'lucide-react'
import { TABS_EMAILS, ESTADOS_EMAIL, TIPOS_PLANTILLA, CATEGORIAS_SEGMENTACION } from '../utils'
import { generarIdCampana, validarPlantilla, validarEnvio, validarSegmento } from '../utils'
import {
  ListaPlantillas,
  ListaEnvios,
  GestionSegmentacion,
  ModalPlantilla,
  ModalEnvio,
  ModalSegmento,
  ModalConfirmarEliminacion,
  VistaMetricasEmail
} from '../subcomponents'
import PruebasAB from './PruebasAB'

const EmailsMarketing = () => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  const [activeTab, setActiveTab] = useState('plantillas')
  const tabsContainerRef = useRef(null)
  const tabRefs = useRef({})
  const [indicatorStyle, setIndicatorStyle] = useState({})
  
  // Estados para Plantillas
  const [plantillas, setPlantillas] = useState([
    {
      id: 1,
      name: 'Bienvenida Nuevos Usuarios',
      type: TIPOS_PLANTILLA.BIENVENIDA,
      description: 'Plantilla de bienvenida para nuevos usuarios de la plataforma',
      subject: '¡Bienvenido a Kelumy!',
      content: '¡Hola {{nombre}}!\n\nBienvenido a Kelumy. Estamos emocionados de tenerte aquí.\n\nTu curso **{{curso}}** está listo para comenzar.',
      createdAt: '2024-01-10',
      usageCount: 45
    },
    {
      id: 2,
      name: 'Newsletter Mensual',
      type: TIPOS_PLANTILLA.NEWSLETTER,
      description: 'Newsletter con novedades y actualizaciones',
      subject: 'Novedades de este mes en Kelumy',
      content: 'Hola {{nombre}},\n\nTe compartimos las novedades de este mes...',
      createdAt: '2024-01-05',
      usageCount: 12
    }
  ])
  
  const [showPlantillaModal, setShowPlantillaModal] = useState(false)
  const [showEditPlantillaModal, setShowEditPlantillaModal] = useState(false)
  const [selectedPlantilla, setSelectedPlantilla] = useState(null)
  const [plantillaFormData, setPlantillaFormData] = useState({
    name: '',
    type: TIPOS_PLANTILLA.BIENVENIDA,
    description: '',
    subject: '',
    content: ''
  })
  const [plantillaFormErrors, setPlantillaFormErrors] = useState({})
  const [showDeletePlantillaModal, setShowDeletePlantillaModal] = useState(false)
  const [plantillaAEliminar, setPlantillaAEliminar] = useState(null)
  
  // Estados para Envíos
  const [envios, setEnvios] = useState([
    {
      id: 1,
      subject: 'Promoción de Verano',
      status: ESTADOS_EMAIL.ENVIADO,
      recipientsCount: 5000,
      openRate: 25.5,
      clickRate: 8.2,
      opens: 1275,
      clicks: 410,
      scheduledDate: '2024-01-15T10:00:00',
      sentDate: '2024-01-15',
      templateId: 1,
      segmentId: 1
    },
    {
      id: 2,
      subject: 'Recordatorio de Curso',
      status: ESTADOS_EMAIL.PROGRAMADO,
      recipientsCount: 2500,
      scheduledDate: '2024-02-01T09:00:00',
      templateId: 2,
      segmentId: 2
    }
  ])
  
  const [showEnvioModal, setShowEnvioModal] = useState(false)
  const [showEditEnvioModal, setShowEditEnvioModal] = useState(false)
  const [selectedEnvio, setSelectedEnvio] = useState(null)
  const [envioFormData, setEnvioFormData] = useState({
    subject: '',
    templateId: '',
    segmentId: '',
    content: '',
    status: ESTADOS_EMAIL.BORRADOR,
    scheduledDate: ''
  })
  const [envioFormErrors, setEnvioFormErrors] = useState({})
  const [showDeleteEnvioModal, setShowDeleteEnvioModal] = useState(false)
  const [envioAEliminar, setEnvioAEliminar] = useState(null)
  
  // Estados para Segmentación
  const [segmentos, setSegmentos] = useState([
    {
      id: 1,
      name: 'Estudiantes Activos',
      category: CATEGORIAS_SEGMENTACION.ESTUDIANTES_ACTIVOS,
      description: 'Usuarios que han accedido a la plataforma en los últimos 30 días',
      membersCount: 1250,
      segmentationType: 'comportamiento',
      createdAt: '2024-01-01'
    },
    {
      id: 2,
      name: 'Compradores Recientes',
      category: CATEGORIAS_SEGMENTACION.COMPRADORES,
      description: 'Usuarios que han realizado una compra en los últimos 90 días',
      membersCount: 450,
      segmentationType: 'comportamiento',
      createdAt: '2024-01-05'
    }
  ])
  
  const [showSegmentoModal, setShowSegmentoModal] = useState(false)
  const [showEditSegmentoModal, setShowEditSegmentoModal] = useState(false)
  const [selectedSegmento, setSelectedSegmento] = useState(null)
  const [segmentoFormData, setSegmentoFormData] = useState({
    name: '',
    category: '',
    segmentationType: 'comportamiento',
    description: ''
  })
  const [segmentoFormErrors, setSegmentoFormErrors] = useState({})
  const [showDeleteSegmentoModal, setShowDeleteSegmentoModal] = useState(false)
  const [segmentoAEliminar, setSegmentoAEliminar] = useState(null)
  
  // ========================================
  // FUNCIONES DE PLANTILLAS
  // ========================================
  
  const validarPlantillaLocal = () => {
    const errores = validarPlantilla(plantillaFormData)
    setPlantillaFormErrors(errores)
    return Object.keys(errores).length === 0
  }
  
  const handleGuardarPlantilla = () => {
    if (!validarPlantillaLocal()) return
    
    const nuevaPlantilla = {
      id: selectedPlantilla?.id || generarIdCampana(),
      name: plantillaFormData.name.trim(),
      type: plantillaFormData.type,
      description: plantillaFormData.description.trim(),
      subject: plantillaFormData.subject.trim(),
      content: plantillaFormData.content.trim(),
      createdAt: selectedPlantilla?.createdAt || new Date().toISOString().split('T')[0],
      usageCount: selectedPlantilla?.usageCount || 0
    }
    
    if (showEditPlantillaModal) {
      setPlantillas(plantillas.map(p => p.id === selectedPlantilla.id ? nuevaPlantilla : p))
    } else {
      setPlantillas([...plantillas, nuevaPlantilla])
    }
    
    // Limpiar y cerrar
    setShowPlantillaModal(false)
    setShowEditPlantillaModal(false)
    setSelectedPlantilla(null)
    setPlantillaFormErrors({})
    setPlantillaFormData({
      name: '',
      type: TIPOS_PLANTILLA.BIENVENIDA,
      description: '',
      subject: '',
      content: ''
    })
  }
  
  const handleCrearPlantilla = () => {
    setPlantillaFormData({
      name: '',
      type: TIPOS_PLANTILLA.BIENVENIDA,
      description: '',
      subject: '',
      content: ''
    })
    setPlantillaFormErrors({})
    setSelectedPlantilla(null)
    setShowPlantillaModal(true)
  }
  
  const handleEditarPlantilla = (plantilla) => {
    setPlantillaFormData({
      name: plantilla.name,
      type: plantilla.type,
      description: plantilla.description || '',
      subject: plantilla.subject || '',
      content: plantilla.content || ''
    })
    setPlantillaFormErrors({})
    setSelectedPlantilla(plantilla)
    setShowEditPlantillaModal(true)
  }
  
  const handleEliminarPlantilla = (id) => {
    const plantilla = plantillas.find(p => p.id === id)
    if (plantilla) {
      setPlantillaAEliminar(plantilla)
      setShowDeletePlantillaModal(true)
    }
  }
  
  const confirmarEliminarPlantilla = () => {
    if (plantillaAEliminar) {
      setPlantillas(plantillas.filter(p => p.id !== plantillaAEliminar.id))
      setShowDeletePlantillaModal(false)
      setPlantillaAEliminar(null)
    }
  }
  
  const handleDuplicarPlantilla = (plantilla) => {
    const nuevaPlantilla = {
      ...plantilla,
      id: generarIdCampana(),
      name: `${plantilla.name} (Copia)`,
      createdAt: new Date().toISOString().split('T')[0],
      usageCount: 0
    }
    setPlantillas([...plantillas, nuevaPlantilla])
  }
  
  // ========================================
  // FUNCIONES DE ENVÍOS
  // ========================================
  
  const validarEnvioLocal = () => {
    const errores = validarEnvio(envioFormData, envioFormData.status)
    setEnvioFormErrors(errores)
    return Object.keys(errores).length === 0
  }
  
  const handleGuardarEnvio = () => {
    if (!validarEnvioLocal()) return
    
    const nuevoEnvio = {
      id: selectedEnvio?.id || generarIdCampana(),
      subject: envioFormData.subject.trim(),
      templateId: envioFormData.templateId || null,
      segmentId: envioFormData.segmentId,
      content: envioFormData.content.trim(),
      status: envioFormData.status,
      scheduledDate: envioFormData.scheduledDate || null,
      recipientsCount: segmentos.find(s => s.id === parseInt(envioFormData.segmentId))?.membersCount || 0,
      sentDate: envioFormData.status === ESTADOS_EMAIL.ENVIADO ? new Date().toISOString().split('T')[0] : null,
      openRate: selectedEnvio?.openRate || 0,
      clickRate: selectedEnvio?.clickRate || 0,
      opens: selectedEnvio?.opens || 0,
      clicks: selectedEnvio?.clicks || 0
    }
    
    if (showEditEnvioModal) {
      setEnvios(envios.map(e => e.id === selectedEnvio.id ? nuevoEnvio : e))
    } else {
      setEnvios([...envios, nuevoEnvio])
    }
    
    // Limpiar y cerrar
    setShowEnvioModal(false)
    setShowEditEnvioModal(false)
    setSelectedEnvio(null)
    setEnvioFormErrors({})
    setEnvioFormData({
      subject: '',
      templateId: '',
      segmentId: '',
      content: '',
      status: ESTADOS_EMAIL.BORRADOR,
      scheduledDate: ''
    })
  }
  
  const handleCrearEnvio = () => {
    setEnvioFormData({
      subject: '',
      templateId: '',
      segmentId: '',
      content: '',
      status: ESTADOS_EMAIL.BORRADOR,
      scheduledDate: ''
    })
    setEnvioFormErrors({})
    setSelectedEnvio(null)
    setShowEnvioModal(true)
  }
  
  const handleEditarEnvio = (envio) => {
    setEnvioFormData({
      subject: envio.subject || '',
      templateId: envio.templateId?.toString() || '',
      segmentId: envio.segmentId?.toString() || '',
      content: envio.content || '',
      status: envio.status,
      scheduledDate: envio.scheduledDate || ''
    })
    setEnvioFormErrors({})
    setSelectedEnvio(envio)
    setShowEditEnvioModal(true)
  }
  
  const handleEliminarEnvio = (id) => {
    const envio = envios.find(e => e.id === id)
    if (envio) {
      setEnvioAEliminar(envio)
      setShowDeleteEnvioModal(true)
    }
  }
  
  const confirmarEliminarEnvio = () => {
    if (envioAEliminar) {
      setEnvios(envios.filter(e => e.id !== envioAEliminar.id))
      setShowDeleteEnvioModal(false)
      setEnvioAEliminar(null)
    }
  }
  
  const handlePausarReanudarEnvio = (envio) => {
    const nuevoEstado = envio.status === ESTADOS_EMAIL.PROGRAMADO
      ? ESTADOS_EMAIL.PAUSADO
      : ESTADOS_EMAIL.PROGRAMADO
    
    setEnvios(envios.map(e =>
      e.id === envio.id ? { ...e, status: nuevoEstado } : e
    ))
  }
  
  // ========================================
  // FUNCIONES DE SEGMENTACIÓN
  // ========================================
  
  const validarSegmentoLocal = () => {
    const errores = validarSegmento(segmentoFormData)
    setSegmentoFormErrors(errores)
    return Object.keys(errores).length === 0
  }
  
  const handleGuardarSegmento = () => {
    if (!validarSegmentoLocal()) return
    
    const nuevoSegmento = {
      id: selectedSegmento?.id || generarIdCampana(),
      name: segmentoFormData.name.trim(),
      category: segmentoFormData.category,
      segmentationType: segmentoFormData.segmentationType,
      description: segmentoFormData.description.trim(),
      membersCount: selectedSegmento?.membersCount || 0,
      createdAt: selectedSegmento?.createdAt || new Date().toISOString().split('T')[0]
    }
    
    if (showEditSegmentoModal) {
      setSegmentos(segmentos.map(s => s.id === selectedSegmento.id ? nuevoSegmento : s))
    } else {
      setSegmentos([...segmentos, nuevoSegmento])
    }
    
    // Limpiar y cerrar
    setShowSegmentoModal(false)
    setShowEditSegmentoModal(false)
    setSelectedSegmento(null)
    setSegmentoFormErrors({})
    setSegmentoFormData({
      name: '',
      category: '',
      segmentationType: 'comportamiento',
      description: ''
    })
  }
  
  const handleCrearSegmento = () => {
    setSegmentoFormData({
      name: '',
      category: '',
      segmentationType: 'comportamiento',
      description: ''
    })
    setSegmentoFormErrors({})
    setSelectedSegmento(null)
    setShowSegmentoModal(true)
  }
  
  const handleEditarSegmento = (segmento) => {
    setSegmentoFormData({
      name: segmento.name,
      category: segmento.category,
      segmentationType: segmento.segmentationType || 'comportamiento',
      description: segmento.description || ''
    })
    setSegmentoFormErrors({})
    setSelectedSegmento(segmento)
    setShowEditSegmentoModal(true)
  }
  
  const handleEliminarSegmento = (id) => {
    const segmento = segmentos.find(s => s.id === id)
    if (segmento) {
      setSegmentoAEliminar(segmento)
      setShowDeleteSegmentoModal(true)
    }
  }
  
  const confirmarEliminarSegmento = () => {
    if (segmentoAEliminar) {
      setSegmentos(segmentos.filter(s => s.id !== segmentoAEliminar.id))
      setShowDeleteSegmentoModal(false)
      setSegmentoAEliminar(null)
    }
  }
  
  // ========================================
  // HANDLERS DE INPUT
  // ========================================
  
  const handlePlantillaInputChange = (field, value) => {
    setPlantillaFormData(prev => ({ ...prev, [field]: value }))
    if (plantillaFormErrors[field]) {
      setPlantillaFormErrors(prev => ({ ...prev, [field]: '' }))
    }
  }
  
  const handleEnvioInputChange = (field, value) => {
    setEnvioFormData(prev => ({ ...prev, [field]: value }))
    if (envioFormErrors[field]) {
      setEnvioFormErrors(prev => ({ ...prev, [field]: '' }))
    }
  }
  
  const handleSegmentoInputChange = (field, value) => {
    setSegmentoFormData(prev => ({ ...prev, [field]: value }))
    if (segmentoFormErrors[field]) {
      setSegmentoFormErrors(prev => ({ ...prev, [field]: '' }))
    }
  }
  
  // ========================================
  // FUNCIÓN PARA ACTUALIZAR INDICADOR
  // ========================================
  
  const updateIndicatorPosition = () => {
    requestAnimationFrame(() => {
      const activeTabElement = tabRefs.current[activeTab]
      if (activeTabElement && tabsContainerRef.current) {
        const tabLeft = activeTabElement.offsetLeft
        const tabWidth = activeTabElement.offsetWidth
        const containerWidth = tabsContainerRef.current.offsetWidth
        
        const maxLeft = containerWidth - tabWidth
        const clampedLeft = Math.max(0, Math.min(tabLeft, maxLeft))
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
  
  useEffect(() => {
    const updateWithRetry = (attempts = 3) => {
      if (attempts > 0) {
        updateIndicatorPosition()
        setTimeout(() => {
          updateWithRetry(attempts - 1)
        }, 50)
      }
    }
    
    setTimeout(() => {
      updateWithRetry()
    }, 10)
    
    let resizeObserver = null
    if (window.ResizeObserver && tabsContainerRef.current) {
      resizeObserver = new ResizeObserver(() => {
        clearTimeout(resizeObserver.timeoutId)
        resizeObserver.timeoutId = setTimeout(() => {
          updateIndicatorPosition()
        }, 100)
      })
      
      resizeObserver.observe(tabsContainerRef.current)
      
      const activeTabElement = tabRefs.current[activeTab]
      if (activeTabElement) {
        resizeObserver.observe(activeTabElement)
      }
    }
    
    const handleResize = () => {
      setTimeout(() => {
        updateIndicatorPosition()
      }, 150)
    }
    
    window.addEventListener('resize', handleResize)
    
    return () => {
      if (resizeObserver) {
        if (resizeObserver.timeoutId) {
          clearTimeout(resizeObserver.timeoutId)
        }
        resizeObserver.disconnect()
      }
      window.removeEventListener('resize', handleResize)
    }
  }, [activeTab])
  
  // ========================================
  // RENDERIZADO DE CONTENIDO DE TABS
  // ========================================
  
  const renderTabContent = () => {
    switch (activeTab) {
      case 'plantillas':
        return (
          <ListaPlantillas
            plantillas={plantillas}
            onCrear={handleCrearPlantilla}
            onEditar={handleEditarPlantilla}
            onEliminar={handleEliminarPlantilla}
            onDuplicar={handleDuplicarPlantilla}
            onVer={(plantilla) => {
              setSelectedPlantilla(plantilla)
              handleEditarPlantilla(plantilla)
            }}
          />
        )
      case 'envios':
        return (
          <ListaEnvios
            envios={envios}
            onCrear={handleCrearEnvio}
            onEditar={handleEditarEnvio}
            onEliminar={handleEliminarEnvio}
            onVer={(envio) => {
              setSelectedEnvio(envio)
              handleEditarEnvio(envio)
            }}
            onPausarReanudar={handlePausarReanudarEnvio}
          />
        )
      case 'metricas':
        return (
          <VistaMetricasEmail envios={envios} />
        )
      case 'segmentacion':
        return (
          <GestionSegmentacion
            segmentos={segmentos}
            onCrear={handleCrearSegmento}
            onEditar={handleEditarSegmento}
            onEliminar={handleEliminarSegmento}
            onVer={(segmento) => {
              setSelectedSegmento(segmento)
              handleEditarSegmento(segmento)
            }}
          />
        )
      case 'pruebas_ab':
        return <PruebasAB />
      default:
        return null
    }
  }
  
  // ========================================
  // RENDER
  // ========================================
  
  return (
    <div className="pb-8">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-8 border border-white/20 animate-fadeInDown">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-purple-500/20 rounded-lg">
            <Mail className="text-purple-400" size={32} />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-white mb-2">Gestión de Emails</h3>
            <p className="text-white/70">
              Sistema completo de email marketing con plantillas, segmentación y envíos masivos.
            </p>
          </div>
        </div>
      </div>

      {/* Tabs internas */}
      <div className="mt-6">
        <div 
          ref={tabsContainerRef}
          className="flex space-x-1 bg-white/10 backdrop-blur-xl rounded-xl p-1 border border-white/20 relative overflow-hidden"
        >
          {/* Indicador deslizante */}
          <div
            className="absolute top-1 bottom-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg shadow-lg shadow-purple-500/50 z-0"
            style={{
              ...indicatorStyle,
              minWidth: '0px',
              maxWidth: '100%',
              willChange: 'left, width'
            }}
          />
          
          {TABS_EMAILS.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            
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
                  isActive
                    ? 'text-white scale-105'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Contenido de la tab activa */}
      <div className="mt-6 animate-fadeIn">
        {renderTabContent()}
      </div>

      {/* Modales de Plantillas */}
      <ModalPlantilla
        isOpen={showPlantillaModal}
        isEdit={false}
        formData={plantillaFormData}
        formErrors={plantillaFormErrors}
        onClose={() => {
          setShowPlantillaModal(false)
          setSelectedPlantilla(null)
        }}
        onSave={handleGuardarPlantilla}
        onInputChange={handlePlantillaInputChange}
      />
      
      <ModalPlantilla
        isOpen={showEditPlantillaModal}
        isEdit={true}
        formData={plantillaFormData}
        formErrors={plantillaFormErrors}
        onClose={() => {
          setShowEditPlantillaModal(false)
          setSelectedPlantilla(null)
        }}
        onSave={handleGuardarPlantilla}
        onInputChange={handlePlantillaInputChange}
      />
      
      <ModalConfirmarEliminacion
        isOpen={showDeletePlantillaModal}
        campana={plantillaAEliminar}
        onConfirmar={confirmarEliminarPlantilla}
        onCancelar={() => {
          setShowDeletePlantillaModal(false)
          setPlantillaAEliminar(null)
        }}
      />

      {/* Modales de Envíos */}
      <ModalEnvio
        isOpen={showEnvioModal}
        isEdit={false}
        formData={envioFormData}
        formErrors={envioFormErrors}
        plantillas={plantillas}
        segmentos={segmentos}
        onClose={() => {
          setShowEnvioModal(false)
          setSelectedEnvio(null)
        }}
        onSave={handleGuardarEnvio}
        onInputChange={handleEnvioInputChange}
      />
      
      <ModalEnvio
        isOpen={showEditEnvioModal}
        isEdit={true}
        formData={envioFormData}
        formErrors={envioFormErrors}
        plantillas={plantillas}
        segmentos={segmentos}
        onClose={() => {
          setShowEditEnvioModal(false)
          setSelectedEnvio(null)
        }}
        onSave={handleGuardarEnvio}
        onInputChange={handleEnvioInputChange}
      />
      
      <ModalConfirmarEliminacion
        isOpen={showDeleteEnvioModal}
        campana={envioAEliminar}
        onConfirmar={confirmarEliminarEnvio}
        onCancelar={() => {
          setShowDeleteEnvioModal(false)
          setEnvioAEliminar(null)
        }}
      />

      {/* Modales de Segmentación */}
      <ModalSegmento
        isOpen={showSegmentoModal}
        isEdit={false}
        formData={segmentoFormData}
        formErrors={segmentoFormErrors}
        onClose={() => {
          setShowSegmentoModal(false)
          setSelectedSegmento(null)
        }}
        onSave={handleGuardarSegmento}
        onInputChange={handleSegmentoInputChange}
      />
      
      <ModalSegmento
        isOpen={showEditSegmentoModal}
        isEdit={true}
        formData={segmentoFormData}
        formErrors={segmentoFormErrors}
        onClose={() => {
          setShowEditSegmentoModal(false)
          setSelectedSegmento(null)
        }}
        onSave={handleGuardarSegmento}
        onInputChange={handleSegmentoInputChange}
      />
      
      <ModalConfirmarEliminacion
        isOpen={showDeleteSegmentoModal}
        campana={segmentoAEliminar}
        onConfirmar={confirmarEliminarSegmento}
        onCancelar={() => {
          setShowDeleteSegmentoModal(false)
          setSegmentoAEliminar(null)
        }}
      />
    </div>
  )
}

export default EmailsMarketing
