// ========================================
// COMPONENTE - Segmentación Avanzada de Audiencia
// ========================================

import React, { useState, useMemo } from 'react'
import { Users, Filter, Eye } from 'lucide-react'
import { generarIdCampana } from '../utils'
import {
  SegmentacionComportamiento,
  SegmentacionDemografia,
  SegmentacionIntereses,
  SegmentacionEmbudo,
  VistaPreviaAudiencia,
  CreadorSegmentosPersonalizados
} from '../subcomponents'

const SegmentacionAudiencia = () => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================

  const [criteriosSegmentacion, setCriteriosSegmentacion] = useState({})
  const [segmentosGuardados, setSegmentosGuardados] = useState([])

  // ========================================
  // MANEJO DE CAMBIOS DE SEGMENTACIÓN
  // ========================================

  const handleCambioSegmentacion = (datos) => {
    setCriteriosSegmentacion(prev => ({
      ...prev,
      [datos.tipo]: datos
    }))
  }

  const handleGuardarSegmento = (segmento) => {
    setSegmentosGuardados([...segmentosGuardados, segmento])
  }

  // ========================================
  // GENERAR AUDIENCIA DE EJEMPLO
  // ========================================

  const audienciaEjemplo = useMemo(() => {
    // En producción, esto vendría de una API basada en los criterios
    // Por ahora, generamos datos de ejemplo
    const ejemplo = []
    const criteriosActivos = Object.keys(criteriosSegmentacion).length > 0

    if (criteriosActivos) {
      for (let i = 1; i <= 15; i++) {
        ejemplo.push({
          id: i,
          nombre: `Usuario ${i}`,
          email: `usuario${i}@ejemplo.com`,
          etapa: ['Visitante', 'Lead', 'Prospecto', 'Cliente'][Math.floor(Math.random() * 4)],
          cursosCompletados: Math.floor(Math.random() * 10),
          cursosVistos: Math.floor(Math.random() * 20),
          edad: 20 + Math.floor(Math.random() * 40),
          ubicacion: ['España', 'México', 'Colombia'][Math.floor(Math.random() * 3)],
          categoriaInteres: ['Marketing', 'Programación', 'Diseño'][Math.floor(Math.random() * 3)]
        })
      }
    }

    return ejemplo
  }, [criteriosSegmentacion])

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="pb-8">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-8 border border-white/20 animate-fadeInDown">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-indigo-500/20 rounded-lg">
            <Users className="text-indigo-400" size={32} />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-white mb-2">Segmentación Avanzada de Audiencia</h3>
            <p className="text-white/70">
              Crea segmentos precisos de audiencia usando múltiples criterios: comportamiento, demografía, intereses y etapa del embudo.
            </p>
          </div>
        </div>
      </div>

      {/* Segmentación por Comportamiento */}
      <div className="mt-6">
        <SegmentacionComportamiento
          onCambioSegmentacion={handleCambioSegmentacion}
        />
      </div>

      {/* Segmentación por Demografía */}
      <div className="mt-6">
        <SegmentacionDemografia
          onCambioSegmentacion={handleCambioSegmentacion}
        />
      </div>

      {/* Segmentación por Intereses */}
      <div className="mt-6">
        <SegmentacionIntereses
          onCambioSegmentacion={handleCambioSegmentacion}
        />
      </div>

      {/* Segmentación por Etapa del Embudo */}
      <div className="mt-6">
        <SegmentacionEmbudo
          onCambioSegmentacion={handleCambioSegmentacion}
        />
      </div>

      {/* Creador de Segmentos Personalizados */}
      <div className="mt-6">
        <CreadorSegmentosPersonalizados
          onGuardarSegmento={handleGuardarSegmento}
        />
      </div>

      {/* Vista Previa de Audiencia */}
      <div className="mt-6">
        <VistaPreviaAudiencia
          criteriosSegmentacion={criteriosSegmentacion}
          audienciaEjemplo={audienciaEjemplo}
        />
      </div>
    </div>
  )
}

export default SegmentacionAudiencia

