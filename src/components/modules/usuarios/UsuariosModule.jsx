// ========================================
// MÓDULO PRINCIPAL - Gestión de Usuarios y Roles
// ========================================

import React, { useState } from 'react'
import FondoGradiente from './components/FondoGradiente'
import Encabezado from './components/Encabezado'
import BotonesAccion from './components/BotonesAccion'
import TabsNavegacion from './components/TabsNavegacion'
import ListaUsuarios from './components/ListaUsuarios'
import ModalAgregarUsuario from './components/modales/ModalAgregarUsuario'
import ModalEditarUsuario from './components/modales/ModalEditarUsuario'
import ModalVerUsuario from './components/modales/ModalVerUsuario'
import { usuariosMock } from './utils/datos'

const UsuariosModule = () => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  const [activeTab, setActiveTab] = useState('students')
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  
  // Estados para modales
  const [showModalAgregar, setShowModalAgregar] = useState(false)
  const [showModalEditar, setShowModalEditar] = useState(false)
  const [showModalVer, setShowModalVer] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)
  
  // Estado de usuarios (en producción vendría de una API)
  const [users, setUsers] = useState(usuariosMock)
  
  // ========================================
  // FUNCIONES HANDLERS
  // ========================================
  
  const handleAgregarUsuario = () => {
    setShowModalAgregar(true)
  }
  
  const handleGuardarNuevoUsuario = (nuevoUsuario) => {
    const id = Math.max(...Object.values(users).flat().map(u => u.id)) + 1
    const usuarioCompleto = {
      ...nuevoUsuario,
      id,
      joinDate: new Date().toISOString().split('T')[0],
      lastAccess: new Date().toISOString().split('T')[0],
      ...(nuevoUsuario.role === 'student' && { coursesEnrolled: 0, progress: 0 }),
      ...(nuevoUsuario.role === 'instructor' && { coursesCreated: 0, students: 0, rating: 0 })
    }
    
    setUsers(prev => ({
      ...prev,
      [nuevoUsuario.role === 'admin' ? 'admins' : nuevoUsuario.role === 'instructor' ? 'instructors' : 'students']: [
        ...prev[nuevoUsuario.role === 'admin' ? 'admins' : nuevoUsuario.role === 'instructor' ? 'instructors' : 'students'],
        usuarioCompleto
      ]
    }))
  }
  
  const handleEditarUsuario = (usuario) => {
    setSelectedUser(usuario)
    setShowModalEditar(true)
  }
  
  const handleGuardarEdicion = (usuarioEditado) => {
    setUsers(prev => {
      const tipoUsuario = usuarioEditado.role === 'admin' ? 'admins' : usuarioEditado.role === 'instructor' ? 'instructors' : 'students'
      return {
        ...prev,
        [tipoUsuario]: prev[tipoUsuario].map(u => 
          u.id === usuarioEditado.id ? usuarioEditado : u
        )
      }
    })
  }
  
  const handleVerDetalles = (usuario) => {
    setSelectedUser(usuario)
    setShowModalVer(true)
  }
  
  const handleEliminarUsuario = (usuario) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar a ${usuario.name}?`)) {
      const tipoUsuario = usuario.role === 'admin' ? 'admins' : usuario.role === 'instructor' ? 'instructors' : 'students'
      setUsers(prev => ({
        ...prev,
        [tipoUsuario]: prev[tipoUsuario].filter(u => u.id !== usuario.id)
      }))
    }
  }
  
  const handleExportarLista = () => {
    const usuariosActuales = users[activeTab] || []
    const datos = usuariosActuales.map(u => ({
      Nombre: u.name,
      Email: u.email,
      Teléfono: u.phone,
      Rol: u.role,
      Estado: u.status,
      'Fecha de Registro': u.joinDate
    }))
    
    const csv = [
      Object.keys(datos[0]).join(','),
      ...datos.map(row => Object.values(row).join(','))
    ].join('\n')
    
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `usuarios_${activeTab}_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
  }
  
  const handleImportarUsuarios = () => {
    alert('Funcionalidad de importación de usuarios. Aquí se abriría un diálogo para seleccionar archivo CSV/Excel.')
  }
  
  // ========================================
  // DATOS PARA COMPONENTES
  // ========================================
  
  const usuariosActuales = users[activeTab] || []
  const conteos = {
    students: users.students?.length || 0,
    instructors: users.instructors?.length || 0,
    admins: users.admins?.length || 0
  }
  
  // ========================================
  // RENDERIZADO
  // ========================================
  
  return (
    <FondoGradiente>
      <Encabezado />
      
      <BotonesAccion
        onAgregarUsuario={handleAgregarUsuario}
        onExportarLista={handleExportarLista}
        onImportarUsuarios={handleImportarUsuarios}
      />
      
      <TabsNavegacion
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        conteos={conteos}
      />
      
      <div className="min-h-96">
        <ListaUsuarios
          usuarios={usuariosActuales}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          roleFilter={roleFilter}
          setRoleFilter={setRoleFilter}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          onVerDetalles={handleVerDetalles}
          onEditar={handleEditarUsuario}
          onEliminar={handleEliminarUsuario}
        />
      </div>
      
      {/* Modales */}
      <ModalAgregarUsuario
        isOpen={showModalAgregar}
        onClose={() => setShowModalAgregar(false)}
        onGuardar={handleGuardarNuevoUsuario}
      />
      
      <ModalEditarUsuario
        isOpen={showModalEditar}
        onClose={() => {
          setShowModalEditar(false)
          setSelectedUser(null)
        }}
        usuario={selectedUser}
        onGuardar={handleGuardarEdicion}
      />
      
      <ModalVerUsuario
        isOpen={showModalVer}
        onClose={() => {
          setShowModalVer(false)
          setSelectedUser(null)
        }}
        usuario={selectedUser}
      />
    </FondoGradiente>
  )
}

export default UsuariosModule

