// ========================================
// SUBCOMPONENTE - Editor WYSIWYG
// ========================================

import React, { useRef, useEffect } from 'react'
import BarraHerramientasEditor from './BarraHerramientasEditor'

/**
 * Editor WYSIWYG para emails
 * 
 * @param {Object} props
 * @param {string} props.content - Contenido HTML del email
 * @param {Function} props.onChange - Función para actualizar el contenido
 * @returns {JSX.Element} Editor WYSIWYG
 */
const EditorWYSIWYG = ({
  content = '',
  onChange
}) => {
  const editorRef = useRef(null)

  // ========================================
  // MANEJO DE FORMATO
  // ========================================

  const handleFormat = (command, value = null) => {
    document.execCommand(command, false, value)
    editorRef.current?.focus()
    updateContent()
  }

  const handleInsertVariable = (variableName) => {
    const variable = `{{${variableName}}}`
    document.execCommand('insertText', false, variable)
    editorRef.current?.focus()
    updateContent()
  }

  const handleInsertImage = () => {
    const url = prompt('Ingresa la URL de la imagen:')
    if (url) {
      document.execCommand('insertImage', false, url)
      editorRef.current?.focus()
      updateContent()
    }
  }

  const handleInsertCTA = () => {
    const texto = prompt('Texto del botón:', 'Haz clic aquí')
    const url = prompt('URL del enlace:', 'https://ejemplo.com')
    
    if (texto && url) {
      const ctaHTML = `
        <div style="text-align: center; margin: 20px 0;">
          <a href="${url}" style="display: inline-block; padding: 12px 24px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-decoration: none; border-radius: 6px; font-weight: 600;">
            ${texto}
          </a>
        </div>
      `
      document.execCommand('insertHTML', false, ctaHTML)
      editorRef.current?.focus()
      updateContent()
    }
  }

  const updateContent = () => {
    if (editorRef.current) {
      const html = editorRef.current.innerHTML
      onChange(html)
    }
  }

  // ========================================
  // EFECTOS
  // ========================================

  useEffect(() => {
    if (editorRef.current) {
      // Solo actualizar si el contenido es diferente
      if (content !== editorRef.current.innerHTML) {
        editorRef.current.innerHTML = content || '<p>Escribe tu contenido aquí...</p>'
      }
    }
  }, [content])

  // Inicializar contenido al montar
  useEffect(() => {
    if (editorRef.current && !content) {
      editorRef.current.innerHTML = '<p>Escribe tu contenido aquí...</p>'
    }
  }, [])

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 overflow-hidden animate-fadeIn">
      {/* Barra de herramientas */}
      <div className="p-3 border-b border-white/20">
        <BarraHerramientasEditor
          onInsertVariable={handleInsertVariable}
          onInsertImage={handleInsertImage}
          onInsertCTA={handleInsertCTA}
          onFormat={handleFormat}
        />
      </div>

      {/* Editor */}
      <div className="p-4">
        <div
          ref={editorRef}
          contentEditable
          onInput={updateContent}
          onBlur={updateContent}
          className="min-h-[400px] px-4 py-3 bg-white rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 prose prose-sm max-w-none"
          style={{
            wordBreak: 'break-word',
            overflowWrap: 'break-word'
          }}
        />
        <p className="mt-2 text-xs text-white/50">
          Escribe o pega tu contenido aquí. Usa la barra de herramientas para formatear el texto.
        </p>
      </div>
    </div>
  )
}

export default EditorWYSIWYG

