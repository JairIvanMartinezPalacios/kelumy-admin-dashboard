// ========================================
// SUBCOMPONENTE - Calendario Editorial
// ========================================

import React, { useState } from 'react'
import { Calendar, ChevronLeft, ChevronRight, Plus, Edit, Trash2 } from 'lucide-react'
import { PLATAFORMAS_REDES, ESTADOS_POST } from '../utils'
import { formatearFechaCorta, formatearHora } from '../utils'

/**
 * Componente para visualizar y gestionar el calendario editorial de publicaciones
 * 
 * @param {Object} props
 * @param {Array} props.posts - Lista de posts programados
 * @param {Function} props.onCrearPost - Función para crear nuevo post
 * @param {Function} props.onEditarPost - Función para editar post
 * @param {Function} props.onEliminarPost - Función para eliminar post
 * @returns {JSX.Element} Calendario editorial
 */
const CalendarioEditorial = ({ posts = [], onCrearPost, onEditarPost, onEliminarPost }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado para la fecha actual del calendario
  const [fechaActual, setFechaActual] = useState(new Date())
  
  // Estado para el mes y año mostrados
  const [mesActual, setMesActual] = useState(fechaActual.getMonth())
  const [añoActual, setAñoActual] = useState(fechaActual.getFullYear())

  // ========================================
  // CÁLCULOS Y UTILIDADES
  // ========================================

  /**
   * Obtiene el nombre del mes
   * 
   * @param {number} mes - Número del mes (0-11)
   * @returns {string} Nombre del mes
   */
  const obtenerNombreMes = (mes) => {
    const meses = [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ]
    return meses[mes]
  }

  /**
   * Obtiene los días del mes
   * 
   * @param {number} mes - Número del mes (0-11)
   * @param {number} año - Año
   * @returns {Array} Array de días del mes
   */
  const obtenerDiasMes = (mes, año) => {
    const primerDia = new Date(año, mes, 1)
    const ultimoDia = new Date(año, mes + 1, 0)
    const diasEnMes = ultimoDia.getDate()
    const diaInicio = primerDia.getDay() // 0 = Domingo, 6 = Sábado
    
    const dias = []
    
    // Agregar días vacíos al inicio
    for (let i = 0; i < diaInicio; i++) {
      dias.push(null)
    }
    
    // Agregar días del mes
    for (let dia = 1; dia <= diasEnMes; dia++) {
      dias.push(new Date(año, mes, dia))
    }
    
    return dias
  }

  /**
   * Obtiene los posts de un día específico
   * 
   * @param {Date} fecha - Fecha a buscar
   * @returns {Array} Posts del día
   */
  const obtenerPostsDia = (fecha) => {
    if (!fecha) return []
    
    const fechaStr = fecha.toISOString().split('T')[0]
    return posts.filter(post => {
      const postFecha = post.fechaProgramacion?.split('T')[0]
      return postFecha === fechaStr
    })
  }

  /**
   * Navega al mes anterior
   */
  const mesAnterior = () => {
    if (mesActual === 0) {
      setMesActual(11)
      setAñoActual(añoActual - 1)
    } else {
      setMesActual(mesActual - 1)
    }
  }

  /**
   * Navega al mes siguiente
   */
  const mesSiguiente = () => {
    if (mesActual === 11) {
      setMesActual(0)
      setAñoActual(añoActual + 1)
    } else {
      setMesActual(mesActual + 1)
    }
  }

  /**
   * Obtiene el color de la plataforma para el calendario
   * 
   * @param {string} plataforma - Código de la plataforma
   * @returns {string} Clase de color
   */
  const obtenerColorPlataforma = (plataforma) => {
    const colores = {
      [PLATAFORMAS_REDES.FACEBOOK]: 'bg-blue-500',
      [PLATAFORMAS_REDES.INSTAGRAM]: 'bg-pink-500',
      [PLATAFORMAS_REDES.TWITTER]: 'bg-sky-500',
      [PLATAFORMAS_REDES.LINKEDIN]: 'bg-blue-600',
      [PLATAFORMAS_REDES.TIKTOK]: 'bg-black',
      [PLATAFORMAS_REDES.YOUTUBE]: 'bg-red-500'
    }
    return colores[plataforma] || 'bg-gray-500'
  }

  const dias = obtenerDiasMes(mesActual, añoActual)
  const diasSemana = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-green-500/20 rounded-lg">
            <Calendar className="text-green-400" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Calendario Editorial</h3>
            <p className="text-sm text-white/70">Visualiza y gestiona tus publicaciones programadas</p>
          </div>
        </div>
      </div>

      {/* Navegación del Calendario */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={mesAnterior}
          className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all"
        >
          <ChevronLeft className="text-white" size={20} />
        </button>
        
        <h4 className="text-xl font-bold text-white">
          {obtenerNombreMes(mesActual)} {añoActual}
        </h4>
        
        <button
          onClick={mesSiguiente}
          className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all"
        >
          <ChevronRight className="text-white" size={20} />
        </button>
      </div>

      {/* Calendario */}
      <div className="bg-white/5 rounded-lg p-4 border border-white/10">
        {/* Días de la semana */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {diasSemana.map(dia => (
            <div
              key={dia}
              className="text-center text-sm font-semibold text-white/70 py-2"
            >
              {dia}
            </div>
          ))}
        </div>

        {/* Días del mes */}
        <div className="grid grid-cols-7 gap-2">
          {dias.map((dia, index) => {
            const postsDia = obtenerPostsDia(dia)
            const esHoy = dia && 
              dia.getDate() === fechaActual.getDate() &&
              dia.getMonth() === fechaActual.getMonth() &&
              dia.getFullYear() === fechaActual.getFullYear()

            return (
              <div
                key={index}
                className={`min-h-24 p-2 rounded-lg border ${
                  dia
                    ? esHoy
                      ? 'bg-purple-500/20 border-purple-500/50'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                    : 'border-transparent'
                } transition-all`}
              >
                {dia && (
                  <>
                    <div className={`text-sm font-medium mb-1 ${
                      esHoy ? 'text-purple-400' : 'text-white'
                    }`}>
                      {dia.getDate()}
                    </div>
                    
                    {/* Posts del día */}
                    <div className="space-y-1">
                      {postsDia.slice(0, 2).map((post, postIndex) => (
                        <div
                          key={post.id || postIndex}
                          className={`text-xs p-1 rounded ${obtenerColorPlataforma(post.plataformas?.[0])} text-white truncate`}
                          title={post.contenido}
                        >
                          {formatearHora(post.horaProgramacion)} - {post.plataformas?.[0] || 'Post'}
                        </div>
                      ))}
                      {postsDia.length > 2 && (
                        <div className="text-xs text-white/50">
                          +{postsDia.length - 2} más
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

      {/* Leyenda */}
      <div className="mt-6 flex flex-wrap gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-purple-500/20 border border-purple-500/50 rounded"></div>
          <span className="text-white/70">Hoy</span>
        </div>
        {Object.values(PLATAFORMAS_REDES).slice(0, 4).map(plataforma => (
          <div key={plataforma} className="flex items-center gap-2">
            <div className={`w-4 h-4 ${obtenerColorPlataforma(plataforma)} rounded`}></div>
            <span className="text-white/70">{plataforma}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CalendarioEditorial


