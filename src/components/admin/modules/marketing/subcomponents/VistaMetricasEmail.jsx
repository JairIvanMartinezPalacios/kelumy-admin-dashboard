// ========================================
// SUBCOMPONENTE - Vista de Métricas de Email
// ========================================

import React, { useMemo } from 'react'
import { Mail, TrendingUp, MousePointerClick, Eye, Users, BarChart3, Calendar } from 'lucide-react'
import { ESTADOS_EMAIL } from '../utils'
import { formatearPorcentaje, formatearNumero, formatearFechaCorta } from '../utils'

/**
 * Componente para mostrar métricas detalladas de emails
 * 
 * @param {Object} props
 * @param {Array} props.envios - Lista de envíos
 * @returns {JSX.Element} Vista de métricas de email
 */
const VistaMetricasEmail = ({ envios = [] }) => {
  // ========================================
  // CÁLCULO DE MÉTRICAS
  // ========================================
  
  const metricas = useMemo(() => {
    const enviosEnviados = envios.filter(e => e.status === ESTADOS_EMAIL.ENVIADO)
    
    if (enviosEnviados.length === 0) {
      return {
        totalEnvios: envios.length,
        enviosEnviados: 0,
        totalDestinatarios: 0,
        totalAperturas: 0,
        totalClics: 0,
        promedioApertura: 0,
        promedioCTR: 0,
        tasaRebote: 0,
        tasaConversion: 0
      }
    }
    
    const totalDestinatarios = enviosEnviados.reduce((sum, e) => sum + (e.recipientsCount || 0), 0)
    const totalAperturas = enviosEnviados.reduce((sum, e) => sum + (e.opens || 0), 0)
    const totalClics = enviosEnviados.reduce((sum, e) => sum + (e.clicks || 0), 0)
    
    const promedioApertura = totalDestinatarios > 0 
      ? (totalAperturas / totalDestinatarios) * 100 
      : 0
    
    const promedioCTR = totalAperturas > 0 
      ? (totalClics / totalAperturas) * 100 
      : 0
    
    // Tasa de rebote estimada (simulada)
    const tasaRebote = totalDestinatarios > 0 
      ? ((totalDestinatarios - totalAperturas) / totalDestinatarios) * 100 
      : 0
    
    // Tasa de conversión estimada (simulada basada en clics)
    const tasaConversion = totalClics > 0 
      ? (totalClics * 0.15) / totalDestinatarios * 100 
      : 0
    
    return {
      totalEnvios: envios.length,
      enviosEnviados: enviosEnviados.length,
      totalDestinatarios,
      totalAperturas,
      totalClics,
      promedioApertura,
      promedioCTR,
      tasaRebote,
      tasaConversion
    }
  }, [envios])
  
  // Envíos más recientes
  const enviosRecientes = useMemo(() => {
    return envios
      .filter(e => e.status === ESTADOS_EMAIL.ENVIADO)
      .sort((a, b) => {
        const fechaA = new Date(a.sentDate || a.scheduledDate || 0)
        const fechaB = new Date(b.sentDate || b.scheduledDate || 0)
        return fechaB - fechaA
      })
      .slice(0, 5)
  }, [envios])
  
  // ========================================
  // RENDER
  // ========================================
  
  return (
    <div className="pb-8">
      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fadeInDown">
        {/* Total de Envíos */}
        <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all hover-lift">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-500/20 rounded-lg">
              <Mail className="text-blue-400" size={24} />
            </div>
            <TrendingUp className="text-green-400" size={20} />
          </div>
          <p className="text-white/70 text-sm mb-1">Total de Envíos</p>
          <p className="text-3xl font-bold text-white">{formatearNumero(metricas.totalEnvios)}</p>
          <p className="text-white/50 text-xs mt-2">
            {metricas.enviosEnviados} enviados
          </p>
        </div>
        
        {/* Tasa de Apertura Promedio */}
        <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all hover-lift">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-500/20 rounded-lg">
              <Eye className="text-green-400" size={24} />
            </div>
            <TrendingUp className="text-green-400" size={20} />
          </div>
          <p className="text-white/70 text-sm mb-1">Tasa de Apertura</p>
          <p className="text-3xl font-bold text-green-400">
            {formatearPorcentaje(metricas.promedioApertura)}
          </p>
          <p className="text-white/50 text-xs mt-2">
            {formatearNumero(metricas.totalAperturas)} aperturas
          </p>
        </div>
        
        {/* Tasa de Clics (CTR) */}
        <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all hover-lift">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-500/20 rounded-lg">
              <MousePointerClick className="text-purple-400" size={24} />
            </div>
            <TrendingUp className="text-green-400" size={20} />
          </div>
          <p className="text-white/70 text-sm mb-1">Tasa de Clics (CTR)</p>
          <p className="text-3xl font-bold text-purple-400">
            {formatearPorcentaje(metricas.promedioCTR)}
          </p>
          <p className="text-white/50 text-xs mt-2">
            {formatearNumero(metricas.totalClics)} clics
          </p>
        </div>
        
        {/* Total de Destinatarios */}
        <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all hover-lift">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-pink-500/20 rounded-lg">
              <Users className="text-pink-400" size={24} />
            </div>
          </div>
          <p className="text-white/70 text-sm mb-1">Total Destinatarios</p>
          <p className="text-3xl font-bold text-white">
            {formatearNumero(metricas.totalDestinatarios)}
          </p>
          <p className="text-white/50 text-xs mt-2">
            En {metricas.enviosEnviados} envíos
          </p>
        </div>
      </div>
      
      {/* Métricas secundarias */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 animate-fadeIn">
        {/* Tasa de Rebote */}
        <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-orange-500/20 rounded-lg">
              <BarChart3 className="text-orange-400" size={20} />
            </div>
            <h4 className="text-lg font-semibold text-white">Tasa de Rebote</h4>
          </div>
          <div className="flex items-end gap-2">
            <p className="text-4xl font-bold text-orange-400">
              {formatearPorcentaje(metricas.tasaRebote)}
            </p>
            <p className="text-white/50 text-sm mb-2">
              de {formatearNumero(metricas.totalDestinatarios)} destinatarios
            </p>
          </div>
          <div className="mt-4 bg-white/5 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-orange-500 to-red-500 h-full transition-all duration-500"
              style={{ width: `${Math.min(metricas.tasaRebote, 100)}%` }}
            />
          </div>
        </div>
        
        {/* Tasa de Conversión */}
        <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <TrendingUp className="text-green-400" size={20} />
            </div>
            <h4 className="text-lg font-semibold text-white">Tasa de Conversión</h4>
          </div>
          <div className="flex items-end gap-2">
            <p className="text-4xl font-bold text-green-400">
              {formatearPorcentaje(metricas.tasaConversion)}
            </p>
            <p className="text-white/50 text-sm mb-2">
              estimada
            </p>
          </div>
          <div className="mt-4 bg-white/5 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-green-500 to-emerald-500 h-full transition-all duration-500"
              style={{ width: `${Math.min(metricas.tasaConversion, 100)}%` }}
            />
          </div>
        </div>
      </div>
      
      {/* Envíos recientes con métricas */}
      {enviosRecientes.length > 0 && (
        <div className="mt-6 animate-fadeIn">
          <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20">
            <div className="flex items-center gap-3 mb-6">
              <Calendar className="text-purple-400" size={24} />
              <h3 className="text-xl font-bold text-white">Envíos Recientes</h3>
            </div>
            
            <div className="space-y-4">
              {enviosRecientes.map((envio, index) => (
                <div
                  key={envio.id}
                  className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all animate-fadeInUp"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <h4 className="text-white font-semibold mb-1">{envio.subject}</h4>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          {formatearFechaCorta(envio.sentDate || envio.scheduledDate)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users size={14} />
                          {formatearNumero(envio.recipientsCount || 0)} destinatarios
                        </span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 lg:w-auto w-full">
                      <div className="text-center">
                        <p className="text-xs text-white/50 mb-1">Apertura</p>
                        <p className="text-white font-semibold">
                          {formatearPorcentaje(envio.openRate || 0)}
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-white/50 mb-1">CTR</p>
                        <p className="text-white font-semibold">
                          {formatearPorcentaje(envio.clickRate || 0)}
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-white/50 mb-1">Clics</p>
                        <p className="text-white font-semibold">
                          {formatearNumero(envio.clicks || 0)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      
      {/* Mensaje cuando no hay envíos */}
      {metricas.enviosEnviados === 0 && (
        <div className="mt-6 bg-white/10 backdrop-blur-xl rounded-xl p-12 border border-white/20 text-center animate-fadeIn">
          <Mail className="mx-auto mb-4 text-white/50" size={48} />
          <p className="text-white/70 text-lg mb-2">No hay métricas disponibles</p>
          <p className="text-white/50 text-sm">
            Envía tu primer email para comenzar a ver métricas detalladas
          </p>
        </div>
      )}
    </div>
  )
}

export default VistaMetricasEmail

