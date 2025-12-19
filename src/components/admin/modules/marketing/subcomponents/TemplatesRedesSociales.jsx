// ========================================
// SUBCOMPONENTE - Templates para Redes Sociales
// ========================================

import React, { useState } from 'react'
import { FileText, Plus, Edit, Trash2, Copy, Eye, Image, XCircle } from 'lucide-react'
import { PLATAFORMAS_REDES, TIPOS_CONTENIDO_REDES } from '../utils'
import { formatearFechaCorta } from '../utils'

/**
 * Componente para gestionar templates de contenido para redes sociales
 * 
 * @param {Object} props
 * @param {Array} props.templates - Lista de templates
 * @param {Function} props.onCrearTemplate - Función para crear nuevo template
 * @param {Function} props.onEditarTemplate - Función para editar template
 * @param {Function} props.onEliminarTemplate - Función para eliminar template
 * @param {Function} props.onDuplicarTemplate - Función para duplicar template
 * @returns {JSX.Element} Templates para redes sociales
 */
const TemplatesRedesSociales = ({
  templates = [],
  onCrearTemplate,
  onEditarTemplate,
  onEliminarTemplate,
  onDuplicarTemplate
}) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado para el término de búsqueda
  const [busqueda, setBusqueda] = useState('')
  
  // Estado para el filtro de plataforma
  const [filtroPlataforma, setFiltroPlataforma] = useState('all')
  
  // Estado para controlar si se muestra el modal
  const [mostrarModal, setMostrarModal] = useState(false)
  
  // Estado para el template seleccionado
  const [templateSeleccionado, setTemplateSeleccionado] = useState(null)
  
  // Estado para los datos del formulario
  const [formData, setFormData] = useState({
    nombre: '',
    plataforma: PLATAFORMAS_REDES.FACEBOOK,
    tipoContenido: TIPOS_CONTENIDO_REDES.TEXTO,
    contenido: '',
    hashtags: '',
    imagen: null
  })

  // ========================================
  // FILTRADO
  // ========================================

  /**
   * Filtra los templates según búsqueda y plataforma
   */
  const templatesFiltrados = templates.filter(template => {
    // Filtro por búsqueda
    if (busqueda.trim()) {
      const termino = busqueda.toLowerCase()
      const nombreMatch = template.nombre?.toLowerCase().includes(termino)
      const contenidoMatch = template.contenido?.toLowerCase().includes(termino)
      if (!nombreMatch && !contenidoMatch) {
        return false
      }
    }
    
    // Filtro por plataforma
    if (filtroPlataforma !== 'all' && template.plataforma !== filtroPlataforma) {
      return false
    }
    
    return true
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
   * Abre el modal para crear un nuevo template
   */
  const handleCrearTemplate = () => {
    setTemplateSeleccionado(null)
    setFormData({
      nombre: '',
      plataforma: PLATAFORMAS_REDES.FACEBOOK,
      tipoContenido: TIPOS_CONTENIDO_REDES.TEXTO,
      contenido: '',
      hashtags: '',
      imagen: null
    })
    setMostrarModal(true)
  }

  /**
   * Abre el modal para editar un template existente
   * 
   * @param {Object} template - Template a editar
   */
  const handleEditarTemplate = (template) => {
    setTemplateSeleccionado(template)
    setFormData({
      nombre: template.nombre || '',
      plataforma: template.plataforma || PLATAFORMAS_REDES.FACEBOOK,
      tipoContenido: template.tipoContenido || TIPOS_CONTENIDO_REDES.TEXTO,
      contenido: template.contenido || '',
      hashtags: template.hashtags || '',
      imagen: template.imagen || null
    })
    setMostrarModal(true)
  }

  /**
   * Guarda el template (crear o editar)
   */
  const handleGuardarTemplate = () => {
    if (!formData.nombre.trim()) {
      alert('El nombre es requerido')
      return
    }
    
    if (!formData.contenido.trim()) {
      alert('El contenido es requerido')
      return
    }

    const templateData = {
      ...formData,
      id: templateSeleccionado?.id || Date.now(),
      fechaCreacion: templateSeleccionado?.fechaCreacion || new Date().toISOString(),
      fechaActualizacion: new Date().toISOString()
    }

    if (templateSeleccionado) {
      onEditarTemplate && onEditarTemplate(templateData)
    } else {
      onCrearTemplate && onCrearTemplate(templateData)
    }

    setMostrarModal(false)
    setTemplateSeleccionado(null)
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

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-500/20 rounded-lg">
            <FileText className="text-purple-400" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Templates para Redes Sociales</h3>
            <p className="text-sm text-white/70">Crea y gestiona plantillas reutilizables para tus publicaciones</p>
          </div>
        </div>
        <button
          onClick={handleCrearTemplate}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-all flex items-center gap-2"
        >
          <Plus size={18} />
          Nuevo Template
        </button>
      </div>

      {/* Filtros */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <input
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar templates..."
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <div>
          <select
            value={filtroPlataforma}
            onChange={(e) => setFiltroPlataforma(e.target.value)}
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
            style={{ color: 'white' }}
          >
            <option value="all" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Todas las plataformas</option>
            {Object.values(PLATAFORMAS_REDES).map(plataforma => (
              <option key={plataforma} value={plataforma} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>
                {obtenerNombrePlataforma(plataforma)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Lista de Templates */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {templatesFiltrados.length === 0 ? (
          <div className="col-span-full text-center py-12 text-white/50">
            <FileText className="mx-auto mb-2 text-white/30" size={48} />
            <p>No hay templates disponibles</p>
            <button
              onClick={handleCrearTemplate}
              className="mt-4 px-4 py-2 bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 rounded-lg transition-all"
            >
              Crear tu primer template
            </button>
          </div>
        ) : (
          templatesFiltrados.map((template, index) => (
            <div
              key={template.id || index}
              className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all animate-fadeInUp"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="text-white font-semibold mb-1">{template.nombre}</h4>
                  <span className="text-xs text-white/50">
                    {obtenerNombrePlataforma(template.plataforma)}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleEditarTemplate(template)}
                    className="p-1.5 bg-white/10 hover:bg-white/20 rounded transition-all"
                    title="Editar"
                  >
                    <Edit size={14} className="text-white/70" />
                  </button>
                  <button
                    onClick={() => onDuplicarTemplate && onDuplicarTemplate(template)}
                    className="p-1.5 bg-white/10 hover:bg-white/20 rounded transition-all"
                    title="Duplicar"
                  >
                    <Copy size={14} className="text-white/70" />
                  </button>
                  <button
                    onClick={() => onEliminarTemplate && onEliminarTemplate(template.id)}
                    className="p-1.5 bg-red-500/20 hover:bg-red-500/30 rounded transition-all"
                    title="Eliminar"
                  >
                    <Trash2 size={14} className="text-red-400" />
                  </button>
                </div>
              </div>
              
              <p className="text-sm text-white/70 line-clamp-3 mb-3">
                {template.contenido}
              </p>
              
              {template.hashtags && (
                <div className="text-xs text-purple-400 mb-2">
                  {template.hashtags}
                </div>
              )}
              
              <div className="text-xs text-white/50">
                Creado: {formatearFechaCorta(template.fechaCreacion)}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal de Crear/Editar Template */}
      {mostrarModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-gray-900 rounded-xl p-6 border border-white/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-modalFadeIn">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">
                {templateSeleccionado ? 'Editar Template' : 'Nuevo Template'}
              </h3>
              <button
                onClick={() => setMostrarModal(false)}
                className="p-2 hover:bg-white/10 rounded-lg transition-all"
              >
                <XCircle size={20} className="text-white/70" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Nombre */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Nombre del Template *
                </label>
                <input
                  type="text"
                  value={formData.nombre}
                  onChange={(e) => handleCambioCampo('nombre', e.target.value)}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Ej: Template de promoción"
                />
              </div>

              {/* Plataforma */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Plataforma
                </label>
                <select
                  value={formData.plataforma}
                  onChange={(e) => handleCambioCampo('plataforma', e.target.value)}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
                  style={{ color: 'white' }}
                >
                  {Object.values(PLATAFORMAS_REDES).map(plataforma => (
                    <option key={plataforma} value={plataforma} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>
                      {obtenerNombrePlataforma(plataforma)}
                    </option>
                  ))}
                </select>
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
                  placeholder="Escribe el contenido del template..."
                />
              </div>

              {/* Hashtags */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Hashtags (opcional)
                </label>
                <input
                  type="text"
                  value={formData.hashtags}
                  onChange={(e) => handleCambioCampo('hashtags', e.target.value)}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="#marketing #educacion #online"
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
                  onClick={handleGuardarTemplate}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-all"
                >
                  {templateSeleccionado ? 'Guardar Cambios' : 'Crear Template'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TemplatesRedesSociales

