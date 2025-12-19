// ========================================
// SUBCOMPONENTE - Preview Responsive del Email
// ========================================

import React, { useState } from 'react'
import { Monitor, Smartphone, Tablet, Eye, EyeOff } from 'lucide-react'

/**
 * Preview responsive del email
 * 
 * @param {Object} props
 * @param {string} props.content - Contenido HTML del email
 * @param {string} props.subject - Asunto del email
 * @param {Object} props.variables - Objeto con valores de variables para preview
 * @returns {JSX.Element} Preview responsive
 */
const PreviewResponsive = ({
  content = '',
  subject = '',
  variables = {}
}) => {
  const [vistaDispositivo, setVistaDispositivo] = useState('desktop') // 'desktop' | 'tablet' | 'mobile'
  const [mostrarVariables, setMostrarVariables] = useState(true)

  // ========================================
  // PROCESAMIENTO DE CONTENIDO
  // ========================================

  const procesarContenido = (html) => {
    let contenidoProcesado = html

    // Reemplazar variables si están disponibles
    if (mostrarVariables && variables) {
      Object.keys(variables).forEach(key => {
        const regex = new RegExp(`\\{\\{${key}\\}\\}`, 'g')
        contenidoProcesado = contenidoProcesado.replace(regex, variables[key] || `{{${key}}}`)
      })
    }

    // Reemplazar variables no definidas con ejemplos
    contenidoProcesado = contenidoProcesado.replace(/\{\{nombre\}\}/g, variables.nombre || 'Juan Pérez')
    contenidoProcesado = contenidoProcesado.replace(/\{\{curso\}\}/g, variables.curso || 'Marketing Digital')
    contenidoProcesado = contenidoProcesado.replace(/\{\{fecha\}\}/g, variables.fecha || new Date().toLocaleDateString('es-ES'))
    contenidoProcesado = contenidoProcesado.replace(/\{\{email\}\}/g, variables.email || 'usuario@ejemplo.com')
    contenidoProcesado = contenidoProcesado.replace(/\{\{telefono\}\}/g, variables.telefono || '+34 600 000 000')
    contenidoProcesado = contenidoProcesado.replace(/\{\{empresa\}\}/g, variables.empresa || 'Mi Empresa')

    return contenidoProcesado
  }

  // ========================================
  // ESTILOS POR DISPOSITIVO
  // ========================================

  const obtenerEstilosDispositivo = () => {
    const estilos = {
      desktop: {
        maxWidth: '600px',
        width: '100%'
      },
      tablet: {
        maxWidth: '768px',
        width: '100%'
      },
      mobile: {
        maxWidth: '375px',
        width: '100%'
      }
    }
    return estilos[vistaDispositivo] || estilos.desktop
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 overflow-hidden animate-fadeIn">
      {/* Barra de controles */}
      <div className="px-4 py-3 border-b border-white/20 flex items-center justify-between bg-white/5">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setVistaDispositivo('desktop')}
            className={`px-3 py-1.5 rounded-lg text-sm transition-all flex items-center gap-1 ${
              vistaDispositivo === 'desktop'
                ? 'bg-purple-600 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            <Monitor size={16} />
            Desktop
          </button>
          <button
            onClick={() => setVistaDispositivo('tablet')}
            className={`px-3 py-1.5 rounded-lg text-sm transition-all flex items-center gap-1 ${
              vistaDispositivo === 'tablet'
                ? 'bg-purple-600 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            <Tablet size={16} />
            Tablet
          </button>
          <button
            onClick={() => setVistaDispositivo('mobile')}
            className={`px-3 py-1.5 rounded-lg text-sm transition-all flex items-center gap-1 ${
              vistaDispositivo === 'mobile'
                ? 'bg-purple-600 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            <Smartphone size={16} />
            Móvil
          </button>
        </div>
        <button
          onClick={() => setMostrarVariables(!mostrarVariables)}
          className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white/70 hover:text-white rounded-lg transition-all flex items-center gap-1 text-sm"
        >
          {mostrarVariables ? <EyeOff size={16} /> : <Eye size={16} />}
          {mostrarVariables ? 'Ocultar' : 'Mostrar'} Variables
        </button>
      </div>

      {/* Preview */}
      <div className="p-6 flex justify-center bg-gray-100/10">
        <div
          style={obtenerEstilosDispositivo()}
          className="bg-white rounded-lg shadow-xl overflow-hidden mx-auto animate-fadeInUp"
        >
          {/* Header del email */}
          <div className="bg-gray-50 border-b border-gray-200 px-4 py-2">
            {subject && (
              <div className="mb-2">
                <p className="text-xs text-gray-500 mb-1">Asunto:</p>
                <p className="text-gray-900 font-semibold text-sm">{subject}</p>
              </div>
            )}
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span>De:</span>
              <span className="font-medium">noreply@kelumy.com</span>
              <span className="mx-1">•</span>
              <span>Para:</span>
              <span className="font-medium">{variables.email || 'usuario@ejemplo.com'}</span>
            </div>
          </div>

          {/* Contenido del email */}
          <div
            className="p-6 prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: procesarContenido(content) }}
            style={{
              wordBreak: 'break-word',
              overflowWrap: 'break-word'
            }}
          />
        </div>
      </div>

      {/* Información del dispositivo */}
      <div className="px-4 py-2 bg-white/5 border-t border-white/10">
        <p className="text-xs text-white/50 text-center">
          Vista previa en {vistaDispositivo === 'desktop' ? 'Desktop' : vistaDispositivo === 'tablet' ? 'Tablet' : 'Móvil'}
          {mostrarVariables && ' • Variables reemplazadas con valores de ejemplo'}
        </p>
      </div>
    </div>
  )
}

export default PreviewResponsive

