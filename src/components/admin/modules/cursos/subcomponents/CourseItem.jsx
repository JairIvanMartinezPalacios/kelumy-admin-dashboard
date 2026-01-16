// ========================================
// SUBCOMPONENTE - CourseItem
// ========================================

import React from 'react'
import {
  BookOpen,
  Play,
  Users,
  Star,
  Calendar,
  Eye,
  Target,
  Edit,
  Copy,
  Trash2
} from 'lucide-react'
import { getStatusColor, getStatusText, getStatusIcon, getLevelColor } from '../utils/helpers'

const CourseItem = React.memo(({ course, onViewInfo, onViewLevels, onEdit, onSetActiveTab }) => {
  const StatusIcon = getStatusIcon(course.status)

  return (
    <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-6 hover:bg-white/90 dark:hover:bg-white/15 hover:shadow-2xl transition-all duration-300 group shadow-lg">
      <div className="flex gap-6">
        {/* Imagen del curso */}
        <div className="w-48 h-32 bg-gray-50 dark:bg-white/5 backdrop-blur-sm rounded-lg flex-shrink-0 relative overflow-hidden border border-gray-200/60 dark:border-white/20">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
            <BookOpen size={32} className="text-white" />
          </div>
          <div className="absolute top-2 right-2">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(course.status)}`}>
              <StatusIcon size={12} className="inline mr-1" />
              {getStatusText(course.status)}
            </span>
          </div>
          <div className="absolute bottom-2 left-2 right-2">
            <div className="flex items-center gap-2 text-white text-xs">
              <Play size={12} />
              <span>{course.duration}</span>
            </div>
          </div>
        </div>

        {/* Información del curso */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors mb-2 drop-shadow-sm">
                {course.title}
              </h3>
              <p className="text-gray-700 dark:text-white/80 mb-3 line-clamp-2 drop-shadow-sm">{course.description}</p>

              <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-white/70 mb-3">
                <span className="flex items-center gap-1">
                  <Users size={14} />
                  {course.students.toLocaleString()} estudiantes
                </span>
                <span className="flex items-center gap-1">
                  <Star size={14} className="text-yellow-600 dark:text-yellow-400" />
                  {course.rating} ({course.completionRate}% completado)
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={14} />
                  {new Date(course.lastUpdated).toLocaleDateString()}
                </span>
              </div>
            </div>

            {/* Precio */}
            <div className="text-right">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">{`$${course.price}`}</span>
                <span className="text-sm text-gray-600 dark:text-white/60 line-through">{`$${course.originalPrice}`}</span>
                <span className="text-xs bg-red-500/20 text-red-600 dark:text-red-400 px-2 py-1 rounded-full border border-red-500/30">
                  -{course.discount}%
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-white/70">{course.completionRate}% completación</p>
            </div>
          </div>

          {/* Información adicional */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-sm">
              <span className="font-medium text-gray-900 dark:text-white/90">Instructor: {course.instructor}</span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(course.level)}`}>
                {course.level}
              </span>
              <span className="text-gray-600 dark:text-white/70">{course.category}</span>
            </div>

            {/* Acciones */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => onViewInfo(course)}
                className="p-2 text-gray-600 dark:text-white/60 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-purple-500/20 rounded-lg transition-all duration-200"
                title="Ver información detallada"
              >
                <Eye size={18} />
              </button>
              <button
                onClick={() => onViewLevels(course)}
                className="p-2 text-gray-600 dark:text-white/60 hover:text-pink-600 dark:hover:text-pink-400 hover:bg-pink-500/20 rounded-lg transition-all duration-200"
                title="Ver niveles del curso"
              >
                <Target size={18} />
              </button>
              <button
                onClick={() => {
                  onEdit(course)
                  onSetActiveTab('editor')
                }}
                className="p-2 text-gray-600 dark:text-white/60 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-500/20 rounded-lg transition-all duration-200"
                title="Editar curso"
              >
                <Edit size={18} />
              </button>
              <button className="p-2 text-gray-600 dark:text-white/60 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-500/20 rounded-lg transition-all duration-200">
                <Copy size={18} />
              </button>
              <button className="p-2 text-gray-600 dark:text-white/60 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-500/20 rounded-lg transition-all duration-200">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
})

CourseItem.displayName = 'CourseItem'

export default CourseItem

