// ========================================
// SUBCOMPONENTE - Historial de Interacciones
// ========================================

import React, { useState } from 'react'
import { Clock, Plus, Mail, Phone, Video, MessageSquare, MapPin, FileText } from 'lucide-react'
import { TIPOS_INTERACCION } from '../utils'
import { formatearFechaCorta, formatearHora } from '../utils'

/**
 * Componente para mostrar y gestionar el historial de interacciones con un lead
 * 
 * @param {Object} props
 * @param {Object} props.lead - Datos del lead
 * @param {Function} props.onAgregarInteraccion - Función para agregar una nueva interacción
 * @returns {JSX.Element} Historial de interacciones
 */
const HistorialInteracciones = ({ lead, onAgregarInteraccion }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado que controla si se muestra el formulario de nueva interacción
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  
  // Estado para los datos de la nueva interacción
  const [nuevaInteraccion, setNuevaInteraccion] = useState({
    tipo: TIPOS_INTERACCION.EMAIL,
    fecha: new Date().toISOString().split('T')[0],
    hora: new Date().toTimeString().slice(0, 5),
    duracion: '',
    descripcion: '',
    resultado: '',
    notas: ''
  })

  // ========================================
  // OBTENER ICONO POR TIPO
  // ========================================

  /**
   * Obtiene el icono correspondiente al tipo de interacción
   * 
   * @param {string} tipo - Tipo de interacción
   * @returns {JSX.Element} Componente de icono
   */
  const obtenerIconoTipo = (tipo) => {
    const iconos = {
      [TIPOS_INTERACCION.EMAIL]: Mail,
      [TIPOS_INTERACCION.LLAMADA]: Phone,
      [TIPOS_INTERACCION.REUNION]: Video,
      [TIPOS_INTERACCION.MENSAJE]: MessageSquare,
      [TIPOS_INTERACCION.VISITA]: MapPin,
      [TIPOS_INTERACCION.OTRO]: FileText
    }
    return iconos[tipo] || FileText
  }

  /**
   * Obtiene el color y estilo según el tipo de interacción
   * 
   * @param {string} tipo - Tipo de interacción
   * @returns {Object} Objeto con clases CSS
   */
  const obtenerEstiloTipo = (tipo) => {
    const estilos = {
      [TIPOS_INTERACCION.EMAIL]: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      [TIPOS_INTERACCION.LLAMADA]: 'bg-green-500/20 text-green-400 border-green-500/30',
      [TIPOS_INTERACCION.REUNION]: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      [TIPOS_INTERACCION.MENSAJE]: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      [TIPOS_INTERACCION.VISITA]: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      [TIPOS_INTERACCION.OTRO]: 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }
    return estilos[tipo] || estilos[TIPOS_INTERACCION.OTRO]
  }

  // ========================================
  // MANEJO DE FORMULARIO
  // ========================================

  /**
   * Actualiza un campo de la nueva interacción
   * 
   * @param {string} campo - Nombre del campo a actualizar
   * @param {any} valor - Nuevo valor para el campo
   */
  const actualizarCampo = (campo, valor) => {
    setNuevaInteraccion(prev => ({ ...prev, [campo]: valor }))
  }

  /**
   * Guarda la nueva interacción
   */
  const handleGuardar = () => {
    if (!nuevaInteraccion.descripcion.trim()) {
      alert('La descripción es requerida')
      return
    }

    const interaccionCompleta = {
      id: Date.now(),
      ...nuevaInteraccion,
      fechaCompleta: new Date(`${nuevaInteraccion.fecha}T${nuevaInteraccion.hora}`).toISOString(),
      autor: 'Usuario Actual' // En producción sería el usuario autenticado
    }

    onAgregarInteraccion && onAgregarInteraccion(interaccionCompleta)
    
    // Resetear formulario
    setNuevaInteraccion({
      tipo: TIPOS_INTERACCION.EMAIL,
      fecha: new Date().toISOString().split('T')[0],
      hora: new Date().toTimeString().slice(0, 5),
      duracion: '',
      descripcion: '',
      resultado: '',
      notas: ''
    })
    setMostrarFormulario(false)
  }

  // ========================================
  // RENDER
  // ========================================

  const interacciones = lead?.interacciones || []

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-500/20 rounded-lg">
            <Clock className="text-indigo-400" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Historial de Interacciones</h3>
            <p className="text-sm text-white/70">{interacciones.length} interacciones registradas</p>
          </div>
        </div>
        <button
          onClick={() => setMostrarFormulario(!mostrarFormulario)}
          className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all hover:scale-110 active:scale-95 text-white font-medium flex items-center gap-2"
        >
          <Plus size={18} />
          Nueva Interacción
        </button>
      </div>

      {/* Formulario nueva interacción */}
      {mostrarFormulario && (
        <div className="bg-white/5 rounded-lg p-4 border border-white/10 mb-6 animate-fadeInUp">
          <h4 className="text-white font-semibold mb-4">Registrar Nueva Interacción</h4>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Tipo */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">Tipo</label>
                <select
                  value={nuevaInteraccion.tipo}
                  onChange={(e) => actualizarCampo('tipo', e.target.value)}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                  style={{ color: 'white' }}
                >
                  {Object.values(TIPOS_INTERACCION).map(tipo => (
                    <option key={tipo} value={tipo} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>
                      {tipo.charAt(0).toUpperCase() + tipo.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Duración */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">Duración (minutos)</label>
                <input
                  type="number"
                  value={nuevaInteraccion.duracion}
                  onChange={(e) => actualizarCampo('duracion', e.target.value)}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Ej: 30"
                  min="0"
                />
              </div>

              {/* Fecha */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">Fecha</label>
                <input
                  type="date"
                  value={nuevaInteraccion.fecha}
                  onChange={(e) => actualizarCampo('fecha', e.target.value)}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Hora */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">Hora</label>
                <input
                  type="time"
                  value={nuevaInteraccion.hora}
                  onChange={(e) => actualizarCampo('hora', e.target.value)}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            {/* Descripción */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">Descripción *</label>
              <textarea
                value={nuevaInteraccion.descripcion}
                onChange={(e) => actualizarCampo('descripcion', e.target.value)}
                rows={2}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                placeholder="Describe la interacción..."
              />
            </div>

            {/* Resultado */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">Resultado</label>
              <input
                type="text"
                value={nuevaInteraccion.resultado}
                onChange={(e) => actualizarCampo('resultado', e.target.value)}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Ej: Interesado en curso de Marketing"
              />
            </div>

            {/* Notas */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">Notas</label>
              <textarea
                value={nuevaInteraccion.notas}
                onChange={(e) => actualizarCampo('notas', e.target.value)}
                rows={2}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                placeholder="Notas adicionales..."
              />
            </div>

            {/* Botones */}
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setMostrarFormulario(false)}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-lg transition-all"
              >
                Cancelar
              </button>
              <button
                onClick={handleGuardar}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all text-white font-medium"
              >
                Guardar Interacción
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lista de interacciones */}
      <div className="space-y-3">
        {interacciones.length === 0 ? (
          <div className="text-center py-8 text-white/50">
            <Clock className="mx-auto mb-2 text-white/30" size={32} />
            <p>No hay interacciones registradas</p>
          </div>
        ) : (
          interacciones
            .sort((a, b) => new Date(b.fechaCompleta || b.fecha) - new Date(a.fechaCompleta || a.fecha))
            .map((interaccion, index) => {
              const IconoTipo = obtenerIconoTipo(interaccion.tipo)
              return (
                <div
                  key={interaccion.id || index}
                  className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all animate-fadeInUp"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-start gap-4">
                    {/* Icono */}
                    <div className={`p-2 rounded-lg ${obtenerEstiloTipo(interaccion.tipo)}`}>
                      <IconoTipo size={20} />
                    </div>

                    {/* Información */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-white font-semibold capitalize">
                          {interaccion.tipo}
                        </h4>
                        <span className={`px-2 py-1 rounded text-xs font-medium border ${obtenerEstiloTipo(interaccion.tipo)}`}>
                          {interaccion.tipo}
                        </span>
                        {interaccion.duracion && (
                          <span className="text-xs text-white/50">
                            {interaccion.duracion} min
                          </span>
                        )}
                      </div>
                      
                      {interaccion.descripcion && (
                        <p className="text-white/70 text-sm mb-2">{interaccion.descripcion}</p>
                      )}
                      
                      {interaccion.resultado && (
                        <p className="text-white/60 text-xs mb-2">
                          <strong>Resultado:</strong> {interaccion.resultado}
                        </p>
                      )}

                      <div className="flex items-center gap-4 text-xs text-white/50">
                        <span>{formatearFechaCorta(interaccion.fechaCompleta || interaccion.fecha)}</span>
                        {interaccion.fechaCompleta && (
                          <span>{formatearHora(interaccion.fechaCompleta)}</span>
                        )}
                        {interaccion.autor && (
                          <span>Por: {interaccion.autor}</span>
                        )}
                      </div>

                      {interaccion.notas && (
                        <div className="mt-2 pt-2 border-t border-white/10">
                          <p className="text-xs text-white/60">{interaccion.notas}</p>
                        </div>
                      )}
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

export default HistorialInteracciones


