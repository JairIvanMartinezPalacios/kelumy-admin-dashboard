// ========================================
// COMPONENTE - Pruebas A/B
// ========================================

import React, { useState } from 'react'
import { FlaskConical, Plus } from 'lucide-react'
import { ESTADOS_PRUEBA_AB, TIPOS_PRUEBA_AB } from '../utils'
import {
  PruebaABSujetos,
  PruebaABContenido,
  PruebaABHorarios,
  AnalisisResultadosAB,
  SeleccionAutomaticaGanador,
  ReportesPruebasAB
} from '../subcomponents'

/**
 * Componente principal para gestionar pruebas A/B en campañas de email
 * 
 * Este componente permite:
 * - Configurar pruebas A/B de sujetos (asuntos)
 * - Configurar pruebas A/B de contenido
 * - Configurar pruebas A/B de horarios
 * - Ver análisis de resultados
 * - Gestionar selección automática del ganador
 * - Generar reportes de pruebas A/B
 * 
 * @component
 * @returns {JSX.Element} Componente principal de Pruebas A/B
 */
const PruebasAB = () => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado para controlar qué sección está activa
  const [seccionActiva, setSeccionActiva] = useState('sujetos') // 'sujetos' | 'contenido' | 'horarios' | 'analisis' | 'reportes'
  
  // Estado para almacenar las pruebas A/B configuradas
  const [pruebas, setPruebas] = useState([
    {
      id: 1,
      tipo: TIPOS_PRUEBA_AB.SUJETO,
      estado: ESTADOS_PRUEBA_AB.EN_CURSO,
      activo: true,
      sujetoA: '¡Oferta especial solo para ti!',
      sujetoB: 'Descuento exclusivo del 50%',
      tamanoMuestra: 20,
      duracion: 24,
      criterioGanador: 'tasa_apertura',
      seleccionAutomatica: true,
      fechaInicio: new Date().toISOString(),
      resultados: {
        varianteA: {
          envios: 500,
          aperturas: 160,
          tasa_apertura: 32,
          clics: 62,
          tasa_clics: 12.4,
          conversiones: 15,
          tasa_conversion: 3,
          ingresos: 1500
        },
        varianteB: {
          envios: 500,
          aperturas: 140,
          tasa_apertura: 28,
          clics: 50,
          tasa_clics: 10,
          conversiones: 12,
          tasa_conversion: 2.4,
          ingresos: 1200
        },
        criterioGanador: 'tasa_apertura'
      }
    }
  ])
  
  // Estado para la prueba seleccionada para análisis
  const [pruebaSeleccionada, setPruebaSeleccionada] = useState(null)

  // ========================================
  // MANEJO DE CAMBIOS
  // ========================================

  /**
   * Maneja los cambios en la configuración de una prueba
   * 
   * @param {number} pruebaId - ID de la prueba
   * @param {Object} cambios - Cambios a aplicar
   */
  const handleCambioPrueba = (pruebaId, cambios) => {
    setPruebas(pruebas.map(prueba => 
      prueba.id === pruebaId 
        ? { ...prueba, ...cambios }
        : prueba
    ))
  }

  /**
   * Maneja la selección del ganador de una prueba
   * 
   * @param {number} pruebaId - ID de la prueba
   * @param {string} ganador - 'A' o 'B'
   */
  const handleSeleccionarGanador = (pruebaId, ganador) => {
    setPruebas(pruebas.map(prueba => 
      prueba.id === pruebaId 
        ? { ...prueba, ganador, estado: ESTADOS_PRUEBA_AB.COMPLETADA }
        : prueba
    ))
  }

  // Obtener la prueba activa para análisis
  const pruebaActiva = pruebas.find(p => p.estado === ESTADOS_PRUEBA_AB.EN_CURSO) || pruebas[0]

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="min-h-screen relative overflow-hidden pb-8">
      {/* Encabezado */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-purple-500/20 rounded-xl">
            <FlaskConical className="text-purple-400" size={28} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Pruebas A/B</h2>
            <p className="text-sm text-white/70">Optimiza tus campañas de email con pruebas A/B</p>
          </div>
        </div>
      </div>

      {/* Navegación de Secciones */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-2 border border-white/20 mb-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'sujetos', label: 'Sujetos', icon: '📧' },
            { id: 'contenido', label: 'Contenido', icon: '📝' },
            { id: 'horarios', label: 'Horarios', icon: '🕐' },
            { id: 'analisis', label: 'Análisis', icon: '📊' },
            { id: 'reportes', label: 'Reportes', icon: '📄' }
          ].map(seccion => (
            <button
              key={seccion.id}
              onClick={() => setSeccionActiva(seccion.id)}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
                seccionActiva === seccion.id
                  ? 'bg-purple-600 text-white'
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
        {seccionActiva === 'sujetos' && (
          <PruebaABSujetos
            prueba={pruebaActiva}
            onCambio={(cambios) => handleCambioPrueba(pruebaActiva?.id, cambios)}
          />
        )}

        {seccionActiva === 'contenido' && (
          <PruebaABContenido
            prueba={pruebaActiva}
            onCambio={(cambios) => handleCambioPrueba(pruebaActiva?.id, cambios)}
          />
        )}

        {seccionActiva === 'horarios' && (
          <PruebaABHorarios
            prueba={pruebaActiva}
            onCambio={(cambios) => handleCambioPrueba(pruebaActiva?.id, cambios)}
          />
        )}

        {seccionActiva === 'analisis' && (
          <div className="space-y-6">
            <AnalisisResultadosAB resultados={pruebaActiva?.resultados} />
            <SeleccionAutomaticaGanador
              prueba={pruebaActiva}
              resultados={pruebaActiva?.resultados}
              onSeleccionarGanador={(ganador) => handleSeleccionarGanador(pruebaActiva?.id, ganador)}
            />
          </div>
        )}

        {seccionActiva === 'reportes' && (
          <ReportesPruebasAB pruebas={pruebas} />
        )}
      </div>
    </div>
  )
}

export default PruebasAB


