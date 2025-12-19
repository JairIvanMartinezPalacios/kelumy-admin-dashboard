// ========================================
// COMPONENTE - Gestión de Leads (CRM)
// ========================================

import React, { useState } from 'react'
import { Users, Plus, Eye, Filter, CheckCircle } from 'lucide-react'
import { ESTADOS_LEAD, TEMPERATURAS_LEAD, FUENTES_LEAD } from '../utils'
import { generarIdCampana, formatearMoneda } from '../utils'
import {
  ListaLeads,
  FormularioCapturaLead,
  CalculadoraLeadScoring,
  ClasificadorTemperatura,
  HistorialInteracciones,
  GestorNotas,
  PipelineVentas,
  ModalConversionLead
} from '../subcomponents'

const GestionLeads = () => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado que controla qué vista se muestra
  // 'lista' | 'captura' | 'detalle'
  const [vista, setVista] = useState('lista')
  
  // Estado que almacena todos los leads
  // En producción, esto vendría de una API o base de datos
  const [leads, setLeads] = useState([
    {
      id: 1,
      nombre: 'Juan Pérez',
      email: 'juan@empresa.com',
      telefono: '+52 55 1234 5678',
      empresa: 'Tech Solutions',
      cargo: 'Gerente de Marketing',
      ubicacion: 'Ciudad de México',
      fuente: FUENTES_LEAD.FORMULARIO_WEB,
      estado: ESTADOS_LEAD.NUEVO,
      temperatura: TEMPERATURAS_LEAD.FRIO,
      score: 25,
      valorEstimado: 50000,
      fechaCreacion: '2024-01-15',
      interacciones: [],
      notas: []
    },
    {
      id: 2,
      nombre: 'María González',
      email: 'maria@startup.com',
      telefono: '+52 55 9876 5432',
      empresa: 'Startup Innovadora',
      cargo: 'CEO',
      ubicacion: 'Guadalajara',
      fuente: FUENTES_LEAD.REFERIDO,
      estado: ESTADOS_LEAD.PROSPECTO,
      temperatura: TEMPERATURAS_LEAD.CALIENTE,
      score: 85,
      valorEstimado: 150000,
      fechaCreacion: '2024-01-10',
      interacciones: [
        {
          id: 1,
          tipo: 'llamada',
          fecha: '2024-01-12',
          descripcion: 'Llamada inicial de presentación',
          resultado: 'Muy interesada en curso de Marketing Digital',
          duracion: 30
        }
      ],
      notas: [
        {
          id: 1,
          contenido: 'Cliente potencial alto valor. Seguir de cerca.',
          autor: 'Equipo Ventas',
          fecha: '2024-01-12'
        }
      ]
    }
  ])
  
  // Estado para el lead seleccionado (para ver detalles)
  const [leadSeleccionado, setLeadSeleccionado] = useState(null)
  
  // Estado que controla si se muestra el modal de conversión
  const [mostrarModalConversion, setMostrarModalConversion] = useState(false)

  // ========================================
  // MANEJO DE LEADS
  // ========================================

  /**
   * Agrega un nuevo lead a la lista
   * 
   * @param {Object} nuevoLead - Datos del nuevo lead
   */
  const handleAgregarLead = (nuevoLead) => {
    setLeads([...leads, nuevoLead])
    setVista('lista')
    alert(`Lead "${nuevoLead.nombre}" agregado correctamente`)
  }

  /**
   * Actualiza un lead existente
   * 
   * @param {number|string} id - ID del lead a actualizar
   * @param {Object} datosActualizados - Datos actualizados del lead
   */
  const handleActualizarLead = (id, datosActualizados) => {
    setLeads(leads.map(lead =>
      lead.id === id ? { ...lead, ...datosActualizados } : lead
    ))
  }

  /**
   * Elimina un lead de la lista
   * 
   * @param {number|string} id - ID del lead a eliminar
   */
  const handleEliminarLead = (id) => {
    if (window.confirm('¿Estás seguro de eliminar este lead?')) {
      setLeads(leads.filter(lead => lead.id !== id))
    }
  }

  /**
   * Mueve un lead a otra etapa del pipeline
   * 
   * @param {number|string} id - ID del lead a mover
   * @param {string} nuevoEstado - Nuevo estado del lead
   */
  const handleMoverLead = (id, nuevoEstado) => {
    setLeads(leads.map(lead =>
      lead.id === id ? { ...lead, estado: nuevoEstado } : lead
    ))
  }

  /**
   * Actualiza el score y temperatura de un lead
   * 
   * @param {number|string} id - ID del lead
   * @param {Object} datosScoring - Datos del scoring (score, temperatura, factores)
   */
  const handleScoreCambiado = (id, datosScoring) => {
    setLeads(leads.map(lead =>
      lead.id === id ? { ...lead, ...datosScoring } : lead
    ))
  }

  /**
   * Actualiza la temperatura de un lead
   * 
   * @param {number|string} id - ID del lead
   * @param {string} nuevaTemperatura - Nueva temperatura
   */
  const handleTemperaturaCambiada = (id, nuevaTemperatura) => {
    setLeads(leads.map(lead =>
      lead.id === id ? { ...lead, temperatura: nuevaTemperatura } : lead
    ))
  }

  /**
   * Agrega una interacción a un lead
   * 
   * @param {number|string} id - ID del lead
   * @param {Object} nuevaInteraccion - Datos de la nueva interacción
   */
  const handleAgregarInteraccion = (id, nuevaInteraccion) => {
    setLeads(leads.map(lead =>
      lead.id === id
        ? { ...lead, interacciones: [...(lead.interacciones || []), nuevaInteraccion] }
        : lead
    ))
  }

  /**
   * Agrega una nota a un lead
   * 
   * @param {number|string} id - ID del lead
   * @param {Object} nuevaNota - Datos de la nueva nota
   */
  const handleAgregarNota = (id, nuevaNota) => {
    setLeads(leads.map(lead =>
      lead.id === id
        ? { ...lead, notas: [...(lead.notas || []), nuevaNota] }
        : lead
    ))
  }

  /**
   * Edita una nota existente de un lead
   * 
   * @param {number|string} idLead - ID del lead
   * @param {number|string} idNota - ID de la nota
   * @param {Object} notaActualizada - Datos actualizados de la nota
   */
  const handleEditarNota = (idLead, idNota, notaActualizada) => {
    setLeads(leads.map(lead =>
      lead.id === idLead
        ? {
            ...lead,
            notas: lead.notas.map(nota =>
              nota.id === idNota ? notaActualizada : nota
            )
          }
        : lead
    ))
  }

  /**
   * Elimina una nota de un lead
   * 
   * @param {number|string} idLead - ID del lead
   * @param {number|string} idNota - ID de la nota a eliminar
   */
  const handleEliminarNota = (idLead, idNota) => {
    setLeads(leads.map(lead =>
      lead.id === idLead
        ? { ...lead, notas: lead.notas.filter(nota => nota.id !== idNota) }
        : lead
    ))
  }

  /**
   * Convierte un lead en cliente
   * 
   * @param {Object} datosConversion - Datos de la conversión
   */
  const handleConvertirLead = (datosConversion) => {
    // Actualizar el lead a estado "convertido"
    setLeads(leads.map(lead =>
      lead.id === datosConversion.leadId
        ? {
            ...lead,
            estado: ESTADOS_LEAD.CONVERTIDO,
            valorVenta: datosConversion.valorVenta,
            fechaConversion: datosConversion.fechaConversion
          }
        : lead
    ))
    
    // Aquí se podría crear el registro de cliente si datosConversion.crearCliente es true
    // En producción, esto haría una llamada al backend
    
    setMostrarModalConversion(false)
    setLeadSeleccionado(null)
    alert(`Lead convertido exitosamente. Valor de venta: ${formatearMoneda(datosConversion.valorVenta)}`)
  }

  // ========================================
  // MANEJO DE VISTAS
  // ========================================

  /**
   * Abre la vista de detalles de un lead
   * 
   * @param {Object} lead - Lead a visualizar
   */
  const handleVerLead = (lead) => {
    setLeadSeleccionado(lead)
    setVista('detalle')
  }

  /**
   * Abre el formulario de captura de nuevo lead
   */
  const handleAbrirCaptura = () => {
    setLeadSeleccionado(null)
    setVista('captura')
  }

  /**
   * Abre el modal de conversión para un lead
   * 
   * @param {Object} lead - Lead a convertir
   */
  const handleAbrirConversion = (lead) => {
    setLeadSeleccionado(lead)
    setMostrarModalConversion(true)
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="pb-8">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-8 border border-white/20 animate-fadeInDown">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-purple-500/20 rounded-lg">
              <Users className="text-purple-400" size={32} />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-2">Gestión de Leads (CRM)</h3>
              <p className="text-white/70">
                Captura, gestiona y convierte leads en clientes. Sistema completo de CRM con scoring, pipeline y seguimiento.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {vista === 'lista' && (
              <button
                onClick={handleAbrirCaptura}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all hover:scale-110 active:scale-95 text-white font-medium flex items-center gap-2"
              >
                <Plus size={18} />
                Capturar Lead
              </button>
            )}
            {vista !== 'lista' && (
              <button
                onClick={() => setVista('lista')}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-lg transition-all flex items-center gap-2"
              >
                <Filter size={18} />
                Volver a Lista
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Contenido según la vista */}
      <div className="mt-6">
        {vista === 'lista' && (
          <div className="space-y-6">
            {/* Pipeline de ventas */}
            <PipelineVentas
              leads={leads}
              onMoverLead={handleMoverLead}
              onVerLead={handleVerLead}
            />

            {/* Lista de leads */}
            <ListaLeads
              leads={leads}
              onVerLead={handleVerLead}
              onEditarLead={(lead) => handleVerLead(lead)}
              onEliminarLead={handleEliminarLead}
            />
          </div>
        )}

        {vista === 'captura' && (
          <div className="animate-fadeIn">
            <FormularioCapturaLead
              onGuardarLead={handleAgregarLead}
              onCancelar={() => setVista('lista')}
            />
          </div>
        )}

        {vista === 'detalle' && leadSeleccionado && (
          <div className="space-y-6 animate-fadeIn">
            {/* Información del lead */}
            <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{leadSeleccionado.nombre}</h3>
                  <p className="text-white/70">{leadSeleccionado.email}</p>
                </div>
                <button
                  onClick={() => handleAbrirConversion(leadSeleccionado)}
                  className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 rounded-lg transition-all text-white font-medium flex items-center gap-2"
                >
                  <CheckCircle size={18} />
                  Convertir a Cliente
                </button>
              </div>
            </div>

            {/* Grid de información */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Lead Scoring */}
              <CalculadoraLeadScoring
                lead={leadSeleccionado}
                onScoreCambiado={(datos) => handleScoreCambiado(leadSeleccionado.id, datos)}
              />

              {/* Clasificador de Temperatura */}
              <ClasificadorTemperatura
                lead={leadSeleccionado}
                onTemperaturaCambiada={(temp) => handleTemperaturaCambiada(leadSeleccionado.id, temp)}
              />
            </div>

            {/* Historial de Interacciones */}
            <HistorialInteracciones
              lead={leadSeleccionado}
              onAgregarInteraccion={(interaccion) => handleAgregarInteraccion(leadSeleccionado.id, interaccion)}
            />

            {/* Notas y Comentarios */}
            <GestorNotas
              lead={leadSeleccionado}
              onAgregarNota={(nota) => handleAgregarNota(leadSeleccionado.id, nota)}
              onEditarNota={(nota) => handleEditarNota(leadSeleccionado.id, nota.id, nota)}
              onEliminarNota={(idNota) => handleEliminarNota(leadSeleccionado.id, idNota)}
            />
          </div>
        )}
      </div>

      {/* Modal de conversión */}
      {mostrarModalConversion && leadSeleccionado && (
        <ModalConversionLead
          lead={leadSeleccionado}
          onConvertir={handleConvertirLead}
          onCancelar={() => {
            setMostrarModalConversion(false)
            setLeadSeleccionado(null)
          }}
        />
      )}
    </div>
  )
}

export default GestionLeads

