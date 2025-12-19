// ========================================
// SUBCOMPONENTE - Embudo de Conversión Visual
// ========================================

import React, { useMemo } from 'react'
import { Users, Eye, MousePointerClick, ShoppingCart, CheckCircle, Repeat } from 'lucide-react'
import { ETAPAS_EMBUDO } from '../utils'
import { formatearNumero, formatearPorcentaje } from '../utils'

/**
 * Componente para mostrar el embudo de conversión visual
 * 
 * @param {Object} props
 * @param {Object} props.datosEmbudo - Datos del embudo por etapa
 * @returns {JSX.Element} Embudo de conversión visual
 */
const EmbudoConversion = ({ datosEmbudo = null }) => {
  // ========================================
  // DATOS POR DEFECTO SI NO SE PROPORCIONAN
  // ========================================
  
  const embudo = useMemo(() => {
    if (datosEmbudo) return datosEmbudo
    
    // Datos simulados
    return {
      [ETAPAS_EMBUDO.VISITANTE]: { cantidad: 10000, porcentaje: 100 },
      [ETAPAS_EMBUDO.LEAD]: { cantidad: 2500, porcentaje: 25 },
      [ETAPAS_EMBUDO.PROSPECTO]: { cantidad: 1200, porcentaje: 12 },
      [ETAPAS_EMBUDO.CLIENTE]: { cantidad: 450, porcentaje: 4.5 },
      [ETAPAS_EMBUDO.CLIENTE_RECURRENTE]: { cantidad: 180, porcentaje: 1.8 }
    }
  }, [datosEmbudo])
  
  // ========================================
  // CONFIGURACIÓN DE ETAPAS
  // ========================================
  
  const etapas = [
    {
      id: ETAPAS_EMBUDO.VISITANTE,
      nombre: 'Visitantes',
      icon: Users,
      color: 'blue',
      datos: embudo[ETAPAS_EMBUDO.VISITANTE]
    },
    {
      id: ETAPAS_EMBUDO.LEAD,
      nombre: 'Leads',
      icon: Eye,
      color: 'cyan',
      datos: embudo[ETAPAS_EMBUDO.LEAD]
    },
    {
      id: ETAPAS_EMBUDO.PROSPECTO,
      nombre: 'Prospectos',
      icon: MousePointerClick,
      color: 'purple',
      datos: embudo[ETAPAS_EMBUDO.PROSPECTO]
    },
    {
      id: ETAPAS_EMBUDO.CLIENTE,
      nombre: 'Clientes',
      icon: ShoppingCart,
      color: 'green',
      datos: embudo[ETAPAS_EMBUDO.CLIENTE]
    },
    {
      id: ETAPAS_EMBUDO.CLIENTE_RECURRENTE,
      nombre: 'Clientes Recurrentes',
      icon: Repeat,
      color: 'pink',
      datos: embudo[ETAPAS_EMBUDO.CLIENTE_RECURRENTE]
    }
  ]
  
  // Calcular tasas de conversión entre etapas
  const calcularTasaConversion = (etapaActual, etapaAnterior) => {
    if (!etapaAnterior || etapaAnterior.datos.cantidad === 0) return 0
    return (etapaActual.datos.cantidad / etapaAnterior.datos.cantidad) * 100
  }
  
  // ========================================
  // RENDER
  // ========================================
  
  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-pink-500/20 rounded-lg">
          <CheckCircle className="text-pink-400" size={20} />
        </div>
        <h3 className="text-xl font-bold text-white">Embudo de Conversión</h3>
      </div>
      
      <div className="space-y-4">
        {etapas.map((etapa, index) => {
          const Icon = etapa.icon
          const etapaAnterior = index > 0 ? etapas[index - 1] : null
          const tasaConversion = calcularTasaConversion(etapa, etapaAnterior)
          
          // Ancho del embudo basado en porcentaje
          const anchoPorcentaje = etapa.datos.porcentaje
          
          // Mapeo de colores a clases estáticas
          const obtenerClasesColor = (color) => {
            const clases = {
              blue: { bg: 'bg-blue-500/20', text: 'text-blue-400', gradient: 'from-blue-500 to-blue-600' },
              cyan: { bg: 'bg-cyan-500/20', text: 'text-cyan-400', gradient: 'from-cyan-500 to-cyan-600' },
              purple: { bg: 'bg-purple-500/20', text: 'text-purple-400', gradient: 'from-purple-500 to-purple-600' },
              green: { bg: 'bg-green-500/20', text: 'text-green-400', gradient: 'from-green-500 to-green-600' },
              pink: { bg: 'bg-pink-500/20', text: 'text-pink-400', gradient: 'from-pink-500 to-pink-600' }
            }
            return clases[color] || clases.blue
          }
          
          const clasesColor = obtenerClasesColor(etapa.color)
          
          return (
            <div key={etapa.id} className="animate-fadeInUp" style={{ animationDelay: `${index * 100}ms` }}>
              {/* Etapa */}
              <div className="flex items-center gap-4 mb-2">
                <div className={`p-2 ${clasesColor.bg} rounded-lg flex-shrink-0`}>
                  <Icon className={clasesColor.text} size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-white font-semibold">{etapa.nombre}</h4>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-white/70">
                        {formatearNumero(etapa.datos.cantidad)}
                      </span>
                      <span className="text-white/50">
                        {formatearPorcentaje(etapa.datos.porcentaje)}
                      </span>
                      {tasaConversion > 0 && (
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                          tasaConversion >= 50 
                            ? 'bg-green-500/20 text-green-400'
                            : tasaConversion >= 25
                            ? 'bg-yellow-500/20 text-yellow-400'
                            : 'bg-red-500/20 text-red-400'
                        }`}>
                          {formatearPorcentaje(tasaConversion)} conv.
                        </span>
                      )}
                    </div>
                  </div>
                  
                  {/* Barra de progreso del embudo */}
                  <div className="relative">
                    <div className="h-8 bg-white/5 rounded-lg overflow-hidden relative">
                      <div
                        className={`h-full bg-gradient-to-r ${clasesColor.gradient} transition-all duration-500 flex items-center justify-end pr-3`}
                        style={{ width: `${anchoPorcentaje}%` }}
                      >
                        {anchoPorcentaje > 5 && (
                          <span className="text-white text-xs font-medium">
                            {formatearNumero(etapa.datos.cantidad)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Conector visual entre etapas */}
              {index < etapas.length - 1 && (
                <div className="flex justify-center my-2">
                  <div className="w-0.5 h-4 bg-white/10" />
                </div>
              )}
            </div>
          )
        })}
      </div>
      
      {/* Resumen del embudo */}
      <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center">
          <p className="text-white/50 text-xs mb-1">Tasa General</p>
          <p className="text-white font-semibold">
            {formatearPorcentaje(embudo[ETAPAS_EMBUDO.CLIENTE_RECURRENTE].porcentaje)}
          </p>
        </div>
        <div className="text-center">
          <p className="text-white/50 text-xs mb-1">Mejor Conversión</p>
          <p className="text-white font-semibold">
            {formatearPorcentaje(
              Math.max(...etapas.slice(1).map((e, i) => calcularTasaConversion(e, etapas[i])))
            )}
          </p>
        </div>
        <div className="text-center">
          <p className="text-white/50 text-xs mb-1">Cuello de Botella</p>
          <p className="text-white font-semibold">
            {etapas.slice(1).reduce((min, e, i) => {
              const tasa = calcularTasaConversion(e, etapas[i])
              return tasa < min.tasa ? { nombre: e.nombre, tasa } : min
            }, { nombre: '', tasa: 100 }).nombre}
          </p>
        </div>
        <div className="text-center">
          <p className="text-white/50 text-xs mb-1">Total Visitantes</p>
          <p className="text-white font-semibold">
            {formatearNumero(embudo[ETAPAS_EMBUDO.VISITANTE].cantidad)}
          </p>
        </div>
      </div>
    </div>
  )
}

export default EmbudoConversion

