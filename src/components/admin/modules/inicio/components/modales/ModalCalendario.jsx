// ========================================
// COMPONENTE - Modal de Calendario Rápido
// ========================================

import React, { useState } from 'react'
import {
  X,
  Calendar,
  Plus,
  Clock,
  MapPin,
  Users,
  Video,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Filter
} from 'lucide-react'
import '../../../../../../styles/animaciones.css'

const ModalCalendario = ({ isOpen, onClose }) => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [viewMode, setViewMode] = useState('month') // month, week, day
  const [selectedEvent, setSelectedEvent] = useState(null)

  if (!isOpen) return null

  // Eventos de ejemplo
  const eventos = [
    {
      id: 1,
      title: 'Clase en Vivo: React Avanzado',
      date: new Date(2024, 0, 15, 10, 0),
      duration: 120,
      type: 'clase',
      instructor: 'Dr. María González',
      students: 45,
      link: 'https://meet.example.com/react-avanzado'
    },
    {
      id: 2,
      title: 'Webinar: Inteligencia Artificial',
      date: new Date(2024, 0, 18, 15, 0),
      duration: 90,
      type: 'webinar',
      instructor: 'Dr. Alex Chen',
      students: 120,
      link: 'https://meet.example.com/ia-webinar'
    },
    {
      id: 3,
      title: 'Taller: Diseño UX/UI',
      date: new Date(2024, 0, 20, 14, 0),
      duration: 180,
      type: 'taller',
      instructor: 'Ana Martínez',
      students: 30,
      link: 'https://meet.example.com/ux-ui'
    }
  ]

  const getDaysInMonth = (date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []
    // Días del mes anterior
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    // Días del mes actual
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i))
    }
    return days
  }

  const days = getDaysInMonth(currentDate)
  const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
  const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
  }

  const getEventsForDate = (date) => {
    if (!date) return []
    return eventos.filter(event => {
      const eventDate = new Date(event.date)
      return eventDate.getDate() === date.getDate() &&
             eventDate.getMonth() === date.getMonth() &&
             eventDate.getFullYear() === date.getFullYear()
    })
  }

  const formatTime = (date) => {
    return date.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div 
      className="fixed inset-0 bg-gray-900/60 dark:bg-black/60 backdrop-blur-md z-[9999] flex items-start justify-center pt-20 md:pt-24 px-4 md:px-6 pb-4 md:pb-6 animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-white/80 dark:bg-[#1e081d] border border-gray-200/60 dark:border-white/30 rounded-3xl w-[calc(100vw-80px)] sm:w-[calc(100vw-120px)] lg:w-[calc(100vw-320px)] xl:w-[calc(100vw-352px)] max-w-6xl h-[90vh] sm:h-[85vh] shadow-2xl dark:shadow-black/50 animate-scale-in flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200/60 dark:border-white/20 flex items-center justify-between bg-gradient-to-r from-purple-100/80 via-pink-100/60 to-purple-100/80 dark:from-purple-900/40 dark:via-pink-900/30 dark:to-purple-900/40 flex-shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center shadow-lg">
              <Calendar size={28} className="text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Calendario de Eventos</h3>
              <p className="text-sm text-gray-600 dark:text-white/70 mt-1">Gestiona clases, webinars y eventos programados</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {}}
              className="px-4 py-2 rounded-lg bg-white dark:bg-white/10 hover:bg-gray-100 dark:hover:bg-white/20 text-gray-700 dark:text-white transition-all duration-200 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Nuevo Evento
            </button>
            <button 
              onClick={onClose}
              className="p-2.5 hover:bg-gray-100 dark:hover:bg-white/20 rounded-xl transition-all text-gray-600 dark:text-white/70 hover:text-gray-900 dark:hover:text-white hover:rotate-90 duration-300"
            >
              <X size={26} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Calendario */}
            <div className="lg:col-span-2 bg-gray-50/80 dark:bg-white/5 rounded-xl p-5 border border-gray-200/60 dark:border-white/10">
              {/* Navegación del mes */}
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={previousMonth}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-all duration-200 text-gray-600 dark:text-white/70 hover:text-gray-900 dark:hover:text-white"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                  {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                </h4>
                <button
                  onClick={nextMonth}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-all duration-200 text-gray-600 dark:text-white/70 hover:text-gray-900 dark:hover:text-white"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Días de la semana */}
              <div className="grid grid-cols-7 gap-2 mb-2">
                {dayNames.map(day => (
                  <div key={day} className="text-center text-sm font-semibold text-gray-600 dark:text-white/70 py-2">
                    {day}
                  </div>
                ))}
              </div>

              {/* Días del mes */}
              <div className="grid grid-cols-7 gap-2">
                {days.map((date, index) => {
                  const dayEvents = getEventsForDate(date)
                  const isToday = date && 
                    date.getDate() === new Date().getDate() &&
                    date.getMonth() === new Date().getMonth() &&
                    date.getFullYear() === new Date().getFullYear()

                  return (
                    <div
                      key={index}
                      className={`min-h-[80px] p-2 rounded-lg border-2 transition-all duration-200 ${
                        !date
                          ? 'border-transparent'
                          : isToday
                          ? 'border-purple-500 bg-purple-500/20'
                          : 'border-gray-200/60 dark:border-white/10 bg-white dark:bg-white/5 hover:border-gray-300 dark:hover:border-white/30 hover:bg-gray-100 dark:hover:bg-white/10'
                      }`}
                    >
                      {date && (
                        <>
                          <div className={`text-sm font-semibold mb-1 ${isToday ? 'text-purple-600 dark:text-purple-300' : 'text-gray-800 dark:text-white/80'}`}>
                            {date.getDate()}
                          </div>
                          <div className="space-y-1">
                            {dayEvents.slice(0, 2).map(event => (
                              <div
                                key={event.id}
                                className="text-xs px-1.5 py-0.5 rounded bg-blue-500/30 dark:bg-blue-500/30 text-white truncate cursor-pointer hover:bg-blue-500/50 dark:hover:bg-blue-500/50"
                                onClick={() => setSelectedEvent(event)}
                              >
                                {formatTime(event.date)}
                              </div>
                            ))}
                            {dayEvents.length > 2 && (
                              <div className="text-xs text-gray-600 dark:text-white/60 px-1.5">
                                +{dayEvents.length - 2} más
                              </div>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Panel de Eventos */}
            <div className="space-y-4">
              {/* Próximos Eventos */}
              <div className="bg-gray-50/80 dark:bg-white/5 rounded-xl p-5 border border-gray-200/60 dark:border-white/10">
                <h4 className="text-gray-900 dark:text-white font-semibold mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                  Próximos Eventos
                </h4>
                <div className="space-y-3">
                  {eventos
                    .sort((a, b) => a.date - b.date)
                    .slice(0, 5)
                    .map(event => {
                      const Icon = event.type === 'clase' ? BookOpen : event.type === 'webinar' ? Video : Users
                      return (
                        <div
                          key={event.id}
                          className="p-3 rounded-lg bg-white dark:bg-white/5 border border-gray-200/60 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-200 cursor-pointer"
                          onClick={() => setSelectedEvent(event)}
                        >
                          <div className="flex items-start gap-3">
                            <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                              <h5 className="text-gray-900 dark:text-white font-medium text-sm mb-1 truncate">
                                {event.title}
                              </h5>
                              <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-white/60">
                                <Clock className="w-3 h-3" />
                                {formatTime(event.date)} • {event.duration} min
                              </div>
                              <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-white/60 mt-1">
                                <Users className="w-3 h-3" />
                                {event.students} estudiantes
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                </div>
              </div>

              {/* Filtros */}
              <div className="bg-gray-50/80 dark:bg-white/5 rounded-xl p-5 border border-gray-200/60 dark:border-white/10">
                <h4 className="text-gray-900 dark:text-white font-semibold mb-4 flex items-center gap-2">
                  <Filter className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  Filtros
                </h4>
                <div className="space-y-2">
                  {['Todos', 'Clases', 'Webinars', 'Talleres'].map(filter => (
                    <button
                      key={filter}
                      className="w-full px-3 py-2 rounded-lg bg-white dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 text-gray-700 dark:text-white/70 hover:text-gray-900 dark:hover:text-white text-sm text-left transition-all duration-200"
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal de Detalle de Evento */}
        {selectedEvent && (
          <div className="fixed inset-0 bg-gray-900/60 dark:bg-black/60 backdrop-blur-md z-[10000] flex items-center justify-center p-4 animate-fade-in">
            <div 
              className="bg-white/80 dark:bg-[#1e081d] border border-gray-200/60 dark:border-white/30 rounded-2xl max-w-md w-full p-6 animate-scale-in shadow-2xl dark:shadow-black/50"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between mb-4">
                <h4 className="text-xl font-bold text-gray-900 dark:text-white">{selectedEvent.title}</h4>
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="p-1 hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-all text-gray-600 dark:text-white/70 hover:text-gray-900 dark:hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-3 text-gray-700 dark:text-white/80 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  {selectedEvent.date.toLocaleDateString('es-MX', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  {formatTime(selectedEvent.date)} • Duración: {selectedEvent.duration} minutos
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-green-600 dark:text-green-400" />
                  {selectedEvent.students} estudiantes inscritos
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
                  Instructor: {selectedEvent.instructor}
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <button className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all duration-200">
                  Unirse
                </button>
                <button className="px-4 py-2 rounded-lg border border-gray-200/60 dark:border-white/20 text-gray-700 dark:text-white/70 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-200">
                  Editar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ModalCalendario

