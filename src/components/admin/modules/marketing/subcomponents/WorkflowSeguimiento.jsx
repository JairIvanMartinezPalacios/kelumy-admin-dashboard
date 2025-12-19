// ========================================
// SUBCOMPONENTE - Workflow de Seguimiento de Cursos
// ========================================

import React, { useState } from 'react'
import { BookOpen, Clock, Mail, ToggleLeft, ToggleRight, AlertCircle } from 'lucide-react'

/**
 * Componente para configurar workflow de seguimiento de cursos
 * 
 * @param {Object} props
 * @param {Object} props.workflow - Datos del workflow
 * @param {Function} props.onCambio - Función cuando cambia la configuración
 * @returns {JSX.Element} Workflow de seguimiento
 */
const WorkflowSeguimiento = ({ workflow, onCambio }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado que almacena toda la configuración del workflow de seguimiento de cursos
  // Se inicializa con los valores del workflow pasado como prop o valores por defecto
  const [configuracion, setConfiguracion] = useState({
    activo: workflow?.activo || false, // Si el workflow está activo o inactivo
    diasSinProgreso: workflow?.diasSinProgreso || 3, // Días sin actividad antes de enviar recordatorio
    recordatorioInicial: workflow?.recordatorioInicial || true, // Si se envía recordatorio inicial
    recordatorioSeguimiento: workflow?.recordatorioSeguimiento || true, // Si se envía recordatorio de seguimiento
    recordatorioFinal: workflow?.recordatorioFinal || true, // Si se envía recordatorio final
    plantillaInicial: workflow?.plantillaInicial || '', // ID de plantilla para recordatorio inicial
    plantillaSeguimiento: workflow?.plantillaSeguimiento || '', // ID de plantilla para seguimiento
    plantillaFinal: workflow?.plantillaFinal || '' // ID de plantilla para recordatorio final
  })

  // ========================================
  // MANEJO DE CAMBIOS
  // ========================================

  /**
   * Actualiza un campo específico de la configuración del workflow
   * Crea una nueva configuración con el campo actualizado y notifica al componente padre
   * 
   * @param {string} campo - Nombre del campo a actualizar
   * @param {any} valor - Nuevo valor para el campo
   */
  const actualizarConfiguracion = (campo, valor) => {
    // Crear nueva configuración copiando la actual y actualizando solo el campo especificado
    const nuevaConfig = { ...configuracion, [campo]: valor }
    
    // Actualizar el estado local del componente
    setConfiguracion(nuevaConfig)
    
    // Notificar al componente padre del cambio (si existe la función onCambio)
    onCambio && onCambio({ tipo: 'seguimiento', ...nuevaConfig })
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
          <div className="p-2 bg-blue-500/20 rounded-lg">
            <BookOpen className="text-blue-400" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Seguimiento de Cursos</h3>
            <p className="text-sm text-white/70">Recordatorios automáticos para completar cursos</p>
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

      {configuracion.activo && (
        <div className="space-y-4 animate-fadeInUp">
          {/* Días sin progreso */}
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <label className="block text-sm font-medium text-white mb-2">
              Días sin progreso antes de recordatorio
            </label>
            <input
              type="number"
              value={configuracion.diasSinProgreso}
              onChange={(e) => actualizarConfiguracion('diasSinProgreso', parseInt(e.target.value) || 3)}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              min="1"
              max="30"
            />
            <p className="mt-2 text-xs text-white/50">
              Número de días sin actividad en el curso antes de enviar recordatorio
            </p>
          </div>

          {/* Recordatorios */}
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <h4 className="text-white font-semibold mb-3">Tipos de Recordatorios</h4>
            <div className="space-y-4">
              {/* Recordatorio Inicial */}
              <div className="border-l-2 border-blue-500/50 pl-4">
                <label className="flex items-center gap-3 cursor-pointer mb-2">
                  <input
                    type="checkbox"
                    checked={configuracion.recordatorioInicial}
                    onChange={(e) => actualizarConfiguracion('recordatorioInicial', e.target.checked)}
                    className="w-5 h-5 rounded border-white/20 bg-white/10 text-purple-600 focus:ring-purple-500"
                  />
                  <span className="text-white font-medium">Recordatorio Inicial</span>
                </label>
                {configuracion.recordatorioInicial && (
                  <div className="ml-8 mt-2">
                    <select
                      value={configuracion.plantillaInicial}
                      onChange={(e) => actualizarConfiguracion('plantillaInicial', e.target.value)}
                      className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                      style={{ color: 'white' }}
                    >
                      <option value="" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Selecciona plantilla</option>
                      <option value="recordatorio_inicial" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Recordatorio Inicial</option>
                      <option value="motivacion_curso" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Motivación para Continuar</option>
                    </select>
                  </div>
                )}
              </div>

              {/* Recordatorio Seguimiento */}
              <div className="border-l-2 border-yellow-500/50 pl-4">
                <label className="flex items-center gap-3 cursor-pointer mb-2">
                  <input
                    type="checkbox"
                    checked={configuracion.recordatorioSeguimiento}
                    onChange={(e) => actualizarConfiguracion('recordatorioSeguimiento', e.target.checked)}
                    className="w-5 h-5 rounded border-white/20 bg-white/10 text-purple-600 focus:ring-purple-500"
                  />
                  <span className="text-white font-medium">Recordatorio de Seguimiento</span>
                </label>
                {configuracion.recordatorioSeguimiento && (
                  <div className="ml-8 mt-2">
                    <select
                      value={configuracion.plantillaSeguimiento}
                      onChange={(e) => actualizarConfiguracion('plantillaSeguimiento', e.target.value)}
                      className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                      style={{ color: 'white' }}
                    >
                      <option value="" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Selecciona plantilla</option>
                      <option value="seguimiento_curso" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Seguimiento de Curso</option>
                      <option value="recordatorio_progreso" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Recordatorio de Progreso</option>
                    </select>
                  </div>
                )}
              </div>

              {/* Recordatorio Final */}
              <div className="border-l-2 border-red-500/50 pl-4">
                <label className="flex items-center gap-3 cursor-pointer mb-2">
                  <input
                    type="checkbox"
                    checked={configuracion.recordatorioFinal}
                    onChange={(e) => actualizarConfiguracion('recordatorioFinal', e.target.checked)}
                    className="w-5 h-5 rounded border-white/20 bg-white/10 text-purple-600 focus:ring-purple-500"
                  />
                  <span className="text-white font-medium">Recordatorio Final</span>
                </label>
                {configuracion.recordatorioFinal && (
                  <div className="ml-8 mt-2">
                    <select
                      value={configuracion.plantillaFinal}
                      onChange={(e) => actualizarConfiguracion('plantillaFinal', e.target.value)}
                      className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                      style={{ color: 'white' }}
                    >
                      <option value="" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Selecciona plantilla</option>
                      <option value="ultima_oportunidad" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Última Oportunidad</option>
                      <option value="completar_curso" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Completar Curso</option>
                    </select>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Resumen */}
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="text-blue-400 mt-1" size={20} />
              <div>
                <h4 className="text-blue-300 font-semibold mb-1">Resumen del Workflow</h4>
                <p className="text-sm text-white/70">
                  Se enviarán recordatorios automáticos cuando un usuario no haya avanzado en un curso durante {configuracion.diasSinProgreso} días.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default WorkflowSeguimiento

