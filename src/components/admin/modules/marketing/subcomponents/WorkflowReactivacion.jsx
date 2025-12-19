// ========================================
// SUBCOMPONENTE - Workflow de Reactivación de Usuarios Inactivos
// ========================================

import React, { useState } from 'react'
import { RefreshCw, Calendar, Mail, ToggleLeft, ToggleRight, TrendingUp } from 'lucide-react'

/**
 * Componente para configurar workflow de reactivación de usuarios inactivos
 * 
 * @param {Object} props
 * @param {Object} props.workflow - Datos del workflow
 * @param {Function} props.onCambio - Función cuando cambia la configuración
 * @returns {JSX.Element} Workflow de reactivación
 */
const WorkflowReactivacion = ({ workflow, onCambio }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado que almacena toda la configuración del workflow de reactivación de usuarios inactivos
  // Se inicializa con los valores del workflow pasado como prop o valores por defecto
  const [configuracion, setConfiguracion] = useState({
    activo: workflow?.activo || false, // Si el workflow está activo o inactivo
    diasInactividad: workflow?.diasInactividad || 30, // Días sin iniciar sesión antes de considerar inactivo
    numeroEmails: workflow?.numeroEmails || 3, // Número de emails a enviar (1-5)
    intervaloEntreEmails: workflow?.intervaloEntreEmails || 7, // Días de espera entre cada email
    incluirOfertas: workflow?.incluirOfertas || true, // Si se incluyen ofertas especiales en los emails
    incluirNuevosCursos: workflow?.incluirNuevosCursos || true, // Si se incluyen nuevos cursos disponibles
    plantillaEmail1: workflow?.plantillaEmail1 || '', // ID de plantilla para el primer email
    plantillaEmail2: workflow?.plantillaEmail2 || '', // ID de plantilla para el segundo email
    plantillaEmail3: workflow?.plantillaEmail3 || '' // ID de plantilla para el tercer email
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
    onCambio && onCambio({ tipo: 'reactivacion', ...nuevaConfig })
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
          <div className="p-2 bg-purple-500/20 rounded-lg">
            <RefreshCw className="text-purple-400" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Reactivación de Usuarios Inactivos</h3>
            <p className="text-sm text-white/70">Emails para reactivar usuarios que no han iniciado sesión</p>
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
          {/* Días de inactividad */}
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <label className="block text-sm font-medium text-white mb-2">
              Días de inactividad antes de reactivar
            </label>
            <input
              type="number"
              value={configuracion.diasInactividad}
              onChange={(e) => actualizarConfiguracion('diasInactividad', parseInt(e.target.value) || 30)}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              min="7"
              max="365"
            />
            <p className="mt-2 text-xs text-white/50">
              Número de días sin iniciar sesión antes de considerar al usuario como inactivo
            </p>
          </div>

          {/* Número de emails */}
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <label className="block text-sm font-medium text-white mb-2">
              Número de emails a enviar
            </label>
            <select
              value={configuracion.numeroEmails}
              onChange={(e) => actualizarConfiguracion('numeroEmails', parseInt(e.target.value))}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
              style={{ color: 'white' }}
            >
              <option value="1" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>1 email</option>
              <option value="2" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>2 emails</option>
              <option value="3" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>3 emails</option>
              <option value="4" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>4 emails</option>
              <option value="5" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>5 emails</option>
            </select>
          </div>

          {/* Intervalo entre emails */}
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <label className="block text-sm font-medium text-white mb-2">
              Intervalo entre emails (días)
            </label>
            <input
              type="number"
              value={configuracion.intervaloEntreEmails}
              onChange={(e) => actualizarConfiguracion('intervaloEntreEmails', parseInt(e.target.value) || 7)}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              min="1"
              max="30"
            />
            <p className="mt-2 text-xs text-white/50">
              Tiempo de espera entre cada email de reactivación
            </p>
          </div>

          {/* Opciones adicionales */}
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <h4 className="text-white font-semibold mb-3">Contenido de los Emails</h4>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={configuracion.incluirOfertas}
                  onChange={(e) => actualizarConfiguracion('incluirOfertas', e.target.checked)}
                  className="w-5 h-5 rounded border-white/20 bg-white/10 text-purple-600 focus:ring-purple-500"
                />
                <span className="text-white">Incluir ofertas especiales para usuarios inactivos</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={configuracion.incluirNuevosCursos}
                  onChange={(e) => actualizarConfiguracion('incluirNuevosCursos', e.target.checked)}
                  className="w-5 h-5 rounded border-white/20 bg-white/10 text-purple-600 focus:ring-purple-500"
                />
                <span className="text-white">Incluir nuevos cursos disponibles</span>
              </label>
            </div>
          </div>

          {/* Plantillas de email */}
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <h4 className="text-white font-semibold mb-3">Plantillas de Email</h4>
            <div className="space-y-3">
              {[1, 2, 3].map((num) => {
                if (num > configuracion.numeroEmails) return null
                return (
                  <div key={num}>
                    <label className="block text-sm text-white/70 mb-1">
                      Email {num}
                    </label>
                    <select
                      value={configuracion[`plantillaEmail${num}`]}
                      onChange={(e) => actualizarConfiguracion(`plantillaEmail${num}`, e.target.value)}
                      className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                      style={{ color: 'white' }}
                    >
                      <option value="" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Selecciona plantilla</option>
                      <option value={`reactivacion_${num}`} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Reactivación {num}</option>
                      <option value={`te_extrañamos_${num}`} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Te Extrañamos {num}</option>
                    </select>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Resumen */}
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <TrendingUp className="text-purple-400 mt-1" size={20} />
              <div>
                <h4 className="text-purple-300 font-semibold mb-1">Resumen del Workflow</h4>
                <p className="text-sm text-white/70">
                  Se enviarán {configuracion.numeroEmails} emails cada {configuracion.intervaloEntreEmails} días a usuarios que no hayan iniciado sesión en {configuracion.diasInactividad} días.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default WorkflowReactivacion

