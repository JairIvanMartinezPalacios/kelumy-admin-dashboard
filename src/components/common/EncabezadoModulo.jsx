// ========================================
// COMPONENTE COMPARTIDO - Encabezado de Módulo
// ========================================

import React from 'react'

const EncabezadoModulo = ({ titulo, descripcion, className = '' }) => {
  return (
    <div className={`mb-8 ${className}`}>
      <h1 className="text-2xl font-semibold text-white mb-2">{titulo}</h1>
      {descripcion && <p className="text-white/80">{descripcion}</p>}
    </div>
  )
}

export default EncabezadoModulo

