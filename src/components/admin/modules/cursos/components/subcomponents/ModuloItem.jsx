// ========================================
// COMPONENTE - ModuloItem
// ========================================

import React from 'react'
import {
  Move,
  Folder,
  Clock,
  File,
  Edit,
  Copy,
  Trash2,
  Lock,
  Globe,
  Plus
} from 'lucide-react'
import LeccionItem from './LeccionItem'

/**
 * Componente para mostrar un módulo con sus lecciones y funcionalidad de drag and drop
 * @param {Object} props - Propiedades del componente
 * @param {Object} props.module - Datos del módulo
 * @param {number} props.moduleIndex - Índice del módulo
 * @param {number} props.draggedModule - ID del módulo arrastrado
 * @param {number} props.draggedLesson - ID de la lección arrastrada
 * @param {number} props.draggedLessonModuleId - ID del módulo de la lección arrastrada
 * @param {number} props.dragOverModule - ID del módulo sobre el que se arrastra
 * @param {number} props.dragOverLessonIndex - Índice de la lección sobre la que se arrastra
 * @param {number} props.dragOverLessonModuleId - ID del módulo sobre el que se arrastra
 * @param {Function} props.handleModuleDragStart - Función cuando inicia el arrastre del módulo
 * @param {Function} props.handleModuleDragEnd - Función cuando termina el arrastre del módulo
 * @param {Function} props.handleModuleDragOver - Función cuando se arrastra sobre el módulo
 * @param {Function} props.handleModuleDrop - Función cuando se suelta el módulo
 * @param {Function} props.handleLessonDragStart - Función cuando inicia el arrastre de la lección
 * @param {Function} props.handleLessonDragEnd - Función cuando termina el arrastre de la lección
 * @param {Function} props.handleLessonDragOver - Función cuando se arrastra sobre la lección
 * @param {Function} props.handleLessonDrop - Función cuando se suelta la lección
 * @param {Function} props.handleModuleDropZoneDragOver - Función para la zona de drop del módulo
 * @param {Function} props.handleModuleDropZoneDrop - Función cuando se suelta en la zona de drop
 * @param {Function} props.handleModuleDropZoneDragLeave - Función cuando se sale de la zona de drop
 * @param {Function} props.toggleModulePublish - Función para alternar publicación del módulo
 * @param {Function} props.handleEditModule - Función para editar módulo
 * @param {Function} props.handleDuplicateModule - Función para duplicar módulo
 * @param {Function} props.handleDeleteModule - Función para eliminar módulo
 * @param {Function} props.addLesson - Función para agregar lección
 * @param {Function} props.toggleLessonPreview - Función para alternar vista previa de lección
 * @param {Function} props.handlePlayLesson - Función para reproducir lección
 * @param {Function} props.handleEditLesson - Función para editar lección
 * @param {Function} props.handleDuplicateLesson - Función para duplicar lección
 * @param {Function} props.handleDeleteLesson - Función para eliminar lección
 */
const ModuloItem = ({
  module,
  moduleIndex,
  draggedModule,
  draggedLesson,
  draggedLessonModuleId,
  dragOverModule,
  dragOverLessonIndex,
  dragOverLessonModuleId,
  handleModuleDragStart,
  handleModuleDragEnd,
  handleModuleDragOver,
  handleModuleDrop,
  handleLessonDragStart,
  handleLessonDragEnd,
  handleLessonDragOver,
  handleLessonDrop,
  handleModuleDropZoneDragOver,
  handleModuleDropZoneDrop,
  handleModuleDropZoneDragLeave,
  toggleModulePublish,
  handleEditModule,
  handleDuplicateModule,
  handleDeleteModule,
  addLesson,
  toggleLessonPreview,
  handlePlayLesson,
  handleEditLesson,
  handleDuplicateLesson,
  handleDeleteLesson
}) => {
  const isDragged = draggedModule === module.id
  const isDragOver = dragOverModule === module.id && draggedLesson && draggedLessonModuleId === module.id

  return (
    <div
      draggable
      onDragStart={(e) => handleModuleDragStart(e, module.id)}
      onDragEnd={handleModuleDragEnd}
      onDragOver={handleModuleDragOver}
      onDrop={(e) => handleModuleDrop(e, module.id)}
      className={`backdrop-blur-xl rounded-xl border p-6 transition-all duration-300 shadow-lg mt-6 ${
        isDragged
          ? 'opacity-50 bg-purple-500/20 border-purple-400/50 dark:border-purple-400/50'
          : isDragOver
          ? 'bg-purple-500/30 dark:bg-purple-500/30 border-purple-400/70 dark:border-purple-400/70 border-2 scale-105'
          : 'bg-white/80 dark:bg-white/10 hover:bg-white/90 dark:hover:bg-white/15 hover:shadow-2xl border-gray-200/60 dark:border-white/20 hover-lift'
      } cursor-move`}
    >
      {/* Encabezado del módulo */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4 flex-1">
          <div className="flex items-center gap-2">
            <Move size={16} className={`${isDragged ? 'text-purple-600 dark:text-purple-400' : 'text-gray-600 dark:text-white/60'} cursor-grab active:cursor-grabbing`} />
            <Folder size={20} className="text-purple-600 dark:text-purple-400" />
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white drop-shadow-sm">{module.title}</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                module.isPublished ? 'text-green-600 dark:text-green-400 bg-green-500/20 border border-green-400/30' : 'text-yellow-600 dark:text-yellow-400 bg-yellow-500/20 border border-yellow-400/30'
              }`}>
                {module.isPublished ? 'Publicado' : 'Borrador'}
              </span>
            </div>
            <p className="text-gray-600 dark:text-white/80 text-sm drop-shadow-sm">{module.description}</p>
            <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-white/70 mt-1">
              <span className="flex items-center gap-1">
                <Clock size={12} />
                {module.duration}
              </span>
              <span className="flex items-center gap-1">
                <File size={12} />
                {module.lessons.length} lecciones
              </span>
            </div>
          </div>
        </div>

        {/* Botones de acción del módulo */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={() => toggleModulePublish(module.id)}
            className={`p-2 rounded-lg transition-all duration-200 ${
              module.isPublished
                ? 'text-green-600 dark:text-green-400 hover:bg-green-500/20 hover:border hover:border-green-400/30'
                : 'text-yellow-600 dark:text-yellow-400 hover:bg-yellow-500/20 hover:border hover:border-yellow-400/30'
            }`}
            title={module.isPublished ? 'Despublicar módulo' : 'Publicar módulo'}
          >
            {module.isPublished ? <Globe size={18} /> : <Lock size={18} />}
          </button>
          <button
            onClick={() => handleEditModule(module.id)}
            className="p-2 text-gray-600 dark:text-white/60 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-500/20 rounded-lg transition-all duration-200"
            title="Editar módulo"
          >
            <Edit size={18} />
          </button>
          <button
            onClick={() => handleDuplicateModule(module.id)}
            className="p-2 text-gray-600 dark:text-white/60 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-purple-500/20 rounded-lg transition-all duration-200"
            title="Duplicar módulo"
          >
            <Copy size={18} />
          </button>
          <button
            onClick={() => handleDeleteModule(module.id)}
            className="p-2 text-gray-600 dark:text-white/60 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-500/20 rounded-lg transition-all duration-200"
            title="Eliminar módulo"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {/* Lecciones del módulo */}
      <div
        className={`space-y-2 mt-4 p-4 rounded-lg transition-all duration-200 ${
          isDragOver && draggedLessonModuleId === module.id
            ? 'bg-purple-500/10 dark:bg-purple-500/10 border-2 border-dashed border-purple-400/50 dark:border-purple-400/50'
            : draggedLesson && draggedLessonModuleId !== module.id
            ? 'bg-red-500/5 dark:bg-red-500/5 border-2 border-dashed border-red-400/30 dark:border-red-400/30 opacity-60'
            : ''
        }`}
        onDragOver={(e) => handleModuleDropZoneDragOver(e, module.id)}
        onDrop={(e) => handleModuleDropZoneDrop(e, module.id)}
        onDragLeave={handleModuleDropZoneDragLeave}
        title={draggedLesson && draggedLessonModuleId !== module.id ? 'Las lecciones solo se pueden mover dentro de su propio módulo' : ''}
      >
        {module.lessons.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-white/40 border-2 border-dashed border-gray-300 dark:border-white/20 rounded-lg">
            <p className="text-sm">Arrastra lecciones aquí o haz clic en "+ Agregar Lección"</p>
          </div>
        ) : (
          module.lessons.map((lesson, lessonIndex) => (
            <LeccionItem
              key={lesson.id}
              lesson={lesson}
              moduleId={module.id}
              lessonIndex={lessonIndex}
              onDragStart={handleLessonDragStart}
              onDragEnd={handleLessonDragEnd}
              onDragOver={handleLessonDragOver}
              onDrop={handleLessonDrop}
              draggedLesson={draggedLesson}
              draggedLessonModuleId={draggedLessonModuleId}
              dragOverLessonIndex={dragOverLessonIndex}
              dragOverLessonModuleId={dragOverLessonModuleId}
              toggleLessonPreview={toggleLessonPreview}
              handlePlayLesson={handlePlayLesson}
              handleEditLesson={handleEditLesson}
              handleDuplicateLesson={handleDuplicateLesson}
              handleDeleteLesson={handleDeleteLesson}
            />
          ))
        )}
      </div>

      {/* Botón para agregar lección */}
      <button
        onClick={() => {
          const newLesson = {
            id: Date.now(),
            title: 'Nueva Lección',
            type: 'video',
            duration: '0:00',
            status: 'draft',
            file: '',
            isPreview: false,
            views: 0,
            completion: 0
          }
          addLesson(module.id, newLesson)
        }}
        className="w-full mt-4 p-3 border-2 border-dashed border-gray-300 dark:border-white/20 rounded-lg text-gray-600 dark:text-white/60 hover:border-purple-400 dark:hover:border-purple-400 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-purple-500/10 transition-all duration-200 flex items-center justify-center gap-2"
      >
        <Plus size={16} />
        Agregar Lección
      </button>
    </div>
  )
}

export default ModuloItem

