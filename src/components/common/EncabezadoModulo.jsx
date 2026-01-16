// ========================================
// COMPONENTE COMPARTIDO - Encabezado de Módulo
// ========================================

import React from 'react'

const EncabezadoModulo = ({ titulo, descripcion, className = '' }) => {
  return (
    <div className={`mb-8 relative z-10 ${className}`}>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 relative z-10">{titulo}</h1>
      {descripcion && <p className="text-gray-900 dark:text-white relative z-10 font-medium">{descripcion}</p>}
    </div>
  )
}

export default EncabezadoModulo

