// ========================================
// UTILIDADES - Funciones auxiliares para gestión de usuarios
// ========================================

import {
  CheckCircle,
  XCircle,
  Clock,
  Crown,
  GraduationCap,
  BookOpen,
  User
} from 'lucide-react'

// Función para obtener los colores del badge de estado del usuario
// Retorna clases CSS de Tailwind para diferentes estados de usuario
export const getStatusColor = (status) => {
  switch (status) {
    case 'active': return 'text-green-300 bg-green-500/20 border border-green-400/30'
    case 'inactive': return 'text-red-300 bg-red-500/20 border border-red-400/30'
    case 'pending': return 'text-yellow-300 bg-yellow-500/20 border border-yellow-400/30'
    default: return 'text-white/60 bg-white/10 border border-white/20'
  }
}

// Función para obtener el texto del estado en español
// Convierte el estado técnico a texto legible para el usuario
export const getStatusText = (status) => {
  switch (status) {
    case 'active': return 'Activo'
    case 'inactive': return 'Inactivo'
    case 'pending': return 'Pendiente'
    default: return 'Desconocido'
  }
}

// Función para obtener el icono correspondiente al estado del usuario
// Retorna el componente de icono apropiado para cada estado
export const getStatusIcon = (status) => {
  switch (status) {
    case 'active': return CheckCircle
    case 'inactive': return XCircle
    case 'pending': return Clock
    default: return Clock
  }
}

// Función para obtener el icono correspondiente al rol del usuario
// Retorna el componente de icono apropiado para cada rol
export const getRoleIcon = (role) => {
  switch (role) {
    case 'admin': return Crown
    case 'instructor': return GraduationCap
    case 'student': return BookOpen
    default: return User
  }
}

// Función para obtener los colores del badge de rol del usuario
// Retorna clases CSS de Tailwind para diferentes roles
export const getRoleColor = (role) => {
  switch (role) {
    case 'admin': return 'text-purple-300 bg-purple-500/20 border border-purple-400/30'
    case 'instructor': return 'text-blue-300 bg-blue-500/20 border border-blue-400/30'
    case 'student': return 'text-green-300 bg-green-500/20 border border-green-400/30'
    default: return 'text-white/60 bg-white/10 border border-white/20'
  }
}

// Función para obtener el texto del rol en español
// Convierte el rol técnico a texto legible para el usuario
export const getRoleText = (role) => {
  switch (role) {
    case 'admin': return 'Administrador'
    case 'instructor': return 'Instructor'
    case 'student': return 'Estudiante'
    default: return 'Usuario'
  }
}

// Función para filtrar usuarios según los criterios de búsqueda y filtros aplicados
// Combina búsqueda por texto, filtro por rol y filtro por estado
export const filtrarUsuarios = (usuarios, searchTerm, roleFilter, statusFilter) => {
  return usuarios.filter(user => {
    // Verifica si el término de búsqueda coincide con nombre o email
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase())
    // Verifica si el rol coincide con el filtro seleccionado
    const matchesRole = roleFilter === 'all' || user.role === roleFilter
    // Verifica si el estado coincide con el filtro seleccionado
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter
    // Retorna true si todos los filtros coinciden
    return matchesSearch && matchesRole && matchesStatus
  })
}

// Función para formatear fechas en formato español
export const formatearFecha = (fecha) => {
  return new Date(fecha).toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

// Función para obtener iniciales del nombre
export const obtenerIniciales = (nombre) => {
  return nombre.split(' ').map(n => n[0]).join('').toUpperCase()
}

