// ========================================
// CONSTANTES - Módulo de Cursos
// ========================================

import { 
  BarChart3, 
  Target, 
  BookOpen, 
  Edit, 
  Folder, 
  DollarSign, 
  TrendingUp 
} from 'lucide-react'

// Configuración de tabs
export const TABS_CURSOS = [
  { id: 'overview', label: 'Resumen', icon: BarChart3 },
  { id: 'categories', label: 'Por Categorías', icon: Target },
  { id: 'all-courses', label: 'Todos los Cursos', icon: BookOpen },
  { id: 'editor', label: 'Editor', icon: Edit },
  { id: 'materiales-centralizados', label: 'Materiales', icon: Folder },
  { id: 'pricing', label: 'Precios', icon: DollarSign },
  { id: 'analytics', label: 'Analíticas', icon: TrendingUp }
]

