// ========================================
// CONSTANTES - Módulo de Productos
// ========================================

// Estados de productos
export const ESTADOS_PRODUCTO = {
  ACTIVO: 'activo',
  INACTIVO: 'inactivo',
  AGOTADO: 'agotado',
  PRÓXIMAMENTE: 'proximamente'
}

// Tipos de productos
export const TIPOS_PRODUCTO = {
  DIGITAL: 'digital',
  FISICO: 'fisico',
  SERVICIO: 'servicio',
  CURSO: 'curso'
}

// Configuración de tabs
export const TABS_PRODUCTOS = [
  { id: 'productos', label: 'Productos', icon: 'Package' },
  { id: 'categorias', label: 'Categorías', icon: 'Folder' },
  { id: 'inventario', label: 'Inventario', icon: 'Package2' },
  { id: 'precios', label: 'Precios y Descuentos', icon: 'Tag' },
  { id: 'analiticas', label: 'Analíticas', icon: 'BarChart3' }
]

// Mensajes de validación
export const MENSAJES_VALIDACION = {
  NOMBRE_REQUERIDO: 'El nombre del producto es requerido',
  PRECIO_INVALIDO: 'El precio debe ser un número válido',
  STOCK_INVALIDO: 'El stock debe ser un número entero positivo'
}

