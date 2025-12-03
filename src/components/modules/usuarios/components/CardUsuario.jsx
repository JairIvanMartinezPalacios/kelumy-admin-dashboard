// ========================================
// COMPONENTE CARD USUARIO - Tarjeta individual de usuario
// ========================================

import React from 'react'
import { Mail, Phone, Calendar, Eye, Edit, Trash2, MoreVertical } from 'lucide-react'
import { 
  getStatusIcon, 
  getStatusColor, 
  getStatusText, 
  getRoleIcon, 
  getRoleColor, 
  getRoleText,
  obtenerIniciales
} from '../utils/helpers'

const CardUsuario = ({ usuario, onVerDetalles, onEditar, onEliminar }) => {
  const StatusIcon = getStatusIcon(usuario.status)
  const RoleIcon = getRoleIcon(usuario.role)

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 p-6 hover:bg-white/15 transition-all">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4 flex-1">
          {/* Avatar */}
          <div className="w-12 h-12 bg-purple-500/30 rounded-full flex items-center justify-center border border-purple-400/50 flex-shrink-0">
            <span className="text-lg font-semibold text-white">
              {obtenerIniciales(usuario.name)}
            </span>
          </div>
          
          {/* Información del usuario */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <h3 className="text-lg font-semibold text-white">{usuario.name}</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(usuario.role)}`}>
                <RoleIcon size={12} className="inline mr-1" />
                {getRoleText(usuario.role)}
              </span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(usuario.status)}`}>
                <StatusIcon size={12} className="inline mr-1" />
                {getStatusText(usuario.status)}
              </span>
            </div>
            
            <div className="space-y-1 text-sm text-white/80">
              <p className="flex items-center gap-2">
                <Mail size={14} className="flex-shrink-0" />
                <span className="truncate">{usuario.email}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone size={14} className="flex-shrink-0" />
                {usuario.phone}
              </p>
              <p className="flex items-center gap-2">
                <Calendar size={14} className="flex-shrink-0" />
                Se unió: {new Date(usuario.joinDate).toLocaleDateString('es-MX')}
              </p>
              {usuario.role === 'student' && (
                <>
                  <p>Cursos inscritos: {usuario.coursesEnrolled}</p>
                  <p>Progreso promedio: {usuario.progress}%</p>
                </>
              )}
              {usuario.role === 'instructor' && (
                <>
                  <p>Cursos creados: {usuario.coursesCreated}</p>
                  <p>Estudiantes: {usuario.students}</p>
                  <p>Calificación: ⭐ {usuario.rating}</p>
                </>
              )}
              <p>Último acceso: {new Date(usuario.lastAccess).toLocaleDateString('es-MX')}</p>
            </div>
          </div>
        </div>
        
        {/* Acciones */}
        <div className="flex items-center gap-2 flex-shrink-0 ml-4">
          <button
            onClick={() => onVerDetalles(usuario)}
            className="p-2 text-white/60 hover:text-purple-400 hover:bg-white/10 rounded-lg transition-colors"
            title="Ver detalles"
          >
            <Eye size={18} />
          </button>
          <button
            onClick={() => onEditar(usuario)}
            className="p-2 text-white/60 hover:text-blue-400 hover:bg-white/10 rounded-lg transition-colors"
            title="Editar usuario"
          >
            <Edit size={18} />
          </button>
          <button
            onClick={() => onEliminar(usuario)}
            className="p-2 text-white/60 hover:text-red-400 hover:bg-white/10 rounded-lg transition-colors"
            title="Eliminar usuario"
          >
            <Trash2 size={18} />
          </button>
          <button
            className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            title="Más opciones"
          >
            <MoreVertical size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default CardUsuario

