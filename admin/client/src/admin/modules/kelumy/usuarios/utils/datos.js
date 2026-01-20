// ========================================
// DATOS MOCK - Datos de ejemplo para desarrollo
// ========================================

// Datos de ejemplo de usuarios del sistema
// En producción, estos datos vendrían de una API o base de datos
export const usuariosMock = {
  students: [
    {
      id: 1,
      name: 'Juan Pérez',
      email: 'juan.perez@email.com',
      phone: '+52 55 1234 5678',
      role: 'student',
      status: 'active',
      joinDate: '2024-01-15',
      coursesEnrolled: 3,
      progress: 75,
      lastAccess: '2024-01-20'
    },
    {
      id: 2,
      name: 'María García',
      email: 'maria.garcia@email.com',
      phone: '+52 55 2345 6789',
      role: 'student',
      status: 'active',
      joinDate: '2024-01-10',
      coursesEnrolled: 5,
      progress: 90,
      lastAccess: '2024-01-19'
    },
    {
      id: 3,
      name: 'Carlos López',
      email: 'carlos.lopez@email.com',
      phone: '+52 55 3456 7890',
      role: 'student',
      status: 'inactive',
      joinDate: '2023-12-20',
      coursesEnrolled: 2,
      progress: 45,
      lastAccess: '2024-01-05'
    }
  ],
  instructors: [
    {
      id: 4,
      name: 'Ana Martínez',
      email: 'ana.martinez@email.com',
      phone: '+52 55 4567 8901',
      role: 'instructor',
      status: 'active',
      joinDate: '2023-11-15',
      coursesCreated: 8,
      students: 450,
      rating: 4.9,
      lastAccess: '2024-01-20'
    },
    {
      id: 5,
      name: 'Luis Rodríguez',
      email: 'luis.rodriguez@email.com',
      phone: '+52 55 5678 9012',
      role: 'instructor',
      status: 'active',
      joinDate: '2023-10-20',
      coursesCreated: 12,
      students: 680,
      rating: 4.8,
      lastAccess: '2024-01-19'
    }
  ],
  admins: [
    {
      id: 6,
      name: 'Admin Principal',
      email: 'admin@kelumy.com',
      phone: '+52 55 6789 0123',
      role: 'admin',
      status: 'active',
      joinDate: '2023-01-01',
      permissions: 'full',
      lastAccess: '2024-01-20'
    }
  ]
}

