// ========================================
// UTILIDADES - Funciones auxiliares del Módulo de Productos
// ========================================

import { ESTADOS_PRODUCTO, TIPOS_PRODUCTO } from './constants'

// Formatear precio
export const formatearPrecio = (precio) => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN'
  }).format(precio)
}

// Obtener color del estado
export const obtenerColorEstado = (estado) => {
  const colores = {
    [ESTADOS_PRODUCTO.ACTIVO]: 'text-green-300 bg-green-500/20 border-green-400/30',
    [ESTADOS_PRODUCTO.INACTIVO]: 'text-gray-300 bg-gray-500/20 border-gray-400/30',
    [ESTADOS_PRODUCTO.AGOTADO]: 'text-red-300 bg-red-500/20 border-red-400/30',
    [ESTADOS_PRODUCTO.PRÓXIMAMENTE]: 'text-yellow-300 bg-yellow-500/20 border-yellow-400/30'
  }
  return colores[estado] || colores[ESTADOS_PRODUCTO.INACTIVO]
}

// Obtener texto del estado
export const obtenerTextoEstado = (estado) => {
  const textos = {
    [ESTADOS_PRODUCTO.ACTIVO]: 'Activo',
    [ESTADOS_PRODUCTO.INACTIVO]: 'Inactivo',
    [ESTADOS_PRODUCTO.AGOTADO]: 'Agotado',
    [ESTADOS_PRODUCTO.PRÓXIMAMENTE]: 'Próximamente'
  }
  return textos[estado] || 'Desconocido'
}

// Validar producto
export const validarProducto = (producto) => {
  const errores = []
  
  if (!producto.nombre || producto.nombre.trim() === '') {
    errores.push('El nombre es requerido')
  }
  
  if (!producto.precio || producto.precio <= 0) {
    errores.push('El precio debe ser mayor a 0')
  }
  
  if (producto.stock !== undefined && producto.stock < 0) {
    errores.push('El stock no puede ser negativo')
  }
  
  return errores
}

// Calcular descuento porcentual
export const calcularDescuentoPorcentual = (precioOriginal, precioDescuento) => {
  if (!precioOriginal || precioOriginal <= 0) return 0
  return Math.round(((precioOriginal - precioDescuento) / precioOriginal) * 100)
}

// Filtrar productos
export const filtrarProductos = (productos, filtros) => {
  return productos.filter(producto => {
    // Filtro por búsqueda
    if (filtros.busqueda) {
      const busqueda = filtros.busqueda.toLowerCase()
      const coincideNombre = producto.nombre?.toLowerCase().includes(busqueda)
      const coincideDescripcion = producto.descripcion?.toLowerCase().includes(busqueda)
      if (!coincideNombre && !coincideDescripcion) return false
    }
    
    // Filtro por estado
    if (filtros.estado && filtros.estado !== 'todos') {
      if (producto.estado !== filtros.estado) return false
    }
    
    // Filtro por tipo
    if (filtros.tipo && filtros.tipo !== 'todos') {
      if (producto.tipo !== filtros.tipo) return false
    }
    
    // Filtro por categoría
    if (filtros.categoria && filtros.categoria !== 'todos') {
      if (producto.categoriaId !== filtros.categoria) return false
    }
    
    return true
  })
}

