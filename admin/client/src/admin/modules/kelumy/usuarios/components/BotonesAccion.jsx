// ========================================
// COMPONENTE BOTONES ACCIÓN - Botones principales del módulo
// ========================================

import React from 'react'
import { Plus, Download, Upload } from 'lucide-react'

const BotonesAccion = ({ onAgregarUsuario, onExportarLista, onImportarUsuarios }) => {
  return (
    <div className="mb-6 flex flex-wrap gap-3">
      <button
        onClick={onAgregarUsuario}
        className="btn-primary flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
      >
        <Plus size={20} />
        Agregar Usuario
      </button>
      <button 
        onClick={onExportarLista}
        className="btn-secondary flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
      >
        <Download size={20} />
        Exportar Lista
      </button>
      <button 
        onClick={onImportarUsuarios}
        className="btn-secondary flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
      >
        <Upload size={20} />
        Importar Usuarios
      </button>
    </div>
  )
}

export default BotonesAccion

