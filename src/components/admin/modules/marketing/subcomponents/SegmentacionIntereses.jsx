// ========================================
// SUBCOMPONENTE - Segmentación por Intereses
// ========================================

import React, { useState } from 'react'
import { Heart, Tag, BookOpen, Code, Palette, TrendingUp } from 'lucide-react'

/**
 * Componente para segmentación por intereses
 * 
 * @param {Object} props
 * @param {Function} props.onCambioSegmentacion - Función cuando cambia la segmentación
 * @returns {JSX.Element} Segmentación por intereses
 */
const SegmentacionIntereses = ({ onCambioSegmentacion }) => {
  const [criterios, setCriterios] = useState({
    categorias: {
      activo: false,
      seleccionadas: []
    },
    temas: {
      activo: false,
      seleccionados: []
    },
    nivelInteres: {
      activo: false,
      minimo: 1, // 1-5
      maximo: 5
    }
  })

  const categoriasDisponibles = [
    { id: 'marketing', nombre: 'Marketing Digital', icon: TrendingUp },
    { id: 'programacion', nombre: 'Programación', icon: Code },
    { id: 'diseno', nombre: 'Diseño', icon: Palette },
    { id: 'negocios', nombre: 'Negocios', icon: BookOpen },
    { id: 'ventas', nombre: 'Ventas', icon: TrendingUp },
    { id: 'liderazgo', nombre: 'Liderazgo', icon: Heart }
  ]

  const temasDisponibles = [
    'Email Marketing',
    'SEO',
    'Redes Sociales',
    'Content Marketing',
    'Analytics',
    'E-commerce',
    'Desarrollo Web',
    'UX/UI Design',
    'Branding',
    'Growth Hacking'
  ]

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
    onCambioSegmentacion && onCambioSegmentacion({ tipo: 'intereses', criterios: nuevosCriterios })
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
        <div className="p-2 bg-pink-500/20 rounded-lg">
          <Heart className="text-pink-400" size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Segmentación por Intereses</h3>
          <p className="text-sm text-white/70">Segmenta según las categorías y temas de interés</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Categorías */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Tag className="text-white/70" size={20} />
              <div>
                <h4 className="text-white font-semibold">Categorías de Cursos</h4>
                <p className="text-xs text-white/50">Categorías de cursos que interesan al usuario</p>
              </div>
            </div>
            <button
              onClick={() => toggleCriterio('categorias')}
              className={`px-4 py-2 rounded-lg transition-all ${
                criterios.categorias.activo
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-white/10 text-white/50 border border-white/20'
              }`}
            >
              {criterios.categorias.activo ? 'Activo' : 'Inactivo'}
            </button>
          </div>
          {criterios.categorias.activo && (
            <div className="mt-3 pt-3 border-t border-white/10 animate-fadeInUp">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {categoriasDisponibles.map((categoria) => {
                  const Icon = categoria.icon
                  const estaSeleccionada = criterios.categorias.seleccionadas.includes(categoria.id)
                  return (
                    <button
                      key={categoria.id}
                      onClick={() => toggleSeleccion('categorias', 'seleccionadas', categoria.id)}
                      className={`p-3 rounded-lg border transition-all flex items-center gap-2 ${
                        estaSeleccionada
                          ? 'bg-purple-600/20 border-purple-500/50 text-purple-300'
                          : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'
                      }`}
                    >
                      <Icon size={18} />
                      <span className="text-sm font-medium">{categoria.nombre}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* Temas */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <BookOpen className="text-white/70" size={20} />
              <div>
                <h4 className="text-white font-semibold">Temas Específicos</h4>
                <p className="text-xs text-white/50">Temas o habilidades específicas de interés</p>
              </div>
            </div>
            <button
              onClick={() => toggleCriterio('temas')}
              className={`px-4 py-2 rounded-lg transition-all ${
                criterios.temas.activo
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-white/10 text-white/50 border border-white/20'
              }`}
            >
              {criterios.temas.activo ? 'Activo' : 'Inactivo'}
            </button>
          </div>
          {criterios.temas.activo && (
            <div className="mt-3 pt-3 border-t border-white/10 animate-fadeInUp">
              <div className="flex flex-wrap gap-2">
                {temasDisponibles.map((tema) => (
                  <button
                    key={tema}
                    onClick={() => toggleSeleccion('temas', 'seleccionados', tema)}
                    className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                      criterios.temas.seleccionados.includes(tema)
                        ? 'bg-purple-600 text-white'
                        : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {tema}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Nivel de Interés */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Heart className="text-white/70" size={20} />
              <div>
                <h4 className="text-white font-semibold">Nivel de Interés</h4>
                <p className="text-xs text-white/50">Nivel de engagement con el contenido (1-5)</p>
              </div>
            </div>
            <button
              onClick={() => toggleCriterio('nivelInteres')}
              className={`px-4 py-2 rounded-lg transition-all ${
                criterios.nivelInteres.activo
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-white/10 text-white/50 border border-white/20'
              }`}
            >
              {criterios.nivelInteres.activo ? 'Activo' : 'Inactivo'}
            </button>
          </div>
          {criterios.nivelInteres.activo && (
            <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t border-white/10 animate-fadeInUp">
              <div>
                <label className="block text-xs text-white/70 mb-1">Nivel Mínimo</label>
                <input
                  type="number"
                  value={criterios.nivelInteres.minimo}
                  onChange={(e) => actualizarCriterio('nivelInteres', 'minimo', parseInt(e.target.value) || 1)}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  min="1"
                  max="5"
                />
              </div>
              <div>
                <label className="block text-xs text-white/70 mb-1">Nivel Máximo</label>
                <input
                  type="number"
                  value={criterios.nivelInteres.maximo}
                  onChange={(e) => actualizarCriterio('nivelInteres', 'maximo', parseInt(e.target.value) || 5)}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  min="1"
                  max="5"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SegmentacionIntereses

