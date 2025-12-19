// ========================================
// SUBCOMPONENTE - Workflow de Bienvenida Automática
// ========================================

import React, { useState } from 'react'
import { Mail, UserPlus, Clock, ToggleLeft, ToggleRight } from 'lucide-react'

/**
 * Componente para configurar workflow de bienvenida automática
 * 
 * @param {Object} props
 * @param {Object} props.workflow - Datos del workflow
 * @param {Function} props.onCambio - Función cuando cambia la configuración
 * @returns {JSX.Element} Workflow de bienvenida
 */
const WorkflowBienvenida = ({ workflow, onCambio }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado que almacena toda la configuración del workflow de bienvenida
  // Se inicializa con los valores del workflow pasado como prop o valores por defecto
  const [configuracion, setConfiguracion] = useState({
    activo: workflow?.activo || false, // Indica si el workflow está activo o inactivo
    trigger: 'registro', // Tipo de evento que activa el workflow: 'registro' o 'primer_acceso'
    delay: 0, // Tiempo de espera en minutos antes de enviar el email después del trigger
    plantillaEmail: workflow?.plantillaEmail || '', // ID de la plantilla de email a usar
    incluirOfertas: workflow?.incluirOfertas || false, // Si se incluyen ofertas especiales en el email
    incluirTutorial: workflow?.incluirTutorial || true // Si se incluye guía de inicio rápido
  })

  // ========================================
  // MANEJO DE CAMBIOS
  // ========================================

  /**
   * Actualiza un campo específico de la configuración del workflow
   * Crea una nueva configuración con el campo actualizado y notifica al componente padre
   * 
   * @param {string} campo - Nombre del campo a actualizar (ej: 'trigger', 'delay', etc.)
   * @param {any} valor - Nuevo valor para el campo
   */
  const actualizarConfiguracion = (campo, valor) => {
    // Crear nueva configuración copiando la actual y actualizando solo el campo especificado
    const nuevaConfig = { ...configuracion, [campo]: valor }
    
    // Actualizar el estado local del componente
    setConfiguracion(nuevaConfig)
    
    // Notificar al componente padre del cambio (si existe la función onCambio)
    // Esto permite que el componente padre sepa cuando cambia la configuración
    onCambio && onCambio({ tipo: 'bienvenida', ...nuevaConfig })
  }

  /**
   * Alterna el estado activo/inactivo del workflow
   * Cambia el valor booleano de 'activo' en la configuración
   */
  const toggleActivo = () => {
    // Invertir el valor actual de 'activo' y actualizar la configuración
    actualizarConfiguracion('activo', !configuracion.activo)
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-green-500/20 rounded-lg">
            <UserPlus className="text-green-400" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Bienvenida Automática</h3>
            <p className="text-sm text-white/70">Email automático cuando un usuario se registra</p>
          </div>
        </div>
        <button
          onClick={toggleActivo}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
            configuracion.activo
              ? 'bg-green-500/20 text-green-400 border border-green-500/30'
              : 'bg-white/10 text-white/50 border border-white/20'
          }`}
        >
          {configuracion.activo ? (
            <>
              <ToggleRight size={20} />
              Activo
            </>
          ) : (
            <>
              <ToggleLeft size={20} />
              Inactivo
            </>
          )}
        </button>
      </div>

      {/* Solo mostrar la configuración si el workflow está activo */}
      {configuracion.activo && (
        <div className="space-y-4 animate-fadeInUp">
          {/* Sección: Configuración del Trigger */}
          {/* Define cuándo se activará el workflow (al registrarse o en el primer acceso) */}
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <label className="block text-sm font-medium text-white mb-2">
              Momento de Activación
            </label>
            <select
              value={configuracion.trigger}
              onChange={(e) => actualizarConfiguracion('trigger', e.target.value)}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
              style={{ color: 'white' }}
            >
              <option value="registro" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Al registrarse</option>
              <option value="primer_acceso" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>En el primer acceso</option>
            </select>
          </div>

          {/* Sección: Configuración del Delay */}
          {/* Permite configurar un tiempo de espera antes de enviar el email */}
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <label className="block text-sm font-medium text-white mb-2">
              Retraso antes de enviar (minutos)
            </label>
            <input
              type="number"
              value={configuracion.delay}
              // Convertir el valor a número entero, usar 0 si está vacío
              onChange={(e) => actualizarConfiguracion('delay', parseInt(e.target.value) || 0)}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              min="0"
              placeholder="0"
            />
            <p className="mt-2 text-xs text-white/50">
              Tiempo de espera antes de enviar el email después del trigger
            </p>
          </div>

          {/* Sección: Selección de Plantilla */}
          {/* Permite elegir qué plantilla de email se usará para el workflow */}
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <label className="block text-sm font-medium text-white mb-2">
              Plantilla de Email
            </label>
            <select
              value={configuracion.plantillaEmail}
              onChange={(e) => actualizarConfiguracion('plantillaEmail', e.target.value)}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
              style={{ color: 'white' }}
            >
              <option value="" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Selecciona una plantilla</option>
              <option value="bienvenida_basica" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Bienvenida Básica</option>
              <option value="bienvenida_premium" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Bienvenida Premium</option>
              <option value="bienvenida_completa" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Bienvenida Completa</option>
            </select>
          </div>

          {/* Sección: Opciones Adicionales */}
          {/* Checkboxes para incluir contenido adicional en el email */}
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <h4 className="text-white font-semibold mb-3">Opciones Adicionales</h4>
            <div className="space-y-3">
              {/* Checkbox para incluir ofertas especiales */}
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={configuracion.incluirOfertas}
                  onChange={(e) => actualizarConfiguracion('incluirOfertas', e.target.checked)}
                  className="w-5 h-5 rounded border-white/20 bg-white/10 text-purple-600 focus:ring-purple-500"
                />
                <span className="text-white">Incluir ofertas especiales para nuevos usuarios</span>
              </label>
              {/* Checkbox para incluir tutorial */}
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={configuracion.incluirTutorial}
                  onChange={(e) => actualizarConfiguracion('incluirTutorial', e.target.checked)}
                  className="w-5 h-5 rounded border-white/20 bg-white/10 text-purple-600 focus:ring-purple-500"
                />
                <span className="text-white">Incluir guía de inicio rápido</span>
              </label>
            </div>
          </div>

          {/* Sección: Resumen del Workflow */}
          {/* Muestra un resumen visual de cómo funcionará el workflow configurado */}
          <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Mail className="text-green-400 mt-1" size={20} />
              <div>
                <h4 className="text-green-300 font-semibold mb-1">Resumen del Workflow</h4>
                {/* Texto dinámico que cambia según la configuración */}
                <p className="text-sm text-white/70">
                  Se enviará un email de bienvenida {configuracion.delay > 0 ? `después de ${configuracion.delay} minutos` : 'inmediatamente'} cuando un usuario {configuracion.trigger === 'registro' ? 'se registre' : 'acceda por primera vez'}.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default WorkflowBienvenida

