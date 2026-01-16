// ========================================
// IMPORTS - Importaciones de dependencias
// ========================================

// Importa React y el hook useState para manejo de estado del componente
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useNotificaciones } from '@/components/common/SistemaNotificaciones'

// Importa iconos de la librería Lucide React para la interfaz de usuario
import {
  Upload,       // Icono de subida para carga de materiales
  Package,      // Icono de paquete para módulos
  Plus,         // Icono de más para agregar elementos
  Folder,       // Icono de carpeta para organización
  File,         // Icono de archivo genérico
  Clock,        // Icono de reloj para duración
  Eye,          // Icono de ojo para vista previa
  X,            // Icono de X para cerrar
  ArrowLeft     // Icono de flecha izquierda para retroceso
} from 'lucide-react'

// Importa componentes compartidos
import FondoGradiente from '@/components/common/FondoGradiente'

// Importa subcomponentes
import { ModuloItem, ModalSubida } from './subcomponents'

// Importa utilidades
import { getTypeText } from './utils'

// ========================================
// COMPONENTE - MaterialesCurso
// ========================================

// Define el componente funcional MaterialesCurso que gestiona el contenido y materiales de un curso
// Recibe props: courseId (identificador del curso para cargar sus materiales), course (objeto del curso opcional)
const MaterialesCurso = ({ courseId, course }) => {
  // Hook de navegación para retroceso
  const navigate = useNavigate()
  
  // Sistema de notificaciones
  const { mostrarExito, mostrarError, mostrarInfo, mostrarAdvertencia } = useNotificaciones()
  
  // Si se proporciona course, usar su ID, de lo contrario usar courseId
  const effectiveCourseId = course?.id || courseId
  
  // ========================================
  // ESTADO DEL COMPONENTE - Hooks de React
  // ========================================
  
  // Estado que contiene la estructura completa de módulos y lecciones del curso
  // Cada módulo contiene lecciones con diferentes tipos de contenido (video, PDF, etc.)
  const [modules, setModules] = useState([
    {
      id: 1,
      title: 'Introducción al Curso',
      description: 'Conceptos básicos y presentación del curso',
      order: 1,
      isPublished: true,
      duration: '2h 30m',
      lessons: [
        {
          id: 1,
          title: 'Bienvenida al Curso',
          type: 'video',
          duration: '5:30',
          status: 'published',
          file: 'welcome-video.mp4',
          isPreview: true,
          views: 1200,
          completion: 95
        },
        {
          id: 2,
          title: 'Programa del Curso',
          type: 'pdf',
          duration: '2 min',
          status: 'published',
          file: 'course-program.pdf',
          isPreview: false,
          views: 890,
          completion: 78
        },
        {
          id: 3,
          title: 'Configuración del Entorno',
          type: 'video',
          duration: '12:45',
          status: 'published',
          file: 'setup-environment.mp4',
          isPreview: false,
          views: 1100,
          completion: 82
        }
      ]
    },
    {
      id: 2,
      title: 'Fundamentos de React',
      description: 'Aprende los conceptos fundamentales de React',
      order: 2,
      isPublished: true,
      duration: '8h 15m',
      lessons: [
        {
          id: 4,
          title: '¿Qué es React?',
          type: 'video',
          duration: '15:20',
          status: 'published',
          file: 'what-is-react.mp4',
          isPreview: true,
          views: 1050,
          completion: 88
        },
        {
          id: 5,
          title: 'Componentes y JSX',
          type: 'video',
          duration: '22:10',
          status: 'published',
          file: 'components-jsx.mp4',
          isPreview: false,
          views: 920,
          completion: 75
        },
        {
          id: 6,
          title: 'Quiz: Conceptos Básicos',
          type: 'quiz',
          duration: '10 min',
          status: 'published',
          file: 'basics-quiz.json',
          isPreview: false,
          views: 800,
          completion: 70
        },
        {
          id: 7,
          title: 'Ejercicio Práctico',
          type: 'exercise',
          duration: '30 min',
          status: 'draft',
          file: 'practice-exercise.md',
          isPreview: false,
          views: 0,
          completion: 0
        }
      ]
    },
    {
      id: 3,
      title: 'Hooks y Estado',
      description: 'Domina los hooks de React para manejar el estado',
      order: 3,
      isPublished: false,
      duration: '6h 45m',
      lessons: [
        {
          id: 8,
          title: 'useState Hook',
          type: 'video',
          duration: '18:30',
          status: 'draft',
          file: 'useState-hook.mp4',
          isPreview: false,
          views: 0,
          completion: 0
        }
      ]
    }
  ])
  
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [uploadType, setUploadType] = useState('video')
  const [selectedModule, setSelectedModule] = useState(null)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  
  // ========================================
  // FUNCIONES AUXILIARES - Lógica de negocio
  // ========================================
  
  const handleFileUpload = (file, type, moduleId) => {
    if (!moduleId) {
      mostrarError('Por favor selecciona un módulo primero')
      return
    }
    
    setIsUploading(true)
    setUploadProgress(0)
    mostrarInfo('Iniciando subida de archivo...', 'Subida de archivo')
    
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsUploading(false)
          
          // Crear nueva lección
          const newLesson = {
            id: Date.now(),
            title: file.name.replace(/\.[^/.]+$/, ''),
            type: type,
            duration: '0:00',
            status: 'draft',
            file: file.name,
            isPreview: false,
            views: 0,
            completion: 0
          }
          
          // Agregar lección al módulo
          setModules(prev => prev.map(m => 
            m.id === parseInt(moduleId)
              ? { ...m, lessons: [...m.lessons, newLesson] }
              : m
          ))
          
          setShowUploadModal(false)
          setSelectedModule(null)
          mostrarExito(`Archivo "${file.name}" subido exitosamente`)
          return 100
        }
        return prev + 10
      })
    }, 200)
  }
  
  const addLesson = (moduleId, lesson) => {
    setModules(prev => prev.map(module => 
      module.id === moduleId 
        ? { ...module, lessons: [...module.lessons, lesson] }
        : module
    ))
  }
  
  const removeLesson = (moduleId, lessonId) => {
    setModules(prev => prev.map(module => 
      module.id === moduleId 
        ? { ...module, lessons: module.lessons.filter(lesson => lesson.id !== lessonId) }
        : module
    ))
  }
  
  const toggleModulePublish = (moduleId) => {
    setModules(prev => prev.map(module => 
      module.id === moduleId 
        ? { ...module, isPublished: !module.isPublished }
        : module
    ))
  }
  
  const toggleLessonPreview = (moduleId, lessonId) => {
    setModules(prev => prev.map(module => 
      module.id === moduleId 
        ? { 
            ...module, 
            lessons: module.lessons.map(lesson => 
              lesson.id === lessonId 
                ? { ...lesson, isPreview: !lesson.isPreview }
                : lesson
            )
          }
        : module
    ))
  }
  
  // ========================================
  // FUNCIONES DE DRAG AND DROP
  // ========================================
  
  // Reordenar módulos
  const handleModuleDragStart = (e, moduleId) => {
    setDraggedModule(moduleId)
    setIsDragging(true)
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/html', e.target.outerHTML)
    e.target.style.opacity = '0.5'
  }
  
  const handleModuleDragEnd = (e) => {
    e.target.style.opacity = '1'
    setDraggedModule(null)
    setDragOverModule(null)
    setIsDragging(false)
  }
  
  const handleModuleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }
  
  const handleModuleDrop = (e, targetModuleId) => {
    e.preventDefault()
    if (!draggedModule || draggedModule === targetModuleId) return
    
    const draggedIndex = modules.findIndex(m => m.id === draggedModule)
    const targetIndex = modules.findIndex(m => m.id === targetModuleId)
    
    if (draggedIndex === -1 || targetIndex === -1) return
    
    const newModules = [...modules]
    const [removed] = newModules.splice(draggedIndex, 1)
    newModules.splice(targetIndex, 0, removed)
    
    // Actualizar el orden
    const reorderedModules = newModules.map((module, index) => ({
      ...module,
      order: index + 1
    }))
    
    setModules(reorderedModules)
    setDraggedModule(null)
    setDragOverModule(null)
    setIsDragging(false)
    mostrarExito('Módulo reorganizado exitosamente')
  }
  
  // Reordenar lecciones dentro de un módulo
  const handleLessonDragStart = (e, lessonId, moduleId) => {
    setDraggedLesson(lessonId)
    setDraggedLessonModuleId(moduleId)
    setIsDragging(true)
    e.dataTransfer.effectAllowed = 'move'
    e.target.style.opacity = '0.5'
  }
  
  const handleLessonDragEnd = (e) => {
    e.target.style.opacity = '1'
    setDraggedLesson(null)
    setDraggedLessonModuleId(null)
    setDragOverLessonIndex(null)
    setDragOverLessonModuleId(null)
    setIsDragging(false)
  }
  
  const handleLessonDragOver = (e, lessonIndex, moduleId) => {
    e.preventDefault()
    // Solo mostrar indicador si la lección arrastrada pertenece al mismo módulo
    if (draggedLesson && draggedLessonModuleId === moduleId) {
      e.dataTransfer.dropEffect = 'move'
      setDragOverLessonIndex(lessonIndex)
      setDragOverLessonModuleId(moduleId)
    } else {
      e.dataTransfer.dropEffect = 'none'
      setDragOverLessonIndex(null)
      setDragOverLessonModuleId(null)
    }
  }
  
  const handleLessonDrop = (e, targetModuleId, targetLessonIndex) => {
    e.preventDefault()
    if (!draggedLesson || !draggedLessonModuleId) return
    
    // Solo permitir mover lecciones dentro del mismo módulo
    if (draggedLessonModuleId !== targetModuleId) {
      setDraggedLesson(null)
      setDraggedLessonModuleId(null)
      setDragOverLessonIndex(null)
      setDragOverLessonModuleId(null)
      setIsDragging(false)
      mostrarAdvertencia('Las lecciones solo se pueden mover dentro de su propio módulo')
      return
    }
    
    const sourceModule = modules.find(m => m.id === draggedLessonModuleId)
    if (!sourceModule) return
    
    const draggedLessonObj = sourceModule.lessons.find(l => l.id === draggedLesson)
    if (!draggedLessonObj) return
    
    const sourceLessonIndex = sourceModule.lessons.findIndex(l => l.id === draggedLesson)
    
    // Si se está soltando en la misma posición, no hacer nada
    if (sourceLessonIndex === targetLessonIndex) {
      setDraggedLesson(null)
      setDraggedLessonModuleId(null)
      setDragOverLessonIndex(null)
      setDragOverLessonModuleId(null)
      setIsDragging(false)
      return
    }
    
    // Reordenar lecciones dentro del mismo módulo
    const newModules = modules.map(module => {
      if (module.id === targetModuleId) {
        const newLessons = [...module.lessons]
        // Remover la lección de su posición actual
        newLessons.splice(sourceLessonIndex, 1)
        // Insertar en la nueva posición
        newLessons.splice(targetLessonIndex, 0, draggedLessonObj)
        return {
          ...module,
          lessons: newLessons
        }
      }
      return module
    })
    
    setModules(newModules)
    setDraggedLesson(null)
    setDraggedLessonModuleId(null)
    setDragOverLessonIndex(null)
    setDragOverLessonModuleId(null)
    setIsDragging(false)
    mostrarExito('Lección reorganizada exitosamente')
  }
  
  // Zona de drop para lecciones (solo visual, no permite mover entre módulos)
  const handleModuleDropZoneDragOver = (e, moduleId) => {
    e.preventDefault()
    // Solo mostrar indicador visual si la lección pertenece a este módulo
    if (draggedLesson && draggedLessonModuleId === moduleId) {
      e.dataTransfer.dropEffect = 'move'
    } else if (draggedLesson && draggedLessonModuleId !== moduleId) {
      // Si intenta mover a otro módulo, mostrar que no está permitido
      e.dataTransfer.dropEffect = 'none'
    }
  }
  
  const handleModuleDropZoneDrop = (e, moduleId) => {
    e.preventDefault()
    // No permitir mover lecciones entre módulos
    if (draggedLesson && draggedLessonModuleId !== moduleId) {
      setDraggedLesson(null)
      setDraggedLessonModuleId(null)
      setDragOverModule(null)
      setDragOverLessonIndex(null)
      setDragOverLessonModuleId(null)
      setIsDragging(false)
      mostrarAdvertencia('Las lecciones solo se pueden mover dentro de su propio módulo')
      return
    }
    setDragOverModule(null)
  }
  
  const handleModuleDropZoneDragLeave = () => {
    setDragOverModule(null)
  }
  
  // Estados para modales
  const [showDeleteLessonModal, setShowDeleteLessonModal] = useState(false)
  const [lessonToDelete, setLessonToDelete] = useState(null)
  const [showLessonModal, setShowLessonModal] = useState(false)
  const [selectedLesson, setSelectedLesson] = useState(null)
  const [showModuleModal, setShowModuleModal] = useState(false)
  const [selectedModuleForEdit, setSelectedModuleForEdit] = useState(null)
  
  // Estados para drag and drop
  const [draggedModule, setDraggedModule] = useState(null)
  const [draggedLesson, setDraggedLesson] = useState(null)
  const [draggedLessonModuleId, setDraggedLessonModuleId] = useState(null)
  const [dragOverModule, setDragOverModule] = useState(null)
  const [dragOverLessonIndex, setDragOverLessonIndex] = useState(null)
  const [dragOverLessonModuleId, setDragOverLessonModuleId] = useState(null)
  const [isDragging, setIsDragging] = useState(false)
  
  // Función para reproducir/previsualizar una lección
  const handlePlayLesson = (moduleId, lessonId) => {
    const module = modules.find(m => m.id === moduleId)
    const lesson = module?.lessons.find(l => l.id === lessonId)
    if (lesson) {
      setSelectedLesson(lesson)
      setShowLessonModal(true)
      mostrarInfo(`Reproduciendo: ${lesson.title}`, 'Reproductor de contenido')
    }
  }
  
  // Función para editar una lección
  const handleEditLesson = (moduleId, lessonId) => {
    const module = modules.find(m => m.id === moduleId)
    const lesson = module?.lessons.find(l => l.id === lessonId)
    if (lesson) {
      setSelectedLesson(lesson)
      setShowLessonModal(true)
      mostrarInfo(`Editando: ${lesson.title}`, 'Editor de lección')
    }
  }
  
  // Función para duplicar una lección
  const handleDuplicateLesson = (moduleId, lessonId) => {
    const module = modules.find(m => m.id === moduleId)
    const lesson = module?.lessons.find(l => l.id === lessonId)
    if (lesson) {
      const newLesson = {
        ...lesson,
        id: Date.now(),
        title: `${lesson.title} (Copia)`,
        views: 0,
        completion: 0
      }
      setModules(prev => prev.map(m => 
        m.id === moduleId 
          ? { ...m, lessons: [...m.lessons, newLesson] }
          : m
      ))
      mostrarExito(`Lección "${lesson.title}" duplicada exitosamente`)
    }
  }
  
  // Función para eliminar una lección
  const handleDeleteLesson = (moduleId, lessonId) => {
    const module = modules.find(m => m.id === moduleId)
    const lesson = module?.lessons.find(l => l.id === lessonId)
    if (lesson) {
      setLessonToDelete({ moduleId, lessonId, lesson })
      setShowDeleteLessonModal(true)
    }
  }
  
  const confirmDeleteLesson = () => {
    if (lessonToDelete) {
      removeLesson(lessonToDelete.moduleId, lessonToDelete.lessonId)
      mostrarExito(`Lección "${lessonToDelete.lesson.title}" eliminada exitosamente`)
      setShowDeleteLessonModal(false)
      setLessonToDelete(null)
    }
  }
  
  // Función para editar un módulo
  const handleEditModule = (moduleId) => {
    const module = modules.find(m => m.id === moduleId)
    if (module) {
      setSelectedModuleForEdit(module)
      setShowModuleModal(true)
      mostrarInfo(`Editando módulo: ${module.title}`, 'Editor de módulo')
    }
  }
  
  // Función para duplicar un módulo
  const handleDuplicateModule = (moduleId) => {
    const module = modules.find(m => m.id === moduleId)
    if (module) {
      const newModule = {
        ...module,
        id: Date.now(),
        title: `${module.title} (Copia)`,
        lessons: module.lessons.map(lesson => ({
          ...lesson,
          id: Date.now() + Math.random(),
          views: 0,
          completion: 0
        }))
      }
      setModules(prev => [...prev, newModule])
      mostrarExito(`Módulo "${module.title}" duplicado exitosamente`)
    }
  }
  
  // Función para eliminar un módulo
  const handleDeleteModule = (moduleId) => {
    const module = modules.find(m => m.id === moduleId)
    if (module && window.confirm(`¿Estás seguro de que deseas eliminar el módulo "${module.title}" y todas sus lecciones?`)) {
      setModules(prev => prev.filter(m => m.id !== moduleId))
      mostrarExito(`Módulo "${module.title}" eliminado exitosamente`)
    }
  }
  
  // Función para agregar nuevo módulo
  const handleAddModule = () => {
    const newModule = {
      id: Date.now(),
      title: 'Nuevo Módulo',
      description: 'Descripción del módulo',
      order: modules.length + 1,
      isPublished: false,
      duration: '0h 0m',
      lessons: []
    }
    setModules(prev => [...prev, newModule])
    setSelectedModuleForEdit(newModule)
    setShowModuleModal(true)
    mostrarInfo('Nuevo módulo creado', 'Editor de módulo')
  }
  
  // Función para agregar nueva lección
  const handleAddLesson = (moduleId) => {
    setSelectedModule(moduleId)
    setShowUploadModal(true)
    mostrarInfo('Selecciona el archivo para la nueva lección', 'Agregar lección')
  }
  
  // Función para guardar módulo editado
  const handleSaveModule = (moduleData) => {
    setModules(prev => prev.map(m => 
      m.id === moduleData.id ? { ...m, ...moduleData } : m
    ))
    mostrarExito(`Módulo "${moduleData.title}" guardado exitosamente`)
    setShowModuleModal(false)
    setSelectedModuleForEdit(null)
  }
  
  // Función para guardar lección editada
  const handleSaveLesson = (lessonData) => {
    if (selectedLesson) {
      const module = modules.find(m => m.lessons.some(l => l.id === selectedLesson.id))
      if (module) {
        setModules(prev => prev.map(m => 
          m.id === module.id
            ? {
                ...m,
                lessons: m.lessons.map(l => 
                  l.id === selectedLesson.id ? { ...l, ...lessonData } : l
                )
              }
            : m
        ))
        mostrarExito(`Lección "${lessonData.title || selectedLesson.title}" guardada exitosamente`)
        setShowLessonModal(false)
        setSelectedLesson(null)
      }
    }
  }
  
  // ========================================
  // COMPONENTES INTERNOS - Subcomponentes
  // ========================================
  // Los subcomponentes ahora están en ./subcomponents/
  
  // ========================================
  // RENDERIZADO - Estructura JSX del componente
  // ========================================
  
  // Si se usa desde VistaCursoMateriales, ocultar el header y el botón de retroceso
  const isEmbedded = !!course
  
  return (
    <FondoGradiente className={isEmbedded ? "" : "p-6"}>
      <div className={`relative z-10 space-y-6 ${isEmbedded ? "" : "animate-fadeIn"}`}>
      {/* Encabezado con botones de acción - Solo mostrar si no está embebido */}
      {!isEmbedded && (
        <div className="flex justify-between items-center animate-fadeInDown">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 text-gray-600 dark:text-white/60 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/20 rounded-lg transition-all duration-200 flex-shrink-0"
              title="Volver"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white drop-shadow-lg">Materiales del Curso</h2>
              <p className="text-gray-600 dark:text-white/80 drop-shadow-md">Organiza el contenido en módulos y lecciones</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleAddModule}
              className="px-4 py-2 bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-700 dark:text-white rounded-lg transition-all duration-300 border border-gray-200/60 dark:border-white/20 flex items-center gap-2 hover-lift"
            >
              <Package size={18} />
              Nuevo Módulo
            </button>
            <button
              onClick={() => setShowUploadModal(true)}
              className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 backdrop-blur-sm border border-gray-200/60 dark:border-white/20 flex items-center gap-2 hover-lift"
            >
              <Upload size={16} />
              Subir Contenido
            </button>
          </div>
        </div>
      )}
      
      {/* Botones de acción - Siempre mostrar */}
      {isEmbedded && (
        <div className="flex gap-3 mb-4">
          <button
            onClick={handleAddModule}
            className="px-4 py-2 bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-700 dark:text-white rounded-lg transition-all duration-300 border border-gray-200/60 dark:border-white/20 flex items-center gap-2 hover-lift"
          >
            <Package size={18} />
            Nuevo Módulo
          </button>
          <button
            onClick={() => setShowUploadModal(true)}
            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 backdrop-blur-sm border border-gray-200/60 dark:border-white/20 flex items-center gap-2 hover-lift"
          >
            <Upload size={16} />
            Subir Contenido
          </button>
        </div>
      )}
      
      {/* Estadísticas rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-lg p-4 border border-gray-200/60 dark:border-white/20 shadow-lg">
          <div className="flex items-center gap-3">
              <Folder size={20} className="text-blue-600 dark:text-blue-400" />
            <div>
                <p className="text-sm text-blue-600 dark:text-blue-400">Módulos</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{modules.length}</p>
            </div>
          </div>
        </div>
        
          <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-lg p-4 border border-gray-200/60 dark:border-white/20 shadow-lg">
          <div className="flex items-center gap-3">
              <File size={20} className="text-green-600 dark:text-green-400" />
            <div>
                <p className="text-sm text-green-600 dark:text-green-400">Lecciones</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {modules.reduce((sum, module) => sum + module.lessons.length, 0)}
              </p>
            </div>
          </div>
        </div>
        
          <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-lg p-4 border border-gray-200/60 dark:border-white/20 shadow-lg">
          <div className="flex items-center gap-3">
              <Clock size={20} className="text-purple-600 dark:text-purple-400" />
            <div>
                <p className="text-sm text-purple-600 dark:text-purple-400">Duración Total</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {modules.reduce((sum, module) => {
                  const hours = parseInt(module.duration.split('h')[0]) || 0
                  const minutes = parseInt(module.duration.split('h')[1]?.split('m')[0]) || 0
                  return sum + hours + (minutes / 60)
                }, 0).toFixed(1)}h
              </p>
            </div>
          </div>
        </div>
        
          <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-lg p-4 border border-gray-200/60 dark:border-white/20 shadow-lg">
          <div className="flex items-center gap-3">
              <Eye size={20} className="text-orange-600 dark:text-orange-400" />
            <div>
                <p className="text-sm text-orange-600 dark:text-orange-400">Vistas Totales</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {modules.reduce((sum, module) => 
                  sum + module.lessons.reduce((lessonSum, lesson) => lessonSum + lesson.views, 0), 0
                ).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Lista de módulos */}
      <div className="mt-6">
        {modules.map((module, index) => (
          <ModuloItem
            key={module.id}
            module={module}
            moduleIndex={index}
            draggedModule={draggedModule}
            draggedLesson={draggedLesson}
            draggedLessonModuleId={draggedLessonModuleId}
            dragOverModule={dragOverModule}
            dragOverLessonIndex={dragOverLessonIndex}
            dragOverLessonModuleId={dragOverLessonModuleId}
            handleModuleDragStart={handleModuleDragStart}
            handleModuleDragEnd={handleModuleDragEnd}
            handleModuleDragOver={handleModuleDragOver}
            handleModuleDrop={handleModuleDrop}
            handleLessonDragStart={handleLessonDragStart}
            handleLessonDragEnd={handleLessonDragEnd}
            handleLessonDragOver={handleLessonDragOver}
            handleLessonDrop={handleLessonDrop}
            handleModuleDropZoneDragOver={handleModuleDropZoneDragOver}
            handleModuleDropZoneDrop={handleModuleDropZoneDrop}
            handleModuleDropZoneDragLeave={handleModuleDropZoneDragLeave}
            toggleModulePublish={toggleModulePublish}
            handleEditModule={handleEditModule}
            handleDuplicateModule={handleDuplicateModule}
            handleDeleteModule={handleDeleteModule}
            addLesson={addLesson}
            toggleLessonPreview={toggleLessonPreview}
            handlePlayLesson={handlePlayLesson}
            handleEditLesson={handleEditLesson}
            handleDuplicateLesson={handleDuplicateLesson}
            handleDeleteLesson={handleDeleteLesson}
          />
        ))}
      </div>
      
      {/* Modal de subida de archivos */}
      {showUploadModal && (
        <div className="modal-enter fixed inset-0 bg-gray-900/60 dark:bg-black/60 backdrop-blur-md z-50 flex items-start justify-center pt-20 md:pt-24 px-4 pb-4">
          <div className="bg-white/80 dark:bg-[#1e081d] border border-gray-200/60 dark:border-white/30 rounded-2xl w-[95vw] sm:w-full max-w-lg max-h-[90vh] sm:max-h-[85vh] overflow-y-auto custom-scrollbar shadow-2xl dark:shadow-black/50 animate-zoomIn p-6">
            <ModalSubida
              uploadType={uploadType}
              setUploadType={setUploadType}
              selectedModule={selectedModule}
              setSelectedModule={setSelectedModule}
              modules={modules}
              handleFileUpload={handleFileUpload}
              isUploading={isUploading}
              uploadProgress={uploadProgress}
              onClose={() => setShowUploadModal(false)}
            />
          </div>
        </div>
      )}
      
      {/* Modal de confirmación de eliminación */}
      {showDeleteLessonModal && lessonToDelete && (
        <div className="modal-enter fixed inset-0 bg-gray-900/60 dark:bg-black/60 backdrop-blur-md z-50 flex items-start justify-center pt-20 md:pt-24 px-4 pb-4">
          <div className="bg-white/80 dark:bg-[#1e081d] border border-gray-200/60 dark:border-white/30 rounded-2xl w-[95vw] sm:w-full max-w-md max-h-[90vh] sm:max-h-[85vh] overflow-y-auto shadow-2xl dark:shadow-black/50 animate-zoomIn p-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Confirmar Eliminación</h3>
            <p className="text-gray-700 dark:text-white/80 mb-6">
              ¿Estás seguro de que deseas eliminar la lección "{lessonToDelete.lesson.title}"? Esta acción no se puede deshacer.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowDeleteLessonModal(false)
                  setLessonToDelete(null)
                }}
                className="px-4 py-2 bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-700 dark:text-white rounded-lg transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={confirmDeleteLesson}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Modal de edición de lección */}
      {showLessonModal && selectedLesson && (
        <div className="modal-enter fixed inset-0 bg-gray-900/60 dark:bg-black/60 backdrop-blur-md z-50 flex items-start justify-center pt-20 md:pt-24 px-4 pb-4">
          <div className="bg-white/80 dark:bg-[#1e081d] border border-gray-200/60 dark:border-white/30 rounded-2xl w-[95vw] sm:w-full max-w-2xl shadow-2xl dark:shadow-black/50 animate-zoomIn p-6 max-h-[90vh] sm:max-h-[85vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Editar Lección</h3>
              <button
                onClick={() => {
                  setShowLessonModal(false)
                  setSelectedLesson(null)
                }}
                className="p-2 text-gray-600 dark:text-white/60 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-900 dark:text-white/90 mb-2">Título</label>
                <input
                  type="text"
                  value={selectedLesson.title}
                  onChange={(e) => setSelectedLesson({ ...selectedLesson, title: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-white/10 border border-gray-200/60 dark:border-white/20 rounded-lg text-gray-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-900 dark:text-white/90 mb-2">Duración</label>
                <input
                  type="text"
                  value={selectedLesson.duration}
                  onChange={(e) => setSelectedLesson({ ...selectedLesson, duration: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-white/10 border border-gray-200/60 dark:border-white/20 rounded-lg text-gray-900 dark:text-white"
                  placeholder="Ej: 5:30"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  onClick={() => {
                    setShowLessonModal(false)
                    setSelectedLesson(null)
                  }}
                  className="px-4 py-2 bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-700 dark:text-white rounded-lg transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => handleSaveLesson(selectedLesson)}
                  className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg transition-all"
                >
                  Guardar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Modal de edición de módulo */}
      {showModuleModal && selectedModuleForEdit && (
        <div className="modal-enter fixed inset-0 bg-gray-900/60 dark:bg-black/60 backdrop-blur-md z-50 flex items-start justify-center pt-20 md:pt-24 px-4 pb-4">
          <div className="bg-white/80 dark:bg-[#1e081d] border border-gray-200/60 dark:border-white/30 rounded-2xl w-[95vw] sm:w-full max-w-2xl shadow-2xl dark:shadow-black/50 animate-zoomIn p-6 max-h-[90vh] sm:max-h-[85vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Editar Módulo</h3>
              <button
                onClick={() => {
                  setShowModuleModal(false)
                  setSelectedModuleForEdit(null)
                }}
                className="p-2 text-gray-600 dark:text-white/60 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-900 dark:text-white/90 mb-2">Título</label>
                <input
                  type="text"
                  value={selectedModuleForEdit.title}
                  onChange={(e) => setSelectedModuleForEdit({ ...selectedModuleForEdit, title: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-white/10 border border-gray-200/60 dark:border-white/20 rounded-lg text-gray-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-900 dark:text-white/90 mb-2">Descripción</label>
                <textarea
                  value={selectedModuleForEdit.description}
                  onChange={(e) => setSelectedModuleForEdit({ ...selectedModuleForEdit, description: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 bg-gray-50 dark:bg-white/10 border border-gray-200/60 dark:border-white/20 rounded-lg text-gray-900 dark:text-white"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  onClick={() => {
                    setShowModuleModal(false)
                    setSelectedModuleForEdit(null)
                  }}
                  className="px-4 py-2 bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-700 dark:text-white rounded-lg transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => handleSaveModule(selectedModuleForEdit)}
                  className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg transition-all"
                >
                  Guardar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      </div>
    </FondoGradiente>
  )
}

export default MaterialesCurso