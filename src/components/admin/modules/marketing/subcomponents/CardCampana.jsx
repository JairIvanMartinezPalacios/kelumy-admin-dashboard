// ========================================
// SUBCOMPONENTE - Card de Campaña
// ========================================

import React from 'react'
import {
  Eye,
  Edit,
  Trash2,
  Copy,
  Play,
  Pause,
  Calendar,
  DollarSign,
  Users,
  TrendingUp,
  Mail,
  Share2,
  BarChart3,
  Target
} from 'lucide-react'
import { ESTADOS_CAMPANA, TIPOS_CAMPANA } from '../utils'
import {
  obtenerColorEstado,
  obtenerTextoEstado
} from '../utils'
import {
  formatearMoneda,
  formatearPorcentaje,
  formatearFechaCorta,
  formatearNumero
} from '../utils'

/**
 * Componente que renderiza una card de campaña individual
 * 
 * @param {Object} props
 * @param {Object} props.campana - Datos de la campaña
 * @param {number} props.index - Índice de la campaña para animación escalonada
 * @param {Function} props.onVer - Función para ver detalles de la campaña
 * @param {Function} props.onEditar - Función para editar la campaña
 * @param {Function} props.onEliminar - Función para eliminar la campaña
 * @param {Function} props.onDuplicar - Función para duplicar la campaña
 * @param {Function} props.onPausarReanudar - Función para pausar/reanudar la campaña
 * @returns {JSX.Element} Card de campaña
 */
const CardCampana = ({
  campana,
  index,
  onVer,
  onEditar,
  onEliminar,
  onDuplicar,
  onPausarReanudar
}) => {
  const colorEstado = obtenerColorEstado(campana.status)
  const textoEstado = obtenerTextoEstado(campana.status)
  const tipoIconos = {
    [TIPOS_CAMPANA.EMAIL]: Mail,
    [TIPOS_CAMPANA.SOCIAL]: Share2,
    [TIPOS_CAMPANA.DISPLAY]: BarChart3,
    [TIPOS_CAMPANA.RETARGETING]: Target
  }
  const TipoIcon = tipoIconos[campana.type] || Target
  
  // Animación escalonada para las cards
  const animationDelay = index * 100
  const animationClass = `animate-fadeInUp`
  
  return (
    <div
      className={`bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-200 hover-lift ${animationClass} relative z-10`}
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Información principal */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <TipoIcon className="text-purple-400" size={20} />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white">{campana.name}</h4>
                <p className="text-sm text-white/60 capitalize">{campana.type}</p>
              </div>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${colorEstado}`}>
              {textoEstado}
            </span>
          </div>
          
          {campana.description && (
            <p className="text-white/70 text-sm mb-4">{campana.description}</p>
          )}
          
          {/* Métricas */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-white/50 mb-1">Destinatarios</p>
              <p className="text-white font-semibold flex items-center gap-1">
                <Users size={16} className="text-purple-400" />
                {formatearNumero(campana.recipients)}
              </p>
            </div>
            <div>
              <p className="text-xs text-white/50 mb-1">Tasa de Apertura</p>
              <p className="text-white font-semibold flex items-center gap-1">
                <TrendingUp size={16} className="text-green-400" />
                {formatearPorcentaje(campana.openRate)}
              </p>
            </div>
            <div>
              <p className="text-xs text-white/50 mb-1">Tasa de Clics</p>
              <p className="text-white font-semibold flex items-center gap-1">
                <BarChart3 size={16} className="text-blue-400" />
                {formatearPorcentaje(campana.clickRate)}
              </p>
            </div>
            <div>
              <p className="text-xs text-white/50 mb-1">ROI</p>
              <p className={`font-semibold flex items-center gap-1 ${
                campana.roi > 0 ? 'text-green-400' : campana.roi < 0 ? 'text-red-400' : 'text-white/70'
              }`}>
                <DollarSign size={16} />
                {formatearPorcentaje(campana.roi)}
              </p>
            </div>
          </div>
          
          {/* Fechas y presupuesto */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4 pt-4 border-t border-white/10">
            <div>
              <p className="text-xs text-white/50 mb-1">Fecha de Inicio</p>
              <p className="text-white/70 text-sm flex items-center gap-1">
                <Calendar size={14} />
                {formatearFechaCorta(campana.startDate)}
              </p>
            </div>
            <div>
              <p className="text-xs text-white/50 mb-1">Fecha de Fin</p>
              <p className="text-white/70 text-sm flex items-center gap-1">
                <Calendar size={14} />
                {formatearFechaCorta(campana.endDate)}
              </p>
            </div>
            <div>
              <p className="text-xs text-white/50 mb-1">Presupuesto</p>
              <p className="text-white/70 text-sm flex items-center gap-1">
                <DollarSign size={14} />
                {formatearMoneda(campana.budget)}
              </p>
            </div>
          </div>
        </div>
        
        {/* Acciones */}
        <div className="flex lg:flex-col items-center gap-2 lg:border-l lg:border-white/10 lg:pl-6">
          <button
            onClick={onVer}
            className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all"
            title="Ver detalles"
          >
            <Eye size={18} />
          </button>
          <button
            onClick={onEditar}
            className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all"
            title="Editar"
          >
            <Edit size={18} />
          </button>
          {(campana.status === ESTADOS_CAMPANA.ACTIVA || campana.status === ESTADOS_CAMPANA.PAUSADA) && (
            <button
              onClick={onPausarReanudar}
              className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all"
              title={campana.status === ESTADOS_CAMPANA.ACTIVA ? 'Pausar' : 'Reanudar'}
            >
              {campana.status === ESTADOS_CAMPANA.ACTIVA ? <Pause size={18} /> : <Play size={18} />}
            </button>
          )}
          <button
            onClick={onDuplicar}
            className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all"
            title="Duplicar"
          >
            <Copy size={18} />
          </button>
          <button
            onClick={onEliminar}
            className="p-2 text-white/70 hover:text-red-400 hover:bg-red-500/20 rounded-lg transition-all"
            title="Eliminar"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default CardCampana

