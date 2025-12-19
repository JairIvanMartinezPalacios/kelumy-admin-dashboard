// ========================================
// COMPONENTE - Automatización Básica
// ========================================

import React, { useState } from 'react'
import { Zap, Settings } from 'lucide-react'
import { TIPOS_AUTOMATIZACION } from '../utils'
import { generarIdCampana } from '../utils'
import {
  WorkflowBienvenida,
  WorkflowSeguimiento,
  WorkflowCarritoAbandonado,
  WorkflowReactivacion,
  EditorWorkflows,
  TriggersComportamiento,
  ListaAutomatizaciones
} from '../subcomponents'

const Automatizacion = () => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================

  // Estado que controla qué vista se muestra en el componente
  // Valores posibles: 'workflows', 'editor', 'triggers', 'lista'
  const [vista, setVista] = useState('workflows')
  
  // Estado que almacena la configuración de cada tipo de workflow
  // Cada workflow tiene su propia configuración que puede estar activa o inactiva
  const [workflows, setWorkflows] = useState({
    bienvenida: { activo: false }, // Workflow de bienvenida automática
    seguimiento: { activo: false }, // Workflow de seguimiento de cursos
    carritoAbandonado: { activo: false }, // Workflow de recuperación de carrito
    reactivacion: { activo: false } // Workflow de reactivación de usuarios
  })
  
  // Estado que almacena todas las automatizaciones guardadas
  // En producción, esto vendría de una API o base de datos
  const [automatizaciones, setAutomatizaciones] = useState([
    {
      id: 1,
      nombre: 'Bienvenida Automática',
      tipo: TIPOS_AUTOMATIZACION.BIENVENIDA,
      descripcion: 'Email automático cuando un usuario se registra',
      activo: true, // Si la automatización está activa o no
      createdAt: '2024-01-15',
      estadisticas: { ejecuciones: 245 } // Número de veces que se ha ejecutado
    },
    {
      id: 2,
      nombre: 'Seguimiento de Cursos',
      tipo: TIPOS_AUTOMATIZACION.SEGUIMIENTO_CURSO,
      descripcion: 'Recordatorios para completar cursos',
      activo: true,
      createdAt: '2024-01-10',
      estadisticas: { ejecuciones: 189 }
    }
  ])
  
  // Estado que almacena los triggers configurados
  // Los triggers son eventos que activan automatizaciones
  const [triggers, setTriggers] = useState([
    {
      id: 1,
      nombre: 'Usuario ve curso de Marketing',
      tipo: 'curso_visto', // Tipo de evento
      condicion: 'igual', // Operador de comparación
      valor: 'Marketing Digital', // Valor a comparar
      activo: true // Si el trigger está activo
    }
  ])

  // ========================================
  // MANEJO DE CAMBIOS DE WORKFLOWS
  // ========================================

  /**
   * Actualiza la configuración de un workflow específico cuando cambia
   * Se llama desde los subcomponentes de workflow cuando el usuario modifica la configuración
   * 
   * @param {Object} datos - Datos del workflow actualizado con su tipo y configuración
   */
  const handleCambioWorkflow = (datos) => {
    // Actualizar el workflow específico manteniendo los demás intactos
    setWorkflows(prev => ({
      ...prev, // Mantener todos los workflows existentes
      [datos.tipo]: datos // Actualizar solo el workflow del tipo especificado
    }))
  }

  // ========================================
  // MANEJO DE AUTOMATIZACIONES
  // ========================================

  /**
   * Guarda un nuevo workflow personalizado como automatización
   * Se llama cuando el usuario guarda un workflow desde el editor
   * 
   * @param {Object} workflow - Objeto con la configuración completa del workflow
   */
  const handleGuardarWorkflow = (workflow) => {
    // Crear nueva automatización con los datos del workflow
    const nuevaAutomatizacion = {
      id: workflow.id || generarIdCampana(), // Usar ID existente o generar uno nuevo
      nombre: workflow.nombre, // Nombre del workflow
      tipo: TIPOS_AUTOMATIZACION.NURTURING, // Tipo de automatización
      descripcion: workflow.descripcion, // Descripción del workflow
      activo: workflow.activo, // Estado activo/inactivo
      workflow: workflow, // Guardar la configuración completa del workflow
      createdAt: workflow.createdAt || new Date().toISOString(), // Fecha de creación
      estadisticas: { ejecuciones: 0 } // Inicializar estadísticas en 0
    }
    
    // Agregar la nueva automatización a la lista existente
    setAutomatizaciones([...automatizaciones, nuevaAutomatizacion])
  }

  /**
   * Alterna el estado activo/inactivo de una automatización específica
   * 
   * @param {number|string} id - ID de la automatización a activar/desactivar
   */
  const handleToggleActivo = (id) => {
    // Buscar la automatización por ID y cambiar su estado activo
    setAutomatizaciones(automatizaciones.map(auto =>
      auto.id === id 
        ? { ...auto, activo: !auto.activo } // Invertir el estado activo
        : auto // Mantener las demás sin cambios
    ))
  }

  /**
   * Elimina una automatización de la lista
   * Muestra confirmación antes de eliminar
   * 
   * @param {number|string} id - ID de la automatización a eliminar
   */
  const handleEliminarAutomatizacion = (id) => {
    // Pedir confirmación al usuario antes de eliminar
    if (window.confirm('¿Estás seguro de eliminar esta automatización?')) {
      // Filtrar la lista para eliminar la automatización con el ID especificado
      setAutomatizaciones(automatizaciones.filter(auto => auto.id !== id))
    }
  }

  // ========================================
  // MANEJO DE TRIGGERS
  // ========================================

  /**
   * Agrega un nuevo trigger a la lista
   * Se llama cuando el usuario crea un trigger desde el componente TriggersComportamiento
   * 
   * @param {Object} trigger - Objeto con la configuración del trigger
   */
  const handleAgregarTrigger = (trigger) => {
    // Crear nuevo trigger con ID generado automáticamente
    const nuevoTrigger = {
      id: generarIdCampana(), // Generar ID único
      ...trigger // Incluir todos los datos del trigger
    }
    
    // Agregar el nuevo trigger a la lista existente
    setTriggers([...triggers, nuevoTrigger])
  }

  /**
   * Elimina un trigger de la lista
   * 
   * @param {number|string} id - ID del trigger a eliminar
   */
  const handleEliminarTrigger = (id) => {
    // Filtrar la lista para eliminar el trigger con el ID especificado
    setTriggers(triggers.filter(t => t.id !== id))
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="pb-8">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-8 border border-white/20 animate-fadeInDown">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-yellow-500/20 rounded-lg">
            <Zap className="text-yellow-400" size={32} />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-white mb-2">Automatización de Marketing</h3>
            <p className="text-white/70">
              Configura workflows automáticos para bienvenida, seguimiento, recuperación de carrito y reactivación de usuarios.
            </p>
          </div>
        </div>
      </div>

      {/* Tabs de navegación */}
      <div className="mt-6 bg-white/10 backdrop-blur-xl rounded-xl p-2 border border-white/20 animate-fadeIn">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setVista('workflows')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
              vista === 'workflows'
                ? 'bg-purple-600 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            <Settings size={18} />
            Workflows
          </button>
          <button
            onClick={() => setVista('editor')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
              vista === 'editor'
                ? 'bg-purple-600 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            <Zap size={18} />
            Editor
          </button>
          <button
            onClick={() => setVista('triggers')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
              vista === 'triggers'
                ? 'bg-purple-600 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            <Zap size={18} />
            Triggers
          </button>
          <button
            onClick={() => setVista('lista')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
              vista === 'lista'
                ? 'bg-purple-600 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            <Settings size={18} />
            Lista
          </button>
        </div>
      </div>

      {/* Contenido según la vista */}
      {/* Renderizar el componente correspondiente según la vista seleccionada */}
      <div className="mt-6">
        {vista === 'workflows' && (
          // Vista de workflows: muestra todos los workflows predefinidos
          <div className="space-y-6">
            {/* Workflow Bienvenida */}
            <WorkflowBienvenida
              workflow={workflows.bienvenida}
              onCambio={handleCambioWorkflow}
            />

            {/* Workflow Seguimiento */}
            <WorkflowSeguimiento
              workflow={workflows.seguimiento}
              onCambio={handleCambioWorkflow}
            />

            {/* Workflow Carrito Abandonado */}
            <WorkflowCarritoAbandonado
              workflow={workflows.carritoAbandonado}
              onCambio={handleCambioWorkflow}
            />

            {/* Workflow Reactivación */}
            <WorkflowReactivacion
              workflow={workflows.reactivacion}
              onCambio={handleCambioWorkflow}
            />
          </div>
        )}

        {vista === 'editor' && (
          // Vista de editor: permite crear workflows personalizados con lógica si/entonces
          <div className="animate-fadeIn">
            <EditorWorkflows
              onGuardar={handleGuardarWorkflow}
            />
          </div>
        )}

        {vista === 'triggers' && (
          // Vista de triggers: permite configurar eventos que activan automatizaciones
          <div className="animate-fadeIn">
            <TriggersComportamiento
              triggers={triggers}
              onAgregarTrigger={handleAgregarTrigger}
              onEliminarTrigger={handleEliminarTrigger}
            />
          </div>
        )}

        {vista === 'lista' && (
          // Vista de lista: muestra todas las automatizaciones configuradas
          <div className="animate-fadeIn">
            <ListaAutomatizaciones
              automatizaciones={automatizaciones}
              onToggleActivo={handleToggleActivo}
              onEliminar={handleEliminarAutomatizacion}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default Automatizacion

