// ========================================
// SUBCOMPONENTE - Barra de Herramientas del Editor
// ========================================

import React from 'react'
import { 
  Bold, 
  Italic, 
  Underline, 
  List, 
  ListOrdered, 
  Link, 
  Image, 
  Type,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Undo,
  Redo
} from 'lucide-react'

/**
 * Barra de herramientas del editor de emails
 * 
 * @param {Object} props
 * @param {Function} props.onInsertVariable - Función para insertar variables
 * @param {Function} props.onInsertImage - Función para insertar imágenes
 * @param {Function} props.onInsertCTA - Función para insertar CTAs
 * @param {Function} props.onFormat - Función para aplicar formato
 * @returns {JSX.Element} Barra de herramientas
 */
const BarraHerramientasEditor = ({
  onInsertVariable,
  onInsertImage,
  onInsertCTA,
  onFormat
}) => {
  const variablesDisponibles = [
    { nombre: 'nombre', label: 'Nombre' },
    { nombre: 'curso', label: 'Curso' },
    { nombre: 'fecha', label: 'Fecha' },
    { nombre: 'email', label: 'Email' },
    { nombre: 'telefono', label: 'Teléfono' },
    { nombre: 'empresa', label: 'Empresa' }
  ]

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-lg p-3 border border-white/20 flex flex-wrap items-center gap-2 animate-fadeIn">
      {/* Formato de texto */}
      <div className="flex items-center gap-1 border-r border-white/20 pr-2">
        <button
          onClick={() => onFormat('bold')}
          className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all hover:scale-110 active:scale-95"
          title="Negrita"
        >
          <Bold className="text-white" size={18} />
        </button>
        <button
          onClick={() => onFormat('italic')}
          className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all hover:scale-110 active:scale-95"
          title="Cursiva"
        >
          <Italic className="text-white" size={18} />
        </button>
        <button
          onClick={() => onFormat('underline')}
          className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all hover:scale-110 active:scale-95"
          title="Subrayado"
        >
          <Underline className="text-white" size={18} />
        </button>
      </div>

      {/* Alineación */}
      <div className="flex items-center gap-1 border-r border-white/20 pr-2">
        <button
          onClick={() => onFormat('alignLeft')}
          className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all hover:scale-110 active:scale-95"
          title="Alinear izquierda"
        >
          <AlignLeft className="text-white" size={18} />
        </button>
        <button
          onClick={() => onFormat('alignCenter')}
          className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all hover:scale-110 active:scale-95"
          title="Centrar"
        >
          <AlignCenter className="text-white" size={18} />
        </button>
        <button
          onClick={() => onFormat('alignRight')}
          className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all hover:scale-110 active:scale-95"
          title="Alinear derecha"
        >
          <AlignRight className="text-white" size={18} />
        </button>
      </div>

      {/* Listas */}
      <div className="flex items-center gap-1 border-r border-white/20 pr-2">
        <button
          onClick={() => onFormat('insertUnorderedList')}
          className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all hover:scale-110 active:scale-95"
          title="Lista sin ordenar"
        >
          <List className="text-white" size={18} />
        </button>
        <button
          onClick={() => onFormat('insertOrderedList')}
          className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all hover:scale-110 active:scale-95"
          title="Lista ordenada"
        >
          <ListOrdered className="text-white" size={18} />
        </button>
      </div>

      {/* Enlaces e imágenes */}
      <div className="flex items-center gap-1 border-r border-white/20 pr-2">
        <button
          onClick={() => onFormat('createLink')}
          className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all hover:scale-110 active:scale-95"
          title="Insertar enlace"
        >
          <Link className="text-white" size={18} />
        </button>
        <button
          onClick={onInsertImage}
          className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all hover:scale-110 active:scale-95"
          title="Insertar imagen"
        >
          <Image className="text-white" size={18} />
        </button>
      </div>

      {/* Variables dinámicas */}
      <div className="flex items-center gap-1 border-r border-white/20 pr-2">
        <div className="relative group">
          <button
            className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all hover:scale-110 active:scale-95 flex items-center gap-1"
            title="Insertar variable"
          >
            <Type className="text-white" size={18} />
            <span className="text-xs text-white/70">Variables</span>
          </button>
          <div className="absolute top-full left-0 mt-2 bg-white/20 backdrop-blur-xl rounded-lg border border-white/20 p-2 min-w-[200px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 animate-fadeIn">
            <p className="text-xs text-white/50 mb-2 px-2">Variables disponibles:</p>
            {variablesDisponibles.map((variable) => (
              <button
                key={variable.nombre}
                onClick={() => onInsertVariable(variable.nombre)}
                className="w-full text-left px-3 py-2 hover:bg-white/10 rounded-lg transition-all text-sm text-white hover:text-purple-300"
              >
                {`{{${variable.nombre}}}`} - {variable.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="flex items-center gap-1">
        <button
          onClick={onInsertCTA}
          className="px-3 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all hover:scale-110 active:scale-95 text-white text-sm font-medium flex items-center gap-1"
          title="Insertar botón CTA"
        >
          <Type className="text-white" size={16} />
          CTA
        </button>
      </div>

      {/* Deshacer/Rehacer */}
      <div className="flex items-center gap-1 ml-auto border-l border-white/20 pl-2">
        <button
          onClick={() => onFormat('undo')}
          className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all hover:scale-110 active:scale-95"
          title="Deshacer"
        >
          <Undo className="text-white" size={18} />
        </button>
        <button
          onClick={() => onFormat('redo')}
          className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all hover:scale-110 active:scale-95"
          title="Rehacer"
        >
          <Redo className="text-white" size={18} />
        </button>
      </div>
    </div>
  )
}

export default BarraHerramientasEditor

