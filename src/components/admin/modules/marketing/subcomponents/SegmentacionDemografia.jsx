// ========================================
// SUBCOMPONENTE - Segmentación por Demografía
// ========================================

import React, { useState } from 'react'
import { MapPin, Calendar, Globe, Building } from 'lucide-react'

/**
 * Componente para segmentación por demografía
 * 
 * @param {Object} props
 * @param {Function} props.onCambioSegmentacion - Función cuando cambia la segmentación
 * @returns {JSX.Element} Segmentación por demografía
 */
const SegmentacionDemografia = ({ onCambioSegmentacion }) => {
  const [criterios, setCriterios] = useState({
    edad: {
      activo: false,
      minimo: 18,
      maximo: 65
    },
    ubicacion: {
      activo: false,
      paises: [],
      ciudades: []
    },
    idioma: {
      activo: false,
      idiomas: []
    },
    empresa: {
      activo: false,
      empresas: []
    }
  })

  const paisesDisponibles = ['España', 'México', 'Colombia', 'Argentina', 'Chile', 'Perú', 'Ecuador', 'Venezuela']
  const idiomasDisponibles = ['Español', 'Inglés', 'Portugués', 'Francés', 'Alemán']
  const empresasEjemplo = ['Empresa A', 'Empresa B', 'Empresa C', 'Freelancer', 'Estudiante']

  // ========================================
  // MANEJO DE CAMBIOS
  // ========================================

  const actualizarCriterio = (criterio, campo, valor) => {
    const nuevosCriterios = {
      ...criterios,
      [criterio]: {
        ...criterios[criterio],
        [campo]: valor
      }
    }
    setCriterios(nuevosCriterios)
    onCambioSegmentacion && onCambioSegmentacion({ tipo: 'demografia', criterios: nuevosCriterios })
  }

  const toggleCriterio = (criterio) => {
    actualizarCriterio(criterio, 'activo', !criterios[criterio].activo)
  }

  const toggleSeleccion = (criterio, campo, valor) => {
    const valoresActuales = criterios[criterio][campo] || []
    const nuevosValores = valoresActuales.includes(valor)
      ? valoresActuales.filter(v => v !== valor)
      : [...valoresActuales, valor]
    actualizarCriterio(criterio, campo, nuevosValores)
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-green-500/20 rounded-lg">
          <Globe className="text-green-400" size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Segmentación por Demografía</h3>
          <p className="text-sm text-white/70">Segmenta según datos demográficos de los usuarios</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Edad */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Calendar className="text-white/70" size={20} />
              <div>
                <h4 className="text-white font-semibold">Rango de Edad</h4>
                <p className="text-xs text-white/50">Edad mínima y máxima del usuario</p>
              </div>
            </div>
            <button
              onClick={() => toggleCriterio('edad')}
              className={`px-4 py-2 rounded-lg transition-all ${
                criterios.edad.activo
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-white/10 text-white/50 border border-white/20'
              }`}
            >
              {criterios.edad.activo ? 'Activo' : 'Inactivo'}
            </button>
          </div>
          {criterios.edad.activo && (
            <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t border-white/10 animate-fadeInUp">
              <div>
                <label className="block text-xs text-white/70 mb-1">Edad Mínima</label>
                <input
                  type="number"
                  value={criterios.edad.minimo}
                  onChange={(e) => actualizarCriterio('edad', 'minimo', parseInt(e.target.value) || 18)}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  min="18"
                  max="100"
                />
              </div>
              <div>
                <label className="block text-xs text-white/70 mb-1">Edad Máxima</label>
                <input
                  type="number"
                  value={criterios.edad.maximo}
                  onChange={(e) => actualizarCriterio('edad', 'maximo', parseInt(e.target.value) || 65)}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  min="18"
                  max="100"
                />
              </div>
            </div>
          )}
        </div>

        {/* Ubicación */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <MapPin className="text-white/70" size={20} />
              <div>
                <h4 className="text-white font-semibold">Ubicación</h4>
                <p className="text-xs text-white/50">Países y ciudades de los usuarios</p>
              </div>
            </div>
            <button
              onClick={() => toggleCriterio('ubicacion')}
              className={`px-4 py-2 rounded-lg transition-all ${
                criterios.ubicacion.activo
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-white/10 text-white/50 border border-white/20'
              }`}
            >
              {criterios.ubicacion.activo ? 'Activo' : 'Inactivo'}
            </button>
          </div>
          {criterios.ubicacion.activo && (
            <div className="mt-3 pt-3 border-t border-white/10 animate-fadeInUp">
              <label className="block text-xs text-white/70 mb-2">Países</label>
              <div className="flex flex-wrap gap-2">
                {paisesDisponibles.map((pais) => (
                  <button
                    key={pais}
                    onClick={() => toggleSeleccion('ubicacion', 'paises', pais)}
                    className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                      criterios.ubicacion.paises.includes(pais)
                        ? 'bg-purple-600 text-white'
                        : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {pais}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Idioma */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Globe className="text-white/70" size={20} />
              <div>
                <h4 className="text-white font-semibold">Idioma</h4>
                <p className="text-xs text-white/50">Idioma preferido del usuario</p>
              </div>
            </div>
            <button
              onClick={() => toggleCriterio('idioma')}
              className={`px-4 py-2 rounded-lg transition-all ${
                criterios.idioma.activo
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-white/10 text-white/50 border border-white/20'
              }`}
            >
              {criterios.idioma.activo ? 'Activo' : 'Inactivo'}
            </button>
          </div>
          {criterios.idioma.activo && (
            <div className="mt-3 pt-3 border-t border-white/10 animate-fadeInUp">
              <div className="flex flex-wrap gap-2">
                {idiomasDisponibles.map((idioma) => (
                  <button
                    key={idioma}
                    onClick={() => toggleSeleccion('idioma', 'idiomas', idioma)}
                    className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                      criterios.idioma.idiomas.includes(idioma)
                        ? 'bg-purple-600 text-white'
                        : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {idioma}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Empresa */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Building className="text-white/70" size={20} />
              <div>
                <h4 className="text-white font-semibold">Tipo de Empresa</h4>
                <p className="text-xs text-white/50">Tipo de organización del usuario</p>
              </div>
            </div>
            <button
              onClick={() => toggleCriterio('empresa')}
              className={`px-4 py-2 rounded-lg transition-all ${
                criterios.empresa.activo
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-white/10 text-white/50 border border-white/20'
              }`}
            >
              {criterios.empresa.activo ? 'Activo' : 'Inactivo'}
            </button>
          </div>
          {criterios.empresa.activo && (
            <div className="mt-3 pt-3 border-t border-white/10 animate-fadeInUp">
              <div className="flex flex-wrap gap-2">
                {empresasEjemplo.map((empresa) => (
                  <button
                    key={empresa}
                    onClick={() => toggleSeleccion('empresa', 'empresas', empresa)}
                    className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                      criterios.empresa.empresas.includes(empresa)
                        ? 'bg-purple-600 text-white'
                        : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {empresa}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SegmentacionDemografia

