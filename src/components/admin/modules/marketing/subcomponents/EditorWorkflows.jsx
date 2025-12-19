// ========================================
// SUBCOMPONENTE - Editor de Workflows (Si/Entonces)
// ========================================

import React, { useState } from 'react'
import { Code, Plus, Trash2, Save, Play, Pause } from 'lucide-react'
import { generarIdCampana } from '../utils'

/**
 * Componente para editar workflows con lógica si/entonces
 * 
 * @param {Object} props
 * @param {Object} props.workflow - Datos del workflow a editar
 * @param {Function} props.onGuardar - Función para guardar el workflow
 * @returns {JSX.Element} Editor de workflows
 */
const EditorWorkflows = ({ workflow, onGuardar }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado para el nombre del workflow (requerido para guardar)
  const [nombre, setNombre] = useState(workflow?.nombre || '')
  
  // Estado para la descripción opcional del workflow
  const [descripcion, setDescripcion] = useState(workflow?.descripcion || '')
  
  // Estado que indica si el workflow está activo o inactivo
  const [activo, setActivo] = useState(workflow?.activo || false)
  
  // Estado que almacena las condiciones del workflow (parte SI)
  // Cada condición tiene: tipo, accion, operador y valor
  const [condiciones, setCondiciones] = useState(workflow?.condiciones || [
    { 
      id: 1, 
      tipo: 'comportamiento', // Tipo de condición (comportamiento, demografia, etc.)
      accion: 'curso_visto', // Acción específica a evaluar
      operador: 'igual', // Operador de comparación (=, >, <, etc.)
      valor: '' // Valor a comparar
    }
  ])
  
  // Estado que almacena las acciones del workflow (parte ENTONCES)
  // Cada acción tiene: tipo, plantilla (si aplica) y delay
  const [acciones, setAcciones] = useState(workflow?.acciones || [
    { 
      id: 1, 
      tipo: 'enviar_email', // Tipo de acción a ejecutar
      plantilla: '', // ID de la plantilla de email (si aplica)
      delay: 0 // Tiempo de espera en minutos antes de ejecutar
    }
  ])

  // ========================================
  // MANEJO DE CONDICIONES (SI)
  // ========================================

  /**
   * Agrega una nueva condición al workflow
   * Crea una condición vacía con valores por defecto
   */
  const agregarCondicion = () => {
    // Crear nueva condición con ID único y valores por defecto
    const nuevaCondicion = {
      id: generarIdCampana(), // Generar ID único para la condición
      tipo: 'comportamiento', // Tipo por defecto
      accion: 'curso_visto', // Acción por defecto
      operador: 'igual', // Operador por defecto
      valor: '' // Valor vacío para que el usuario lo complete
    }
    
    // Agregar la nueva condición al array existente
    setCondiciones([...condiciones, nuevaCondicion])
  }

  /**
   * Elimina una condición del workflow
   * 
   * @param {number|string} id - ID de la condición a eliminar
   */
  const eliminarCondicion = (id) => {
    // Filtrar el array para eliminar la condición con el ID especificado
    setCondiciones(condiciones.filter(c => c.id !== id))
  }

  /**
   * Actualiza un campo específico de una condición
   * 
   * @param {number|string} id - ID de la condición a actualizar
   * @param {string} campo - Nombre del campo a actualizar (tipo, accion, operador, valor)
   * @param {any} valor - Nuevo valor para el campo
   */
  const actualizarCondicion = (id, campo, valor) => {
    // Mapear el array de condiciones, actualizando solo la condición con el ID especificado
    setCondiciones(condiciones.map(c => 
      c.id === id 
        ? { ...c, [campo]: valor } // Actualizar el campo específico
        : c // Mantener las demás condiciones sin cambios
    ))
  }

  // ========================================
  // MANEJO DE ACCIONES (ENTONCES)
  // ========================================

  /**
   * Agrega una nueva acción al workflow
   * Crea una acción vacía con valores por defecto
   */
  const agregarAccion = () => {
    // Crear nueva acción con ID único y valores por defecto
    const nuevaAccion = {
      id: generarIdCampana(), // Generar ID único para la acción
      tipo: 'enviar_email', // Tipo de acción por defecto
      plantilla: '', // Plantilla vacía para que el usuario seleccione
      delay: 0 // Sin delay por defecto
    }
    
    // Agregar la nueva acción al array existente
    setAcciones([...acciones, nuevaAccion])
  }

  /**
   * Elimina una acción del workflow
   * 
   * @param {number|string} id - ID de la acción a eliminar
   */
  const eliminarAccion = (id) => {
    // Filtrar el array para eliminar la acción con el ID especificado
    setAcciones(acciones.filter(a => a.id !== id))
  }

  /**
   * Actualiza un campo específico de una acción
   * 
   * @param {number|string} id - ID de la acción a actualizar
   * @param {string} campo - Nombre del campo a actualizar (tipo, plantilla, delay)
   * @param {any} valor - Nuevo valor para el campo
   */
  const actualizarAccion = (id, campo, valor) => {
    // Mapear el array de acciones, actualizando solo la acción con el ID especificado
    setAcciones(acciones.map(a => 
      a.id === id 
        ? { ...a, [campo]: valor } // Actualizar el campo específico
        : a // Mantener las demás acciones sin cambios
    ))
  }

  // ========================================
  // GUARDAR WORKFLOW
  // ========================================

  /**
   * Guarda el workflow completo con todas sus condiciones y acciones
   * Valida que el nombre esté presente antes de guardar
   */
  const handleGuardar = () => {
    // Validar que el nombre no esté vacío
    if (!nombre.trim()) {
      alert('El nombre del workflow es requerido')
      return
    }

    // Crear objeto completo del workflow con toda la información
    const workflowCompleto = {
      id: workflow?.id || generarIdCampana(), // Usar ID existente o generar uno nuevo
      nombre, // Nombre del workflow
      descripcion, // Descripción opcional
      activo, // Estado activo/inactivo
      condiciones, // Array de condiciones (SI)
      acciones, // Array de acciones (ENTONCES)
      createdAt: workflow?.createdAt || new Date().toISOString(), // Fecha de creación
      updatedAt: new Date().toISOString() // Fecha de última actualización
    }

    // Llamar a la función de guardado pasada como prop
    onGuardar(workflowCompleto)
    
    // Mostrar confirmación al usuario
    alert(`Workflow "${nombre}" guardado correctamente`)
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-indigo-500/20 rounded-lg">
          <Code className="text-indigo-400" size={24} />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white">Editor de Workflows</h3>
          <p className="text-sm text-white/70">Crea workflows personalizados con lógica si/entonces</p>
        </div>
        <button
          onClick={() => setActivo(!activo)}
          className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
            activo
              ? 'bg-green-500/20 text-green-400 border border-green-500/30'
              : 'bg-white/10 text-white/50 border border-white/20'
          }`}
        >
          {activo ? (
            <>
              <Play size={18} />
              Activo
            </>
          ) : (
            <>
              <Pause size={18} />
              Inactivo
            </>
          )}
        </button>
      </div>

      <div className="space-y-6">
        {/* Información básica */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Nombre del Workflow *
              </label>
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Ej: Workflow de Seguimiento Avanzado"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Descripción
              </label>
              <textarea
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                rows={2}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                placeholder="Describe el propósito de este workflow..."
              />
            </div>
          </div>
        </div>

        {/* Condiciones SI */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-white font-semibold">Condiciones (SI)</h4>
            <button
              onClick={agregarCondicion}
              className="px-3 py-1.5 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 rounded-lg transition-all text-purple-300 flex items-center gap-2 text-sm"
            >
              <Plus size={16} />
              Agregar Condición
            </button>
          </div>
          <div className="space-y-3">
            {condiciones.map((condicion, index) => (
              <div
                key={condicion.id}
                className="bg-white/5 rounded-lg p-3 border border-white/10 animate-fadeInUp"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs text-white/50">SI</span>
                  <select
                    value={condicion.tipo}
                    onChange={(e) => actualizarCondicion(condicion.id, 'tipo', e.target.value)}
                    className="flex-1 px-3 py-1.5 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                    style={{ color: 'white' }}
                  >
                    <option value="comportamiento" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Comportamiento</option>
                    <option value="demografia" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Demografía</option>
                    <option value="intereses" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Intereses</option>
                    <option value="embudo" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Etapa del Embudo</option>
                  </select>
                  <select
                    value={condicion.accion}
                    onChange={(e) => actualizarCondicion(condicion.id, 'accion', e.target.value)}
                    className="flex-1 px-3 py-1.5 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                    style={{ color: 'white' }}
                  >
                    <option value="curso_visto" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Curso Visto</option>
                    <option value="curso_completado" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Curso Completado</option>
                    <option value="tiempo_inactivo" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Tiempo Inactivo</option>
                    <option value="carrito_abandonado" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Carrito Abandonado</option>
                  </select>
                  <select
                    value={condicion.operador}
                    onChange={(e) => actualizarCondicion(condicion.id, 'operador', e.target.value)}
                    className="px-3 py-1.5 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                    style={{ color: 'white' }}
                  >
                    <option value="igual" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>=</option>
                    <option value="mayor" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>&gt;</option>
                    <option value="menor" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>&lt;</option>
                    <option value="mayor_igual" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>&gt;=</option>
                    <option value="menor_igual" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>&lt;=</option>
                  </select>
                  <input
                    type="text"
                    value={condicion.valor}
                    onChange={(e) => actualizarCondicion(condicion.id, 'valor', e.target.value)}
                    className="w-24 px-3 py-1.5 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Valor"
                  />
                  {condiciones.length > 1 && (
                    <button
                      onClick={() => eliminarCondicion(condicion.id)}
                      className="p-1.5 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-all"
                    >
                      <Trash2 className="text-red-400" size={16} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Acciones ENTONCES */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-white font-semibold">Acciones (ENTONCES)</h4>
            <button
              onClick={agregarAccion}
              className="px-3 py-1.5 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 rounded-lg transition-all text-purple-300 flex items-center gap-2 text-sm"
            >
              <Plus size={16} />
              Agregar Acción
            </button>
          </div>
          <div className="space-y-3">
            {acciones.map((accion, index) => (
              <div
                key={accion.id}
                className="bg-white/5 rounded-lg p-3 border border-white/10 animate-fadeInUp"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs text-white/50">ENTONCES</span>
                  <select
                    value={accion.tipo}
                    onChange={(e) => actualizarAccion(accion.id, 'tipo', e.target.value)}
                    className="flex-1 px-3 py-1.5 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                    style={{ color: 'white' }}
                  >
                    <option value="enviar_email" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Enviar Email</option>
                    <option value="agregar_segmento" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Agregar a Segmento</option>
                    <option value="remover_segmento" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Remover de Segmento</option>
                    <option value="asignar_tag" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Asignar Tag</option>
                  </select>
                  {accion.tipo === 'enviar_email' && (
                    <>
                      <select
                        value={accion.plantilla}
                        onChange={(e) => actualizarAccion(accion.id, 'plantilla', e.target.value)}
                        className="flex-1 px-3 py-1.5 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                        style={{ color: 'white' }}
                      >
                        <option value="" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Selecciona plantilla</option>
                        <option value="plantilla_1" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Plantilla 1</option>
                        <option value="plantilla_2" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Plantilla 2</option>
                      </select>
                      <input
                        type="number"
                        value={accion.delay}
                        onChange={(e) => actualizarAccion(accion.id, 'delay', parseInt(e.target.value) || 0)}
                        className="w-24 px-3 py-1.5 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="Delay (min)"
                      />
                    </>
                  )}
                  {acciones.length > 1 && (
                    <button
                      onClick={() => eliminarAccion(accion.id)}
                      className="p-1.5 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-all"
                    >
                      <Trash2 className="text-red-400" size={16} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Botón guardar */}
        <div className="flex justify-end">
          <button
            onClick={handleGuardar}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all text-white font-medium flex items-center gap-2"
          >
            <Save size={18} />
            Guardar Workflow
          </button>
        </div>
      </div>
    </div>
  )
}

export default EditorWorkflows

