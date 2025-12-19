// ========================================
// SUBCOMPONENTE - Editor Simple de Email
// ========================================

import React, { useState } from 'react'
import { Eye, Code, Smartphone, Monitor } from 'lucide-react'

/**
 * Editor simple de emails con preview
 * 
 * @param {Object} props
 * @param {string} props.content - Contenido del email
 * @param {Function} props.onChange - Función para actualizar el contenido
 * @param {string} props.subject - Asunto del email (para preview)
 * @returns {JSX.Element} Editor simple de email
 */
const EditorSimpleEmail = ({
  content = '',
  onChange,
  subject = ''
}) => {
  const [vista, setVista] = useState('editor') // 'editor' | 'preview' | 'mobile'
  const [mostrarHTML, setMostrarHTML] = useState(false)

  const procesarContenido = (texto) => {
    // Convertir saltos de línea a <br>
    let html = texto.replace(/\n/g, '<br>')
    
    // Convertir URLs a enlaces
    html = html.replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank" style="color: #a855f7;">$1</a>')
    
    // Convertir texto entre ** a negrita
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    
    return html
  }

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 overflow-hidden animate-fadeIn">
      {/* Barra de herramientas */}
      <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between bg-white/5">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setVista('editor')}
            className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
              vista === 'editor'
                ? 'bg-purple-600 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            Editor
          </button>
          <button
            onClick={() => setVista('preview')}
            className={`px-3 py-1.5 rounded-lg text-sm transition-all flex items-center gap-1 ${
              vista === 'preview'
                ? 'bg-purple-600 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            <Monitor size={16} />
            Desktop
          </button>
          <button
            onClick={() => setVista('mobile')}
            className={`px-3 py-1.5 rounded-lg text-sm transition-all flex items-center gap-1 ${
              vista === 'mobile'
                ? 'bg-purple-600 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            <Smartphone size={16} />
            Móvil
          </button>
        </div>
        <button
          onClick={() => setMostrarHTML(!mostrarHTML)}
          className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white/70 hover:text-white rounded-lg transition-all flex items-center gap-1 text-sm"
        >
          <Code size={16} />
          {mostrarHTML ? 'Ocultar' : 'Ver'} HTML
        </button>
      </div>

      {/* Contenido del editor */}
      <div className="p-4">
        {vista === 'editor' ? (
          <div>
            <textarea
              value={content}
              onChange={(e) => onChange(e.target.value)}
              rows={12}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none font-mono text-sm"
              placeholder="Escribe el contenido del email aquí...

Puedes usar:
- **texto en negrita** para resaltar
- URLs se convierten automáticamente en enlaces
- Saltos de línea se respetan

Ejemplo:
¡Hola {{nombre}}!

Bienvenido a nuestro curso de **{{curso}}**.

Visita nuestro sitio: https://kelumy.com"
            />
            {mostrarHTML && (
              <div className="mt-4 p-4 bg-black/30 rounded-lg border border-white/10">
                <p className="text-xs text-white/50 mb-2">Vista HTML:</p>
                <pre className="text-xs text-white/70 overflow-x-auto">
                  {procesarContenido(content)}
                </pre>
              </div>
            )}
          </div>
        ) : (
          <div className={`bg-white rounded-lg p-6 shadow-lg ${vista === 'mobile' ? 'max-w-sm mx-auto' : ''}`}>
            {subject && (
              <div className="mb-4 pb-4 border-b border-gray-200">
                <p className="text-xs text-gray-500 mb-1">Asunto:</p>
                <p className="text-gray-900 font-semibold">{subject}</p>
              </div>
            )}
            <div 
              className="prose prose-sm max-w-none text-gray-800"
              dangerouslySetInnerHTML={{ __html: procesarContenido(content) }}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default EditorSimpleEmail



