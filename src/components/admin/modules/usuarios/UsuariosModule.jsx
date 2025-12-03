// ========================================
// MÓDULO PRINCIPAL - Gestión de Usuarios y Roles
// ========================================
// Este módulo utiliza la estructura modularizada desde modules/usuarios

import React from 'react'
import UsuariosModule from '../../../modules/usuarios/UsuariosModule'

// Componente wrapper que exporta el módulo modularizado
const UsuariosModuleWrapper = () => {
  return <UsuariosModule />
}

export default UsuariosModuleWrapper
