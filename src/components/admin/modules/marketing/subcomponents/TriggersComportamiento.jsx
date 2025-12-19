// ========================================
// SUBCOMPONENTE - Triggers Basados en Comportamiento
// ========================================

import React, { useState } from 'react'
import { Zap, Eye, ShoppingCart, BookOpen, User, Clock, Trash2 } from 'lucide-react'

/**
 * Componente para configurar triggers basados en comportamiento
 * 
 * @param {Object} props
 * @param {Array} props.triggers - Lista de triggers configurados
 * @param {Function} props.onAgregarTrigger - Función para agregar un trigger
 * @param {Function} props.onEliminarTrigger - Función para eliminar un trigger
 * @returns {JSX.Element} Triggers de comportamiento
 */
const TriggersComportamiento = ({ triggers = [], onAgregarTrigger, onEliminarTrigger }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado que controla si se muestra el formulario para crear un nuevo trigger
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  
  // Estado que almacena los datos del nuevo trigger que se está creando
  const [nuevoTrigger, setNuevoTrigger] = useState({
    nombre: '', // Nombre descriptivo del trigger
    tipo: 'curso_visto', // Tipo de evento que activa el trigger
    condicion: 'igual', // Operador de comparación para la condición
    valor: '', // Valor a comparar en la condición
    activo: true // Si el trigger está activo por defecto
  })

  // ========================================
  // TIPOS DE TRIGGERS DISPONIBLES
  // ========================================

  // Lista de tipos de triggers predefinidos con sus iconos y descripciones
  // Cada trigger representa un evento diferente que puede activar una automatización
  const tiposTriggers = [
    { id: 'curso_visto', nombre: 'Curso Visto', icon: Eye, descripcion: 'Cuando un usuario ve un curso' },
    { id: 'curso_completado', nombre: 'Curso Completado', icon: BookOpen, descripcion: 'Cuando un usuario completa un curso' },
    { id: 'carrito_abandonado', nombre: 'Carrito Abandonado', icon: ShoppingCart, descripcion: 'Cuando un usuario abandona un carrito' },
    { id: 'usuario_registrado', nombre: 'Usuario Registrado', icon: User, descripcion: 'Cuando un nuevo usuario se registra' },
    { id: 'tiempo_inactivo', nombre: 'Tiempo Inactivo', icon: Clock, descripcion: 'Cuando un usuario está inactivo por X días' }
  ]

  // ========================================
  // MANEJO DE FORMULARIO
  // ========================================

  /**
   * Valida y agrega un nuevo trigger a la lista
   * Valida que el nombre esté presente antes de agregar
   */
  const handleAgregar = () => {
    // Validar que el nombre no esté vacío
    if (!nuevoTrigger.nombre.trim()) {
      alert('El nombre del trigger es requerido')
      return
    }

    // Llamar a la función de agregar trigger pasada como prop
    onAgregarTrigger && onAgregarTrigger(nuevoTrigger)
    
    // Resetear el formulario a valores por defecto
    setNuevoTrigger({
      nombre: '',
      tipo: 'curso_visto',
      condicion: 'igual',
      valor: '',
      activo: true
    })
    
    // Ocultar el formulario después de agregar
    setMostrarFormulario(false)
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-yellow-500/20 rounded-lg">
            <Zap className="text-yellow-400" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Triggers de Comportamiento</h3>
            <p className="text-sm text-white/70">Configura eventos que activan automatizaciones</p>
          </div>
        </div>
        <button
          onClick={() => setMostrarFormulario(!mostrarFormulario)}
          className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all hover:scale-110 active:scale-95 text-white font-medium"
        >
          {mostrarFormulario ? 'Cancelar' : 'Nuevo Trigger'}
        </button>
      </div>

      {/* Formulario nuevo trigger */}
      {mostrarFormulario && (
        <div className="bg-white/5 rounded-lg p-4 border border-white/10 mb-6 animate-fadeInUp">
          <h4 className="text-white font-semibold mb-4">Crear Nuevo Trigger</h4>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Nombre del Trigger *
              </label>
              <input
                type="text"
                value={nuevoTrigger.nombre}
                onChange={(e) => setNuevoTrigger({ ...nuevoTrigger, nombre: e.target.value })}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Ej: Usuario ve curso de Marketing"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Tipo de Evento
                </label>
                <select
                  value={nuevoTrigger.tipo}
                  onChange={(e) => setNuevoTrigger({ ...nuevoTrigger, tipo: e.target.value })}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                  style={{ color: 'white' }}
                >
                  {tiposTriggers.map(tipo => (
                    <option key={tipo.id} value={tipo.id} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>
                      {tipo.nombre}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Condición
                </label>
                <select
                  value={nuevoTrigger.condicion}
                  onChange={(e) => setNuevoTrigger({ ...nuevoTrigger, condicion: e.target.value })}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                  style={{ color: 'white' }}
                >
                  <option value="igual" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Igual a</option>
                  <option value="mayor" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Mayor que</option>
                  <option value="menor" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Menor que</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Valor
              </label>
              <input
                type="text"
                value={nuevoTrigger.valor}
                onChange={(e) => setNuevoTrigger({ ...nuevoTrigger, valor: e.target.value })}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Valor del trigger"
              />
            </div>
            <div className="flex justify-end">
              <button
                onClick={handleAgregar}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all text-white font-medium"
              >
                Agregar Trigger
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lista de triggers */}
      {/* Muestra todos los triggers configurados con su información y acciones */}
      <div className="space-y-3">
        {triggers.length === 0 ? (
          // Mensaje cuando no hay triggers configurados
          <div className="text-center py-8 text-white/50">
            <Zap className="mx-auto mb-2 text-white/30" size={32} />
            <p>No hay triggers configurados</p>
          </div>
        ) : (
          // Renderizar cada trigger de la lista
          triggers.map((trigger, index) => {
            // Buscar el tipo de trigger para obtener su icono y descripción
            const tipoTrigger = tiposTriggers.find(t => t.id === trigger.tipo)
            // Usar el icono del tipo o el icono por defecto (Zap)
            const Icon = tipoTrigger?.icon || Zap
            return (
              <div
                key={trigger.id || index}
                className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all animate-fadeInUp"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-yellow-500/20 rounded-lg">
                      <Icon className="text-yellow-400" size={20} />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">{trigger.nombre}</h4>
                      <p className="text-xs text-white/50">
                        {tipoTrigger?.descripcion} - {trigger.condicion} {trigger.valor}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      trigger.activo
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                        : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
                    }`}>
                      {trigger.activo ? 'Activo' : 'Inactivo'}
                    </span>
                    <button
                      onClick={() => onEliminarTrigger && onEliminarTrigger(trigger.id || index)}
                      className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-all"
                    >
                      <Trash2 className="text-red-400" size={16} />
                    </button>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

export default TriggersComportamiento

