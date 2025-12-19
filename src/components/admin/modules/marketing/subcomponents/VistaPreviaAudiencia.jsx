// ========================================
// SUBCOMPONENTE - Vista Previa de Audiencia Segmentada
// ========================================

import React, { useMemo } from 'react'
import { Users, Eye, CheckCircle, TrendingUp, AlertCircle } from 'lucide-react'
import { formatearNumero } from '../utils'

/**
 * Componente para mostrar vista previa de la audiencia segmentada
 * 
 * @param {Object} props
 * @param {Object} props.criteriosSegmentacion - Criterios de segmentación aplicados
 * @param {Array} props.audienciaEjemplo - Lista de ejemplo de usuarios que cumplen los criterios
 * @returns {JSX.Element} Vista previa de audiencia
 */
const VistaPreviaAudiencia = ({
  criteriosSegmentacion = {},
  audienciaEjemplo = []
}) => {
  // ========================================
  // CÁLCULO DE ESTADÍSTICAS
  // ========================================

  const estadisticas = useMemo(() => {
    const totalUsuarios = 10000 // Simulado - en producción vendría de la API
    const usuariosSegmentados = audienciaEjemplo.length || Math.floor(totalUsuarios * 0.15) // 15% por defecto
    
    return {
      totalUsuarios,
      usuariosSegmentados,
      porcentaje: (usuariosSegmentados / totalUsuarios) * 100
    }
  }, [audienciaEjemplo])

  // ========================================
  // RESUMEN DE CRITERIOS ACTIVOS
  // ========================================

  const criteriosActivos = useMemo(() => {
    const activos = []
    
    Object.keys(criteriosSegmentacion).forEach(tipo => {
      const criterios = criteriosSegmentacion[tipo]?.criterios || {}
      Object.keys(criterios).forEach(criterio => {
        if (criterios[criterio]?.activo) {
          activos.push({ tipo, criterio })
        }
      })
    })
    
    return activos
  }, [criteriosSegmentacion])

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-indigo-500/20 rounded-lg">
          <Eye className="text-indigo-400" size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Vista Previa de Audiencia</h3>
          <p className="text-sm text-white/70">Resumen de usuarios que cumplen los criterios de segmentación</p>
        </div>
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center gap-3 mb-2">
            <Users className="text-blue-400" size={20} />
            <p className="text-xs text-white/50">Total de Usuarios</p>
          </div>
          <p className="text-2xl font-bold text-white">{formatearNumero(estadisticas.totalUsuarios)}</p>
        </div>
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle className="text-green-400" size={20} />
            <p className="text-xs text-white/50">Usuarios Segmentados</p>
          </div>
          <p className="text-2xl font-bold text-white">{formatearNumero(estadisticas.usuariosSegmentados)}</p>
        </div>
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="text-purple-400" size={20} />
            <p className="text-xs text-white/50">Porcentaje</p>
          </div>
          <p className="text-2xl font-bold text-white">{estadisticas.porcentaje.toFixed(1)}%</p>
        </div>
      </div>

      {/* Criterios Activos */}
      {criteriosActivos.length > 0 ? (
        <div className="mb-6">
          <h4 className="text-white font-semibold mb-3">Criterios de Segmentación Activos</h4>
          <div className="flex flex-wrap gap-2">
            {criteriosActivos.map((criterio, index) => (
              <span
                key={index}
                className="px-3 py-1.5 bg-purple-600/20 border border-purple-500/30 rounded-lg text-sm text-purple-300"
              >
                {criterio.tipo} - {criterio.criterio}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <div className="mb-6 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg flex items-center gap-3">
          <AlertCircle className="text-yellow-400" size={20} />
          <p className="text-sm text-yellow-300">No hay criterios activos. Activa al menos un criterio para ver la segmentación.</p>
        </div>
      )}

      {/* Lista de Ejemplo */}
      {audienciaEjemplo.length > 0 && (
        <div>
          <h4 className="text-white font-semibold mb-3">Ejemplo de Usuarios Segmentados</h4>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {audienciaEjemplo.slice(0, 10).map((usuario, index) => (
              <div
                key={index}
                className="bg-white/5 rounded-lg p-3 border border-white/10 hover:bg-white/10 transition-all animate-fadeInUp"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium">{usuario.nombre || `Usuario ${index + 1}`}</p>
                    <p className="text-xs text-white/50">{usuario.email || `usuario${index + 1}@ejemplo.com`}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-white/50">{usuario.etapa || 'Visitante'}</p>
                    {usuario.cursosCompletados !== undefined && (
                      <p className="text-xs text-white/70">{usuario.cursosCompletados} cursos</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {audienciaEjemplo.length > 10 && (
            <p className="mt-3 text-xs text-white/50 text-center">
              Mostrando 10 de {audienciaEjemplo.length} usuarios
            </p>
          )}
        </div>
      )}
    </div>
  )
}

export default VistaPreviaAudiencia

