// ========================================
// CONSTANTES - Módulo de Marketing
// ========================================

import { TrendingUp, Mail, BarChart3, Users, FileText, Send, BarChart, UserCog, FlaskConical, Share2, Calendar, Image, BarChart2, Link, Eye } from 'lucide-react'

// ========================================
// ESTADOS DE CAMPANA
// ========================================
export const ESTADOS_CAMPANA = {
  BORRADOR: 'borrador',
  PROGRAMADA: 'programada',
  ACTIVA: 'activa',
  PAUSADA: 'pausada',
  FINALIZADA: 'finalizada',
  CANCELADA: 'cancelada'
}

// ========================================
// TIPOS DE CAMPANA
// ========================================
export const TIPOS_CAMPANA = {
  EMAIL: 'email',
  REDES_SOCIALES: 'redes_sociales',
  GOOGLE_ADS: 'google_ads',
  DISPLAY: 'display',
  CONTENIDO: 'contenido',
  EVENTO: 'evento'
}

// ========================================
// CANALES DE MARKETING
// ========================================
export const CANALES_MARKETING = {
  EMAIL: 'email',
  FACEBOOK: 'facebook',
  INSTAGRAM: 'instagram',
  TWITTER: 'twitter',
  LINKEDIN: 'linkedin',
  GOOGLE_ADS: 'google_ads',
  DISPLAY: 'display',
  ORGANICO: 'organico',
  REFERIDOS: 'referidos'
}

// ========================================
// ESTADOS DE EMAIL
// ========================================
export const ESTADOS_EMAIL = {
  BORRADOR: 'borrador',
  PROGRAMADO: 'programado',
  ENVIADO: 'enviado',
  PAUSADO: 'pausado',
  CANCELADO: 'cancelado'
}

// ========================================
// TIPOS DE PLANTILLA DE EMAIL
// ========================================
export const TIPOS_PLANTILLA = {
  BIENVENIDA: 'bienvenida',
  NEWSLETTER: 'newsletter',
  PROMOCION: 'promocion',
  RECORDATORIO: 'recordatorio',
  CONFIRMACION: 'confirmacion',
  REACTIVACION: 'reactivacion',
  PERSONALIZADA: 'personalizada'
}

// ========================================
// ETAPAS DEL EMBUDO DE CONVERSIÓN
// ========================================
export const ETAPAS_EMBUDO = {
  VISITANTE: 'visitante',
  LEAD: 'lead',
  PROSPECTO: 'prospecto',
  CLIENTE: 'cliente',
  CLIENTE_RECURRENTE: 'cliente_recurrente'
}

// ========================================
// ESTADOS DE LEAD
// ========================================
export const ESTADOS_LEAD = {
  NUEVO: 'nuevo',
  CONTACTADO: 'contactado',
  CALIFICADO: 'calificado',
  PROSPECTO: 'prospecto',
  NEGOCIACION: 'negociacion',
  CONVERTIDO: 'convertido',
  PERDIDO: 'perdido'
}

// ========================================
// TEMPERATURAS DE LEAD
// ========================================
export const TEMPERATURAS_LEAD = {
  FRIO: 'frio',
  TIBIO: 'tibio',
  CALIENTE: 'caliente'
}

// ========================================
// FUENTES DE CAPTURA DE LEAD
// ========================================
export const FUENTES_LEAD = {
  FORMULARIO_WEB: 'formulario_web',
  LANDING_PAGE: 'landing_page',
  REDES_SOCIALES: 'redes_sociales',
  EMAIL: 'email',
  REFERIDO: 'referido',
  EVENTO: 'evento',
  OTRO: 'otro'
}

// ========================================
// TIPOS DE INTERACCIÓN
// ========================================
export const TIPOS_INTERACCION = {
  EMAIL: 'email',
  LLAMADA: 'llamada',
  REUNION: 'reunion',
  MENSAJE: 'mensaje',
  VISITA: 'visita',
  OTRO: 'otro'
}

// ========================================
// CATEGORÍAS DE SEGMENTACIÓN
// ========================================
export const CATEGORIAS_SEGMENTACION = {
  COMPORTAMIENTO: 'comportamiento',
  DEMOGRAFIA: 'demografia',
  INTERESES: 'intereses',
  EMBUDO: 'embudo',
  ESTUDIANTES_ACTIVOS: 'estudiantes_activos',
  ESTUDIANTES_INACTIVOS: 'estudiantes_inactivos',
  COMPRADORES: 'compradores',
  NO_COMPRADORES: 'no_compradores',
  POR_CURSO: 'por_curso',
  POR_INTERES: 'por_interes'
}

// ========================================
// TIPOS DE SEGMENTACIÓN
// ========================================
export const TIPOS_SEGMENTACION = {
  COMPORTAMIENTO: 'comportamiento',
  DEMOGRAFIA: 'demografia',
  INTERESES: 'intereses',
  EMBUDO: 'embudo',
  PERSONALIZADO: 'personalizado'
}

// ========================================
// FORMATOS DE EXPORTACIÓN
// ========================================
export const FORMATOS_EXPORTACION = {
  PDF: 'pdf',
  EXCEL: 'excel',
  CSV: 'csv',
  JSON: 'json'
}

// ========================================
// PERÍODOS DE ANÁLISIS
// ========================================
export const PERIODOS_ANALISIS = {
  HOY: 'hoy',
  AYER: 'ayer',
  ULTIMOS_7_DIAS: 'ultimos_7_dias',
  ULTIMOS_30_DIAS: 'ultimos_30_dias',
  ULTIMOS_90_DIAS: 'ultimos_90_dias',
  MES_ACTUAL: 'mes_actual',
  MES_ANTERIOR: 'mes_anterior',
  AÑO_ACTUAL: 'año_actual',
  PERSONALIZADO: 'personalizado'
}

// ========================================
// ESTADOS DE PRUEBA A/B
// ========================================
export const ESTADOS_PRUEBA_AB = {
  BORRADOR: 'borrador',
  PROGRAMADA: 'programada',
  EN_CURSO: 'en_curso',
  COMPLETADA: 'completada',
  CANCELADA: 'cancelada'
}

// ========================================
// TIPOS DE PRUEBA A/B
// ========================================
export const TIPOS_PRUEBA_AB = {
  SUJETO: 'sujeto',
  CONTENIDO: 'contenido',
  HORARIO: 'horario',
  CTA: 'cta',
  DISENO: 'diseno'
}

// ========================================
// MÉTRICAS DE PRUEBA A/B
// ========================================
export const METRICAS_PRUEBA_AB = {
  TASA_APERTURA: 'tasa_apertura',
  TASA_CLICS: 'tasa_clics',
  TASA_CONVERSION: 'tasa_conversion',
  INGRESOS: 'ingresos',
  TIEMPO_LECTURA: 'tiempo_lectura'
}

// ========================================
// TAMAÑOS DE MUESTRA PARA PRUEBAS A/B
// ========================================
export const TAMANOS_MUESTRA = {
  PEQUENO: { valor: 10, nombre: '10%' },
  MEDIANO: { valor: 20, nombre: '20%' },
  GRANDE: { valor: 30, nombre: '30%' },
  MUY_GRANDE: { valor: 50, nombre: '50%' }
}

// ========================================
// PLATAFORMAS DE REDES SOCIALES
// ========================================
export const PLATAFORMAS_REDES = {
  FACEBOOK: 'facebook',
  INSTAGRAM: 'instagram',
  TWITTER: 'twitter',
  LINKEDIN: 'linkedin',
  TIKTOK: 'tiktok',
  YOUTUBE: 'youtube'
}

// ========================================
// ESTADOS DE POST EN REDES SOCIALES
// ========================================
export const ESTADOS_POST = {
  BORRADOR: 'borrador',
  PROGRAMADO: 'programado',
  PUBLICADO: 'publicado',
  PAUSADO: 'pausado',
  CANCELADO: 'cancelado'
}

// ========================================
// TIPOS DE CONTENIDO PARA REDES SOCIALES
// ========================================
export const TIPOS_CONTENIDO_REDES = {
  IMAGEN: 'imagen',
  VIDEO: 'video',
  TEXTO: 'texto',
  CAROUSEL: 'carousel',
  STORY: 'story',
  REEL: 'reel'
}

// ========================================
// MÉTRICAS DE REDES SOCIALES
// ========================================
export const METRICAS_REDES = {
  ALCANCE: 'alcance',
  IMPRESIONES: 'impresiones',
  ENGAGEMENT: 'engagement',
  LIKES: 'likes',
  COMENTARIOS: 'comentarios',
  COMPARTIDOS: 'compartidos',
  CLICS: 'clics',
  SEGUIDORES: 'seguidores'
}

// ========================================
// TIPOS DE AUTOMATIZACIÓN
// ========================================
export const TIPOS_AUTOMATIZACION = {
  BIENVENIDA: 'bienvenida',
  SEGUIMIENTO_CURSO: 'seguimiento_curso',
  CARRITO_ABANDONADO: 'carrito_abandonado',
  REACTIVACION: 'reactivacion',
  UPSELLING: 'upselling',
  CROSS_SELLING: 'cross_selling',
  NURTURING: 'nurturing'
}

// ========================================
// TABS DEL MÓDULO DE MARKETING
// ========================================
export const TABS_MARKETING = [
  { id: 'campaigns', label: 'Campañas', icon: TrendingUp },
  { id: 'emails', label: 'Emails', icon: Mail },
  { id: 'analytics', label: 'Analíticas', icon: BarChart3 },
  { id: 'leads', label: 'Leads (CRM)', icon: Users },
  { id: 'redes_sociales', label: 'Redes Sociales', icon: Share2 }
]

// ========================================
// TABS DEL MÓDULO DE EMAILS
// ========================================
export const TABS_EMAILS = [
  { id: 'plantillas', label: 'Plantillas', icon: FileText },
  { id: 'envios', label: 'Envíos', icon: Send },
  { id: 'metricas', label: 'Métricas', icon: BarChart },
  { id: 'segmentacion', label: 'Segmentación', icon: UserCog },
  { id: 'pruebas_ab', label: 'Pruebas A/B', icon: FlaskConical }
]
