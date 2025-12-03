// ========================================
// DATOS - Módulo de Certificaciones
// ========================================

// Datos de ejemplo para certificaciones
export const certificacionesEjemplo = [
  {
    id: 1,
    nombre: 'Certificado en Ciencias Básicas',
    descripcion: 'Certificación completa en matemáticas, física y química con enfoque práctico',
    categoria: 'Ciencias',
    duracion: '6 meses',
    precio: 299,
    estudiantes: 1247,
    completados: 892,
    rating: 4.8,
    estado: 'activo',
    fechaCreacion: '2024-01-15',
    fechaVencimiento: '2025-01-15',
    requisitos: ['Completar 80% del curso', 'Aprobar examen final con 70%', 'Entregar proyecto práctico'],
    habilidades: ['Matemáticas', 'Física', 'Química', 'Análisis'],
    plantilla: 'basica',
    qrCode: 'CERT-001-ABC123',
    blockchainHash: '0x1234...5678',
    validaciones: 1247,
    ingresos: 373053
  },
  {
    id: 2,
    nombre: 'Certificado en Programación Web',
    descripcion: 'Desarrollo de aplicaciones web modernas con tecnologías actuales',
    categoria: 'Tecnología',
    duracion: '4 meses',
    precio: 399,
    estudiantes: 2156,
    completados: 1834,
    rating: 4.9,
    estado: 'activo',
    fechaCreacion: '2024-02-01',
    fechaVencimiento: '2025-02-01',
    requisitos: ['Proyecto final funcional', 'Portafolio de trabajos', 'Code review aprobado'],
    habilidades: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js'],
    plantilla: 'premium',
    qrCode: 'CERT-002-XYZ789',
    blockchainHash: '0x9876...5432',
    validaciones: 2156,
    ingresos: 731766
  },
  {
    id: 3,
    nombre: 'Certificado en Robótica Educativa',
    descripcion: 'Fundamentos de robótica para educadores y formadores',
    categoria: 'Educación',
    duracion: '3 meses',
    precio: 199,
    estudiantes: 567,
    completados: 423,
    rating: 4.7,
    estado: 'borrador',
    fechaCreacion: '2024-03-10',
    fechaVencimiento: '2025-03-10',
    requisitos: ['Proyecto robótico funcional', 'Documentación completa', 'Presentación final'],
    habilidades: ['Robótica', 'Programación', 'Educación', 'STEM'],
    plantilla: 'corporativa',
    qrCode: 'CERT-003-DEF456',
    blockchainHash: null,
    validaciones: 0,
    ingresos: 0
  },
  {
    id: 4,
    nombre: 'Certificado en Inteligencia Artificial',
    descripcion: 'Machine Learning y Deep Learning aplicado',
    categoria: 'Tecnología',
    duracion: '8 meses',
    precio: 599,
    estudiantes: 892,
    completados: 654,
    rating: 4.9,
    estado: 'activo',
    fechaCreacion: '2024-01-20',
    fechaVencimiento: '2025-01-20',
    requisitos: ['Modelo entrenado', 'Dataset propio', 'Paper técnico'],
    habilidades: ['Python', 'TensorFlow', 'PyTorch', 'ML', 'DL'],
    plantilla: 'premium',
    qrCode: 'CERT-004-GHI789',
    blockchainHash: '0xABCD...EF01',
    validaciones: 892,
    ingresos: 392108
  },
  {
    id: 5,
    nombre: 'Certificado en Diseño Gráfico',
    descripcion: 'Diseño profesional con herramientas modernas',
    categoria: 'Arte',
    duracion: '5 meses',
    precio: 349,
    estudiantes: 1234,
    completados: 987,
    rating: 4.6,
    estado: 'activo',
    fechaCreacion: '2024-02-15',
    fechaVencimiento: '2025-02-15',
    requisitos: ['Portafolio de 10 trabajos', 'Proyecto final', 'Branding completo'],
    habilidades: ['Photoshop', 'Illustrator', 'Figma', 'Branding'],
    plantilla: 'basica',
    qrCode: 'CERT-005-JKL012',
    blockchainHash: '0x2345...6789',
    validaciones: 1234,
    ingresos: 344463
  },
  {
    id: 6,
    nombre: 'Certificado en Marketing Digital',
    descripcion: 'Estrategias de marketing digital y redes sociales',
    categoria: 'Negocios',
    duracion: '4 meses',
    precio: 279,
    estudiantes: 1567,
    completados: 1234,
    rating: 4.8,
    estado: 'activo',
    fechaCreacion: '2024-01-10',
    fechaVencimiento: '2025-01-10',
    requisitos: ['Campaña real ejecutada', 'Análisis de resultados', 'Reporte final'],
    habilidades: ['SEO', 'SEM', 'Social Media', 'Analytics'],
    plantilla: 'corporativa',
    qrCode: 'CERT-006-MNO345',
    blockchainHash: '0x3456...7890',
    validaciones: 1567,
    ingresos: 344193
  }
]

// Historial de validaciones de ejemplo
export const historialValidacionesEjemplo = [
  {
    id: 1,
    qrCode: 'CERT-001-ABC123',
    certificado: 'Certificado en Ciencias Básicas',
    estudiante: 'Juan Pérez',
    fecha: '2024-01-20T10:30:00',
    resultado: 'valid',
    metodo: 'QR',
    ip: '192.168.1.100',
    ubicacion: 'Ciudad de México, MX',
    blockchainVerified: true
  },
  {
    id: 2,
    qrCode: 'CERT-002-XYZ789',
    certificado: 'Certificado en Programación Web',
    estudiante: 'María García',
    fecha: '2024-01-19T14:15:00',
    resultado: 'valid',
    metodo: 'API',
    ip: '192.168.1.101',
    ubicacion: 'Guadalajara, MX',
    blockchainVerified: true
  },
  {
    id: 3,
    qrCode: 'CERT-003-DEF456',
    certificado: 'Certificado en Robótica Educativa',
    estudiante: 'Carlos López',
    fecha: '2024-01-18T09:20:00',
    resultado: 'invalid',
    metodo: 'QR',
    ip: '192.168.1.102',
    ubicacion: 'Monterrey, MX',
    blockchainVerified: false,
    motivo: 'Certificado revocado'
  }
]

// Estadísticas de validación de ejemplo
export const estadisticasValidacionEjemplo = {
  totalValidaciones: 1247,
  validas: 1156,
  invalidas: 45,
  pendientes: 46,
  validacionesHoy: 23,
  validacionesSemana: 156,
  validacionesMes: 567
}

