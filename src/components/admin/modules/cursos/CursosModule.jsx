// ========================================
// IMPORTS - Importaciones de dependencias
// ========================================

// Importa React y hooks para manejo de estado y efectos
import React, { useState, useMemo, useCallback, useEffect } from 'react'

// Importa iconos de la librería Lucide React para la interfaz de usuario
import {
  BookOpen,    // Icono de libro abierto para cursos
  Plus,        // Icono de más para agregar nuevos elementos
  Search,      // Icono de lupa para búsqueda
  Filter,      // Icono de filtro para filtrar contenido
  BarChart3,   // Icono de gráfico para analytics
  Upload,      // Icono de subida para carga de archivos
  DollarSign,  // Icono de dólar para precios y finanzas
  Settings,    // Icono de configuración para ajustes
  Eye,         // Icono de ojo para vista previa
  Edit,        // Icono de editar para modificar contenido
  Trash2,      // Icono de basura para eliminar
  Copy,        // Icono de copiar para duplicar
  Star,        // Icono de estrella para calificaciones
  Clock,       // Icono de reloj para duración
  CheckCircle, // Icono de check para completado
  Play,        // Icono de play para reproducir
  Users,       // Icono de usuarios para estudiantes
  Award,       // Icono de premio para certificados
  TrendingUp,  // Icono de tendencia para métricas
  Calendar,    // Icono de calendario para fechas
  Target,      // Icono de objetivo para metas
  Zap,         // Icono de rayo para destacados
  Atom,        // Icono de átomo para ciencias
  Laptop,      // Icono de laptop para tecnología
  GraduationCap, // Icono de graduación para educación
  ChevronRight, // Icono de chevron derecha para navegación
  X,           // Icono de X para cerrar
  Check,       // Icono de check para confirmar
  FileText,    // Icono de documento para descripción
  User,        // Icono de usuario para instructor
  AlertCircle,  // Icono de alerta para información
  Download     // Icono de descarga para exportaciones
} from 'lucide-react'

// Importa componentes compartidos
import FondoGradiente from '../../../common/FondoGradiente'
import EncabezadoModulo from '../../../common/EncabezadoModulo'
import TabsNavegacion from '../../../common/TabsNavegacion'
import SistemaNotificaciones, { useNotificaciones } from '../../../common/SistemaNotificaciones'

// Importa los componentes principales del módulo de cursos
import {
  EditorCurso,
  MaterialesCurso,
  PreciosCurso,
  AnaliticasCurso,
  CategoriasCursos,
  VistaInfoCurso,
  VistaNivelesCurso
} from './components'
import MaterialesCentralizados from './components/MaterialesCentralizados'
import VistaCursoMateriales from './components/VistaCursoMateriales'

// Importa utilidades
import { TABS_CURSOS, categoriasCursos, cursosEjemplo } from './utils'
import { getStatusColor, getStatusText, getStatusIcon, getLevelColor } from './utils/helpers'
import { useCursos } from './hooks/useCursos'
import { CourseItem } from './subcomponents'

// ========================================
// COMPONENTE PRINCIPAL - CourseManagement
// ========================================

// Define el componente funcional CourseManagement que actúa como el centro de control
// para la gestión integral de cursos en la plataforma KELUMY
const CourseManagement = () => {
  // Sistema de notificaciones
  const { notificaciones, eliminarNotificacion, mostrarExito, mostrarError, mostrarInfo } = useNotificaciones()
  
  // ========================================
  // ESTADO DEL COMPONENTE - Hooks de React
  // ========================================
  
  // Estado para controlar la pestaña activa en la interfaz
  // 'overview': vista general, 'courses': lista de cursos, 'categories': categorías
  const [activeTab, setActiveTab] = useState('overview')
  
  // Estado para el término de búsqueda en tiempo real
  // Se actualiza con cada tecla presionada en el campo de búsqueda
  const [searchTerm, setSearchTerm] = useState('')
  
  // Estado para el término de búsqueda con debounce (retraso)
  // Se actualiza después de que el usuario deje de escribir por 300ms
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')
  
  // Estado para el filtro de estado de los cursos
  // 'all': todos, 'published': publicados, 'draft': borradores, 'archived': archivados
  const [statusFilter, setStatusFilter] = useState('all')
  
  // Estado para el curso seleccionado actualmente
  // Contiene toda la información del curso cuando se selecciona uno
  const [selectedCourse, setSelectedCourse] = useState(null)
  
  // Estado para controlar la visibilidad del modal de información del curso
  // true: modal visible, false: modal oculto
  const [showCourseInfo, setShowCourseInfo] = useState(false)
  
  // Estado para controlar la visibilidad del modal de niveles del curso
  // true: modal visible, false: modal oculto
  const [showCourseLevels, setShowCourseLevels] = useState(false)
  
  // Estado para controlar la visibilidad de la vista de materiales del curso
  // true: vista visible, false: vista oculta
  const [showCourseMaterials, setShowCourseMaterials] = useState(false)
  
  // Estado para controlar el modal de crear nuevo curso
  const [showCreateCourseModal, setShowCreateCourseModal] = useState(false)
  
  // Estado para el formulario de nuevo curso
  const [newCourseData, setNewCourseData] = useState({
    title: '',
    description: '',
    category: 'ciencias',
    level: 'Principiante',
    duration: '',
    price: '',
    instructor: ''
  })
  
  // Estado para resaltar métricas en el panel de resumen por estado
  const [overviewStatusFilter, setOverviewStatusFilter] = useState('all')
  
  // ========================================
  // DATOS ESTÁTICOS - Categorías y cursos de ejemplo
  // ========================================
  
  // Categorías y cursos importados desde utils
  const categories = categoriasCursos
  const allCourses = cursosEjemplo
  
  // Hook personalizado para estadísticas de cursos
  const {
    totalStudents,
    averageRating,
    averageCompletion,
    featuredCount,
    totalHours,
    instructorPerformance,
    courseStatusStats,
    recentCourseActivities,
    conversionSteps,
    courseActivity
  } = useCursos(allCourses)
  
  // Datos históricos (se pueden mover a utils si crecen)
  const allCoursesOriginal = [
    // ========================================
    // CURSOS DE CIENCIAS - Matemáticas, física, química
    // ========================================
    {
      id: 1,                                          // Identificador único del curso
      title: 'Cálculo Diferencial e Integral',        // Título del curso
      description: 'Domina los conceptos fundamentales del cálculo diferencial e integral', // Descripción detallada
      instructor: 'Dr. María González',               // Nombre del instructor
      category: 'ciencias',                           // Categoría del curso
      level: 'Intermedio',                            // Nivel de dificultad
      duration: '40 horas',                           // Duración total del curso
      students: 1250,                                 // Número de estudiantes inscritos
      rating: 4.7,                                    // Calificación promedio (1-5)
      price: 199,                                     // Precio actual en USD
      originalPrice: 399,                             // Precio original antes del descuento
      discount: 50,                                   // Porcentaje de descuento aplicado
      status: 'published',                            // Estado: published, draft, archived
      featured: true,                                 // Si el curso está destacado
      image: '/images/calculo-course.jpg',            // URL de la imagen del curso
      createdAt: '2024-01-15',                        // Fecha de creación
      lastUpdated: '2024-01-20',                      // Última fecha de actualización
      completionRate: 78,                             // Porcentaje de finalización de estudiantes
      revenue: 248750                                 // Ingresos generados por el curso
    },
    {
      id: 2,
      title: 'Física General',
      description: 'Fundamentos de mecánica, termodinámica y electromagnetismo',
      instructor: 'Dr. Carlos Ruiz',
      category: 'ciencias',
      level: 'Intermedio',
      duration: '35 horas',
      students: 980,
      rating: 4.6,
      price: 179,
      originalPrice: 359,
      discount: 50,
      status: 'published',
      featured: false,
      image: '/images/fisica-course.jpg',
      createdAt: '2024-01-10',
      lastUpdated: '2024-01-18',
      completionRate: 72,
      revenue: 175420
    },
    {
      id: 3,
      title: 'Química General',
      description: 'Principios fundamentales de química orgánica e inorgánica',
      instructor: 'Dra. Ana Martínez',
      category: 'ciencias',
      level: 'Principiante',
      duration: '30 horas',
      students: 750,
      rating: 4.5,
      price: 159,
      originalPrice: 319,
      discount: 50,
      status: 'published',
      featured: false,
      image: '/images/quimica-course.jpg',
      createdAt: '2024-01-05',
      lastUpdated: '2024-01-15',
      completionRate: 68,
      revenue: 119250
    },
    {
      id: 4,
      title: 'Álgebra Lineal',
      description: 'Matrices, vectores y transformaciones lineales',
      instructor: 'Dr. Luis Herrera',
      category: 'ciencias',
      level: 'Avanzado',
      duration: '32 horas',
      students: 650,
      rating: 4.8,
      price: 189,
      originalPrice: 379,
      discount: 50,
      status: 'published',
      featured: false,
      image: '/images/algebra-course.jpg',
      createdAt: '2024-01-01',
      lastUpdated: '2024-01-12',
      completionRate: 75,
      revenue: 122850
    },
    {
      id: 5,
      title: 'Ecuaciones Diferenciales',
      description: 'Resolución de ecuaciones diferenciales ordinarias y parciales',
      instructor: 'Dr. Roberto Silva',
      category: 'ciencias',
      level: 'Avanzado',
      duration: '28 horas',
      students: 420,
      rating: 4.9,
      price: 219,
      originalPrice: 439,
      discount: 50,
      status: 'published',
      featured: false,
      image: '/images/ecuaciones-course.jpg',
      createdAt: '2023-12-28',
      lastUpdated: '2024-01-08',
      completionRate: 82,
      revenue: 91980
    },
    {
      id: 6,
      title: 'Inglés para Ciencias',
      description: 'Desarrollo de habilidades comunicativas en inglés para ciencias',
      instructor: 'Prof. Sarah Johnson',
      category: 'ciencias',
      level: 'Intermedio',
      duration: '25 horas',
      students: 580,
      rating: 4.4,
      price: 149,
      originalPrice: 299,
      discount: 50,
      status: 'published',
      featured: false,
      image: '/images/ingles-course.jpg',
      createdAt: '2023-12-25',
      lastUpdated: '2024-01-05',
      completionRate: 70,
      revenue: 86420
    },
    
    // Cursos de Tecnología
    {
      id: 7,
      title: 'Inteligencia Artificial',
      description: 'Fundamentos de IA, machine learning y deep learning',
      instructor: 'Dr. Alex Chen',
      category: 'tecnologia',
      level: 'Avanzado',
      duration: '50 horas',
      students: 2100,
      rating: 4.9,
      price: 399,
      originalPrice: 799,
      discount: 50,
      status: 'published',
      featured: true,
      image: '/images/ia-course.jpg',
      createdAt: '2024-01-12',
      lastUpdated: '2024-01-22',
      completionRate: 85,
      revenue: 837900
    },
    {
      id: 8,
      title: 'Base de Datos',
      description: 'Diseño y administración de bases de datos relacionales y NoSQL',
      instructor: 'Ing. Patricia López',
      category: 'tecnologia',
      level: 'Intermedio',
      duration: '35 horas',
      students: 1650,
      rating: 4.7,
      price: 279,
      originalPrice: 559,
      discount: 50,
      status: 'published',
      featured: false,
      image: '/images/bd-course.jpg',
      createdAt: '2024-01-08',
      lastUpdated: '2024-01-18',
      completionRate: 78,
      revenue: 460350
    },
    {
      id: 9,
      title: 'Páginas Web',
      description: 'Desarrollo frontend con HTML, CSS y JavaScript moderno',
      instructor: 'Dev. Miguel Torres',
      category: 'tecnologia',
      level: 'Principiante',
      duration: '30 horas',
      students: 1950,
      rating: 4.6,
      price: 199,
      originalPrice: 399,
      discount: 50,
      status: 'published',
      featured: false,
      image: '/images/web-course.jpg',
      createdAt: '2024-01-05',
      lastUpdated: '2024-01-15',
      completionRate: 72,
      revenue: 388050
    },
    {
      id: 10,
      title: 'Programación y Desarrollo de Aplicaciones',
      description: 'Desarrollo full-stack con las tecnologías más demandadas',
      instructor: 'Dev. Laura García',
      category: 'tecnologia',
      level: 'Intermedio',
      duration: '45 horas',
      students: 1800,
      rating: 4.8,
      price: 349,
      originalPrice: 699,
      discount: 50,
      status: 'published',
      featured: false,
      image: '/images/programacion-course.jpg',
      createdAt: '2024-01-02',
      lastUpdated: '2024-01-12',
      completionRate: 80,
      revenue: 628200
    },
    {
      id: 11,
      title: 'Ciberseguridad y Protección Digital',
      description: 'Fundamentos de seguridad informática y protección de datos',
      instructor: 'Sec. David Kim',
      category: 'tecnologia',
      level: 'Avanzado',
      duration: '40 horas',
      students: 1200,
      rating: 4.9,
      price: 329,
      originalPrice: 659,
      discount: 50,
      status: 'published',
      featured: false,
      image: '/images/cybersecurity-course.jpg',
      createdAt: '2023-12-30',
      lastUpdated: '2024-01-10',
      completionRate: 88,
      revenue: 394800
    },
    
    // Cursos de Educación
    {
      id: 12,
      title: 'Gestión Socioemocional',
      description: 'Estrategias para el desarrollo emocional en el aula',
      instructor: 'Psic. Elena Vargas',
      category: 'educacion',
      level: 'Intermedio',
      duration: '25 horas',
      students: 850,
      rating: 4.7,
      price: 179,
      originalPrice: 359,
      discount: 50,
      status: 'published',
      featured: true,
      image: '/images/socioemocional-course.jpg',
      createdAt: '2024-01-18',
      lastUpdated: '2024-01-25',
      completionRate: 75,
      revenue: 152150
    },
    {
      id: 13,
      title: 'Gamificación',
      description: 'Integración de elementos de juego en la educación',
      instructor: 'Prof. Carlos Mendez',
      category: 'educacion',
      level: 'Principiante',
      duration: '20 horas',
      students: 720,
      rating: 4.5,
      price: 149,
      originalPrice: 299,
      discount: 50,
      status: 'published',
      featured: false,
      image: '/images/gamificacion-course.jpg',
      createdAt: '2024-01-15',
      lastUpdated: '2024-01-22',
      completionRate: 70,
      revenue: 107280
    },
    {
      id: 14,
      title: 'Laboratorios Creativos',
      description: 'Diseño de espacios de aprendizaje innovadores',
      instructor: 'Arq. María Fernández',
      category: 'educacion',
      level: 'Intermedio',
      duration: '22 horas',
      students: 650,
      rating: 4.6,
      price: 169,
      originalPrice: 339,
      discount: 50,
      status: 'published',
      featured: false,
      image: '/images/laboratorios-course.jpg',
      createdAt: '2024-01-12',
      lastUpdated: '2024-01-20',
      completionRate: 68,
      revenue: 109850
    },
    {
      id: 15,
      title: 'Evaluación y Retroalimentación Efectiva',
      description: 'Metodologías modernas de evaluación educativa',
      instructor: 'Dr. Roberto Sánchez',
      category: 'educacion',
      level: 'Avanzado',
      duration: '28 horas',
      students: 580,
      rating: 4.8,
      price: 199,
      originalPrice: 399,
      discount: 50,
      status: 'published',
      featured: false,
      image: '/images/evaluacion-course.jpg',
      createdAt: '2024-01-08',
      lastUpdated: '2024-01-18',
      completionRate: 82,
      revenue: 115420
    },
    {
      id: 16,
      title: 'Diseña tu Plan de Trabajo',
      description: 'Planificación estratégica y gestión de proyectos educativos',
      instructor: 'Mg. Ana Rodríguez',
      category: 'educacion',
      level: 'Intermedio',
      duration: '24 horas',
      students: 690,
      rating: 4.7,
      price: 189,
      originalPrice: 379,
      discount: 50,
      status: 'published',
      featured: false,
      image: '/images/plan-trabajo-course.jpg',
      createdAt: '2024-01-05',
      lastUpdated: '2024-01-15',
      completionRate: 76,
      revenue: 130410
    }
  ]
  
  // ========================================
  // FUNCIONES AUXILIARES - Lógica de negocio (memoizadas)
  // ========================================
  
  // Función memoizada para filtrar cursos basado en búsqueda y estado
  // Optimiza el rendimiento al recalcular solo cuando cambian las dependencias
  const filteredCourses = useMemo(() => {
    return allCourses.filter(course => {
      // Verifica si el término de búsqueda coincide con título, instructor o categoría
      const matchesSearch = course.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
                           course.instructor.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
                           course.category.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
      // Verifica si el estado del curso coincide con el filtro seleccionado
      const matchesStatus = statusFilter === 'all' || course.status === statusFilter
      // Retorna true si ambos filtros coinciden
      return matchesSearch && matchesStatus
    })
  }, [allCourses, debouncedSearchTerm, statusFilter])
  
  // ========================================
  // EFECTOS - useEffect para efectos secundarios
  // ========================================
  
  // Efecto para implementar debounce en la búsqueda
  // Evita realizar búsquedas excesivas mientras el usuario está escribiendo
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm)  // Actualiza el término de búsqueda con debounce
    }, 300) // Retraso de 300ms
    
    // Cleanup: cancela el timer anterior si el componente se desmonta o cambia searchTerm
    return () => clearTimeout(timer)
  }, [searchTerm])
  
  // ========================================
  // FUNCIONES DE MANEJO DE EVENTOS - useCallback para optimización
  // ========================================
  
  // Función memoizada para manejar cambios en el campo de búsqueda
  // Actualiza el estado searchTerm con el valor ingresado por el usuario
  const handleSearchChange = useCallback((e) => {
    setSearchTerm(e.target.value)
  }, [])
  
  // Función memoizada para manejar cambios en el filtro de estado
  // Actualiza el filtro de estado según la selección del usuario
  const handleStatusFilterChange = useCallback((e) => {
    setStatusFilter(e.target.value)
  }, [])
  
  // Función memoizada para manejar cambios de pestañas
  // Cambia la pestaña activa en la interfaz de usuario
  const handleTabChange = useCallback((tabId) => {
    setActiveTab(tabId)
  }, [])
  
  // Función memoizada para mostrar información detallada de un curso
  // Abre el modal con la información completa del curso seleccionado
  const handleViewCourseInfo = useCallback((course) => {
    setSelectedCourse(course)
    setShowCourseInfo(true)
  }, [])
  
  // Función memoizada para cerrar el modal de información del curso
  // Limpia el estado y cierra el modal
  const handleBackFromCourseInfo = useCallback(() => {
    setShowCourseInfo(false)      // Oculta el modal
    setSelectedCourse(null)       // Limpia el curso seleccionado
  }, [])
  
  // Función memoizada para editar un curso desde el modal de información
  // Cierra el modal y navega al editor de cursos
  const handleEditFromCourseInfo = useCallback(() => {
    setShowCourseInfo(false)      // Oculta el modal de información
    setActiveTab('editor')        // Cambia a la pestaña del editor
  }, [])
  
  // Función memoizada para mostrar los niveles de un curso
  // Abre el modal con la información de niveles del curso seleccionado
  const handleViewCourseLevels = useCallback((course) => {
    setSelectedCourse(course)     // Establece el curso seleccionado
    setShowCourseLevels(true)     // Muestra el modal de niveles
  }, [])
  
  // Función memoizada para cerrar el modal de niveles del curso
  // Limpia el estado y cierra el modal
  const handleBackFromCourseLevels = useCallback(() => {
    setShowCourseLevels(false)    // Oculta el modal
    setSelectedCourse(null)       // Limpia el curso seleccionado
  }, [])
  
  // Función memoizada para mostrar la vista de materiales de un curso
  // Abre la vista mixta con información del curso y gestión de materiales
  const handleViewCourseMaterials = useCallback((course) => {
    setSelectedCourse(course)     // Establece el curso seleccionado
    setShowCourseMaterials(true)  // Muestra la vista de materiales
    mostrarInfo(`Abriendo gestión de materiales: ${course.title}`, 'Materiales del Curso')
  }, [mostrarInfo])
  
  // Función memoizada para cerrar la vista de materiales del curso
  // Limpia el estado y cierra la vista
  const handleBackFromCourseMaterials = useCallback(() => {
    setShowCourseMaterials(false) // Oculta la vista
    setSelectedCourse(null)       // Limpia el curso seleccionado
  }, [])
  
  // Función memoizada para editar un curso desde el modal de niveles
  // Cierra el modal y navega al editor de cursos
  const handleEditFromCourseLevels = useCallback(() => {
    setShowCourseLevels(false)    // Oculta el modal de niveles
    setActiveTab('editor')        // Cambia a la pestaña del editor
  }, [])
  
  // Función para abrir el modal de crear nuevo curso
  const handleOpenCreateCourseModal = useCallback(() => {
    setShowCreateCourseModal(true)
    setNewCourseData({
      title: '',
      description: '',
      category: 'ciencias',
      level: 'Principiante',
      duration: '',
      price: '',
      instructor: ''
    })
  }, [])
  
  // Función para cerrar el modal de crear nuevo curso
  const handleCloseCreateCourseModal = useCallback(() => {
    setShowCreateCourseModal(false)
  }, [])
  
  // Función para manejar cambios en el formulario de nuevo curso
  const handleNewCourseChange = useCallback((field, value) => {
    setNewCourseData(prev => ({
      ...prev,
      [field]: value
    }))
  }, [])
  
  // Función para crear un nuevo curso
  const handleCreateCourse = useCallback((e) => {
    e.preventDefault()
    if (!newCourseData.title || !newCourseData.description) {
      mostrarError('Por favor completa todos los campos requeridos')
      return
    }
    
    const nuevoCurso = {
      id: Date.now(),
      ...newCourseData,
      students: 0,
      rating: 0,
      status: 'draft',
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString()
    }
    
    mostrarExito(`Curso "${newCourseData.title}" creado exitosamente`)
    setShowCreateCourseModal(false)
    setActiveTab('editor')
    setSelectedCourse(nuevoCurso)
  }, [newCourseData, mostrarExito, mostrarError])
  
  // ========================================
  // COMPONENTES INTERNOS - Subcomponentes memoizados
  // ========================================
  
  // Componente para el dashboard de cursos
  const CourseOverview = () => {
    const statusFilters = [
      { id: 'all', label: 'Todos' },
      { id: 'published', label: 'Publicados' },
      { id: 'draft', label: 'Borradores' },
      { id: 'archived', label: 'Archivados' }
    ]
    
    const statusCards = [
      {
        id: 'published',
        label: 'Cursos publicados',
        description: 'Disponibles para los estudiantes',
        icon: CheckCircle,
        accent: 'from-emerald-500/30 via-emerald-500/10 to-transparent',
        data: courseStatusStats.published
      },
      {
        id: 'draft',
        label: 'Cursos en borrador',
        description: 'Pendientes de publicación',
        icon: Clock,
        accent: 'from-amber-500/30 via-amber-500/10 to-transparent',
        data: courseStatusStats.draft
      },
      {
        id: 'archived',
        label: 'Cursos archivados',
        description: 'Fuera del catálogo activo',
        icon: Trash2,
        accent: 'from-purple-500/20 via-purple-500/5 to-transparent',
        data: courseStatusStats.archived
      }
    ]
    
    const totalStudentsByStatus = courseStatusStats.published.students + courseStatusStats.draft.students + courseStatusStats.archived.students
    
    const activityTypeMeta = {
      update: {
        label: 'Actualización',
        badge: 'bg-blue-500/15 text-blue-700 dark:text-blue-200',
        icon: Edit
      },
      enrollment: {
        label: 'Inscripción',
        badge: 'bg-green-500/15 text-green-700 dark:text-green-200',
        icon: Users
      }
    }
    
    const highlightedStatus = overviewStatusFilter === 'all'
      ? {
          label: 'Todos los cursos',
          count: courseStatusStats.total,
          students: totalStudentsByStatus
        }
      : {
          label: statusCards.find(card => card.id === overviewStatusFilter)?.label || '',
          count: courseStatusStats[overviewStatusFilter].count,
          students: courseStatusStats[overviewStatusFilter].students
        };
    
    return (
      <div className="space-y-8">
      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-gray-200/60 dark:border-white/20 shadow-lg hover:bg-white/90 dark:hover:bg-white/15 transition-all duration-300 group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Total Cursos</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white drop-shadow-lg">{allCourses.length}</p>
              <p className="text-xs text-green-600 dark:text-green-400 mt-1 flex items-center gap-1">
                <TrendingUp size={12} />
                +2 este mes
              </p>
            </div>
            <div className="w-14 h-14 rounded-xl bg-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <BookOpen size={28} className="text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>
        
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-gray-200/60 dark:border-white/20 shadow-lg hover:bg-white/90 dark:hover:bg-white/15 transition-all duration-300 group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-600 dark:text-green-400">Estudiantes Activos</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white drop-shadow-lg">
                {totalStudents.toLocaleString()}
              </p>
              <p className="text-xs text-green-600 dark:text-green-400 mt-1 flex items-center gap-1">
                <TrendingUp size={12} />
                +15% este mes
              </p>
            </div>
            <div className="w-14 h-14 rounded-xl bg-green-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Users size={28} className="text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>
        
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-gray-200/60 dark:border-white/20 shadow-lg hover:bg-white/90 dark:hover:bg-white/15 transition-all duration-300 group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-600 dark:text-purple-400">Horas Totales</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white drop-shadow-lg">
                {totalHours.toLocaleString()}h
              </p>
              <p className="text-xs text-green-600 dark:text-green-400 mt-1 flex items-center gap-1">
                <TrendingUp size={12} />
                {allCourses.length} cursos activos
              </p>
            </div>
            <div className="w-14 h-14 rounded-xl bg-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <DollarSign size={28} className="text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>
        
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-gray-200/60 dark:border-white/20 shadow-lg hover:bg-white/90 dark:hover:bg-white/15 transition-all duration-300 group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-yellow-600 dark:text-yellow-400">Calificación Promedio</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white drop-shadow-lg">
                {averageRating}
              </p>
              <p className="text-xs text-yellow-600 dark:text-yellow-400 mt-1 flex items-center gap-1">
                <Star size={12} className="fill-yellow-600 dark:fill-yellow-400" />
                Excelente
              </p>
            </div>
            <div className="w-14 h-14 rounded-xl bg-yellow-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Award size={28} className="text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Estadísticas adicionales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-gray-200/60 dark:border-white/20 shadow-lg">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center">
              <Target size={24} className="text-pink-600 dark:text-pink-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-white/70">Tasa de Finalización</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {averageCompletion}%
              </p>
            </div>
          </div>
          <div className="w-full bg-gray-200 dark:bg-white/10 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(averageCompletion, 100)}%` }}
            />
          </div>
        </div>
        
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-gray-200/60 dark:border-white/20 shadow-lg">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
              <Zap size={24} className="text-cyan-600 dark:text-cyan-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-white/70">Cursos Destacados</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {featuredCount}
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-600 dark:text-white/60">
            {Math.round((featuredCount / allCourses.length) * 100)}% del total
          </p>
        </div>
        
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-gray-200/60 dark:border-white/20 shadow-lg">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center">
              <Clock size={24} className="text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-white/70">Horas de Contenido</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {totalHours}h
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-600 dark:text-white/60">
            Promedio: {Math.round(totalHours / allCourses.length)}h por curso
          </p>
        </div>
      </div>

      {/* Panel de estados */}
      <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-2xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div>
            <p className="text-sm text-gray-600 dark:text-white/60">Visión rápida</p>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white drop-shadow-sm">Estado de los cursos</h3>
            <p className="text-gray-700 dark:text-white/70 text-sm mt-1">
              {`${highlightedStatus.label}: ${highlightedStatus.count} cursos · ${highlightedStatus.students.toLocaleString()} estudiantes`}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {statusFilters.map(filterOption => (
              <button
                key={filterOption.id}
                onClick={() => setOverviewStatusFilter(filterOption.id)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all border ${
                  overviewStatusFilter === filterOption.id
                    ? 'bg-gray-200 dark:bg-white/20 text-gray-900 dark:text-white border-gray-300 dark:border-white/40 shadow-lg'
                    : 'text-gray-700 dark:text-white/60 border-gray-200/60 dark:border-white/20 hover:border-gray-300 dark:hover:border-white/40'
                }`}
              >
                {filterOption.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {statusCards.map(card => {
            const Icon = card.icon
            const percentage = Math.round((card.data.count / courseStatusStats.total) * 100)
            return (
              <div
                key={card.id}
                className={`relative overflow-hidden bg-gray-50/80 dark:bg-white/5 border border-gray-200/60 dark:border-white/15 rounded-xl p-5 transition-all duration-300 ${
                  overviewStatusFilter === card.id ? 'ring-2 ring-gray-300 dark:ring-white/40' : 'hover:bg-gray-100 dark:hover:bg-white/10'
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${card.accent} opacity-40 pointer-events-none`}></div>
                <div className="relative flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-white/70">{card.label}</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white drop-shadow-lg">{card.data.count}</p>
                    <p className="text-xs text-gray-600 dark:text-white/60 mt-1">{card.description}</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-white/10 flex items-center justify-center">
                    <Icon size={22} className="text-gray-700 dark:text-white" />
                  </div>
                </div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between text-xs text-gray-600 dark:text-white/60 mb-1">
                    <span>Participación</span>
                    <span>{percentage}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-gray-400 to-gray-300 dark:from-white dark:to-white/50 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-gray-700 dark:text-white/70">
                    <span>{card.data.students.toLocaleString()} estudiantes</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Insights estratégicos */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-gray-200/60 dark:border-white/20 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Embudo de conversión</h3>
              <p className="text-sm text-gray-600 dark:text-white/60">Seguimiento mensual MQ+</p>
            </div>
            <span className="text-xs text-gray-500 dark:text-white/50">Últimos 30 días</span>
          </div>
          <div className="space-y-4">
            {conversionSteps.map(step => (
              <div key={step.label}>
                <div className="flex items-center justify-between text-sm text-gray-700 dark:text-white/80 mb-1">
                  <span>{step.label}</span>
                  <span className="font-semibold">{step.value.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-white/10 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full bg-gradient-to-r ${step.color}`}
                    style={{ width: `${Math.min(step.percentage, 100)}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 dark:text-white/50 mt-1">{step.percentage}% del total</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-gray-200/60 dark:border-white/20 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Rendimiento por instructor</h3>
            <p className="text-sm text-gray-600 dark:text-white/60">Top 3 instructores</p>
          </div>
          <button className="text-xs text-purple-600 dark:text-purple-300 hover:text-purple-700 dark:hover:text-white transition-colors">Ver todos</button>
        </div>
          <div className="space-y-4">
            {instructorPerformance.slice(0, 3).map((item, index) => (
              <div
                key={item.instructor}
                className={`flex items-center justify-between ${index !== 0 ? 'pt-4 border-t border-gray-200 dark:border-white/10' : ''}`}
              >
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{item.instructor}</p>
                  <p className="text-xs text-gray-600 dark:text-white/60">{item.courses} cursos • {item.avgRating}⭐</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-purple-600 dark:text-purple-300">{item.students.toLocaleString()} est.</p>
                  <p className="text-xs text-gray-500 dark:text-white/50">{item.students} estudiantes</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-gray-200/60 dark:border-white/20 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Actividad reciente</h3>
              <p className="text-sm text-gray-600 dark:text-white/60">Movimientos del equipo</p>
            </div>
            <button className="text-xs text-purple-600 dark:text-purple-300 hover:text-purple-700 dark:hover:text-white transition-colors">Ver historial</button>
          </div>
          <div className="space-y-4">
            {courseActivity.map(activity => {
              const Icon = activity.icon
              return (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl ${activity.bg} flex items-center justify-center`}>
                    <Icon size={18} className={activity.color} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{activity.title}</p>
                    <p className="text-xs text-gray-500 dark:text-white/50">{activity.course} • {activity.time}</p>
                    <p className="text-xs text-gray-600 dark:text-white/60 mt-1">{activity.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
      
      {/* Actividad operativa y rendimiento */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-2xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white drop-shadow-sm">Actividad operativa</h3>
              <p className="text-sm text-gray-600 dark:text-white/60">Últimos movimientos en el catálogo</p>
            </div>
            <button className="text-xs text-gray-600 dark:text-white/60 hover:text-gray-900 dark:hover:text-white flex items-center gap-1">
              Ver historial
              <ChevronRight size={14} />
            </button>
          </div>
          <div className="space-y-4">
            {recentCourseActivities.map((activity) => {
              const meta = activityTypeMeta[activity.type]
              const ActivityIcon = meta.icon
              return (
                <div key={activity.id} className="flex items-start gap-3 p-3 rounded-xl bg-gray-50/80 dark:bg-white/5 border border-gray-200/60 dark:border-white/5 hover:border-gray-300 dark:hover:border-white/20 transition-all">
                  <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-white/10 flex items-center justify-center">
                    <ActivityIcon size={18} className="text-gray-700 dark:text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{activity.courseTitle}</span>
                      <span className={`text-[11px] px-2 py-0.5 rounded-full ${meta.badge}`}>
                        {meta.label}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-white/70">{activity.action} · {activity.value}</p>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-white/50">{activity.timestamp}</span>
                </div>
              )
            })}
          </div>
        </div>
        
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-2xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white drop-shadow-sm">Top cursos por inscripciones</h3>
              <p className="text-sm text-gray-600 dark:text-white/60">Cursos con más estudiantes inscritos</p>
            </div>
            <button className="text-xs text-gray-600 dark:text-white/60 hover:text-gray-900 dark:hover:text-white flex items-center gap-1">
              Exportar
              <Download size={14} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="text-gray-600 dark:text-white/60">
                  <th className="py-2 font-medium">Curso</th>
                  <th className="py-2 font-medium">Estudiantes</th>
                  <th className="py-2 font-medium">Rating</th>
                  <th className="py-2 font-medium">Actualizado</th>
                </tr>
              </thead>
              <tbody>
                {allCourses
                  .sort((a, b) => b.students - a.students)
                  .slice(0, 5)
                  .map((course, index) => (
                  <tr key={course.id} className="border-t border-gray-200 dark:border-white/10 text-gray-700 dark:text-white/80">
                    <td className="py-3">
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                          <span className="text-xs text-gray-500 dark:text-white/50">#{index + 1}</span>
                          {course.title}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-white/50">{course.category}</p>
                      </div>
                    </td>
                    <td className="py-3">{course.students.toLocaleString()}</td>
                    <td className="py-3 flex items-center gap-1 text-gray-900 dark:text-white">
                      <Star size={14} className="text-yellow-600 dark:text-yellow-400 fill-yellow-600 dark:fill-yellow-400" />
                      {course.rating}
                    </td>
                    <td className="py-3 text-gray-600 dark:text-white/60">
                      {new Date(course.lastUpdated).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      {/* Gráficos de tendencias y analíticas */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Gráfico de crecimiento de estudiantes */}
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
        <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Crecimiento de Estudiantes</h3>
              <p className="text-sm text-gray-600 dark:text-white/60">Últimos 6 meses</p>
            </div>
            <TrendingUp size={20} className="text-green-600 dark:text-green-400" />
          </div>
          <div className="space-y-3">
            {[
              { month: 'Junio', students: 1200, growth: 12 },
              { month: 'Julio', students: 1450, growth: 20 },
              { month: 'Agosto', students: 1680, growth: 15 },
              { month: 'Septiembre', students: 2100, growth: 25 },
              { month: 'Octubre', students: 2450, growth: 16 },
              { month: 'Noviembre', students: totalStudents, growth: 18 }
            ].map((data, index) => {
              const maxStudents = totalStudents
              const percentage = (data.students / maxStudents) * 100
              return (
                <div key={data.month} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700 dark:text-white/80 font-medium">{data.month}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-900 dark:text-white font-semibold">{data.students.toLocaleString()}</span>
                      <span className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                        <TrendingUp size={12} />
                        +{data.growth}%
                      </span>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Distribución por categorías */}
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Distribución por Categorías</h3>
              <p className="text-sm text-gray-600 dark:text-white/60">Cursos y estudiantes</p>
            </div>
            <BarChart3 size={20} className="text-purple-600 dark:text-purple-400" />
          </div>
          <div className="space-y-4">
            {categories.map(category => {
              const categoryCourses = allCourses.filter(c => c.category === category.id)
              const categoryStudents = categoryCourses.reduce((sum, c) => sum + c.students, 0)
              const percentage = (categoryStudents / totalStudents) * 100
              const Icon = category.icon
              
              return (
                <div key={category.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                        <Icon size={16} className="text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{category.name}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{categoryStudents.toLocaleString()}</p>
                      <p className="text-xs text-gray-600 dark:text-white/60">{categoryCourses.length} cursos</p>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-500`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 dark:text-white/50">{percentage.toFixed(1)}% del total</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Métricas de engagement */}
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Métricas de Engagement</h3>
              <p className="text-sm text-gray-600 dark:text-white/60">Indicadores clave de rendimiento</p>
            </div>
            <Target size={20} className="text-pink-600 dark:text-pink-400" />
          </div>
          <div className="space-y-6">
            {[
              {
                label: 'Tasa de Inscripción',
                value: 78,
                target: 85,
                color: 'from-blue-500 to-cyan-500',
                icon: Users
              },
              {
                label: 'Satisfacción del Estudiante',
                value: 92,
                target: 90,
                color: 'from-green-500 to-emerald-500',
                icon: Star
              },
              {
                label: 'Retención de Cursos',
                value: 85,
                target: 80,
                color: 'from-purple-500 to-pink-500',
                icon: Target
              },
              {
                label: 'Tiempo Promedio de Estudio',
                value: 68,
                target: 75,
                color: 'from-orange-500 to-red-500',
                icon: Clock
              }
            ].map(metric => {
              const MetricIcon = metric.icon
              const isAboveTarget = metric.value >= metric.target
              
              return (
                <div key={metric.label} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MetricIcon size={16} className="text-gray-600 dark:text-white/70" />
                      <span className="text-sm text-gray-700 dark:text-white/80">{metric.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-gray-900 dark:text-white">{metric.value}%</span>
                      {isAboveTarget ? (
                        <TrendingUp size={14} className="text-green-600 dark:text-green-400" />
                      ) : (
                        <span className="text-xs text-gray-500 dark:text-white/50">Meta: {metric.target}%</span>
                      )}
                    </div>
                  </div>
                  <div className="relative w-full h-2 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${metric.color} rounded-full transition-all duration-500`}
                      style={{ width: `${metric.value}%` }}
                    />
                    {/* Indicador de meta */}
                    <div
                      className="absolute top-0 h-full w-0.5 bg-gray-400 dark:bg-white/50"
                      style={{ left: `${metric.target}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Comparativa de estudiantes por nivel */}
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Estudiantes por Nivel</h3>
              <p className="text-sm text-gray-600 dark:text-white/60">Distribución de inscripciones</p>
            </div>
            <Users size={20} className="text-blue-600 dark:text-blue-400" />
          </div>
          <div className="space-y-4">
            {['Principiante', 'Intermedio', 'Avanzado'].map(level => {
              const levelCourses = allCourses.filter(c => c.level === level)
              const levelStudents = levelCourses.reduce((sum, c) => sum + c.students, 0)
              const avgStudents = levelCourses.length > 0 ? levelStudents / levelCourses.length : 0
              const percentage = (levelStudents / totalStudents) * 100
              
              return (
                <div key={level} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{level}</p>
                      <p className="text-xs text-gray-600 dark:text-white/60">{levelCourses.length} cursos • {levelStudents.toLocaleString()} estudiantes</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-blue-600 dark:text-blue-400">{levelStudents.toLocaleString()}</p>
                      <p className="text-xs text-gray-600 dark:text-white/60">Prom: {Math.round(avgStudents).toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 dark:text-white/50">{percentage.toFixed(1)}% del total de estudiantes</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Tabla de rendimiento de cursos destacados */}
      <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white drop-shadow-sm">Top Cursos por Inscripciones</h3>
            <p className="text-sm text-gray-600 dark:text-white/60 mt-1">Cursos con más estudiantes inscritos</p>
          </div>
          <button 
            onClick={() => setActiveTab('all-courses')}
            className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium text-sm transition-colors duration-200 flex items-center gap-2"
          >
            Ver todos
            <ChevronRight size={16} />
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-white/10">
                <th className="text-left py-3 px-2 text-xs font-semibold text-gray-600 dark:text-white/70 uppercase tracking-wider">Curso</th>
                <th className="text-center py-3 px-2 text-xs font-semibold text-gray-600 dark:text-white/70 uppercase tracking-wider">Estudiantes</th>
                <th className="text-center py-3 px-2 text-xs font-semibold text-gray-600 dark:text-white/70 uppercase tracking-wider">Rating</th>
                <th className="text-center py-3 px-2 text-xs font-semibold text-gray-600 dark:text-white/70 uppercase tracking-wider">Finalización</th>
                <th className="text-center py-3 px-2 text-xs font-semibold text-gray-600 dark:text-white/70 uppercase tracking-wider">Tendencia</th>
              </tr>
            </thead>
            <tbody>
              {allCourses
                .sort((a, b) => b.students - a.students)
                .slice(0, 5)
                .map((course, index) => (
                  <tr 
                    key={course.id} 
                    className="border-b border-gray-200 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
                    onClick={() => handleViewCourseInfo(course)}
                  >
                    <td className="py-4 px-2">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-bold text-xs">{index + 1}</span>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-1">{course.title}</p>
                          <p className="text-xs text-gray-600 dark:text-white/60">{course.instructor}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-2 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Users size={14} className="text-green-600 dark:text-green-400" />
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">{course.students.toLocaleString()}</span>
                      </div>
                    </td>
                    <td className="py-4 px-2 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Star size={14} className="text-yellow-600 dark:text-yellow-400 fill-yellow-600 dark:fill-yellow-400" />
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">{course.rating}</span>
                      </div>
                    </td>
                    <td className="py-4 px-2 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">{course.completionRate}%</span>
                        <div className="w-16 h-1.5 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"
                            style={{ width: `${course.completionRate}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-2 text-center">
                      <div className="flex items-center justify-center">
                        <TrendingUp size={16} className="text-green-600 dark:text-green-400" />
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cursos destacados */}
      <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-8 shadow-lg">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white drop-shadow-sm">Cursos Destacados</h3>
          <button 
            onClick={() => setActiveTab('all-courses')}
            className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium text-sm transition-colors duration-200"
          >
            Ver todos
          </button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {allCourses.filter(course => course.featured).map((course) => (
            <div key={course.id} className="group cursor-pointer">
              <div className="bg-gray-50 dark:bg-white/5 backdrop-blur-sm rounded-xl h-56 mb-5 relative overflow-hidden border border-gray-200/60 dark:border-white/20 shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                  <BookOpen size={56} className="text-white" />
                </div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1.5 bg-yellow-500/90 text-white text-xs font-bold rounded-full backdrop-blur-sm border border-yellow-400/30 shadow-lg">
                    DESTACADO
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-2 text-white text-sm font-medium">
                    <Play size={18} />
                    <span>{course.duration}</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors drop-shadow-sm">
                  {course.title}
                </h4>
                <p className="text-sm text-gray-700 dark:text-white/80 line-clamp-2 drop-shadow-sm leading-relaxed">{course.description}</p>
                
                <div className="flex items-center gap-5 text-sm text-gray-600 dark:text-white/70">
                  <div className="flex items-center gap-1.5">
                    <Users size={16} />
                    <span>{course.students.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star size={16} className="text-yellow-600 dark:text-yellow-400" />
                    <span>{course.rating}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <TrendingUp size={16} />
                    <span>{course.completionRate}%</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-purple-600 dark:text-purple-400">{`$${course.price}`}</span>
                    <span className="text-sm text-gray-600 dark:text-white/60 line-through">{`$${course.originalPrice}`}</span>
                    <span className="text-xs bg-red-500/20 text-red-600 dark:text-red-400 px-2.5 py-1 rounded-full border border-red-500/30 font-medium">
                      -{course.discount}%
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => handleViewCourseInfo(course)}
                      className="p-2 text-gray-600 dark:text-white/60 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-purple-500/20 rounded-lg transition-all duration-200"
                      title="Ver información"
                    >
                      <Eye size={18} />
                    </button>
                    <button 
                      onClick={() => {
                        setSelectedCourse(course)
                        setActiveTab('editor')
                      }}
                      className="p-2 text-gray-600 dark:text-white/60 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-500/20 rounded-lg transition-all duration-200"
                      title="Editar curso"
                    >
                      <Edit size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    );
  }
  
  // Componente para mostrar todos los cursos por categorías en columnas
  const AllCoursesView = () => {
    const [viewMode, setViewMode] = React.useState('grid') // 'grid' o 'list'
    const [sortBy, setSortBy] = React.useState('recent') // 'recent', 'popular', 'rating', 'revenue'
    const [filterLevel, setFilterLevel] = React.useState('all') // 'all', 'Principiante', 'Intermedio', 'Avanzado'
    
    const sortedAndFilteredCourses = React.useMemo(() => {
      let courses = [...allCourses]
      
      // Filtrar por nivel
      if (filterLevel !== 'all') {
        courses = courses.filter(course => course.level === filterLevel)
      }
      
      // Ordenar
      switch (sortBy) {
        case 'popular':
          courses.sort((a, b) => b.students - a.students)
          break
        case 'rating':
          courses.sort((a, b) => b.rating - a.rating)
          break
        case 'students':
          courses.sort((a, b) => b.students - a.students)
          break
        case 'recent':
        default:
          courses.sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated))
          break
      }
      
      return courses
    }, [sortBy, filterLevel])
    
    return (
    <div className="space-y-6">
      {/* Barra de filtros y controles */}
      <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-4 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <Filter size={18} className="text-gray-600 dark:text-white/70" />
              <span className="text-sm font-medium text-gray-700 dark:text-white/80">Filtros:</span>
            </div>
            
            {/* Filtro por nivel */}
            <select
              value={filterLevel}
              onChange={(e) => setFilterLevel(e.target.value)}
              className="px-3 py-1.5 bg-gray-50 dark:bg-white/5 border border-gray-200/60 dark:border-white/20 rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:border-purple-500 dark:focus:border-purple-400 transition-colors [&>option]:bg-gray-50 [&>option]:text-gray-900 dark:[&>option]:bg-gray-800 dark:[&>option]:text-white"
              style={{ color: 'inherit' }}
            >
              <option value="all" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Todos los niveles</option>
              <option value="Principiante" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Principiante</option>
              <option value="Intermedio" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Intermedio</option>
              <option value="Avanzado" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Avanzado</option>
            </select>
            
            {/* Ordenar por */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1.5 bg-gray-50 dark:bg-white/5 border border-gray-200/60 dark:border-white/20 rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:border-purple-500 dark:focus:border-purple-400 transition-colors [&>option]:bg-gray-50 [&>option]:text-gray-900 dark:[&>option]:bg-gray-800 dark:[&>option]:text-white"
              style={{ color: 'inherit' }}
            >
              <option value="recent" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Más recientes</option>
              <option value="popular" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Más populares</option>
              <option value="rating" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Mejor calificados</option>
              <option value="revenue" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Mayor ingreso</option>
            </select>
            
            <span className="text-sm text-gray-600 dark:text-white/60">
              {sortedAndFilteredCourses.length} curso{sortedAndFilteredCourses.length !== 1 ? 's' : ''}
            </span>
          </div>
          
          {/* Selector de vista */}
          <div className="flex items-center gap-2 bg-gray-100 dark:bg-white/5 rounded-lg p-1 relative z-10">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                setViewMode('grid')
              }}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all relative z-10 ${
                viewMode === 'grid'
                  ? 'bg-purple-500/30 text-gray-900 dark:text-white'
                  : 'text-gray-700 dark:text-white/60 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              Cuadrícula
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                setViewMode('list')
              }}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all relative z-10 ${
                viewMode === 'list'
                  ? 'bg-purple-500/30 text-gray-900 dark:text-white'
                  : 'text-gray-700 dark:text-white/60 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              Lista
            </button>
          </div>
        </div>
      </div>
      
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {categories.map((category, categoryIndex) => {
            const Icon = category.icon
            const categoryCourses = sortedAndFilteredCourses.filter(course => course.category === category.id)
            
            return (
              <div 
                key={category.id} 
                className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-6 hover:bg-white/90 dark:hover:bg-white/15 hover:shadow-2xl transition-all duration-300 shadow-lg"
              >
                {/* Encabezado de la categoría */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white drop-shadow-sm">{category.name}</h3>
                    <p className="text-sm text-gray-700 dark:text-white/80 drop-shadow-sm">{category.description}</p>
                    <span className="text-xs text-gray-600 dark:text-white/70">{categoryCourses.length} cursos</span>
                  </div>
                </div>
                
                {/* Lista de cursos */}
                <div className="space-y-3">
                  {categoryCourses.map((course) => (
                  <div 
                    key={course.id}
                    className="group p-4 border border-gray-200/60 dark:border-white/20 rounded-lg hover:border-purple-400/50 dark:hover:border-purple-400/50 hover:bg-gray-50 dark:hover:bg-white/5 hover:shadow-lg transition-all duration-200 bg-gray-50/80 dark:bg-white/5 overflow-hidden"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-1 min-w-0 overflow-hidden">
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors drop-shadow-sm">
                          {course.title}
                        </h4>
                        <p className="text-sm text-gray-700 dark:text-white/80 mb-2 line-clamp-2 drop-shadow-sm">
                          {course.description}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-gray-600 dark:text-white/70 flex-wrap">
                          <span className="flex items-center gap-1">
                            <Clock size={12} />
                            {course.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users size={12} />
                            {course.students} estudiantes
                          </span>
                          <span className="flex items-center gap-1">
                            <Star size={12} className="text-yellow-600 dark:text-yellow-400" />
                            {course.rating}
                          </span>
                        </div>
                      </div>
                      
                      {/* Botones de acción */}
                      <div className="flex items-center gap-1 flex-shrink-0">
                        <button
                          onClick={() => handleViewCourseInfo(course)}
                          className="p-1.5 text-gray-600 dark:text-white/60 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-purple-500/20 rounded-lg transition-all duration-200 flex-shrink-0"
                          title="Ver información detallada"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          onClick={() => handleViewCourseLevels(course)}
                          className="p-1.5 text-gray-600 dark:text-white/60 hover:text-pink-600 dark:hover:text-pink-400 hover:bg-pink-500/20 rounded-lg transition-all duration-200 flex-shrink-0"
                          title="Ver niveles del curso"
                        >
                          <Target size={16} />
                        </button>
                        <button
                          onClick={() => {
                            setSelectedCourse(course)
                            setActiveTab('editor')
                          }}
                          className="p-1.5 text-gray-600 dark:text-white/60 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-500/20 rounded-lg transition-all duration-200 flex-shrink-0"
                          title="Editar curso"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleViewCourseMaterials(course)}
                          className="p-1.5 text-gray-600 dark:text-white/60 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-500/20 rounded-lg transition-all duration-200 flex-shrink-0"
                          title="Gestionar materiales"
                        >
                          <BookOpen size={16} />
                        </button>
                      </div>
                    </div>
                    
                    {/* Precio */}
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-purple-600 dark:text-purple-400">{`$${course.price}`}</span>
                        <span className="text-sm text-gray-500 dark:text-white/40 line-through">{`$${course.originalPrice}`}</span>
                        <span className="px-2 py-1 bg-red-500/20 text-red-600 dark:text-red-400 text-xs rounded-full border border-red-500/30">
                          -{course.discount}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
      ) : (
        <div className="space-y-4">
          {sortedAndFilteredCourses.map((course) => (
            <div 
              key={course.id}
              className="group p-4 border border-gray-200/60 dark:border-white/20 rounded-lg hover:border-purple-400/50 dark:hover:border-purple-400/50 hover:bg-gray-50 dark:hover:bg-white/5 hover:shadow-lg transition-all duration-200 bg-gray-50/80 dark:bg-white/5 overflow-hidden"
            >
              <div className="flex items-start gap-3">
                <div className="flex-1 min-w-0 overflow-hidden">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors drop-shadow-sm">
                    {course.title}
                  </h4>
                  <p className="text-sm text-gray-700 dark:text-white/80 mb-2 line-clamp-2 drop-shadow-sm">
                    {course.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-gray-600 dark:text-white/70 flex-wrap">
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={12} />
                      {course.students} estudiantes
                    </span>
                    <span className="flex items-center gap-1">
                      <Star size={12} className="text-yellow-600 dark:text-yellow-400" />
                      {course.rating}
                    </span>
                  </div>
                </div>
                
                {/* Botones de acción */}
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    onClick={() => handleViewCourseInfo(course)}
                    className="p-1.5 text-gray-600 dark:text-white/60 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-purple-500/20 rounded-lg transition-all duration-200 flex-shrink-0"
                    title="Ver información detallada"
                  >
                    <Eye size={16} />
                  </button>
                  <button
                    onClick={() => handleViewCourseLevels(course)}
                    className="p-1.5 text-gray-600 dark:text-white/60 hover:text-pink-600 dark:hover:text-pink-400 hover:bg-pink-500/20 rounded-lg transition-all duration-200 flex-shrink-0"
                    title="Ver niveles del curso"
                  >
                    <Target size={16} />
                  </button>
                  <button
                    onClick={() => {
                      setSelectedCourse(course)
                      setActiveTab('editor')
                    }}
                    className="p-1.5 text-gray-600 dark:text-white/60 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-500/20 rounded-lg transition-all duration-200 flex-shrink-0"
                    title="Editar curso"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleViewCourseMaterials(course)}
                    className="p-1.5 text-gray-600 dark:text-white/60 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-500/20 rounded-lg transition-all duration-200 flex-shrink-0"
                    title="Gestionar materiales"
                  >
                    <BookOpen size={16} />
                  </button>
                </div>
              </div>
              
              {/* Precio */}
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-purple-600 dark:text-purple-400">{`$${course.price}`}</span>
                  <span className="text-sm text-gray-500 dark:text-white/40 line-through">{`$${course.originalPrice}`}</span>
                  <span className="px-2 py-1 bg-red-500/20 text-red-600 dark:text-red-400 text-xs rounded-full border border-red-500/30">
                    -{course.discount}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
  }
  
  // Componente para la lista de cursos
  const CourseList = () => (
    <div className="space-y-6">
      {/* Barra de búsqueda y filtros */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-white/50" size={20} />
                      <input
              type="text"
              placeholder="Buscar cursos por título, instructor o categoría..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="w-full pl-10 pr-4 py-3 bg-white/80 dark:bg-white/10 backdrop-blur-xl border border-gray-200/60 dark:border-white/20 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:focus:border-purple-400 transition-all"
            />
        </div>
        <select
          value={statusFilter}
          onChange={handleStatusFilterChange}
          className="px-4 py-3 bg-white/80 dark:bg-white/10 border border-gray-200/60 dark:border-white/20 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:focus:border-purple-400 transition-all [&>option]:bg-gray-50 [&>option]:text-gray-900 dark:[&>option]:bg-gray-800 dark:[&>option]:text-white"
          style={{ color: 'inherit' }}
        >
          <option value="all" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Todos los estados</option>
          <option value="published" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Publicados</option>
          <option value="draft" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Borradores</option>
          <option value="archived" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Archivados</option>
        </select>
      </div>
      
      {/* Lista de cursos */}
      <div className="space-y-4">
        {filteredCourses.map((course) => (
          <CourseItem 
            key={course.id} 
            course={course}
            onViewInfo={handleViewCourseInfo}
            onViewLevels={handleViewCourseLevels}
            onEdit={setSelectedCourse}
            onSetActiveTab={setActiveTab}
          />
        ))}
      </div>
    </div>
  )
  
  // Tabs importadas desde utils/constants
  const tabs = TABS_CURSOS
  
  // ========================================
  // RENDERIZADO - Estructura JSX del componente
  // ========================================
  
  // Si se está mostrando la vista de información del curso
  if (showCourseInfo && selectedCourse) {
    return (
      <VistaInfoCurso 
        course={selectedCourse}
        onBack={handleBackFromCourseInfo}
        onEdit={handleEditFromCourseInfo}
      />
    )
  }
  
  // Si se está mostrando la vista de niveles del curso
  if (showCourseLevels && selectedCourse) {
    return (
      <VistaNivelesCurso 
        course={selectedCourse}
        onBack={handleBackFromCourseLevels}
        onEdit={handleEditFromCourseLevels}
      />
    )
  }
  
  // Si se está mostrando la vista de materiales del curso
  if (showCourseMaterials && selectedCourse) {
    return (
      <VistaCursoMateriales 
        course={selectedCourse}
        onBack={handleBackFromCourseMaterials}
      />
    )
  }
  
  return (
    <FondoGradiente>
      <EncabezadoModulo 
        titulo="Gestión de Cursos"
        descripcion="Administra y organiza todos tus cursos en línea"
      />
      
      <TabsNavegacion 
        tabs={tabs}
        activeTab={activeTab}
        setActiveTab={handleTabChange}
      />
      
      <div className="relative z-10">
      {/* Solo mostrar en las pestañas de Categorías y Todos los Cursos */}
      {(activeTab === 'categories' || activeTab === 'all-courses') && (
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
                <p className="text-gray-700 dark:text-white/80 drop-shadow-md">Crea, edita y administra tus cursos online con las mejores herramientas</p>
            </div>
              <button 
                onClick={handleOpenCreateCourseModal}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white flex items-center gap-2 px-6 py-3 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 backdrop-blur-sm border border-white/20 hover:from-purple-700 hover:to-pink-700"
              >
              <Plus size={20} />
              Crear Nuevo Curso
            </button>
          </div>
          
          {/* Barra de búsqueda mejorada */}
          <div className="mt-6 max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-white/50" size={20} />
              <input
                type="text"
                placeholder="Buscar cursos por título, instructor, categoría..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/80 dark:bg-white/10 backdrop-blur-xl border border-gray-200/60 dark:border-white/20 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-white/50 focus:outline-none focus:border-purple-500 dark:focus:border-purple-400 focus:bg-white dark:focus:bg-white/15 transition-all shadow-lg"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-white/50 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              )}
            </div>
            
            {/* Sugerencias de búsqueda */}
            {searchTerm && debouncedSearchTerm && (
              <div className="absolute mt-2 w-full max-w-2xl bg-white/80 dark:bg-white/10 backdrop-blur-xl border border-gray-200/60 dark:border-white/20 rounded-xl shadow-2xl overflow-hidden z-50">
                {allCourses
                  .filter(course => 
                    course.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
                    course.instructor.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
                    course.category.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
                  )
                  .slice(0, 5)
                  .map(course => (
                    <button
                      key={course.id}
                      onClick={() => {
                        handleViewCourseInfo(course)
                        setSearchTerm('')
                      }}
                      className="w-full px-4 py-3 text-left hover:bg-gray-100 dark:hover:bg-white/10 transition-colors border-b border-gray-200 dark:border-white/5 last:border-b-0 flex items-center gap-3"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center flex-shrink-0">
                        <BookOpen size={20} className="text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{course.title}</p>
                        <p className="text-xs text-gray-600 dark:text-white/60">{course.instructor} • {course.category}</p>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-white/70">
                        <Users size={12} />
                        <span>{course.students}</span>
                      </div>
                    </button>
                  ))}
                {allCourses.filter(course => 
                  course.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
                  course.instructor.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
                  course.category.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
                ).length === 0 && (
                  <div className="px-4 py-6 text-center text-gray-600 dark:text-white/60">
                    <p className="text-sm">No se encontraron cursos</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
      
      {/* Contenido de las pestañas */}
      <div className="min-h-96">
        {activeTab === 'overview' && <CourseOverview />}
        {activeTab === 'categories' && <CategoriasCursos />}
        {activeTab === 'all-courses' && <AllCoursesView />}
        {activeTab === 'editor' && (
          <EditorCurso 
            course={selectedCourse}
            onSave={() => {}}
            onCancel={() => setActiveTab('all-courses')}
          />
        )}
        {activeTab === 'materiales-centralizados' && (
          <MaterialesCentralizados onSelectCourse={handleViewCourseMaterials} />
        )}
        {activeTab === 'pricing' && <PreciosCurso courseId={selectedCourse?.id} />}
        {activeTab === 'analytics' && <AnaliticasCurso courseId={selectedCourse?.id} />}
      </div>
      
      {/* Modal de Crear Nuevo Curso */}
      {showCreateCourseModal && (
        <div 
          className="fixed inset-0 bg-gray-900/60 dark:bg-black/60 backdrop-blur-md animate-fade-in overflow-hidden flex items-start justify-center pt-20 md:pt-24 px-4 md:px-6 pb-4 md:pb-6"
          style={{ zIndex: 9999 }}
          onClick={handleCloseCreateCourseModal}
        >
          <div 
            className="bg-white/80 dark:bg-[#1e081d] border border-gray-200/60 dark:border-white/30 rounded-3xl w-[calc(100vw-80px)] sm:w-[calc(100vw-120px)] lg:w-[calc(100vw-320px)] xl:w-[calc(100vw-352px)] max-w-3xl h-[90vh] sm:h-[85vh] shadow-2xl dark:shadow-black/50 animate-scale-in flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            
            {/* Modal Header - Optimizado */}
            <div className="px-8 py-6 border-b border-gray-200/60 dark:border-white/20 flex items-center justify-between bg-gradient-to-r from-purple-100/80 via-pink-100/60 to-purple-100/80 dark:from-purple-900/40 dark:via-pink-900/30 dark:to-purple-900/40 flex-shrink-0">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg">
                  <Plus size={28} className="text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Crear Nuevo Curso</h3>
                  <p className="text-sm text-gray-600 dark:text-white/70 mt-1">Completa la información básica del curso</p>
                </div>
              </div>
              <button 
                onClick={handleCloseCreateCourseModal}
                className="text-gray-600 dark:text-white/60 hover:text-gray-900 dark:hover:text-white transition-all p-2.5 hover:bg-gray-100 dark:hover:bg-white/20 rounded-xl hover:rotate-90 duration-300"
              >
                <X size={26} />
              </button>
            </div>

            {/* Modal Body - Optimizado con scroll invisible */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              <style jsx>{`
                div::-webkit-scrollbar {
                  display: none;
                }
              `}</style>
              <form onSubmit={handleCreateCourse} className="p-8 space-y-6">
              
              {/* Título del curso */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-gray-900 dark:text-white/90 flex items-center gap-2">
                  <div className="p-1.5 bg-purple-500/20 rounded-lg">
                    <BookOpen size={16} className="text-purple-600 dark:text-purple-400" />
                  </div>
                  Título del curso *
                </label>
                <input
                  type="text"
                  required
                  value={newCourseData.title}
                  onChange={(e) => handleNewCourseChange('title', e.target.value)}
                  className="w-full px-5 py-3.5 bg-gray-50 dark:bg-white/10 border border-gray-200/60 dark:border-white/20 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-white/50 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 focus:bg-white dark:focus:bg-white/15 transition-all hover:bg-white dark:hover:bg-white/15"
                  placeholder="Ej. Introducción a la Inteligencia Artificial"
                />
              </div>

              {/* Descripción */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-gray-900 dark:text-white/90 flex items-center gap-2">
                  <div className="p-1.5 bg-blue-500/20 rounded-lg">
                    <FileText size={16} className="text-blue-600 dark:text-blue-400" />
                  </div>
                  Descripción breve *
                </label>
                <textarea
                  required
                  rows={4}
                  value={newCourseData.description}
                  onChange={(e) => handleNewCourseChange('description', e.target.value)}
                  className="w-full px-5 py-3.5 bg-gray-50 dark:bg-white/10 border border-gray-200/60 dark:border-white/20 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-white/50 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 focus:bg-white dark:focus:bg-white/15 transition-all resize-none hover:bg-white dark:hover:bg-white/15"
                  placeholder="Describe brevemente de qué trata el curso..."
                />
              </div>

              {/* Grid de 2 columnas - Optimizado */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Categoría */}
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-gray-900 dark:text-white/90 flex items-center gap-2">
                    <div className="p-1.5 bg-green-500/20 rounded-lg">
                      <Target size={16} className="text-green-600 dark:text-green-400" />
                    </div>
                    Categoría *
                  </label>
                  <select
                    required
                    value={newCourseData.category}
                    onChange={(e) => handleNewCourseChange('category', e.target.value)}
                    className="w-full px-5 py-3.5 bg-gray-50 dark:bg-white/10 border border-gray-200/60 dark:border-white/20 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 focus:bg-white dark:focus:bg-white/15 transition-all hover:bg-white dark:hover:bg-white/15 [&>option]:bg-gray-50 [&>option]:text-gray-900 dark:[&>option]:bg-gray-800 dark:[&>option]:text-white"
                    style={{ color: 'inherit' }}
                  >
                    <option value="ciencias" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>🔬 Ciencias</option>
                    <option value="tecnologia" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>💻 Tecnología</option>
                    <option value="educacion" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>📚 Educación</option>
                    <option value="idiomas" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>🌍 Idiomas</option>
                  </select>
                </div>

                {/* Nivel */}
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-gray-900 dark:text-white/90 flex items-center gap-2">
                    <div className="p-1.5 bg-yellow-500/20 rounded-lg">
                      <Award size={16} className="text-yellow-600 dark:text-yellow-400" />
                    </div>
                    Nivel *
                  </label>
                  <select
                    required
                    value={newCourseData.level}
                    onChange={(e) => handleNewCourseChange('level', e.target.value)}
                    className="w-full px-5 py-3.5 bg-gray-50 dark:bg-white/10 border border-gray-200/60 dark:border-white/20 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 focus:bg-white dark:focus:bg-white/15 transition-all hover:bg-white dark:hover:bg-white/15 [&>option]:bg-gray-50 [&>option]:text-gray-900 dark:[&>option]:bg-gray-800 dark:[&>option]:text-white"
                    style={{ color: 'inherit' }}
                  >
                    <option value="Principiante" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>🌱 Principiante</option>
                    <option value="Intermedio" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>🚀 Intermedio</option>
                    <option value="Avanzado" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>⚡ Avanzado</option>
                    <option value="Profesional" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>⭐ Profesional</option>
                  </select>
                </div>

                {/* Duración */}
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-gray-900 dark:text-white/90 flex items-center gap-2">
                    <div className="p-1.5 bg-orange-500/20 rounded-lg">
                      <Clock size={16} className="text-orange-600 dark:text-orange-400" />
                    </div>
                    Duración (horas) *
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={newCourseData.duration}
                    onChange={(e) => handleNewCourseChange('duration', e.target.value)}
                    className="w-full px-5 py-3.5 bg-gray-50 dark:bg-white/10 border border-gray-200/60 dark:border-white/20 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-white/50 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 focus:bg-white dark:focus:bg-white/15 transition-all hover:bg-white dark:hover:bg-white/15"
                    placeholder="Ej. 40"
                  />
                </div>

                {/* Precio */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-900 dark:text-white/90 flex items-center gap-2">
                    <DollarSign size={16} />
                    Precio (USD) *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={newCourseData.price}
                    onChange={(e) => handleNewCourseChange('price', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-white/5 border border-gray-200/60 dark:border-white/10 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-white/40 focus:outline-none focus:border-purple-500 focus:bg-white dark:focus:bg-white/10 transition-all"
                    placeholder="Ej. 199.99"
                  />
                </div>
              </div>

              {/* Instructor */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-900 dark:text-white/90 flex items-center gap-2">
                  <User size={16} />
                  Instructor *
                </label>
                <input
                  type="text"
                  required
                  value={newCourseData.instructor}
                  onChange={(e) => handleNewCourseChange('instructor', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-white/5 border border-gray-200/60 dark:border-white/10 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-white/40 focus:outline-none focus:border-purple-500 focus:bg-white dark:focus:bg-white/10 transition-all"
                  placeholder="Ej. Dr. María González"
                />
              </div>

              {/* Nota informativa */}
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex gap-3">
                <AlertCircle size={20} className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-blue-700 dark:text-blue-300 font-medium mb-1">Información importante</p>
                  <p className="text-xs text-blue-600 dark:text-blue-200/80">
                    Después de crear el curso, podrás agregar contenido detallado, materiales, 
                    configurar precios avanzados y mucho más en el editor de cursos.
                  </p>
                </div>
              </div>

              {/* Botones de acción */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={handleCloseCreateCourseModal}
                  className="flex-1 py-3 px-4 bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 text-gray-700 dark:text-white rounded-xl font-medium transition-colors border border-gray-200/60 dark:border-white/10"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 px-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl font-medium transition-all shadow-lg hover:shadow-purple-500/25 flex items-center justify-center gap-2"
                >
                  <Check size={20} />
                  Crear y Continuar
                </button>
              </div>

              </form>
            </div>
          </div>
        </div>
      )}
      
      {/* Sistema de notificaciones */}
      <SistemaNotificaciones 
        notificaciones={notificaciones} 
        onCerrar={eliminarNotificacion} 
      />
      </div>
    </FondoGradiente>
  )
}

export default CourseManagement