// ========================================
// IMPORTS - Importaciones de dependencias
// ========================================

import React, { useState, useMemo } from 'react'
import { useNotificaciones } from '@/components/common/SistemaNotificaciones'

// Importa iconos de la librería Lucide React para la interfaz de usuario
import {
  BookOpen,      // Icono de libro para cursos
  Search,        // Icono de búsqueda
  Filter,        // Icono de filtro
  Package,       // Icono de paquete para módulos
  FileText,      // Icono de documento para lecciones
  Clock,         // Icono de reloj para duración
  Users,         // Icono de usuarios para estudiantes
  ChevronRight   // Icono de chevron para navegación
} from 'lucide-react'

// Importa componentes compartidos
import FondoGradiente from '@/components/common/FondoGradiente'

// Importa utilidades
import { categoriasCursos, cursosEjemplo } from '../utils'

// ========================================
// COMPONENTE - MaterialesCentralizados
// ========================================

// Define el componente funcional MaterialesCentralizados que gestiona los materiales de todos los cursos
// Recibe props: onSelectCourse (función callback cuando se selecciona un curso)
const MaterialesCentralizados = ({ onSelectCourse }) => {
  // Sistema de notificaciones
  const { mostrarInfo } = useNotificaciones()
  
  // ========================================
  // ESTADO DEL COMPONENTE - Hooks de React
  // ========================================
  
  // Estado para el término de búsqueda
  const [searchTerm, setSearchTerm] = useState('')
  
  // Estado para el filtro de categoría
  const [filterCategory, setFilterCategory] = useState('all')
  
  // Estado para el modo de vista (grid o list)
  const [viewMode, setViewMode] = useState('grid')
  
  // ========================================
  // DATOS - Cursos y categorías
  // ========================================
  
  const allCourses = cursosEjemplo
  const categories = categoriasCursos
  
  // ========================================
  // FUNCIONES DE MANEJO - Event handlers
  // ========================================
  
  const handleSelectCourse = (course) => {
    if (onSelectCourse) {
      onSelectCourse(course)
      mostrarInfo(`Abriendo gestión de materiales: ${course.title}`, 'Materiales del Curso')
    }
  }
  
  // Función para obtener estadísticas de materiales (simuladas)
  const getMaterialStats = (courseId) => {
    // En producción, esto vendría de una API
    // Por ahora, simulamos datos basados en el ID del curso
    const baseModules = Math.floor(courseId % 5) + 3
    const baseLessons = baseModules * 4 + Math.floor(courseId % 3)
    
    return {
      modules: baseModules,
      lessons: baseLessons,
      totalDuration: `${baseLessons * 15} min`,
      publishedLessons: Math.floor(baseLessons * 0.85)
    }
  }
  
  // ========================================
  // CÁLCULOS - useMemo para optimización
  // ========================================
  
  // Filtrar y ordenar cursos
  const filteredCourses = useMemo(() => {
    let courses = [...allCourses]
    
    // Filtrar por categoría
    if (filterCategory !== 'all') {
      courses = courses.filter(course => course.category === filterCategory)
    }
    
    // Filtrar por término de búsqueda
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      courses = courses.filter(course =>
        course.title.toLowerCase().includes(term) ||
        course.description.toLowerCase().includes(term) ||
        course.instructor.toLowerCase().includes(term)
      )
    }
    
    return courses
  }, [searchTerm, filterCategory, allCourses])
  
  // ========================================
  // RENDERIZADO - Estructura JSX del componente
  // ========================================
  
  return (
    <FondoGradiente>
      <div className="space-y-6">
        {/* Encabezado */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Gestión Centralizada de Materiales</h2>
            <p className="text-gray-600 dark:text-white/80">Gestiona los materiales de todos tus cursos desde un solo lugar</p>
          </div>
        </div>
        
        {/* Barra de búsqueda y filtros */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Búsqueda */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-white/50" size={20} />
              <input
                type="text"
                placeholder="Buscar cursos por título, instructor, descripción..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-purple-500 dark:focus:border-purple-400 focus:bg-white dark:focus:bg-gray-800 transition-all"
              />
            </div>
            
            {/* Filtros */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <Filter size={18} className="text-gray-600 dark:text-white/70" />
                <span className="text-sm font-medium text-gray-700 dark:text-white/80">Filtrar:</span>
              </div>
              
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:border-purple-500 dark:focus:border-purple-400 transition-colors [&>option]:bg-gray-50 [&>option]:text-gray-900 dark:[&>option]:bg-gray-800 dark:[&>option]:text-white"
                style={{ color: 'inherit' }}
              >
                <option value="all" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Todas las categorías</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>
                    {cat.name}
                  </option>
                ))}
              </select>
              
              <span className="text-sm text-gray-600 dark:text-white/60">
                {filteredCourses.length} curso{filteredCourses.length !== 1 ? 's' : ''}
              </span>
            </div>
            
            {/* Selector de vista */}
            <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  viewMode === 'grid'
                    ? 'bg-purple-500/30 text-gray-900 dark:text-white'
                    : 'text-gray-700 dark:text-white/60 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                Cuadrícula
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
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
        
        {/* Contenido - Vista por categorías (grid) */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {categories.map((category) => {
              const Icon = category.icon
              const categoryCourses = filteredCourses.filter(course => course.category === category.id)
              
              return (
                <div
                  key={category.id}
                  className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300"
                >
                  {/* Encabezado de la categoría */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                      <Icon size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">{category.name}</h3>
                      <p className="text-sm text-gray-700 dark:text-gray-300">{category.description}</p>
                      <span className="text-xs text-gray-600 dark:text-white/70">{categoryCourses.length} cursos</span>
                    </div>
                  </div>
                  
                  {/* Lista de cursos */}
                  <div className="space-y-3">
                    {categoryCourses.length > 0 ? (
                      categoryCourses.map((course) => {
                        const stats = getMaterialStats(course.id)
                        
                        return (
                          <div
                            key={course.id}
                            className="group p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-purple-400 dark:hover:border-purple-500 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 bg-gray-50 dark:bg-gray-900 overflow-hidden cursor-pointer"
                            onClick={() => handleSelectCourse(course)}
                          >
                            <div className="flex items-start gap-3">
                              <div className="flex-1 min-w-0 overflow-hidden">
                                <h4 className="font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                                  {course.title}
                                </h4>
                                <p className="text-sm text-gray-700 dark:text-gray-300 mb-2 line-clamp-2">
                                  {course.description}
                                </p>
                                
                                {/* Estadísticas de materiales */}
                                <div className="flex items-center gap-4 text-xs text-gray-600 dark:text-white/70 flex-wrap mt-2">
                                  <div className="flex items-center gap-1">
                                    <Package size={12} />
                                    <span>{stats.modules} módulos</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <FileText size={12} />
                                    <span>{stats.lessons} lecciones</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Clock size={12} />
                                    <span>{stats.totalDuration}</span>
                                  </div>
                                </div>
                              </div>
                              
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleSelectCourse(course)
                                }}
                                className="p-1.5 text-gray-600 dark:text-white/60 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-500/20 rounded-lg transition-all duration-200 flex-shrink-0"
                                title="Gestionar materiales"
                              >
                                <BookOpen size={16} />
                              </button>
                            </div>
                          </div>
                        )
                      })
                    ) : (
                      <div className="text-center py-8 text-gray-600 dark:text-white/60">
                        <p className="text-sm">No hay cursos en esta categoría</p>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          /* Vista de lista */
          <div className="space-y-4">
            {filteredCourses.map((course) => {
              const stats = getMaterialStats(course.id)
              const category = categories.find(cat => cat.id === course.category)
              const CategoryIcon = category?.icon
              
              return (
                <div
                  key={course.id}
                  className="group p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-purple-400 dark:hover:border-purple-500 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 bg-gray-50 dark:bg-gray-900 overflow-hidden cursor-pointer"
                  onClick={() => handleSelectCourse(course)}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-1 min-w-0 overflow-hidden">
                      <div className="flex items-center gap-3 mb-2">
                        {CategoryIcon && (
                          <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center flex-shrink-0`}>
                            <CategoryIcon size={20} className="text-white" />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                            {course.title}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{course.instructor} • {category?.name}</p>
                        </div>
                      </div>
                      
                      <p className="text-sm text-gray-700 dark:text-gray-300 mb-3 line-clamp-2">
                        {course.description}
                      </p>
                      
                      {/* Estadísticas de materiales */}
                      <div className="flex items-center gap-6 text-sm text-gray-600 dark:text-white/70 flex-wrap">
                        <div className="flex items-center gap-1.5">
                          <Package size={14} />
                          <span>{stats.modules} módulos</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <FileText size={14} />
                          <span>{stats.lessons} lecciones</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock size={14} />
                          <span>{stats.totalDuration}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Users size={14} />
                          <span>{course.students} estudiantes</span>
                        </div>
                      </div>
                    </div>
                    
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleSelectCourse(course)
                      }}
                      className="p-2 text-gray-600 dark:text-white/60 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-500/20 rounded-lg transition-all duration-200 flex-shrink-0 flex items-center gap-2"
                      title="Gestionar materiales"
                    >
                      <BookOpen size={18} />
                      <span className="text-sm font-medium">Gestionar</span>
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              )
            })}
            
            {filteredCourses.length === 0 && (
              <div className="text-center py-12 text-gray-600 dark:text-white/60">
                <p className="text-lg mb-2">No se encontraron cursos</p>
                <p className="text-sm">Intenta ajustar los filtros o el término de búsqueda</p>
              </div>
            )}
          </div>
        )}
      </div>
    </FondoGradiente>
  )
}

export default MaterialesCentralizados
