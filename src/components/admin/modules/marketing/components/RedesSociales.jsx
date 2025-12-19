// ========================================
// COMPONENTE - Redes Sociales
// ========================================

import React, { useState } from 'react'
import { Share2 } from 'lucide-react'
import { ESTADOS_POST, PLATAFORMAS_REDES, TIPOS_CONTENIDO_REDES } from '../utils'
import {
  ProgramacionPosts,
  CalendarioEditorial,
  TemplatesRedesSociales,
  AnalisisRedes,
  IntegracionAPIs,
  PixelSeguimiento
} from '../subcomponents'

/**
 * Componente principal para gestionar redes sociales
 * 
 * Este componente permite:
 * - Programar posts en múltiples plataformas (Facebook, Instagram, Twitter, etc.)
 * - Visualizar calendario editorial
 * - Gestionar templates reutilizables
 * - Analizar métricas y engagement
 * - Integrar con APIs de redes sociales
 * - Configurar pixels de seguimiento
 * 
 * @component
 * @returns {JSX.Element} Componente principal de Redes Sociales
 */
const RedesSociales = () => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado para controlar qué sección está activa
  const [seccionActiva, setSeccionActiva] = useState('programacion') // 'programacion' | 'calendario' | 'templates' | 'analisis' | 'integracion' | 'pixel'
  
  // Estado para almacenar los posts programados
  const [posts, setPosts] = useState([
    {
      id: 1,
      contenido: '¡Nuevo curso disponible! Aprende marketing digital desde cero 🚀',
      plataformas: [PLATAFORMAS_REDES.FACEBOOK, PLATAFORMAS_REDES.INSTAGRAM],
      tipoContenido: TIPOS_CONTENIDO_REDES.IMAGEN,
      fechaProgramacion: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      horaProgramacion: '10:00',
      estado: ESTADOS_POST.PROGRAMADO,
      link: 'https://kelumy.com/curso-marketing',
      alcance: 0,
      impresiones: 0,
      likes: 0,
      comentarios: 0,
      compartidos: 0,
      clics: 0
    },
    {
      id: 2,
      contenido: 'Tips de productividad para estudiantes online 💡',
      plataformas: [PLATAFORMAS_REDES.TWITTER],
      tipoContenido: TIPOS_CONTENIDO_REDES.TEXTO,
      fechaProgramacion: new Date().toISOString().split('T')[0],
      horaProgramacion: '14:00',
      estado: ESTADOS_POST.PUBLICADO,
      link: '',
      alcance: 1250,
      impresiones: 2100,
      likes: 45,
      comentarios: 12,
      compartidos: 8,
      clics: 23
    }
  ])
  
  // Estado para almacenar los templates
  const [templates, setTemplates] = useState([
    {
      id: 1,
      nombre: 'Template de Promoción',
      plataforma: PLATAFORMAS_REDES.FACEBOOK,
      tipoContenido: TIPOS_CONTENIDO_REDES.IMAGEN,
      contenido: '¡Oferta especial! Descuento del 50% en todos nuestros cursos. No te lo pierdas 🎉',
      hashtags: '#educacion #online #descuento',
      fechaCreacion: new Date().toISOString()
    }
  ])
  
  // Estado para las conexiones de APIs
  const [conexiones, setConexiones] = useState({})
  
  // Estado para los pixels
  const [pixels, setPixels] = useState({})

  // ========================================
  // MANEJO DE POSTS
  // ========================================

  /**
   * Crea un nuevo post
   * 
   * @param {Object} postData - Datos del post
   */
  const handleCrearPost = (postData) => {
    const nuevoPost = {
      ...postData,
      id: Date.now(),
      estado: ESTADOS_POST.PROGRAMADO,
      alcance: 0,
      impresiones: 0,
      likes: 0,
      comentarios: 0,
      compartidos: 0,
      clics: 0
    }
    setPosts([...posts, nuevoPost])
  }

  /**
   * Edita un post existente
   * 
   * @param {Object} postData - Datos actualizados del post
   */
  const handleEditarPost = (postData) => {
    setPosts(posts.map(post => 
      post.id === postData.id ? postData : post
    ))
  }

  /**
   * Elimina un post
   * 
   * @param {number} postId - ID del post a eliminar
   */
  const handleEliminarPost = (postId) => {
    if (confirm('¿Estás seguro de eliminar este post?')) {
      setPosts(posts.filter(post => post.id !== postId))
    }
  }

  // ========================================
  // MANEJO DE TEMPLATES
  // ========================================

  /**
   * Crea un nuevo template
   * 
   * @param {Object} templateData - Datos del template
   */
  const handleCrearTemplate = (templateData) => {
    const nuevoTemplate = {
      ...templateData,
      id: Date.now(),
      fechaCreacion: new Date().toISOString()
    }
    setTemplates([...templates, nuevoTemplate])
  }

  /**
   * Edita un template existente
   * 
   * @param {Object} templateData - Datos actualizados del template
   */
  const handleEditarTemplate = (templateData) => {
    setTemplates(templates.map(template => 
      template.id === templateData.id ? templateData : template
    ))
  }

  /**
   * Elimina un template
   * 
   * @param {number} templateId - ID del template a eliminar
   */
  const handleEliminarTemplate = (templateId) => {
    if (confirm('¿Estás seguro de eliminar este template?')) {
      setTemplates(templates.filter(template => template.id !== templateId))
    }
  }

  /**
   * Duplica un template
   * 
   * @param {Object} template - Template a duplicar
   */
  const handleDuplicarTemplate = (template) => {
    const templateDuplicado = {
      ...template,
      id: Date.now(),
      nombre: `${template.nombre} (Copia)`,
      fechaCreacion: new Date().toISOString()
    }
    setTemplates([...templates, templateDuplicado])
  }

  // ========================================
  // MANEJO DE CONEXIONES Y PIXELS
  // ========================================

  /**
   * Conecta una plataforma
   * 
   * @param {string} plataforma - Código de la plataforma
   * @param {Object} datos - Datos de la conexión
   */
  const handleConectar = (plataforma, datos) => {
    setConexiones(prev => ({
      ...prev,
      [plataforma]: {
        conectada: true,
        ...datos
      }
    }))
  }

  /**
   * Desconecta una plataforma
   * 
   * @param {string} plataforma - Código de la plataforma
   */
  const handleDesconectar = (plataforma) => {
    setConexiones(prev => {
      const nuevas = { ...prev }
      delete nuevas[plataforma]
      return nuevas
    })
  }

  /**
   * Guarda la configuración de un pixel
   * 
   * @param {string} plataforma - Código de la plataforma
   * @param {Object} datos - Datos del pixel
   */
  const handleGuardarPixel = (plataforma, datos) => {
    setPixels(prev => ({
      ...prev,
      [plataforma]: datos
    }))
  }

  // ========================================
  // CÁLCULO DE MÉTRICAS
  // ========================================

  /**
   * Calcula las métricas agregadas de los posts publicados
   */
  const metricas = {
    totalPosts: posts.filter(p => p.estado === ESTADOS_POST.PUBLICADO).length,
    alcanceTotal: posts.reduce((sum, post) => sum + (post.alcance || 0), 0),
    impresionesTotal: posts.reduce((sum, post) => sum + (post.impresiones || 0), 0),
    likesTotal: posts.reduce((sum, post) => sum + (post.likes || 0), 0),
    comentariosTotal: posts.reduce((sum, post) => sum + (post.comentarios || 0), 0),
    compartidosTotal: posts.reduce((sum, post) => sum + (post.compartidos || 0), 0),
    clicsTotal: posts.reduce((sum, post) => sum + (post.clics || 0), 0)
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="min-h-screen relative overflow-hidden pb-8">
      {/* Encabezado */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-500/20 rounded-xl">
            <Share2 className="text-blue-400" size={28} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Redes Sociales</h2>
            <p className="text-sm text-white/70">Gestiona tus publicaciones y analiza el rendimiento</p>
          </div>
        </div>
      </div>

      {/* Navegación de Secciones */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-2 border border-white/20 mb-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'programacion', label: 'Programación', icon: '📅' },
            { id: 'calendario', label: 'Calendario', icon: '📆' },
            { id: 'templates', label: 'Templates', icon: '📝' },
            { id: 'analisis', label: 'Análisis', icon: '📊' },
            { id: 'integracion', label: 'APIs', icon: '🔗' },
            { id: 'pixel', label: 'Pixel', icon: '👁️' }
          ].map(seccion => (
            <button
              key={seccion.id}
              onClick={() => setSeccionActiva(seccion.id)}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
                seccionActiva === seccion.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}
            >
              <span>{seccion.icon}</span>
              <span>{seccion.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Contenido de Secciones */}
      <div className="space-y-6">
        {seccionActiva === 'programacion' && (
          <ProgramacionPosts
            posts={posts}
            onCrearPost={handleCrearPost}
            onEditarPost={handleEditarPost}
            onEliminarPost={handleEliminarPost}
          />
        )}

        {seccionActiva === 'calendario' && (
          <CalendarioEditorial
            posts={posts}
            onCrearPost={handleCrearPost}
            onEditarPost={handleEditarPost}
            onEliminarPost={handleEliminarPost}
          />
        )}

        {seccionActiva === 'templates' && (
          <TemplatesRedesSociales
            templates={templates}
            onCrearTemplate={handleCrearTemplate}
            onEditarTemplate={handleEditarTemplate}
            onEliminarTemplate={handleEliminarTemplate}
            onDuplicarTemplate={handleDuplicarTemplate}
          />
        )}

        {seccionActiva === 'analisis' && (
          <AnalisisRedes
            posts={posts.filter(p => p.estado === ESTADOS_POST.PUBLICADO)}
            metricas={metricas}
          />
        )}

        {seccionActiva === 'integracion' && (
          <IntegracionAPIs
            conexiones={conexiones}
            onConectar={handleConectar}
            onDesconectar={handleDesconectar}
          />
        )}

        {seccionActiva === 'pixel' && (
          <PixelSeguimiento
            pixels={pixels}
            onGuardarPixel={handleGuardarPixel}
          />
        )}
      </div>
    </div>
  )
}

export default RedesSociales


