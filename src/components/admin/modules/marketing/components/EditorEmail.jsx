// ========================================
// COMPONENTE - Editor de Emails Avanzado
// ========================================

import React, { useState, useMemo } from 'react'
import { Mail, Save, Copy, Eye, X } from 'lucide-react'
import { TIPOS_PLANTILLA } from '../utils'
import { generarIdCampana } from '../utils'
import {
  EditorWYSIWYG,
  PreviewResponsive,
  GestorPlantillas
} from '../subcomponents'

const EditorEmail = () => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================

  const [vista, setVista] = useState('editor') // 'editor' | 'preview' | 'plantillas'
  const [contenido, setContenido] = useState('<p>Escribe tu contenido aquí...</p>')
  const [asunto, setAsunto] = useState('')
  const [variablesPreview, setVariablesPreview] = useState({
    nombre: 'Juan Pérez',
    curso: 'Marketing Digital',
    fecha: new Date().toLocaleDateString('es-ES'),
    email: 'juan.perez@ejemplo.com',
    telefono: '+34 600 000 000',
    empresa: 'Mi Empresa'
  })

  // Plantillas guardadas (en producción vendría de una API)
  const [plantillas, setPlantillas] = useState([
    {
      id: 1,
      name: 'Newsletter Básico',
      type: TIPOS_PLANTILLA.NEWSLETTER,
      description: 'Plantilla simple para newsletters',
      content: '<h1>¡Hola {{nombre}}!</h1><p>Bienvenido a nuestro newsletter...</p>',
      subject: 'Newsletter Mensual',
      usageCount: 12
    },
    {
      id: 2,
      name: 'Promoción Especial',
      type: TIPOS_PLANTILLA.PROMOCION,
      description: 'Plantilla para promociones y ofertas',
      content: '<h2>¡Oferta Especial!</h2><p>No te pierdas esta oportunidad...</p>',
      subject: 'Oferta Especial para Ti',
      usageCount: 8
    }
  ])

  // ========================================
  // MANEJO DE PLANTILLAS
  // ========================================

  const handleSeleccionarPlantilla = (plantilla) => {
    setContenido(plantilla.content || '')
    setAsunto(plantilla.subject || '')
    setVista('editor')
  }

  const handleGuardarPlantilla = (formData) => {
    const nuevaPlantilla = {
      id: generarIdCampana(),
      name: formData.nombre,
      type: formData.tipo,
      description: formData.descripcion || '',
      content: contenido,
      subject: asunto,
      usageCount: 0
    }
    setPlantillas([...plantillas, nuevaPlantilla])
    alert(`Plantilla "${formData.nombre}" guardada correctamente`)
  }

  const handleDuplicarPlantilla = (plantilla) => {
    const plantillaDuplicada = {
      ...plantilla,
      id: generarIdCampana(),
      name: `${plantilla.name} (Copia)`,
      usageCount: 0
    }
    setPlantillas([...plantillas, plantillaDuplicada])
    alert(`Plantilla "${plantilla.name}" duplicada correctamente`)
  }

  const handleEliminarPlantilla = (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta plantilla?')) {
      setPlantillas(plantillas.filter(p => p.id !== id))
      alert('Plantilla eliminada correctamente')
    }
  }

  // ========================================
  // MANEJO DE CONTENIDO
  // ========================================

  const handleGuardarBorrador = () => {
    // En producción, esto guardaría en la base de datos
    alert('Borrador guardado correctamente')
  }

  const handleCopiarContenido = () => {
    navigator.clipboard.writeText(contenido)
    alert('Contenido copiado al portapapeles')
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="pb-8">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-8 border border-white/20 animate-fadeInDown">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-purple-500/20 rounded-lg">
              <Mail className="text-purple-400" size={32} />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-2">Editor de Emails Avanzado</h3>
              <p className="text-white/70">
                Crea emails profesionales con editor WYSIWYG, plantillas personalizables y preview responsive.
              </p>
            </div>
          </div>

          {/* Acciones rápidas */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleGuardarBorrador}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-lg transition-all flex items-center gap-2"
            >
              <Save size={18} />
              Guardar Borrador
            </button>
            <button
              onClick={handleCopiarContenido}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-lg transition-all flex items-center gap-2"
            >
              <Copy size={18} />
              Copiar HTML
            </button>
          </div>
        </div>
      </div>

      {/* Tabs de navegación */}
      <div className="mt-6 bg-white/10 backdrop-blur-xl rounded-xl p-2 border border-white/20 animate-fadeIn">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setVista('editor')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
              vista === 'editor'
                ? 'bg-purple-600 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            <Mail size={18} />
            Editor
          </button>
          <button
            onClick={() => setVista('preview')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
              vista === 'preview'
                ? 'bg-purple-600 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            <Eye size={18} />
            Preview
          </button>
          <button
            onClick={() => setVista('plantillas')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
              vista === 'plantillas'
                ? 'bg-purple-600 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            <Copy size={18} />
            Plantillas
          </button>
        </div>
      </div>

      {/* Contenido según la vista */}
      <div className="mt-6">
        {vista === 'editor' && (
          <div className="space-y-6">
            {/* Campo de asunto */}
            <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
              <label className="block text-sm font-medium text-white mb-2">
                Asunto del Email *
              </label>
              <input
                type="text"
                value={asunto}
                onChange={(e) => setAsunto(e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Ej: ¡Bienvenido a Kelumy!"
              />
            </div>

            {/* Editor WYSIWYG */}
            <div className="animate-fadeInUp">
              <EditorWYSIWYG
                content={contenido}
                onChange={setContenido}
              />
            </div>

            {/* Variables disponibles */}
            <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeInUp">
              <h4 className="text-white font-semibold mb-3">Variables Dinámicas Disponibles</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                {Object.keys(variablesPreview).map((variable) => (
                  <div
                    key={variable}
                    className="bg-white/5 rounded-lg p-3 border border-white/10 hover:bg-white/10 transition-all cursor-pointer"
                    onClick={() => {
                      const variableText = `{{${variable}}}`
                      setContenido(contenido + variableText)
                    }}
                  >
                    <p className="text-xs text-white/50 mb-1">{variable}</p>
                    <p className="text-sm text-white font-mono">{`{{${variable}}}`}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-white/50">
                Haz clic en una variable para insertarla en el editor
              </p>
            </div>
          </div>
        )}

        {vista === 'preview' && (
          <div className="animate-fadeIn">
            <PreviewResponsive
              content={contenido}
              subject={asunto}
              variables={variablesPreview}
            />
          </div>
        )}

        {vista === 'plantillas' && (
          <div className="animate-fadeIn">
            <GestorPlantillas
              plantillas={plantillas}
              onSeleccionarPlantilla={handleSeleccionarPlantilla}
              onGuardarPlantilla={handleGuardarPlantilla}
              onDuplicarPlantilla={handleDuplicarPlantilla}
              onEliminarPlantilla={handleEliminarPlantilla}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default EditorEmail

