// ========================================
// HOOK PERSONALIZADO - useFinanzas
// ========================================

import { useMemo } from 'react'
import {
  calcularIngresosTotales,
  calcularGastosTotales,
  calcularBeneficioNeto,
  calcularMargen,
  generarEstadisticas,
  agruparPorPeriodo
} from '../utils/helpers'

/**
 * Hook personalizado para gestionar la lógica financiera
 * @param {Array} transacciones - Array de transacciones
 * @returns {Object} - Objeto con estadísticas y datos calculados
 */
export const useFinanzas = (transacciones = []) => {
  // Estadísticas principales
  const estadisticas = useMemo(() => {
    return generarEstadisticas(transacciones)
  }, [transacciones])

  // Ingresos totales
  const ingresosTotales = useMemo(() => {
    return calcularIngresosTotales(transacciones)
  }, [transacciones])

  // Gastos totales
  const gastosTotales = useMemo(() => {
    return calcularGastosTotales(transacciones)
  }, [transacciones])

  // Beneficio neto
  const beneficioNeto = useMemo(() => {
    return calcularBeneficioNeto(transacciones)
  }, [transacciones])

  // Margen de ganancia
  const margen = useMemo(() => {
    return calcularMargen(transacciones)
  }, [transacciones])

  // Transacciones por tipo
  const transaccionesPorTipo = useMemo(() => {
    return {
      ingresos: transacciones.filter(t => t.tipo === 'ingreso'),
      egresos: transacciones.filter(t => t.tipo === 'egreso'),
      transferencias: transacciones.filter(t => t.tipo === 'transferencia')
    }
  }, [transacciones])

  // Transacciones por estado
  const transaccionesPorEstado = useMemo(() => {
    return {
      completadas: transacciones.filter(t => t.estado === 'completada'),
      pendientes: transacciones.filter(t => t.estado === 'pendiente'),
      canceladas: transacciones.filter(t => t.estado === 'cancelada'),
      reembolsadas: transacciones.filter(t => t.estado === 'reembolsada'),
      enProceso: transacciones.filter(t => t.estado === 'en_proceso')
    }
  }, [transacciones])

  // Transacciones agrupadas por período
  const transaccionesPorPeriodo = useMemo(() => {
    return {
      porMes: agruparPorPeriodo(transacciones, 'mes'),
      porSemana: agruparPorPeriodo(transacciones, 'semana'),
      porDia: agruparPorPeriodo(transacciones, 'dia'),
      porAño: agruparPorPeriodo(transacciones, 'año')
    }
  }, [transacciones])

  // Ingresos por categoría
  const ingresosPorCategoria = useMemo(() => {
    return transacciones
      .filter(t => t.tipo === 'ingreso' && t.estado === 'completada')
      .reduce((acc, t) => {
        acc[t.categoria] = (acc[t.categoria] || 0) + t.monto
        return acc
      }, {})
  }, [transacciones])

  // Gastos por categoría
  const gastosPorCategoria = useMemo(() => {
    return transacciones
      .filter(t => t.tipo === 'egreso' && t.estado === 'completada')
      .reduce((acc, t) => {
        acc[t.categoria] = (acc[t.categoria] || 0) + Math.abs(t.monto)
        return acc
      }, {})
  }, [transacciones])

  // Transacciones recientes (últimas N)
  const transaccionesRecientes = useMemo((cantidad = 5) => {
    return [...transacciones]
      .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))
      .slice(0, cantidad)
  }, [transacciones])

  // Tendencias (comparación con período anterior simulado)
  const tendencias = useMemo(() => {
    const ingresosActuales = ingresosTotales
    const gastosActuales = gastosTotales
    const ingresosAnteriores = ingresosActuales * 0.92 // Simulación: 8% menos
    const gastosAnteriores = gastosActuales * 1.05 // Simulación: 5% más

    return {
      ingresos: {
        valor: ingresosActuales,
        anterior: ingresosAnteriores,
        cambio: ingresosAnteriores > 0 
          ? ((ingresosActuales - ingresosAnteriores) / ingresosAnteriores) * 100 
          : 0
      },
      gastos: {
        valor: gastosActuales,
        anterior: gastosAnteriores,
        cambio: gastosAnteriores > 0 
          ? ((gastosActuales - gastosAnteriores) / gastosAnteriores) * 100 
          : 0
      },
      beneficio: {
        valor: beneficioNeto,
        anterior: ingresosAnteriores - gastosAnteriores,
        cambio: (ingresosAnteriores - gastosAnteriores) > 0
          ? ((beneficioNeto - (ingresosAnteriores - gastosAnteriores)) / (ingresosAnteriores - gastosAnteriores)) * 100
          : 0
      }
    }
  }, [ingresosTotales, gastosTotales, beneficioNeto])

  // Métricas de rendimiento
  const metricasRendimiento = useMemo(() => {
    const totalTransacciones = transacciones.length
    const transaccionesCompletadas = transaccionesPorEstado.completadas.length
    const tasaCompletacion = totalTransacciones > 0 
      ? (transaccionesCompletadas / totalTransacciones) * 100 
      : 0

    const promedioIngreso = transaccionesPorTipo.ingresos.length > 0
      ? ingresosTotales / transaccionesPorTipo.ingresos.length
      : 0

    const promedioGasto = transaccionesPorTipo.egresos.length > 0
      ? gastosTotales / transaccionesPorTipo.egresos.length
      : 0

    return {
      tasaCompletacion: tasaCompletacion.toFixed(2),
      promedioIngreso,
      promedioGasto,
      totalTransacciones,
      transaccionesCompletadas
    }
  }, [transacciones, transaccionesPorEstado, transaccionesPorTipo, ingresosTotales, gastosTotales])

  return {
    estadisticas,
    ingresosTotales,
    gastosTotales,
    beneficioNeto,
    margen,
    transaccionesPorTipo,
    transaccionesPorEstado,
    transaccionesPorPeriodo,
    ingresosPorCategoria,
    gastosPorCategoria,
    transaccionesRecientes,
    tendencias,
    metricasRendimiento
  }
}

