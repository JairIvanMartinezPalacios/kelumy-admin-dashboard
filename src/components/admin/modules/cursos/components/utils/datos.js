// ========================================
// DATOS - Datos mock para CourseAnalytics
// ========================================

/**
 * Datos de ejemplo para las analíticas del curso
 * En producción, estos datos vendrían de una API
 */
export const getMockAnalyticsData = () => ({
  overview: {
    totalStudents: 1250,
    activeStudents: 890,
    completionRate: 78.5,
    averageRating: 4.8
  },
  enrollment: {
    daily: [
      { date: '2024-01-01', count: 12 },
      { date: '2024-01-02', count: 18 },
      { date: '2024-01-03', count: 15 },
      { date: '2024-01-04', count: 22 },
      { date: '2024-01-05', count: 28 },
      { date: '2024-01-06', count: 35 },
      { date: '2024-01-07', count: 42 }
    ]
  },
  engagement: {
    averageTimeSpent: '2h 45m',
    completionRate: 78.5,
    dropOffPoints: [
      { lesson: 'Lección 3', dropOffRate: 15.2 },
      { lesson: 'Lección 7', dropOffRate: 22.8 },
      { lesson: 'Lección 12', dropOffRate: 18.5 }
    ],
    mostWatchedLessons: [
      { 
        title: 'Introducción a React', 
        views: 1200, 
        completion: 95,
        avgWatchTime: '8:45',
        retentionRate: 92,
        lastViewed: '2024-01-15',
        duration: '12:30',
        studentsCompleted: 1140,
        rating: 4.8
      },
      { 
        title: 'Componentes Funcionales', 
        views: 1100, 
        completion: 88,
        avgWatchTime: '15:20',
        retentionRate: 85,
        lastViewed: '2024-01-14',
        duration: '18:00',
        studentsCompleted: 968,
        rating: 4.7
      },
      { 
        title: 'Hooks en React', 
        views: 1050, 
        completion: 82,
        avgWatchTime: '12:15',
        retentionRate: 78,
        lastViewed: '2024-01-13',
        duration: '15:45',
        studentsCompleted: 861,
        rating: 4.6
      }
    ]
  },
  students: {
    demographics: {
      ageGroups: [
        { range: '18-25', count: 320, percentage: 25.6 },
        { range: '26-35', count: 450, percentage: 36.0 },
        { range: '36-45', count: 280, percentage: 22.4 },
        { range: '46+', count: 200, percentage: 16.0 }
      ],
      countries: [
        { country: 'México', count: 450, percentage: 36.0 },
        { country: 'España', count: 280, percentage: 22.4 },
        { country: 'Argentina', count: 200, percentage: 16.0 },
        { country: 'Colombia', count: 150, percentage: 12.0 },
        { country: 'Otros', count: 170, percentage: 13.6 }
      ]
    },
    progress: [
      { name: 'Juan Pérez', progress: 100, lastAccess: '2024-01-15' },
      { name: 'María García', progress: 85, lastAccess: '2024-01-14' },
      { name: 'Carlos López', progress: 72, lastAccess: '2024-01-13' },
      { name: 'Ana Martínez', progress: 60, lastAccess: '2024-01-12' },
      { name: 'Luis Rodríguez', progress: 45, lastAccess: '2024-01-11' }
    ]
  }
})

