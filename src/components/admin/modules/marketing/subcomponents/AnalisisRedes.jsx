// ========================================
// SUBCOMPONENTE - Análisis de Redes Sociales
// ========================================

import React, { useState } from 'react'
import { BarChart3, TrendingUp, TrendingDown, Users, Heart, MessageCircle, Share2, Eye, MousePointerClick } from 'lucide-react'
import { PLATAFORMAS_REDES, METRICAS_REDES } from '../utils'
import { formatearNumero, formatearPorcentaje } from '../utils'

/**
 * Componente para mostrar análisis y métricas de redes sociales
 * 
 * @param {Object} props
 * @param {Array} props.posts - Lista de posts publicados
 * @param {Object} props.metricas - Métricas agregadas por plataforma
 * @returns {JSX.Element} Análisis de redes sociales
 */
const AnalisisRedes = ({ posts = [], metricas = {} }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado para la plataforma seleccionada
  const [plataformaSeleccionada, setPlataformaSeleccionada] = useState('all')
  
  // Estado para el período seleccionado
  const [periodo, setPeriodo] = useState('ultimos_30_dias')

  // ========================================
  // CÁLCULOS Y MÉTRICAS
  // ========================================

  /**
   * Calcula las métricas agregadas de los posts
   */
  const calcularMetricas = () => {
    const postsFiltrados = plataformaSeleccionada === 'all'
      ? posts
      : posts.filter(post => post.plataformas?.includes(plataformaSeleccionada))

    return {
      totalPosts: postsFiltrados.length,
      alcanceTotal: postsFiltrados.reduce((sum, post) => sum + (post.alcance || 0), 0),
      impresionesTotal: postsFiltrados.reduce((sum, post) => sum + (post.impresiones || 0), 0),
      likesTotal: postsFiltrados.reduce((sum, post) => sum + (post.likes || 0), 0),
      comentariosTotal: postsFiltrados.reduce((sum, post) => sum + (post.comentarios || 0), 0),
      compartidosTotal: postsFiltrados.reduce((sum, post) => sum + (post.compartidos || 0), 0),
      clicsTotal: postsFiltrados.reduce((sum, post) => sum + (post.clics || 0), 0),
      engagementTotal: postsFiltrados.reduce((sum, post) => {
        const engagement = (post.likes || 0) + (post.comentarios || 0) + (post.compartidos || 0)
        return sum + engagement
      }, 0)
    }
  }

  /**
   * Calcula la tasa de engagement
   * 
   * @param {number} engagement - Total de engagement
   * @param {number} alcance - Total de alcance
   * @returns {number} Tasa de engagement en porcentaje
   */
  const calcularTasaEngagement = (engagement, alcance) => {
    if (alcance === 0) return 0
    return (engagement / alcance) * 100
  }

  const metricasCalculadas = calcularMetricas()
  const tasaEngagement = calcularTasaEngagement(
    metricasCalculadas.engagementTotal,
    metricasCalculadas.alcanceTotal
  )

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
      [PLATAFORMAS_REDES.YOUTUBE]: 'YouTube',
      'all': 'Todas'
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
          <div className="p-2 bg-indigo-500/20 rounded-lg">
            <BarChart3 className="text-indigo-400" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Análisis de Redes Sociales</h3>
            <p className="text-sm text-white/70">Métricas y estadísticas de tus publicaciones</p>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-white mb-2">
            Plataforma
          </label>
          <select
            value={plataformaSeleccionada}
            onChange={(e) => setPlataformaSeleccionada(e.target.value)}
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
        <div>
          <label className="block text-sm font-medium text-white mb-2">
            Período
          </label>
          <select
            value={periodo}
            onChange={(e) => setPeriodo(e.target.value)}
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
            style={{ color: 'white' }}
          >
            <option value="ultimos_7_dias" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Últimos 7 días</option>
            <option value="ultimos_30_dias" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Últimos 30 días</option>
            <option value="ultimos_90_dias" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Últimos 90 días</option>
            <option value="mes_actual" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Mes actual</option>
          </select>
        </div>
      </div>

      {/* Métricas Principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Alcance */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center justify-between mb-2">
            <Eye className="text-blue-400" size={20} />
            <TrendingUp className="text-green-400" size={16} />
          </div>
          <p className="text-xs text-white/50 mb-1">Alcance Total</p>
          <p className="text-2xl font-bold text-white">
            {formatearNumero(metricasCalculadas.alcanceTotal)}
          </p>
        </div>

        {/* Impresiones */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center justify-between mb-2">
            <BarChart3 className="text-purple-400" size={20} />
            <TrendingUp className="text-green-400" size={16} />
          </div>
          <p className="text-xs text-white/50 mb-1">Impresiones</p>
          <p className="text-2xl font-bold text-white">
            {formatearNumero(metricasCalculadas.impresionesTotal)}
          </p>
        </div>

        {/* Engagement */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center justify-between mb-2">
            <Heart className="text-pink-400" size={20} />
            <TrendingUp className="text-green-400" size={16} />
          </div>
          <p className="text-xs text-white/50 mb-1">Engagement</p>
          <p className="text-2xl font-bold text-white">
            {formatearNumero(metricasCalculadas.engagementTotal)}
          </p>
          <p className="text-xs text-white/50 mt-1">
            {formatearPorcentaje(tasaEngagement)} tasa
          </p>
        </div>

        {/* Posts */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center justify-between mb-2">
            <Share2 className="text-green-400" size={20} />
            <TrendingUp className="text-green-400" size={16} />
          </div>
          <p className="text-xs text-white/50 mb-1">Total Posts</p>
          <p className="text-2xl font-bold text-white">
            {formatearNumero(metricasCalculadas.totalPosts)}
          </p>
        </div>
      </div>

      {/* Métricas Detalladas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Likes */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <Heart className="text-red-400" size={18} />
            <p className="text-sm font-medium text-white">Likes</p>
          </div>
          <p className="text-2xl font-bold text-white">
            {formatearNumero(metricasCalculadas.likesTotal)}
          </p>
        </div>

        {/* Comentarios */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <MessageCircle className="text-blue-400" size={18} />
            <p className="text-sm font-medium text-white">Comentarios</p>
          </div>
          <p className="text-2xl font-bold text-white">
            {formatearNumero(metricasCalculadas.comentariosTotal)}
          </p>
        </div>

        {/* Compartidos */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <Share2 className="text-green-400" size={18} />
            <p className="text-sm font-medium text-white">Compartidos</p>
          </div>
          <p className="text-2xl font-bold text-white">
            {formatearNumero(metricasCalculadas.compartidosTotal)}
          </p>
        </div>
      </div>
    </div>
  )
}

export default AnalisisRedes


