// ========================================
// SUBCOMPONENTE - Gestor de Notas y Comentarios
// ========================================

import React, { useState } from 'react'
import { FileText, Plus, Edit, Trash2, User, Clock } from 'lucide-react'
import { formatearFechaCorta, formatearHora } from '../utils'

/**
 * Componente para gestionar notas y comentarios del equipo sobre un lead
 * 
 * @param {Object} props
 * @param {Object} props.lead - Datos del lead
 * @param {Function} props.onAgregarNota - Función para agregar una nueva nota
 * @param {Function} props.onEditarNota - Función para editar una nota existente
 * @param {Function} props.onEliminarNota - Función para eliminar una nota
 * @returns {JSX.Element} Gestor de notas
 */
const GestorNotas = ({ lead, onAgregarNota, onEditarNota, onEliminarNota }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado que controla si se muestra el formulario de nueva nota
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  
  // Estado para la nota que se está editando (null si es nueva)
  const [notaEditando, setNotaEditando] = useState(null)
  
  // Estado para el contenido de la nota
  const [contenidoNota, setContenidoNota] = useState('')

  // ========================================
  // MANEJO DE FORMULARIO
  // ========================================

  /**
   * Abre el formulario para crear una nueva nota
   */
  const abrirFormularioNueva = () => {
    setNotaEditando(null)
    setContenidoNota('')
    setMostrarFormulario(true)
  }

  /**
   * Abre el formulario para editar una nota existente
   * 
   * @param {Object} nota - Nota a editar
   */
  const abrirFormularioEditar = (nota) => {
    setNotaEditando(nota)
    setContenidoNota(nota.contenido || '')
    setMostrarFormulario(true)
  }

  /**
   * Cierra el formulario y resetea el estado
   */
  const cerrarFormulario = () => {
    setMostrarFormulario(false)
    setNotaEditando(null)
    setContenidoNota('')
  }

  /**
   * Guarda la nota (nueva o editada)
   */
  const handleGuardar = () => {
    if (!contenidoNota.trim()) {
      alert('El contenido de la nota es requerido')
      return
    }

    if (notaEditando) {
      // Editar nota existente
      const notaActualizada = {
        ...notaEditando,
        contenido: contenidoNota,
        fechaActualizacion: new Date().toISOString()
      }
      onEditarNota && onEditarNota(notaActualizada)
    } else {
      // Crear nueva nota
      const nuevaNota = {
        id: Date.now(),
        contenido: contenidoNota,
        autor: 'Usuario Actual', // En producción sería el usuario autenticado
        fecha: new Date().toISOString(),
        tipo: 'nota' // 'nota' | 'comentario'
      }
      onAgregarNota && onAgregarNota(nuevaNota)
    }

    cerrarFormulario()
  }

  // ========================================
  // RENDER
  // ========================================

  const notas = lead?.notas || []

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-cyan-500/20 rounded-lg">
            <FileText className="text-cyan-400" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Notas y Comentarios</h3>
            <p className="text-sm text-white/70">{notas.length} notas registradas</p>
          </div>
        </div>
        <button
          onClick={abrirFormularioNueva}
          className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all hover:scale-110 active:scale-95 text-white font-medium flex items-center gap-2"
        >
          <Plus size={18} />
          Nueva Nota
        </button>
      </div>

      {/* Formulario de nota */}
      {mostrarFormulario && (
        <div className="bg-white/5 rounded-lg p-4 border border-white/10 mb-6 animate-fadeInUp">
          <h4 className="text-white font-semibold mb-4">
            {notaEditando ? 'Editar Nota' : 'Nueva Nota'}
          </h4>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">Contenido *</label>
              <textarea
                value={contenidoNota}
                onChange={(e) => setContenidoNota(e.target.value)}
                rows={4}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                placeholder="Escribe tu nota o comentario sobre este lead..."
              />
            </div>
            <div className="flex justify-end gap-3">
              <button
                onClick={cerrarFormulario}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-lg transition-all"
              >
                Cancelar
              </button>
              <button
                onClick={handleGuardar}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all text-white font-medium"
              >
                {notaEditando ? 'Actualizar' : 'Guardar'} Nota
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lista de notas */}
      <div className="space-y-3">
        {notas.length === 0 ? (
          <div className="text-center py-8 text-white/50">
            <FileText className="mx-auto mb-2 text-white/30" size={32} />
            <p>No hay notas registradas</p>
          </div>
        ) : (
          notas
            .sort((a, b) => new Date(b.fecha || b.fechaActualizacion) - new Date(a.fecha || a.fechaActualizacion))
            .map((nota, index) => (
              <div
                key={nota.id || index}
                className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all animate-fadeInUp"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start justify-between">
                  {/* Contenido de la nota */}
                  <div className="flex-1">
                    <p className="text-white/90 mb-3 whitespace-pre-wrap">{nota.contenido}</p>
                    
                    {/* Información de la nota */}
                    <div className="flex items-center gap-4 text-xs text-white/50">
                      {nota.autor && (
                        <div className="flex items-center gap-2">
                          <User size={14} />
                          <span>{nota.autor}</span>
                        </div>
                      )}
                      {nota.fecha && (
                        <div className="flex items-center gap-2">
                          <Clock size={14} />
                          <span>{formatearFechaCorta(nota.fecha)}</span>
                          {formatearHora && (
                            <span>{formatearHora(nota.fecha)}</span>
                          )}
                        </div>
                      )}
                      {nota.fechaActualizacion && nota.fechaActualizacion !== nota.fecha && (
                        <span className="text-white/40">(Editada)</span>
                      )}
                    </div>
                  </div>

                  {/* Acciones */}
                  <div className="flex items-center gap-2 ml-4">
                    <button
                      onClick={() => abrirFormularioEditar(nota)}
                      className="p-2 bg-blue-500/20 hover:bg-blue-500/30 rounded-lg transition-all"
                      title="Editar nota"
                    >
                      <Edit className="text-blue-400" size={16} />
                    </button>
                    <button
                      onClick={() => onEliminarNota && onEliminarNota(nota.id)}
                      className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-all"
                      title="Eliminar nota"
                    >
                      <Trash2 className="text-red-400" size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
        )}
      </div>
    </div>
  )
}

export default GestorNotas


