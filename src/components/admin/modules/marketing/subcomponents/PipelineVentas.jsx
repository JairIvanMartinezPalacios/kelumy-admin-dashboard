// ========================================
// SUBCOMPONENTE - Pipeline de Ventas Visual
// ========================================

import React, { useState, useRef, useMemo } from 'react'
import { ArrowRight, Users, Target, DollarSign, CheckCircle, X } from 'lucide-react'
import { ESTADOS_LEAD } from '../utils'
import { formatearMoneda, formatearNumero } from '../utils'

/**
 * Componente para visualizar el pipeline de ventas con leads organizados por etapa
 * 
 * @param {Object} props
 * @param {Array} props.leads - Lista de todos los leads
 * @param {Function} props.onMoverLead - Función cuando se mueve un lead a otra etapa
 * @param {Function} props.onVerLead - Función para ver detalles del lead
 * @returns {JSX.Element} Pipeline de ventas visual
 */
const PipelineVentas = ({ leads = [], onMoverLead, onVerLead }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado para el lead que se está arrastrando
  const [leadArrastrando, setLeadArrastrando] = useState(null)
  
  // Referencias para los contenedores de cada etapa
  const contenedoresRef = useRef({})

  // ========================================
  // ORGANIZAR LEADS POR ETAPA
  // ========================================

  /**
   * Organiza los leads por su estado actual
   * Retorna un objeto con los leads agrupados por etapa
   * 
   * @returns {Object} Objeto con leads agrupados por etapa
   */
  const leadsPorEtapa = useMemo(() => {
    const agrupados = {}
    
    // Inicializar todas las etapas con arrays vacíos
    Object.values(ESTADOS_LEAD).forEach(estado => {
      agrupados[estado] = []
    })
    
    // Agrupar leads por estado
    leads.forEach(lead => {
      const estado = lead.estado || ESTADOS_LEAD.NUEVO
      if (!agrupados[estado]) {
        agrupados[estado] = []
      }
      agrupados[estado].push(lead)
    })
    
    return agrupados
  }, [leads])

  /**
   * Calcula el valor total de los leads en una etapa
   * 
   * @param {Array} leadsEtapa - Leads de la etapa
   * @returns {number} Valor total estimado
   */
  const calcularValorTotal = (leadsEtapa) => {
    return leadsEtapa.reduce((suma, lead) => suma + (lead.valorEstimado || 0), 0)
  }

  // ========================================
  // MANEJO DE DRAG AND DROP
  // ========================================

  /**
   * Inicia el arrastre de un lead
   * 
   * @param {Object} lead - Lead que se está arrastrando
   * @param {Event} e - Evento de arrastre
   */
  const handleDragStart = (lead, e) => {
    setLeadArrastrando(lead)
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/html', e.target)
  }

  /**
   * Permite soltar el lead en una etapa
   * 
   * @param {Event} e - Evento de arrastre
   */
  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  /**
   * Maneja cuando se suelta un lead en una etapa
   * 
   * @param {string} nuevoEstado - Nuevo estado al que se mueve el lead
   * @param {Event} e - Evento de soltar
   */
  const handleDrop = (nuevoEstado, e) => {
    e.preventDefault()
    
    if (leadArrastrando && leadArrastrando.estado !== nuevoEstado) {
      // Mover el lead a la nueva etapa
      onMoverLead && onMoverLead(leadArrastrando.id, nuevoEstado)
    }
    
    setLeadArrastrando(null)
  }

  // ========================================
  // OBTENER COLORES Y ESTILOS
  // ========================================

  /**
   * Obtiene el color y estilo según el estado del lead
   * 
   * @param {string} estado - Estado del lead
   * @returns {Object} Objeto con información de estilo
   */
  const obtenerEstiloEstado = (estado) => {
    const estilos = {
      [ESTADOS_LEAD.NUEVO]: {
        color: 'purple',
        clases: 'bg-purple-500/20 border-purple-500/30',
        clasesHeader: 'bg-purple-500/20 text-purple-400'
      },
      [ESTADOS_LEAD.CONTACTADO]: {
        color: 'blue',
        clases: 'bg-blue-500/20 border-blue-500/30',
        clasesHeader: 'bg-blue-500/20 text-blue-400'
      },
      [ESTADOS_LEAD.CALIFICADO]: {
        color: 'green',
        clases: 'bg-green-500/20 border-green-500/30',
        clasesHeader: 'bg-green-500/20 text-green-400'
      },
      [ESTADOS_LEAD.PROSPECTO]: {
        color: 'yellow',
        clases: 'bg-yellow-500/20 border-yellow-500/30',
        clasesHeader: 'bg-yellow-500/20 text-yellow-400'
      },
      [ESTADOS_LEAD.NEGOCIACION]: {
        color: 'orange',
        clases: 'bg-orange-500/20 border-orange-500/30',
        clasesHeader: 'bg-orange-500/20 text-orange-400'
      },
      [ESTADOS_LEAD.CONVERTIDO]: {
        color: 'emerald',
        clases: 'bg-emerald-500/20 border-emerald-500/30',
        clasesHeader: 'bg-emerald-500/20 text-emerald-400'
      },
      [ESTADOS_LEAD.PERDIDO]: {
        color: 'gray',
        clases: 'bg-gray-500/20 border-gray-500/30',
        clasesHeader: 'bg-gray-500/20 text-gray-400'
      }
    }
    return estilos[estado] || estilos[ESTADOS_LEAD.NUEVO]
  }

  /**
   * Obtiene el nombre legible de un estado
   * 
   * @param {string} estado - Estado del lead
   * @returns {string} Nombre legible del estado
   */
  const obtenerNombreEstado = (estado) => {
    const nombres = {
      [ESTADOS_LEAD.NUEVO]: 'Nuevo',
      [ESTADOS_LEAD.CONTACTADO]: 'Contactado',
      [ESTADOS_LEAD.CALIFICADO]: 'Calificado',
      [ESTADOS_LEAD.PROSPECTO]: 'Prospecto',
      [ESTADOS_LEAD.NEGOCIACION]: 'Negociación',
      [ESTADOS_LEAD.CONVERTIDO]: 'Convertido',
      [ESTADOS_LEAD.PERDIDO]: 'Perdido'
    }
    return nombres[estado] || estado
  }

  // ========================================
  // RENDER
  // ========================================

  // Orden de las etapas en el pipeline
  const ordenEtapas = [
    ESTADOS_LEAD.NUEVO,
    ESTADOS_LEAD.CONTACTADO,
    ESTADOS_LEAD.CALIFICADO,
    ESTADOS_LEAD.PROSPECTO,
    ESTADOS_LEAD.NEGOCIACION,
    ESTADOS_LEAD.CONVERTIDO,
    ESTADOS_LEAD.PERDIDO
  ]

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-indigo-500/20 rounded-lg">
          <Target className="text-indigo-400" size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Pipeline de Ventas</h3>
          <p className="text-sm text-white/70">Visualiza y gestiona tus leads por etapa</p>
        </div>
      </div>

      {/* Pipeline en grid responsivo (máximo 4 columnas) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {ordenEtapas.map((estado, index) => {
          const leadsEtapa = leadsPorEtapa[estado] || []
          const estilo = obtenerEstiloEstado(estado)
          const valorTotal = calcularValorTotal(leadsEtapa)
          
          return (
            <div
              key={estado}
              ref={el => contenedoresRef.current[estado] = el}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(estado, e)}
              className={`bg-white/5 rounded-lg border ${estilo.clases} p-4 animate-fadeInUp`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
                {/* Header de la etapa */}
                <div className={`${estilo.clasesHeader} rounded-lg p-3 mb-4 flex items-center justify-between`}>
                  <div>
                    <h4 className="font-semibold text-white">{obtenerNombreEstado(estado)}</h4>
                    <p className="text-xs text-white/70">{leadsEtapa.length} leads</p>
                  </div>
                  {valorTotal > 0 && (
                    <div className="text-right">
                      <p className="text-xs text-white/70">Valor total</p>
                      <p className="text-sm font-bold text-white">{formatearMoneda(valorTotal)}</p>
                    </div>
                  )}
                </div>

                {/* Lista de leads en esta etapa */}
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {leadsEtapa.length === 0 ? (
                    <div className="text-center py-8 text-white/50 text-sm">
                      <p>No hay leads</p>
                    </div>
                  ) : (
                    leadsEtapa.map((lead, leadIndex) => (
                      <div
                        key={lead.id || leadIndex}
                        draggable
                        onDragStart={(e) => handleDragStart(lead, e)}
                        onClick={() => onVerLead && onVerLead(lead)}
                        className="bg-white/10 hover:bg-white/20 rounded-lg p-3 border border-white/10 cursor-move transition-all animate-fadeIn"
                        style={{ animationDelay: `${leadIndex * 50}ms` }}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h5 className="text-white font-medium text-sm">{lead.nombre}</h5>
                          {lead.valorEstimado && (
                            <span className="text-xs text-white/70">{formatearMoneda(lead.valorEstimado)}</span>
                          )}
                        </div>
                        {lead.empresa && (
                          <p className="text-xs text-white/60 mb-1">{lead.empresa}</p>
                        )}
                        {lead.score !== undefined && (
                          <div className="flex items-center gap-2 mt-2">
                            <div className="flex-1 bg-white/10 rounded-full h-1.5 overflow-hidden">
                              <div
                                className={`h-full ${
                                  lead.score >= 70 ? 'bg-red-500' :
                                  lead.score >= 40 ? 'bg-yellow-500' :
                                  'bg-blue-500'
                                }`}
                                style={{ width: `${lead.score}%` }}
                              />
                            </div>
                            <span className="text-xs text-white/50">{lead.score}</span>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )
          })}
      </div>

      {/* Instrucciones */}
      <div className="mt-6 bg-white/5 border border-white/10 rounded-lg p-4">
        <p className="text-xs text-white/60">
          💡 <strong>Tip:</strong> Arrastra los leads entre etapas para actualizar su estado. Haz clic en un lead para ver sus detalles.
        </p>
      </div>
    </div>
  )
}

export default PipelineVentas

