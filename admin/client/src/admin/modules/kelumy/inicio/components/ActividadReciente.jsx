// ========================================
// COMPONENTE - Actividad Reciente
// ========================================

import React from 'react'
import { Users, BookOpen, Award } from 'lucide-react'

const ActividadReciente = () => {
  const actividades = [
    {
      icon: Users,
      iconColor: 'green',
      titulo: 'Nuevo usuario registrado',
      descripcion: 'Juan Pérez se registró hace 2 horas',
      tiempo: 'Hace 2h'
    },
    {
      icon: BookOpen,
      iconColor: 'blue',
      titulo: 'Nuevo curso publicado',
      descripcion: '"JavaScript Avanzado" por Dr. María González',
      tiempo: 'Hace 4h'
    },
    {
      icon: Award,
      iconColor: 'purple',
      titulo: 'Certificado emitido',
      descripcion: 'Ana Martínez completó "React Fundamentals"',
      tiempo: 'Hace 1 día'
    }
  ]

  const getIconBgColor = (color) => {
    const colors = {
      green: 'bg-green-500/20',
      blue: 'bg-blue-500/20',
      purple: 'bg-purple-500/20'
    }
    return colors[color] || 'bg-white/10'
  }

  const getIconColor = (color) => {
    const colors = {
      green: 'text-green-400',
      blue: 'text-blue-400',
      purple: 'text-purple-400'
    }
    return colors[color] || 'text-white/60'
  }

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
      <h3 className="text-xl font-semibold text-white mb-6">Actividad Reciente</h3>
      <div className="space-y-4">
        {actividades.map((actividad, index) => {
          const Icon = actividad.icon
          return (
            <div key={index} className="flex items-center justify-between bg-white/5 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 ${getIconBgColor(actividad.iconColor)} rounded-lg`}>
                  <Icon className={`w-4 h-4 ${getIconColor(actividad.iconColor)}`} />
                </div>
                <div>
                  <p className="text-white font-medium">{actividad.titulo}</p>
                  <p className="text-white/70 text-sm">{actividad.descripcion}</p>
                </div>
              </div>
              <span className="text-white/60 text-sm">{actividad.tiempo}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ActividadReciente

