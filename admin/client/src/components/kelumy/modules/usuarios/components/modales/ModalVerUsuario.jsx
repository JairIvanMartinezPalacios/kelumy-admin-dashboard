// ========================================
// COMPONENTE MODAL VER USUARIO - Vista detallada de usuario
// ========================================

import React from 'react'
import { X, Mail, Phone, Calendar } from 'lucide-react'
import { 
  getStatusIcon, 
  getStatusColor, 
  getStatusText, 
  getRoleIcon, 
  getRoleColor, 
  getRoleText,
  obtenerIniciales
} from '../../utils/helpers'

const ModalVerUsuario = ({ isOpen, onClose, usuario }) => {
  if (!isOpen || !usuario) return null

  const StatusIcon = getStatusIcon(usuario.status)
  const RoleIcon = getRoleIcon(usuario.role)

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-[9999] flex items-start justify-center pt-20 md:pt-24 px-4 pb-4">
      <div className="bg-gradient-to-br from-gray-900/98 via-purple-900/20 to-gray-900/98 backdrop-blur-2xl rounded-3xl border border-white/30 w-[95vw] sm:w-full max-w-2xl max-h-[90vh] sm:max-h-[85vh] overflow-y-auto shadow-2xl">
        <div className="p-6 border-b border-white/20 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Detalles del Usuario</h2>
          <button
            onClick={onClose}
            className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          {/* Avatar y nombre */}
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-purple-500/30 rounded-full flex items-center justify-center border border-purple-400/50">
              <span className="text-2xl font-semibold text-white">
                {obtenerIniciales(usuario.name)}
              </span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">{usuario.name}</h3>
              <div className="flex gap-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRoleColor(usuario.role)}`}>
                  <RoleIcon size={14} className="inline mr-1" />
                  {getRoleText(usuario.role)}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(usuario.status)}`}>
                  <StatusIcon size={14} className="inline mr-1" />
                  {getStatusText(usuario.status)}
                </span>
              </div>
            </div>
          </div>
          
          {/* Información de contacto */}
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-white mb-3">Información de Contacto</h4>
            <div className="space-y-2">
              <p className="flex items-center gap-3 text-white/80">
                <Mail size={18} className="text-white/60" />
                {usuario.email}
              </p>
              <p className="flex items-center gap-3 text-white/80">
                <Phone size={18} className="text-white/60" />
                {usuario.phone}
              </p>
              <p className="flex items-center gap-3 text-white/80">
                <Calendar size={18} className="text-white/60" />
                Se unió: {new Date(usuario.joinDate).toLocaleDateString('es-MX', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
          </div>
          
          {/* Información específica por rol */}
          {usuario.role === 'student' && (
            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-white mb-3">Información Académica</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-lg p-4">
                  <p className="text-white/60 text-sm mb-1">Cursos Inscritos</p>
                  <p className="text-2xl font-bold text-white">{usuario.coursesEnrolled}</p>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <p className="text-white/60 text-sm mb-1">Progreso Promedio</p>
                  <p className="text-2xl font-bold text-white">{usuario.progress}%</p>
                </div>
              </div>
            </div>
          )}
          
          {usuario.role === 'instructor' && (
            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-white mb-3">Estadísticas de Instructor</h4>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white/5 rounded-lg p-4">
                  <p className="text-white/60 text-sm mb-1">Cursos Creados</p>
                  <p className="text-2xl font-bold text-white">{usuario.coursesCreated}</p>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <p className="text-white/60 text-sm mb-1">Estudiantes</p>
                  <p className="text-2xl font-bold text-white">{usuario.students}</p>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <p className="text-white/60 text-sm mb-1">Calificación</p>
                  <p className="text-2xl font-bold text-white">⭐ {usuario.rating}</p>
                </div>
              </div>
            </div>
          )}
          
          {/* Último acceso */}
          <div className="pt-4 border-t border-white/20">
            <p className="text-white/60 text-sm">
              Último acceso: {new Date(usuario.lastAccess).toLocaleDateString('es-MX', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
          </div>
          
          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ModalVerUsuario

