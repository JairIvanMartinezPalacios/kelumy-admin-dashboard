// ========================================
// CONSTANTES - Módulo de Soporte
// ========================================

import {
  MessageCircle,
  MessageSquare,
  HelpCircle,
  BookOpen,
  Users,
  FileText,
  BarChart3,
  Settings
} from 'lucide-react'

// Tabs de navegación del módulo de soporte
export const TABS_SOPORTE = [
  { id: 'tickets', label: 'Tickets', icon: MessageCircle },
  { id: 'chat', label: 'Chat en Vivo', icon: MessageSquare },
  { id: 'faq', label: 'FAQ', icon: HelpCircle },
  { id: 'base-conocimiento', label: 'Base de Conocimiento', icon: BookOpen },
  { id: 'agentes', label: 'Agentes', icon: Users },
  { id: 'plantillas', label: 'Plantillas', icon: FileText },
  { id: 'estadisticas', label: 'Estadísticas', icon: BarChart3 },
  { id: 'configuracion', label: 'Configuración', icon: Settings }
]



