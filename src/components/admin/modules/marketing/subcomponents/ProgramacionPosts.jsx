// ========================================
// SUBCOMPONENTE - Programación de Posts en Redes Sociales
// ========================================

import React, { useState } from 'react'
import { Plus, Calendar, Clock, Share2, Edit, Trash2, Eye, CheckCircle, XCircle } from 'lucide-react'
import { PLATAFORMAS_REDES, ESTADOS_POST, TIPOS_CONTENIDO_REDES } from '../utils'
import { formatearFechaCorta, formatearHora } from '../utils'

/**
 * Componente para programar y gestionar posts en redes sociales
 * 
 * @param {Object} props
 * @param {Array} props.posts - Lista de posts programados
 * @param {Function} props.onCrearPost - Función para crear nuevo post
 * @param {Function} props.onEditarPost - Función para editar post
 * @param {Function} props.onEliminarPost - Función para eliminar post
 * @returns {JSX.Element} Programación de posts
 */
const ProgramacionPosts = ({ posts = [], onCrearPost, onEditarPost, onEliminarPost }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado para controlar si se muestra el modal de crear/editar
  const [mostrarModal, setMostrarModal] = useState(false)
  
  // Estado para el post seleccionado (null si es nuevo)
  const [postSeleccionado, setPostSeleccionado] = useState(null)
  
  // Estado para los datos del formulario
  const [formData, setFormData] = useState({
    contenido: '',
    plataformas: [],
    tipoContenido: TIPOS_CONTENIDO_REDES.TEXTO,
    fechaProgramacion: '',
    horaProgramacion: '',
    imagen: null,
    link: ''
  })

  // ========================================
  // MANEJO DE CAMBIOS
  // ========================================

  /**
   * Maneja el cambio en un campo del formulario
   * 
   * @param {string} campo - Nombre del campo
   * @param {any} valor - Nuevo valor
   */
  const handleCambioCampo = (campo, valor) => {
    setFormData(prev => ({ ...prev, [campo]: valor }))
  }

  /**
   * Maneja la selección/deselección de plataformas
   * 
   * @param {string} plataforma - Plataforma a agregar/quitar
   */
  const togglePlataforma = (plataforma) => {
    setFormData(prev => ({
      ...prev,
      plataformas: prev.plataformas.includes(plataforma)
        ? prev.plataformas.filter(p => p !== plataforma)
        : [...prev.plataformas, plataforma]
    }))
  }

  /**
   * Abre el modal para crear un nuevo post
   */
  const handleCrearPost = () => {
    setPostSeleccionado(null)
    setFormData({
      contenido: '',
      plataformas: [],
      tipoContenido: TIPOS_CONTENIDO_REDES.TEXTO,
      fechaProgramacion: '',
      horaProgramacion: '',
      imagen: null,
      link: ''
    })
    setMostrarModal(true)
  }

  /**
   * Abre el modal para editar un post existente
   * 
   * @param {Object} post - Post a editar
   */
  const handleEditarPost = (post) => {
    setPostSeleccionado(post)
    setFormData({
      contenido: post.contenido || '',
      plataformas: post.plataformas || [],
      tipoContenido: post.tipoContenido || TIPOS_CONTENIDO_REDES.TEXTO,
      fechaProgramacion: post.fechaProgramacion || '',
      horaProgramacion: post.horaProgramacion || '',
      imagen: post.imagen || null,
      link: post.link || ''
    })
    setMostrarModal(true)
  }

  /**
   * Guarda el post (crear o editar)
   */
  const handleGuardarPost = () => {
    if (!formData.contenido.trim()) {
      alert('El contenido es requerido')
      return
    }
    
    if (formData.plataformas.length === 0) {
      alert('Selecciona al menos una plataforma')
      return
    }

    const postData = {
      ...formData,
      id: postSeleccionado?.id || Date.now(),
      estado: ESTADOS_POST.PROGRAMADO,
      fechaCreacion: postSeleccionado?.fechaCreacion || new Date().toISOString()
    }

    if (postSeleccionado) {
      onEditarPost && onEditarPost(postData)
    } else {
      onCrearPost && onCrearPost(postData)
    }

    setMostrarModal(false)
    setPostSeleccionado(null)
  }

  /**
   * Obtiene el nombre de la plataforma
   * 
   * @param {string} plataforma - Código de la plataforma
   * @returns {string} Nombre de la plataforma
   */
  const obtenerNombrePlataforma = (plataforma) => {
    const nombres = {
      [PLATAFORMAS_REDES.FACEBOOK]: 'Facebook',
      [PLATAFORMAS_REDES.INSTAGRAM]: 'Instagram',
      [PLATAFORMAS_REDES.TWITTER]: 'Twitter',
      [PLATAFORMAS_REDES.LINKEDIN]: 'LinkedIn',
      [PLATAFORMAS_REDES.TIKTOK]: 'TikTok',
      [PLATAFORMAS_REDES.YOUTUBE]: 'YouTube'
    }
    return nombres[plataforma] || plataforma
  }

  /**
   * Obtiene el color de la plataforma
   * 
   * @param {string} plataforma - Código de la plataforma
   * @returns {string} Clase de color
   */
  const obtenerColorPlataforma = (plataforma) => {
    const colores = {
      [PLATAFORMAS_REDES.FACEBOOK]: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      [PLATAFORMAS_REDES.INSTAGRAM]: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
      [PLATAFORMAS_REDES.TWITTER]: 'bg-sky-500/20 text-sky-400 border-sky-500/30',
      [PLATAFORMAS_REDES.LINKEDIN]: 'bg-blue-600/20 text-blue-500 border-blue-600/30',
      [PLATAFORMAS_REDES.TIKTOK]: 'bg-black/20 text-white border-white/30',
      [PLATAFORMAS_REDES.YOUTUBE]: 'bg-red-500/20 text-red-400 border-red-500/30'
    }
    return colores[plataforma] || 'bg-white/10 text-white border-white/20'
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/20 rounded-lg">
            <Share2 className="text-blue-400" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Programación de Posts</h3>
            <p className="text-sm text-white/70">Programa y gestiona tus publicaciones en redes sociales</p>
          </div>
        </div>
        <button
          onClick={handleCrearPost}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-all flex items-center gap-2"
        >
          <Plus size={18} />
          Nuevo Post
        </button>
      </div>

      {/* Lista de Posts */}
      <div className="space-y-4">
        {posts.length === 0 ? (
          <div className="text-center py-12 text-white/50">
            <Share2 className="mx-auto mb-2 text-white/30" size={48} />
            <p>No hay posts programados</p>
            <button
              onClick={handleCrearPost}
              className="mt-4 px-4 py-2 bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 rounded-lg transition-all"
            >
              Crear tu primer post
            </button>
          </div>
        ) : (
          posts.map((post, index) => (
            <div
              key={post.id || index}
              className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all animate-fadeInUp"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  {/* Plataformas */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {post.plataformas?.map(plataforma => (
                      <span
                        key={plataforma}
                        className={`px-3 py-1 rounded-lg text-xs font-medium border ${obtenerColorPlataforma(plataforma)}`}
                      >
                        {obtenerNombrePlataforma(plataforma)}
                      </span>
                    ))}
                  </div>

                  {/* Contenido */}
                  <p className="text-white mb-3 line-clamp-2">{post.contenido}</p>

                  {/* Fecha y Hora */}
                  <div className="flex items-center gap-4 text-sm text-white/50">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{formatearFechaCorta(post.fechaProgramacion)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>{formatearHora(post.horaProgramacion)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {post.estado === ESTADOS_POST.PUBLICADO ? (
                        <>
                          <CheckCircle size={14} className="text-green-400" />
                          <span className="text-green-400">Publicado</span>
                        </>
                      ) : post.estado === ESTADOS_POST.PROGRAMADO ? (
                        <>
                          <Clock size={14} className="text-yellow-400" />
                          <span className="text-yellow-400">Programado</span>
                        </>
                      ) : (
                        <>
                          <XCircle size={14} className="text-gray-400" />
                          <span className="text-gray-400">{post.estado}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Acciones */}
                <div className="flex items-center gap-2 ml-4">
                  <button
                    onClick={() => handleEditarPost(post)}
                    className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all"
                    title="Editar"
                  >
                    <Edit size={16} className="text-white/70" />
                  </button>
                  <button
                    onClick={() => onEliminarPost && onEliminarPost(post.id)}
                    className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-all"
                    title="Eliminar"
                  >
                    <Trash2 size={16} className="text-red-400" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal de Crear/Editar Post */}
      {mostrarModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-gray-900 rounded-xl p-6 border border-white/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-modalFadeIn">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">
                {postSeleccionado ? 'Editar Post' : 'Nuevo Post'}
              </h3>
              <button
                onClick={() => setMostrarModal(false)}
                className="p-2 hover:bg-white/10 rounded-lg transition-all"
              >
                <XCircle size={20} className="text-white/70" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Plataformas */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Plataformas *
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {Object.values(PLATAFORMAS_REDES).map(plataforma => (
                    <button
                      key={plataforma}
                      onClick={() => togglePlataforma(plataforma)}
                      className={`px-4 py-2 rounded-lg border transition-all text-sm ${
                        formData.plataformas.includes(plataforma)
                          ? obtenerColorPlataforma(plataforma) + ' font-medium'
                          : 'bg-white/5 text-white/50 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {obtenerNombrePlataforma(plataforma)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tipo de Contenido */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Tipo de Contenido
                </label>
                <select
                  value={formData.tipoContenido}
                  onChange={(e) => handleCambioCampo('tipoContenido', e.target.value)}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                  style={{ color: 'white' }}
                >
                  <option value={TIPOS_CONTENIDO_REDES.TEXTO} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Texto</option>
                  <option value={TIPOS_CONTENIDO_REDES.IMAGEN} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Imagen</option>
                  <option value={TIPOS_CONTENIDO_REDES.VIDEO} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Video</option>
                  <option value={TIPOS_CONTENIDO_REDES.CAROUSEL} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Carousel</option>
                  <option value={TIPOS_CONTENIDO_REDES.STORY} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Story</option>
                  <option value={TIPOS_CONTENIDO_REDES.REEL} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Reel</option>
                </select>
              </div>

              {/* Contenido */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Contenido *
                </label>
                <textarea
                  value={formData.contenido}
                  onChange={(e) => handleCambioCampo('contenido', e.target.value)}
                  rows={6}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                  placeholder="Escribe el contenido del post..."
                />
              </div>

              {/* Fecha y Hora */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Fecha de Publicación
                  </label>
                  <input
                    type="date"
                    value={formData.fechaProgramacion}
                    onChange={(e) => handleCambioCampo('fechaProgramacion', e.target.value)}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Hora de Publicación
                  </label>
                  <input
                    type="time"
                    value={formData.horaProgramacion}
                    onChange={(e) => handleCambioCampo('horaProgramacion', e.target.value)}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>

              {/* Link (opcional) */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Link (opcional)
                </label>
                <input
                  type="url"
                  value={formData.link}
                  onChange={(e) => handleCambioCampo('link', e.target.value)}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="https://..."
                />
              </div>

              {/* Botones */}
              <div className="flex justify-end gap-3 pt-4">
                <button
                  onClick={() => setMostrarModal(false)}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleGuardarPost}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-all"
                >
                  {postSeleccionado ? 'Guardar Cambios' : 'Programar Post'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProgramacionPosts


