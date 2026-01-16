// ========================================
// IMPORTS - Importaciones de dependencias
// ========================================

import React from 'react'

// Importa iconos de la librería Lucide React para la interfaz de usuario
import {
  ArrowLeft,      // Icono de flecha izquierda para retroceso
  BookOpen,       // Icono de libro para cursos
  Users,          // Icono de usuarios para estudiantes
  Clock,          // Icono de reloj para duración
  Star,           // Icono de estrella para calificaciones
  Calendar,       // Icono de calendario para fechas
  TrendingUp      // Icono de tendencia para aprobación
} from 'lucide-react'

// Importa componentes compartidos
import FondoGradiente from '@/components/common/FondoGradiente'

// Importa componentes del módulo de cursos
import MaterialesCurso from './MaterialesCurso'

// ========================================
// COMPONENTE - VistaCursoMateriales
// ========================================

// Define el componente funcional VistaCursoMateriales que combina información del curso con gestión de materiales
// Recibe props: course (objeto del curso), onBack (función para regresar)
const VistaCursoMateriales = ({ course, onBack }) => {
  
  // ========================================
  // RENDERIZADO - Estructura JSX del componente
  // ========================================
  
  if (!course) {
    return (
      <FondoGradiente>
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-white/80">No se ha seleccionado un curso</p>
        </div>
      </FondoGradiente>
    )
  }
  
  return (
    <FondoGradiente>
      <div className="relative z-10 space-y-6">
        {/* Header con navegación */}
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl border-b border-gray-200/60 dark:border-white/20 px-6 py-4 rounded-t-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="flex items-center gap-2 text-gray-600 dark:text-white/80 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                <ArrowLeft size={20} />
                <span className="font-medium">Volver</span>
              </button>
            </div>
          </div>
        </div>
        
        {/* Información básica del curso */}
        <div className="max-w-7xl mx-auto px-6 pb-6">
          <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-2xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg mb-6">
            {/* Título y descripción */}
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">{course.title}</h1>
              <p className="text-gray-700 dark:text-white/80 leading-relaxed">{course.description}</p>
            </div>
            
            {/* Características del curso */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 bg-blue-500/20 text-blue-600 dark:text-blue-400 px-3 py-2 rounded-lg text-sm font-medium border border-blue-400/30">
                <Users size={16} />
                <span>{course.modality || 'En línea'}</span>
              </div>
              <div className="flex items-center gap-2 bg-green-500/20 text-green-600 dark:text-green-400 px-3 py-2 rounded-lg text-sm font-medium border border-green-400/30">
                <Calendar size={16} />
                <span>+ {course.classes || '18'} clases</span>
              </div>
              <div className="flex items-center gap-2 bg-purple-500/20 text-purple-600 dark:text-purple-400 px-3 py-2 rounded-lg text-sm font-medium border border-purple-400/30">
                <Clock size={16} />
                <span>{course.hoursPerDay || '2-3 horas'}</span>
              </div>
              <div className="flex items-center gap-2 bg-orange-500/20 text-orange-600 dark:text-orange-400 px-3 py-2 rounded-lg text-sm font-medium border border-orange-400/30">
                <Calendar size={16} />
                <span>{course.months || '3 meses'}</span>
              </div>
              <div className="flex items-center gap-2 bg-pink-500/20 text-pink-600 dark:text-pink-400 px-3 py-2 rounded-lg text-sm font-medium border border-pink-400/30">
                <TrendingUp size={16} />
                <span>{course.performance || '95% aprobación'}</span>
              </div>
            </div>
            
            {/* Información adicional */}
            <div className="mt-6 pt-6 border-t border-gray-200/60 dark:border-white/20 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-gray-600 dark:text-white/60 mb-1">Instructor</p>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{course.instructor}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 dark:text-white/60 mb-1">Categoría</p>
                <p className="text-sm font-semibold text-gray-900 dark:text-white capitalize">{course.category}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 dark:text-white/60 mb-1">Nivel</p>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{course.level}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 dark:text-white/60 mb-1">Calificación</p>
                <div className="flex items-center gap-1">
                  <Star size={14} className="text-yellow-600 dark:text-yellow-400 fill-current" />
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{course.rating || '4.8'}</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Gestión de materiales - Sin wrapper adicional ya que MaterialesCurso maneja su propio FondoGradiente cuando está embebido */}
          <MaterialesCurso courseId={course.id} course={course} />
        </div>
      </div>
    </FondoGradiente>
  )
}

export default VistaCursoMateriales
