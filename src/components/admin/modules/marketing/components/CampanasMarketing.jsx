// ========================================
// COMPONENTE - Campañas de Marketing
// ========================================

import React, { useState, useMemo } from 'react'
import { Plus, Target } from 'lucide-react'
import {
  ESTADOS_CAMPANA,
  TIPOS_CAMPANA
} from '../utils'
import {
  filtrarCampanas,
  ordenarCampanas,
  generarIdCampana,
  validarFormularioCampana
} from '../utils'
import {
  FiltrosCampanas,
  CardCampana,
  ModalCrearEditarCampana,
  ModalVistaCampana,
  ModalConfirmarEliminacion
} from '../subcomponents'

const CampanasMarketing = () => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  const [searchTerm, setSearchTerm] = useState('')
  const [filterTipo, setFilterTipo] = useState('all')
  const [filterEstado, setFilterEstado] = useState('all')
  const [filterFechaDesde, setFilterFechaDesde] = useState('')
  const [filterFechaHasta, setFilterFechaHasta] = useState('')
  const [sortBy, setSortBy] = useState('fecha_inicio')
  const [sortOrder, setSortOrder] = useState('desc')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState(false)
  const [selectedCampana, setSelectedCampana] = useState(null)
  
  // Estado para modal de confirmación de eliminación
  const [showDeleteConfirmModal, setShowDeleteConfirmModal] = useState(false)
  const [campanaAEliminar, setCampanaAEliminar] = useState(null)
  
  // Estado para errores de validación
  const [formErrors, setFormErrors] = useState({})
  
  // Datos de formulario para crear/editar
  const [formData, setFormData] = useState({
    name: '',
    type: TIPOS_CAMPANA.EMAIL,
    status: ESTADOS_CAMPANA.PROGRAMADA,
    description: '',
    startDate: '',
    endDate: '',
    budget: '',
    recipients: '',
    targetAudience: ''
  })
  
  // ========================================
  // DATOS ESTÁTICOS - Campañas de ejemplo
  // ========================================
  
  const [campanas, setCampanas] = useState([
    {
      id: 1,
      name: 'Promoción de Verano',
      type: TIPOS_CAMPANA.EMAIL,
      status: ESTADOS_CAMPANA.ACTIVA,
      description: 'Campaña de promoción de cursos de verano con descuentos especiales',
      recipients: 5000,
      openRate: 25.5,
      clickRate: 8.2,
      conversions: 125,
      budget: 50000,
      spent: 35000,
      startDate: '2024-01-15',
      endDate: '2024-02-15',
      targetAudience: 'Estudiantes activos',
      roi: 45.2,
      createdAt: '2024-01-10'
    },
    {
      id: 2,
      name: 'Nuevos Cursos',
      type: TIPOS_CAMPANA.SOCIAL,
      status: ESTADOS_CAMPANA.COMPLETADA,
      description: 'Anuncio de nuevos cursos en redes sociales',
      recipients: 12000,
      openRate: 18.3,
      clickRate: 5.7,
      conversions: 89,
      budget: 80000,
      spent: 78000,
      startDate: '2024-01-01',
      endDate: '2024-01-31',
      targetAudience: 'Público general',
      roi: 12.5,
      createdAt: '2023-12-20'
    },
    {
      id: 3,
      name: 'Retargeting Abandono',
      type: TIPOS_CAMPANA.RETARGETING,
      status: ESTADOS_CAMPANA.PAUSADA,
      description: 'Campaña de retargeting para usuarios que abandonaron el carrito',
      recipients: 2500,
      openRate: 32.1,
      clickRate: 12.4,
      conversions: 45,
      budget: 30000,
      spent: 15000,
      startDate: '2024-02-01',
      endDate: '2024-02-29',
      targetAudience: 'Usuarios con carrito abandonado',
      roi: 28.7,
      createdAt: '2024-01-25'
    }
  ])
  
  // ========================================
  // FUNCIONES DE FILTRADO Y ORDENAMIENTO
  // ========================================
  
  const campanasFiltradas = useMemo(() => {
    let filtradas = filtrarCampanas(campanas, {
      estado: filterEstado,
      tipo: filterTipo,
      searchTerm,
      fechaDesde: filterFechaDesde,
      fechaHasta: filterFechaHasta
    })
    
    filtradas = ordenarCampanas(filtradas, sortBy, sortOrder)
    
    return filtradas
  }, [campanas, filterEstado, filterTipo, searchTerm, filterFechaDesde, filterFechaHasta, sortBy, sortOrder])
  
  // ========================================
  // FUNCIONES DE GESTIÓN
  // ========================================
  
  const handleCrearCampana = () => {
    setFormData({
      name: '',
      type: TIPOS_CAMPANA.EMAIL,
      status: ESTADOS_CAMPANA.PROGRAMADA,
      description: '',
      startDate: '',
      endDate: '',
      budget: '',
      recipients: '',
      targetAudience: ''
    })
    setFormErrors({})
    setSelectedCampana(null)
    setShowCreateModal(true)
  }
  
  const handleEditarCampana = (campana) => {
    setFormData({
      name: campana.name,
      type: campana.type,
      status: campana.status,
      description: campana.description || '',
      startDate: campana.startDate,
      endDate: campana.endDate,
      budget: campana.budget?.toString() || '',
      recipients: campana.recipients?.toString() || '',
      targetAudience: campana.targetAudience || ''
    })
    setFormErrors({})
    setSelectedCampana(campana)
    setShowEditModal(true)
  }
  
  // ========================================
  // VALIDACIÓN DEL FORMULARIO
  // ========================================
  
  const validarFormulario = () => {
    const errores = validarFormularioCampana(formData)
    setFormErrors(errores)
    return Object.keys(errores).length === 0
  }
  
  const handleGuardarCampana = () => {
    // Validar formulario
    if (!validarFormulario()) {
      return
    }
    
    const nuevaCampana = {
      id: selectedCampana?.id || generarIdCampana(),
      name: formData.name.trim(),
      type: formData.type,
      status: formData.status,
      description: formData.description.trim(),
      startDate: formData.startDate,
      endDate: formData.endDate,
      budget: parseFloat(formData.budget) || 0,
      recipients: parseInt(formData.recipients) || 0,
      targetAudience: formData.targetAudience.trim(),
      openRate: selectedCampana?.openRate || 0,
      clickRate: selectedCampana?.clickRate || 0,
      conversions: selectedCampana?.conversions || 0,
      spent: selectedCampana?.spent || 0,
      roi: selectedCampana?.roi || 0,
      createdAt: selectedCampana?.createdAt || new Date().toISOString().split('T')[0]
    }
    
    if (showEditModal) {
      setCampanas(campanas.map(c => c.id === selectedCampana.id ? nuevaCampana : c))
    } else {
      setCampanas([...campanas, nuevaCampana])
    }
    
    // Limpiar formulario y cerrar modales
    setShowCreateModal(false)
    setShowEditModal(false)
    setSelectedCampana(null)
    setFormErrors({})
    setFormData({
      name: '',
      type: TIPOS_CAMPANA.EMAIL,
      status: ESTADOS_CAMPANA.PROGRAMADA,
      description: '',
      startDate: '',
      endDate: '',
      budget: '',
      recipients: '',
      targetAudience: ''
    })
  }
  
  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
    
    // Limpiar error del campo cuando el usuario empiece a escribir
    if (formErrors[field]) {
      setFormErrors(prev => ({
        ...prev,
        [field]: ''
      }))
    }
  }
  
  const handleEliminarCampana = (id) => {
    const campana = campanas.find(c => c.id === id)
    if (campana) {
      setCampanaAEliminar(campana)
      setShowDeleteConfirmModal(true)
    }
  }
  
  const confirmarEliminacion = () => {
    if (campanaAEliminar) {
      setCampanas(campanas.filter(c => c.id !== campanaAEliminar.id))
      setShowDeleteConfirmModal(false)
      setCampanaAEliminar(null)
    }
  }
  
  const cancelarEliminacion = () => {
    setShowDeleteConfirmModal(false)
    setCampanaAEliminar(null)
  }
  
  const handleDuplicarCampana = (campana) => {
    const nuevaCampana = {
      ...campana,
      id: generarIdCampana(),
      name: `${campana.name} (Copia)`,
      status: ESTADOS_CAMPANA.PROGRAMADA,
      createdAt: new Date().toISOString().split('T')[0]
    }
    setCampanas([...campanas, nuevaCampana])
  }
  
  const handlePausarReanudarCampana = (campana) => {
    const nuevoEstado = campana.status === ESTADOS_CAMPANA.ACTIVA
      ? ESTADOS_CAMPANA.PAUSADA
      : ESTADOS_CAMPANA.ACTIVA
    
    setCampanas(campanas.map(c =>
      c.id === campana.id ? { ...c, status: nuevoEstado } : c
    ))
  }
  
  // ========================================
  // RENDER
  // ========================================
  
  return (
    <div className="pb-8">
      {/* Header con acciones */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 animate-fadeInDown">
        <div>
          <h3 className="text-2xl font-bold text-white mb-2">Campañas de Marketing</h3>
          <p className="text-white/70 text-sm">
            Gestiona y monitorea todas tus campañas de marketing
          </p>
        </div>
        <button
          onClick={handleCrearCampana}
          className="btn-primary flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
        >
          <Plus size={18} />
          Nueva Campaña
        </button>
      </div>
      
      {/* Filtros y búsqueda */}
      <FiltrosCampanas
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filterTipo={filterTipo}
        setFilterTipo={setFilterTipo}
        filterEstado={filterEstado}
        setFilterEstado={setFilterEstado}
        filterFechaDesde={filterFechaDesde}
        setFilterFechaDesde={setFilterFechaDesde}
        filterFechaHasta={filterFechaHasta}
        setFilterFechaHasta={setFilterFechaHasta}
        sortBy={sortBy}
        setSortBy={setSortBy}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />
      
      {/* Lista de campañas */}
      <div className="grid gap-6 mt-6">
        {campanasFiltradas.length === 0 ? (
          <div className="bg-white/10 backdrop-blur-xl rounded-xl p-12 border border-white/20 text-center animate-fadeIn">
            <Target className="mx-auto mb-4 text-white/50" size={48} />
            <p className="text-white/70 text-lg">No se encontraron campañas</p>
            <p className="text-white/50 text-sm mt-2">
              {searchTerm || filterTipo !== 'all' || filterEstado !== 'all' || filterFechaDesde || filterFechaHasta
                ? 'Intenta ajustar los filtros de búsqueda'
                : 'Crea tu primera campaña para comenzar'}
            </p>
          </div>
        ) : (
          campanasFiltradas.map((campana, index) => (
            <CardCampana
              key={campana.id}
              campana={campana}
              index={index}
              onVer={() => {
                setSelectedCampana(campana)
                setShowViewModal(true)
              }}
              onEditar={() => handleEditarCampana(campana)}
              onEliminar={() => handleEliminarCampana(campana.id)}
              onDuplicar={() => handleDuplicarCampana(campana)}
              onPausarReanudar={() => handlePausarReanudarCampana(campana)}
            />
          ))
        )}
      </div>
      
      {/* Modal de Crear/Editar Campaña */}
      <ModalCrearEditarCampana
        isOpen={showCreateModal || showEditModal}
        isEdit={showEditModal}
        formData={formData}
        formErrors={formErrors}
        onClose={() => {
          setShowCreateModal(false)
          setShowEditModal(false)
          setSelectedCampana(null)
        }}
        onSave={handleGuardarCampana}
        onInputChange={handleInputChange}
      />
      
      {/* Modal de Vista Detallada */}
      <ModalVistaCampana
        isOpen={showViewModal}
        campana={selectedCampana}
        onClose={() => {
          setShowViewModal(false)
          setSelectedCampana(null)
        }}
        onEditar={handleEditarCampana}
      />
      
      {/* Modal de Confirmación de Eliminación */}
      <ModalConfirmarEliminacion
        isOpen={showDeleteConfirmModal}
        campana={campanaAEliminar}
        onConfirmar={confirmarEliminacion}
        onCancelar={cancelarEliminacion}
      />
    </div>
  )
}

export default CampanasMarketing
