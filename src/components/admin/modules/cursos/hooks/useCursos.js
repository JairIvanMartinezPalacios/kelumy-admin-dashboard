// ========================================
// HOOK PERSONALIZADO - useCursos
// ========================================

import { useMemo } from 'react'
import { cursosEjemplo } from '../utils/datos'
import { getDurationHours } from '../utils/helpers'

/**
 * Hook personalizado para gestionar la lógica de cursos
 * @param {Array} cursos - Array de cursos (por defecto usa cursosEjemplo)
 * @returns {Object} - Objeto con estadísticas y datos calculados
 */
export const useCursos = (cursos = cursosEjemplo) => {
  const totalStudents = useMemo(
    () => cursos.reduce((sum, course) => sum + course.students, 0),
    [cursos]
  )

  const totalRevenue = useMemo(
    () => cursos.reduce((sum, course) => sum + course.revenue, 0),
    [cursos]
  )

  const averageRating = useMemo(
    () => (cursos.reduce((sum, course) => sum + course.rating, 0) / cursos.length).toFixed(1),
    [cursos]
  )

  const averageCompletion = useMemo(
    () => Math.round(cursos.reduce((sum, course) => sum + course.completionRate, 0) / cursos.length),
    [cursos]
  )

  const featuredCount = useMemo(
    () => cursos.filter(course => course.featured).length,
    [cursos]
  )

  const totalHours = useMemo(
    () => cursos.reduce((sum, course) => sum + getDurationHours(course.duration), 0),
    [cursos]
  )

  const instructorPerformance = useMemo(() => {
    const stats = {}
    cursos.forEach(course => {
      if (!stats[course.instructor]) {
        stats[course.instructor] = {
          instructor: course.instructor,
          students: 0,
          revenue: 0,
          ratingSum: 0,
          courses: 0
        }
      }
      stats[course.instructor].students += course.students
      stats[course.instructor].revenue += course.revenue
      stats[course.instructor].ratingSum += course.rating
      stats[course.instructor].courses += 1
    })
    return Object.values(stats)
      .map(item => ({
        ...item,
        avgRating: (item.ratingSum / item.courses).toFixed(1)
      }))
      .sort((a, b) => b.students - a.students)
  }, [cursos])

  const courseStatusStats = useMemo(() => {
    const mapStats = (list) => ({
      count: list.length,
      students: list.reduce((sum, course) => sum + course.students, 0),
      revenue: list.reduce((sum, course) => sum + course.revenue, 0)
    })

    const published = cursos.filter(course => course.status === 'published')
    const draft = cursos.filter(course => course.status === 'draft')
    const archived = cursos.filter(course => course.status === 'archived')

    return {
      total: cursos.length || 1,
      published: mapStats(published),
      draft: mapStats(draft),
      archived: mapStats(archived)
    }
  }, [cursos])

  const topCoursesByRevenue = useMemo(() => {
    return [...cursos]
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5)
  }, [cursos])

  const recentCourseActivities = useMemo(() => {
    return [...cursos]
      .sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated))
      .slice(0, 5)
      .map((course, index) => ({
        id: `${course.id}-${index}`,
        courseTitle: course.title,
        timestamp: new Date(course.lastUpdated).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' }),
        action: index % 2 === 0 ? 'Actualización de contenido' : 'Nuevo estudiante inscrito',
        type: index % 2 === 0 ? 'update' : 'enrollment',
        value: index % 2 === 0 ? `$${course.price}` : `+${Math.max(1, Math.floor(course.students * 0.03))} alumnos`
      }))
  }, [cursos])

  const conversionMetrics = useMemo(() => {
    const visits = 35000
    const leads = 12800
    const trials = 4800
    const purchases = totalStudents
    return { visits, leads, trials, purchases }
  }, [totalStudents])

  const conversionSteps = useMemo(() => {
    const { visits, leads, trials, purchases } = conversionMetrics
    const base = visits || 1
    return [
      { label: 'Visitas', value: visits, percentage: 100, color: 'from-purple-500 to-pink-500' },
      { label: 'Leads captados', value: leads, percentage: Math.round((leads / base) * 100), color: 'from-pink-500 to-orange-500' },
      { label: 'Pruebas activas', value: trials, percentage: Math.round((trials / base) * 100), color: 'from-orange-500 to-amber-500' },
      { label: 'Compras confirmadas', value: purchases, percentage: Math.round((purchases / base) * 100), color: 'from-emerald-500 to-green-500' }
    ]
  }, [conversionMetrics])

  const courseActivity = useMemo(() => [
    {
      id: 1,
      title: 'Precio actualizado',
      course: cursos[0]?.title || 'Nuevo curso MQ',
      time: 'Hace 2 horas',
      description: `Precio ajustado a $${cursos[0]?.price || 0}`,
      icon: 'DollarSign',
      color: 'text-green-400',
      bg: 'bg-green-500/15'
    },
    {
      id: 2,
      title: 'Nuevo módulo publicado',
      course: cursos[4]?.title || 'Programa avanzado',
      time: 'Hace 5 horas',
      description: 'Se agregó el módulo "Integrales aplicadas"',
      icon: 'Upload',
      color: 'text-purple-300',
      bg: 'bg-purple-500/15'
    },
    {
      id: 3,
      title: 'Reseñas destacadas',
      course: cursos[7]?.title || 'Curso destacado',
      time: 'Hace 1 día',
      description: '15 estudiantes calificaron con 5 ⭐',
      icon: 'Star',
      color: 'text-yellow-400',
      bg: 'bg-yellow-500/15'
    },
    {
      id: 4,
      title: 'Objetivo alcanzado',
      course: cursos[10]?.title || 'Programa estratégico',
      time: 'Hace 2 días',
      description: 'Se superó la meta de inscripciones del mes',
      icon: 'Target',
      color: 'text-cyan-300',
      bg: 'bg-cyan-500/15'
    }
  ], [cursos])

  return {
    totalStudents,
    totalRevenue,
    averageRating,
    averageCompletion,
    featuredCount,
    totalHours,
    instructorPerformance,
    courseStatusStats,
    topCoursesByRevenue,
    recentCourseActivities,
    conversionSteps,
    courseActivity
  }
}

