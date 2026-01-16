// ========================================
// COMPONENTE - Modal de Alertas y Notificaciones
// ========================================

import React, { useState } from 'react'
import {
  X,
  Bell,
  AlertCircle,
  CheckCircle,
  Info,
  AlertTriangle,
  Filter,
  Settings,
  Trash2,
  CheckCheck,
  Clock
} from 'lucide-react'
import '../../../../../../styles/animaciones.css'

const ModalAlertas = ({ isOpen, onClose }) => {
  const [filter, setFilter] = useState('all') // all, unread, important
  const [alertas, setAlertas] = useState([
    {
      id: 1,
      type: 'warning',
      title: 'Stock Bajo en Producto',
      message: 'El producto "Curso de React" tiene menos de 10 unidades disponibles',
      time: 'Hace 5 minutos',
      read: false,
      important: true
    },
    {
      id: 2,
      type: 'info',
      title: 'Nuevo Estudiante Inscrito',
      message: 'Juan Pérez se ha inscrito en el curso "Cálculo Diferencial"',
      time: 'Hace 15 minutos',
      read: false,
      important: false
    },
    {
      id: 3,
      type: 'success',
      title: 'Pago Procesado',
      message: 'Pago de $199 USD procesado exitosamente para el curso "Física General"',
      time: 'Hace 1 hora',
      read: true,
      important: false
    },
    {
      id: 4,
      type: 'error',
      title: 'Error en Sistema de Pagos',
      message: 'Se detectó un error en el procesamiento de pagos. Revisar logs.',
      time: 'Hace 2 horas',
      read: false,
      important: true
    },
    {
      id: 5,
      type: 'info',
      title: 'Nueva Certificación Completada',
      message: 'María García ha completado la certificación "Programación Web"',
      time: 'Hace 3 horas',
      read: true,
      important: false
    },
    {
      id: 6,
      type: 'warning',
      title: 'Clase Próxima',
      message: 'La clase "React Avanzado" comenzará en 30 minutos',
      time: 'Hace 4 horas',
      read: false,
      important: true
    }
  ])

  if (!isOpen) return null

  const getTypeIcon = (type) => {
    switch (type) {
      case 'error':
        return AlertCircle
      case 'warning':
        return AlertTriangle
      case 'success':
        return CheckCircle
      case 'info':
      default:
        return Info
    }
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'error':
        return 'text-red-400 bg-red-500/20 border-red-500/30'
      case 'warning':
        return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30'
      case 'success':
        return 'text-green-400 bg-green-500/20 border-green-500/30'
      case 'info':
      default:
        return 'text-blue-400 bg-blue-500/20 border-blue-500/30'
    }
  }

  const filteredAlertas = alertas.filter(alerta => {
    if (filter === 'unread') return !alerta.read
    if (filter === 'important') return alerta.important
    return true
  })

  const unreadCount = alertas.filter(a => !a.read).length

  const markAsRead = (id) => {
    setAlertas(alertas.map(a => a.id === id ? { ...a, read: true } : a))
  }

  const markAllAsRead = () => {
    setAlertas(alertas.map(a => ({ ...a, read: true })))
  }

  const deleteAlerta = (id) => {
    setAlertas(alertas.filter(a => a.id !== id))
  }

  return (
    <div 
      className="fixed inset-0 bg-gray-900/60 dark:bg-black/60 backdrop-blur-md z-[9999] flex items-start justify-center pt-20 md:pt-24 px-4 md:px-6 pb-4 md:pb-6 animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-white/80 dark:bg-[#1e081d] border border-gray-200/60 dark:border-white/30 rounded-3xl w-[calc(100vw-80px)] sm:w-[calc(100vw-120px)] lg:w-[calc(100vw-320px)] xl:w-[calc(100vw-352px)] max-w-4xl h-[90vh] sm:h-[85vh] shadow-2xl dark:shadow-black/50 animate-scale-in flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200/60 dark:border-white/20 flex items-center justify-between bg-gradient-to-r from-purple-100/80 via-pink-100/60 to-purple-100/80 dark:from-purple-900/40 dark:via-pink-900/30 dark:to-purple-900/40 flex-shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-600 to-orange-600 flex items-center justify-center shadow-lg relative">
              <Bell size={28} className="text-white" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold animate-pulse">
                  {unreadCount}
                </span>
              )}
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Alertas y Notificaciones</h3>
              <p className="text-sm text-gray-600 dark:text-white/70 mt-1">
                {unreadCount > 0 ? `${unreadCount} alertas sin leer` : 'Todas las alertas leídas'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="px-4 py-2 rounded-lg bg-white dark:bg-white/10 hover:bg-gray-100 dark:hover:bg-white/20 text-gray-700 dark:text-white transition-all duration-200 flex items-center gap-2 text-sm"
              >
                <CheckCheck className="w-4 h-4" />
                Marcar todas
              </button>
            )}
            <button
              onClick={() => {}}
              className="p-2 hover:bg-gray-100 dark:hover:bg-white/20 rounded-lg transition-all text-gray-600 dark:text-white/70 hover:text-gray-900 dark:hover:text-white"
            >
              <Settings className="w-5 h-5" />
            </button>
            <button 
              onClick={onClose}
              className="p-2.5 hover:bg-gray-100 dark:hover:bg-white/20 rounded-xl transition-all text-gray-600 dark:text-white/70 hover:text-gray-900 dark:hover:text-white hover:rotate-90 duration-300"
            >
              <X size={26} />
            </button>
          </div>
        </div>

        {/* Filtros */}
        <div className="px-6 py-4 border-b border-gray-200/60 dark:border-white/20 flex items-center gap-3 flex-wrap bg-gray-50/80 dark:bg-white/5 flex-shrink-0">
          <Filter className="w-5 h-5 text-gray-600 dark:text-white/70" />
          {[
            { id: 'all', label: 'Todas' },
            { id: 'unread', label: 'No leídas', count: unreadCount },
            { id: 'important', label: 'Importantes' }
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 rounded-lg border-2 transition-all duration-200 text-sm font-medium ${
                filter === f.id
                  ? 'border-purple-500 bg-purple-500/20 text-gray-900 dark:text-white'
                  : 'border-gray-200/60 dark:border-white/20 bg-white dark:bg-white/5 text-gray-700 dark:text-white/70 hover:border-gray-300 dark:hover:border-white/40 hover:bg-gray-100 dark:hover:bg-white/10'
              }`}
            >
              {f.label}
              {f.count !== undefined && f.count > 0 && (
                <span className="ml-2 px-2 py-0.5 rounded-full bg-red-500 text-white text-xs">
                  {f.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Lista de Alertas */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          {filteredAlertas.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <Bell className="w-16 h-16 text-gray-300 dark:text-white/20 mb-4" />
              <h4 className="text-gray-900 dark:text-white font-semibold mb-2">No hay alertas</h4>
              <p className="text-gray-600 dark:text-white/60 text-sm">Todas las alertas están al día</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredAlertas.map(alerta => {
                const Icon = getTypeIcon(alerta.type)
                const colorClasses = getTypeColor(alerta.type)
                
                return (
                  <div
                    key={alerta.id}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                      alerta.read
                        ? 'bg-gray-50/80 dark:bg-white/5 border-gray-200/60 dark:border-white/10'
                        : 'bg-white dark:bg-white/10 border-gray-200/60 dark:border-white/20 shadow-lg'
                    } ${colorClasses}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-2 rounded-lg ${colorClasses} flex-shrink-0`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <h4 className={`font-semibold ${alerta.read ? 'text-gray-700 dark:text-white/80' : 'text-gray-900 dark:text-white'}`}>
                            {alerta.title}
                          </h4>
                          {alerta.important && !alerta.read && (
                            <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-600 dark:text-red-400 text-xs font-medium border border-red-500/30 flex-shrink-0">
                              Importante
                            </span>
                          )}
                        </div>
                        <p className={`text-sm mb-2 ${alerta.read ? 'text-gray-600 dark:text-white/60' : 'text-gray-700 dark:text-white/80'}`}>
                          {alerta.message}
                        </p>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-white/50">
                            <Clock className="w-3 h-3" />
                            {alerta.time}
                          </div>
                          <div className="flex items-center gap-2">
                            {!alerta.read && (
                              <button
                                onClick={() => markAsRead(alerta.id)}
                                className="text-xs text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
                              >
                                Marcar como leída
                              </button>
                            )}
                            <button
                              onClick={() => deleteAlerta(alerta.id)}
                              className="text-xs text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors flex items-center gap-1"
                            >
                              <Trash2 className="w-3 h-3" />
                              Eliminar
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200/60 dark:border-white/20 flex items-center justify-between bg-gray-50/80 dark:bg-white/5 flex-shrink-0">
          <p className="text-gray-600 dark:text-white/60 text-sm">
            {filteredAlertas.length} {filteredAlertas.length === 1 ? 'alerta' : 'alertas'} {filter === 'all' ? 'en total' : filter === 'unread' ? 'sin leer' : 'importantes'}
          </p>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-200"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  )
}

export default ModalAlertas

