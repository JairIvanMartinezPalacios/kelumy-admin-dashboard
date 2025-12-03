// ========================================
// COMPONENTE LISTA USUARIOS - Lista de usuarios con filtros
// ========================================

import React from 'react'
import BarraBusqueda from './BarraBusqueda'
import CardUsuario from './CardUsuario'
import { filtrarUsuarios } from '../utils/helpers'

const ListaUsuarios = ({ 
  usuarios, 
  searchTerm, 
  setSearchTerm, 
  roleFilter, 
  setRoleFilter, 
  statusFilter, 
  setStatusFilter,
  onVerDetalles,
  onEditar,
  onEliminar
}) => {
  const usuariosFiltrados = filtrarUsuarios(usuarios, searchTerm, roleFilter, statusFilter)

  return (
    <div className="space-y-4">
      {/* Barra de búsqueda y filtros */}
      <BarraBusqueda
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        roleFilter={roleFilter}
        setRoleFilter={setRoleFilter}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
      />
      
      {/* Lista de usuarios */}
      {usuariosFiltrados.length > 0 ? (
        <div className="grid gap-4">
          {usuariosFiltrados.map((usuario) => (
            <CardUsuario
              key={usuario.id}
              usuario={usuario}
              onVerDetalles={onVerDetalles}
              onEditar={onEditar}
              onEliminar={onEliminar}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-white/60 text-lg">No se encontraron usuarios</p>
          <p className="text-white/40 text-sm mt-2">Intenta ajustar los filtros de búsqueda</p>
        </div>
      )}
    </div>
  )
}

export default ListaUsuarios

