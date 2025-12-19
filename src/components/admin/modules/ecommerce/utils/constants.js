// ========================================
// CONSTANTES - Módulo de E-commerce
// ========================================

import {
  BarChart3,
  ShoppingCart,
  CreditCard,
  FileText,
  Ticket,
  Package,
  Repeat,
  Users,
  TrendingUp,
  Bell,
  FileBarChart
} from 'lucide-react'

// Configuración de secciones del módulo de e-commerce
// Los componentes se importan dinámicamente en EcommerceModule para evitar imports circulares
export const SECCIONES_ECOMMERCE = [
  {
    id: 'sales',
    label: 'Panel de Ventas',
    icon: BarChart3,
    priority: 'CORE',
    componentName: 'SalesPanel'
  },
  {
    id: 'orders',
    label: 'Pedidos y Transacciones',
    icon: ShoppingCart,
    priority: 'CORE',
    componentName: 'OrdersTransactions'
  },
  {
    id: 'customers',
    label: 'Gestión de Clientes',
    icon: Users,
    priority: 'CORE',
    componentName: 'CustomersManagement'
  },
  {
    id: 'conversion',
    label: 'Análisis de Conversión',
    icon: TrendingUp,
    priority: 'CORE',
    componentName: 'ConversionAnalytics'
  },
  {
    id: 'payments',
    label: 'Métodos de Pago',
    icon: CreditCard,
    priority: 'CORE',
    componentName: 'PaymentMethods'
  },
  {
    id: 'billing',
    label: 'Facturación (México)',
    icon: FileText,
    priority: 'CORE',
    componentName: 'BillingMexico'
  },
  {
    id: 'coupons',
    label: 'Cupones y Promociones',
    icon: Ticket,
    priority: 'SECOND',
    componentName: 'CouponsPromotions'
  },
  {
    id: 'bundles',
    label: 'Bundles y Paquetes',
    icon: Package,
    priority: 'SECOND',
    componentName: 'BundlesPackages'
  },
  {
    id: 'subscriptions',
    label: 'Suscripciones y Membresías',
    icon: Repeat,
    priority: 'CORE',
    componentName: 'SubscriptionsMemberships'
  },
  {
    id: 'notifications',
    label: 'Notificaciones y Alertas',
    icon: Bell,
    priority: 'CORE',
    componentName: 'NotificationsAlerts'
  },
  {
    id: 'reports',
    label: 'Reportes Avanzados',
    icon: FileBarChart,
    priority: 'SECOND',
    componentName: 'AdvancedReports'
  }
]

// Prioridades de secciones
export const PRIORIDADES = {
  CORE: 'CORE',
  SECOND: 'SECOND'
}

