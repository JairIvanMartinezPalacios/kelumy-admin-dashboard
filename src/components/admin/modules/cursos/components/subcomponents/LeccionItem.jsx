// ========================================
// COMPONENTE - LeccionItem
// ========================================

import React from 'react'
import {
  Move,
  Eye,
  Play,
  Edit,
  Copy,
  Trash2,
  Clock,
  BarChart3
} from 'lucide-react'
import {
  getFileIcon,
  getStatusColor,
  getStatusText,
  getStatusIcon,
  getTypeColor,
  getTypeText
} from '../utils/ayudantes'

/**
 * Componente para mostrar una lección individual con funcionalidad de drag and drop
 * @param {Object} props - Propiedades del componente
 * @param {Object} props.lesson - Datos de la lección
 * @param {number} props.moduleId - ID del módulo al que pertenece
 * @param {number} props.lessonIndex - Índice de la lección en el módulo
 * @param {Function} props.onDragStart - Función cuando inicia el arrastre
 * @param {Function} props.onDragEnd - Función cuando termina el arrastre
 * @param {Function} props.onDragOver - Función cuando se arrastra sobre
 * @param {Function} props.onDrop - Función cuando se suelta
 * @param {number} props.draggedLesson - ID de la lección arrastrada
 * @param {number} props.draggedLessonModuleId - ID del módulo de la lección arrastrada
 * @param {number} props.dragOverLessonIndex - Índice de la lección sobre la que se arrastra
 * @param {number} props.dragOverLessonModuleId - ID del módulo sobre el que se arrastra
 * @param {Function} props.toggleLessonPreview - Función para alternar vista previa
 * @param {Function} props.handlePlayLesson - Función para reproducir lección
 * @param {Function} props.handleEditLesson - Función para editar lección
 * @param {Function} props.handleDuplicateLesson - Función para duplicar lección
 * @param {Function} props.handleDeleteLesson - Función para eliminar lección
 */
const LeccionItem = ({
  lesson,
  moduleId,
  lessonIndex,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDrop,
  draggedLesson,
  draggedLessonModuleId,
  dragOverLessonIndex,
  dragOverLessonModuleId,
  toggleLessonPreview,
  handlePlayLesson,
  handleEditLesson,
  handleDuplicateLesson,
  handleDeleteLesson
}) => {
  const FileIcon = getFileIcon(lesson.type)
  const StatusIcon = getStatusIcon(lesson.status)
  const isDragged = draggedLesson === lesson.id && draggedLessonModuleId === moduleId
  const isDragOver = dragOverLessonIndex === lessonIndex && dragOverLessonModuleId === moduleId && draggedLessonModuleId === moduleId

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, lesson.id, moduleId)}
      onDragEnd={onDragEnd}
      onDragOver={(e) => onDragOver(e, lessonIndex, moduleId)}
      onDrop={(e) => onDrop(e, moduleId, lessonIndex)}
      className={`flex items-center justify-between p-4 backdrop-blur-sm rounded-lg transition-all duration-300 group border ${
        isDragged
          ? 'opacity-50 bg-purple-500/20 border-purple-400/50 dark:border-purple-400/50'
          : isDragOver
          ? 'bg-purple-500/30 dark:bg-purple-500/30 border-purple-400/70 dark:border-purple-400/70 border-2 scale-105'
          : 'bg-gray-50/80 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 border-gray-200/60 dark:border-white/20'
      } cursor-move`}
    >
      <div className="flex items-center gap-4 flex-1">
        <div className="flex items-center gap-2">
          <Move size={16} className={`${isDragged ? 'text-purple-600 dark:text-purple-400' : 'text-gray-600 dark:text-white/60'} cursor-grab active:cursor-grabbing`} />
          <FileIcon size={20} className="text-gray-700 dark:text-white/80" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-medium text-gray-900 dark:text-white truncate drop-shadow-sm">{lesson.title}</h4>
            {lesson.isPreview && (
              <span className="px-2 py-1 bg-blue-500/20 text-blue-600 dark:text-blue-400 text-xs rounded-full border border-blue-400/30">
                Vista previa
              </span>
            )}
          </div>

          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-white/70">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(lesson.type)}`}>
              {getTypeText(lesson.type)}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {lesson.duration}
            </span>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(lesson.status)}`}>
              <StatusIcon size={12} className="inline mr-1" />
              {getStatusText(lesson.status)}
            </span>
            {lesson.views > 0 && (
              <span className="flex items-center gap-1">
                <Eye size={12} />
                {lesson.views} vistas
              </span>
            )}
            {lesson.completion > 0 && (
              <span className="flex items-center gap-1">
                <BarChart3 size={12} />
                {lesson.completion}% completado
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => toggleLessonPreview(moduleId, lesson.id)}
          className={`p-2 rounded-lg transition-colors ${
            lesson.isPreview
              ? 'text-blue-600 dark:text-blue-400 bg-blue-500/20 border border-blue-400/30'
              : 'text-gray-600 dark:text-white/60 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-500/20 hover:border hover:border-blue-400/30'
          }`}
          title={lesson.isPreview ? 'Quitar vista previa' : 'Marcar como vista previa'}
        >
          <Eye size={16} />
        </button>

        <button
          onClick={() => handlePlayLesson(moduleId, lesson.id)}
          className="p-2 text-gray-600 dark:text-white/60 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-purple-500/20 hover:border hover:border-purple-400/30 rounded-lg transition-colors"
          title="Reproducir lección"
        >
          <Play size={16} />
        </button>

        <button
          onClick={() => handleEditLesson(moduleId, lesson.id)}
          className="p-2 text-gray-600 dark:text-white/60 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-500/20 hover:border hover:border-blue-400/30 rounded-lg transition-colors"
          title="Editar lección"
        >
          <Edit size={16} />
        </button>

        <button
          onClick={() => handleDuplicateLesson(moduleId, lesson.id)}
          className="p-2 text-gray-600 dark:text-white/60 hover:text-gray-900 dark:hover:text-white/80 hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-colors"
          title="Duplicar lección"
        >
          <Copy size={16} />
        </button>

        <button
          onClick={() => handleDeleteLesson(moduleId, lesson.id)}
          className="p-2 text-gray-600 dark:text-white/60 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-500/20 hover:border hover:border-red-400/30 rounded-lg transition-colors"
          title="Eliminar lección"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  )
}

export default LeccionItem

