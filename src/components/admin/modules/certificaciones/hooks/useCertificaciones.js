// ========================================
// HOOK PERSONALIZADO - useCertificaciones
// ========================================

import { useMemo } from 'react'

/**
 * Hook personalizado para gestionar la lógica de certificaciones
 * @param {Array} certificaciones - Array de certificaciones
 * @returns {Object} - Objeto con estadísticas calculadas
 */
export const useCertificaciones = (certificaciones = []) => {
  const estadisticas = useMemo(() => {
    const total = certificaciones.length
    const activos = certificaciones.filter(c => c.estado === 'activo').length
    const borradores = certificaciones.filter(c => c.estado === 'borrador').length
    const vencidos = certificaciones.filter(c => c.estado === 'vencido').length
    const totalEstudiantes = certificaciones.reduce((sum, c) => sum + c.estudiantes, 0)
    const totalCompletados = certificaciones.reduce((sum, c) => sum + c.completados, 0)
    const totalIngresos = certificaciones.reduce((sum, c) => sum + c.ingresos, 0)
    const tasaCompletacion = totalEstudiantes > 0 
      ? (totalCompletados / totalEstudiantes * 100).toFixed(1) 
      : 0
    const promedioRating = certificaciones.length > 0 
      ? (certificaciones.reduce((sum, c) => sum + c.rating, 0) / certificaciones.length).toFixed(1)
      : 0

    return {
      totalCertificados: total,
      certificadosActivos: activos,
      certificadosBorradores: borradores,
      certificadosVencidos: vencidos,
      estudiantesCertificados: totalCompletados,
      totalEstudiantes: totalEstudiantes,
      ingresosGenerados: totalIngresos,
      tasaCompletacion: parseFloat(tasaCompletacion),
      promedioRating: parseFloat(promedioRating),
      certificadosPendientes: borradores
    }
  }, [certificaciones])

  return {
    estadisticas
  }
}

