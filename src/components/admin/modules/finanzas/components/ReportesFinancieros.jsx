// ========================================
// COMPONENTE - Reportes Financieros
// ========================================

import React, { useState, useMemo } from 'react'
import {
  FileText,
  TrendingUp,
  BarChart3,
  Target,
  PieChart,
  Download,
  Calendar,
  Filter,
  X,
  CheckCircle
} from 'lucide-react'
import {
  transaccionesEjemplo,
  datosGraficos,
  TIPOS_REPORTES,
  FORMATOS_EXPORTACION,
  calcularIngresosTotales,
  calcularGastosTotales,
  calcularBeneficioNeto,
  calcularMargen,
  formatearMoneda,
  formatearFecha,
  agruparPorPeriodo,
  generarEstadisticas
} from '../utils'

const ReportesFinancieros = () => {
  const [tipoReporte, setTipoReporte] = useState('estado_resultados')
  const [periodo, setPeriodo] = useState('mes')
  const [fechaInicio, setFechaInicio] = useState('')
  const [fechaFin, setFechaFin] = useState('')
  const [formatoExportacion, setFormatoExportacion] = useState('pdf')

  // Filtrar transacciones por período
  const transaccionesFiltradas = useMemo(() => {
    let resultado = [...transaccionesEjemplo]
    
    if (fechaInicio) {
      resultado = resultado.filter(t => new Date(t.fecha) >= new Date(fechaInicio))
    }
    if (fechaFin) {
      const fechaFinObj = new Date(fechaFin)
      fechaFinObj.setHours(23, 59, 59, 999)
      resultado = resultado.filter(t => new Date(t.fecha) <= fechaFinObj)
    }
    
    return resultado
  }, [fechaInicio, fechaFin])

  // Generar estadísticas del período
  const estadisticas = useMemo(() => {
    return generarEstadisticas(transaccionesFiltradas)
  }, [transaccionesFiltradas])

  // Agrupar transacciones por período
  const transaccionesAgrupadas = useMemo(() => {
    return agruparPorPeriodo(transaccionesFiltradas, periodo)
  }, [transaccionesFiltradas, periodo])

  // Generar reporte de Estado de Resultados
  const generarEstadoResultados = () => {
    const ingresos = calcularIngresosTotales(transaccionesFiltradas)
    const gastos = calcularGastosTotales(transaccionesFiltradas)
    const beneficio = calcularBeneficioNeto(transaccionesFiltradas)
    const margen = calcularMargen(transaccionesFiltradas)

    // Desglose de ingresos
    const ingresosPorCategoria = transaccionesFiltradas
      .filter(t => t.tipo === 'ingreso' && t.estado === 'completada')
      .reduce((acc, t) => {
        acc[t.categoria] = (acc[t.categoria] || 0) + t.monto
        return acc
      }, {})

    // Desglose de gastos
    const gastosPorCategoria = transaccionesFiltradas
      .filter(t => t.tipo === 'egreso' && t.estado === 'completada')
      .reduce((acc, t) => {
        acc[t.categoria] = (acc[t.categoria] || 0) + Math.abs(t.monto)
        return acc
      }, {})

    return {
      ingresos,
      ingresosPorCategoria,
      gastos,
      gastosPorCategoria,
      beneficio,
      margen: margen.toFixed(2)
    }
  }

  // Generar reporte de Flujo de Efectivo
  const generarFlujoEfectivo = () => {
    const flujoOperativo = calcularIngresosTotales(transaccionesFiltradas) - calcularGastosTotales(transaccionesFiltradas)
    
    const flujoPorPeriodo = Object.keys(transaccionesAgrupadas).map(clave => {
      const transaccionesPeriodo = transaccionesAgrupadas[clave]
      const ingresosPeriodo = calcularIngresosTotales(transaccionesPeriodo)
      const gastosPeriodo = calcularGastosTotales(transaccionesPeriodo)
      
      return {
        periodo: clave,
        ingresos: ingresosPeriodo,
        gastos: gastosPeriodo,
        flujoNeto: ingresosPeriodo - gastosPeriodo
      }
    })

    return {
      flujoOperativo,
      flujoPorPeriodo
    }
  }

  // Generar Balance General (simplificado)
  const generarBalanceGeneral = () => {
    const activos = calcularIngresosTotales(transaccionesFiltradas)
    const pasivos = calcularGastosTotales(transaccionesFiltradas)
    const patrimonio = activos - pasivos

    return {
      activos,
      pasivos,
      patrimonio
    }
  }

  // Generar Proyecciones
  const generarProyecciones = () => {
    const ultimosMeses = datosGraficos.ingresosMensuales.slice(-6)
    const promedioIngresos = ultimosMeses.reduce((sum, mes) => sum + mes.ingresos, 0) / ultimosMeses.length
    const promedioGastos = ultimosMeses.reduce((sum, mes) => sum + mes.gastos, 0) / ultimosMeses.length
    const tasaCrecimiento = 0.05 // 5% de crecimiento estimado

    const proyecciones = []
    for (let i = 1; i <= 6; i++) {
      const ingresosProyectados = promedioIngresos * Math.pow(1 + tasaCrecimiento, i)
      const gastosProyectados = promedioGastos * Math.pow(1 + tasaCrecimiento * 0.8, i) // Gastos crecen más lento
      proyecciones.push({
        mes: `Mes ${i}`,
        ingresos: ingresosProyectados,
        gastos: gastosProyectados,
        beneficio: ingresosProyectados - gastosProyectados
      })
    }

    return {
      proyecciones,
      tasaCrecimiento: (tasaCrecimiento * 100).toFixed(1)
    }
  }

  // Generar Análisis de Rentabilidad
  const generarAnalisisRentabilidad = () => {
    const ingresos = calcularIngresosTotales(transaccionesFiltradas)
    const gastos = calcularGastosTotales(transaccionesFiltradas)
    const beneficio = calcularBeneficioNeto(transaccionesFiltradas)
    const margen = calcularMargen(transaccionesFiltradas)

    // ROI (simplificado)
    const roi = gastos > 0 ? ((beneficio / gastos) * 100).toFixed(2) : 'N/A'

    // Rentabilidad por categoría de ingreso
    const rentabilidadPorCategoria = transaccionesFiltradas
      .filter(t => t.tipo === 'ingreso' && t.estado === 'completada')
      .reduce((acc, t) => {
        if (!acc[t.categoria]) {
          acc[t.categoria] = { ingresos: 0, cantidad: 0 }
        }
        acc[t.categoria].ingresos += t.monto
        acc[t.categoria].cantidad += 1
        return acc
      }, {})

    return {
      ingresos,
      gastos,
      beneficio,
      margen: margen.toFixed(2),
      roi,
      rentabilidadPorCategoria
    }
  }

  // Exportar reporte
  const exportarReporte = () => {
    // Aquí iría la lógica de exportación real
    alert(`Exportando reporte en formato ${formatoExportacion.toUpperCase()}...`)
  }

  // Renderizar contenido del reporte según el tipo seleccionado
  const renderContenidoReporte = () => {
    switch (tipoReporte) {
      case 'estado_resultados':
        const estadoResultados = generarEstadoResultados()
        return (
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6 shadow-2xl animate-slideInUp animate-cardHover" style={{ animationDelay: '0.1s' }}>
              <h3 className="text-lg font-semibold text-white mb-4 drop-shadow-lg">Estado de Resultados</h3>
              <div className="space-y-4">
                <div className="border-b border-white/20 pb-4">
                  <h4 className="font-medium text-white/90 mb-3 drop-shadow-sm">Ingresos</h4>
                  <div className="space-y-2 ml-4">
                    {Object.entries(estadoResultados.ingresosPorCategoria).map(([categoria, monto]) => (
                      <div key={categoria} className="flex justify-between">
                        <span className="text-white/70 capitalize drop-shadow-sm">{categoria.replace('_', ' ')}</span>
                        <span className="font-medium text-green-400 drop-shadow-sm">{formatearMoneda(monto)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between mt-3 pt-3 border-t border-white/20 font-semibold">
                    <span className="text-white drop-shadow-sm">Total Ingresos</span>
                    <span className="text-green-400 drop-shadow-sm">{formatearMoneda(estadoResultados.ingresos)}</span>
                  </div>
                </div>

                <div className="border-b border-white/20 pb-4">
                  <h4 className="font-medium text-white/90 mb-3 drop-shadow-sm">Gastos</h4>
                  <div className="space-y-2 ml-4">
                    {Object.entries(estadoResultados.gastosPorCategoria).map(([categoria, monto]) => (
                      <div key={categoria} className="flex justify-between">
                        <span className="text-white/70 capitalize drop-shadow-sm">{categoria.replace('_', ' ')}</span>
                        <span className="font-medium text-red-400 drop-shadow-sm">{formatearMoneda(monto)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between mt-3 pt-3 border-t border-white/20 font-semibold">
                    <span className="text-white drop-shadow-sm">Total Gastos</span>
                    <span className="text-red-400 drop-shadow-sm">{formatearMoneda(estadoResultados.gastos)}</span>
                  </div>
                </div>

                <div className="pt-4">
                  <div className="flex justify-between text-lg font-semibold">
                    <span className="text-white drop-shadow-sm">Beneficio Neto</span>
                    <span className={estadoResultados.beneficio >= 0 ? 'text-green-400' : 'text-red-400'} drop-shadow-sm>
                      {formatearMoneda(estadoResultados.beneficio)}
                    </span>
                  </div>
                  <div className="flex justify-between mt-2 text-sm text-white/70">
                    <span className="drop-shadow-sm">Margen de Ganancia</span>
                    <span className="drop-shadow-sm">{estadoResultados.margen}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'flujo_efectivo':
        const flujoEfectivo = generarFlujoEfectivo()
        return (
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6 shadow-2xl animate-slideInUp animate-cardHover" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-lg font-semibold text-white mb-4 drop-shadow-lg">Flujo de Efectivo</h3>
              <div className="space-y-4">
                <div className="bg-blue-500/20 border border-blue-500/30 p-4 rounded-lg backdrop-blur-sm">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-white/90 drop-shadow-sm">Flujo Operativo Neto</span>
                    <span className={`text-xl font-semibold drop-shadow-sm ${flujoEfectivo.flujoOperativo >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {formatearMoneda(flujoEfectivo.flujoOperativo)}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-medium text-white/90 drop-shadow-sm">Flujo por Período</h4>
                  {flujoEfectivo.flujoPorPeriodo.map((item, index) => (
                    <div key={index} className="border border-white/20 bg-white/5 rounded-lg p-4 backdrop-blur-sm">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-white drop-shadow-sm">{item.periodo}</span>
                        <span className={`font-semibold drop-shadow-sm ${item.flujoNeto >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {formatearMoneda(item.flujoNeto)}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-white/70 drop-shadow-sm">Ingresos: </span>
                          <span className="text-green-400 font-medium drop-shadow-sm">{formatearMoneda(item.ingresos)}</span>
                        </div>
                        <div>
                          <span className="text-white/70 drop-shadow-sm">Gastos: </span>
                          <span className="text-red-400 font-medium drop-shadow-sm">{formatearMoneda(item.gastos)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      case 'balance_general':
        const balance = generarBalanceGeneral()
        return (
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6 shadow-2xl animate-slideInUp animate-cardHover" style={{ animationDelay: '0.3s' }}>
              <h3 className="text-lg font-semibold text-white mb-4 drop-shadow-lg">Balance General</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium text-white/90 border-b border-white/20 pb-2 drop-shadow-sm">Activos</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-white/70 drop-shadow-sm">Efectivo y Equivalentes</span>
                      <span className="font-medium text-white drop-shadow-sm">{formatearMoneda(balance.activos)}</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-white/20 font-semibold">
                    <div className="flex justify-between">
                      <span className="text-white drop-shadow-sm">Total Activos</span>
                      <span className="text-white drop-shadow-sm">{formatearMoneda(balance.activos)}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium text-white/90 border-b border-white/20 pb-2 drop-shadow-sm">Pasivos y Patrimonio</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-white/70 drop-shadow-sm">Pasivos</span>
                      <span className="font-medium text-red-400 drop-shadow-sm">{formatearMoneda(balance.pasivos)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/70 drop-shadow-sm">Patrimonio</span>
                      <span className="font-medium text-green-400 drop-shadow-sm">{formatearMoneda(balance.patrimonio)}</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-white/20 font-semibold">
                    <div className="flex justify-between">
                      <span className="text-white drop-shadow-sm">Total Pasivos y Patrimonio</span>
                      <span className="text-white drop-shadow-sm">{formatearMoneda(balance.pasivos + balance.patrimonio)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'proyecciones':
        const proyecciones = generarProyecciones()
        return (
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6 shadow-2xl animate-slideInUp animate-cardHover" style={{ animationDelay: '0.4s' }}>
              <h3 className="text-lg font-semibold text-white mb-4 drop-shadow-lg">Proyecciones Financieras</h3>
              <div className="mb-4 p-3 bg-blue-500/20 border border-blue-500/30 rounded-lg backdrop-blur-sm">
                <p className="text-sm text-white/90 drop-shadow-sm">
                  Tasa de crecimiento estimada: <span className="font-semibold">{proyecciones.tasaCrecimiento}%</span>
                </p>
              </div>
              <div className="space-y-3">
                {proyecciones.proyecciones.map((proyeccion, index) => (
                  <div key={index} className="border border-white/20 bg-white/5 rounded-lg p-4 backdrop-blur-sm">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-white drop-shadow-sm">{proyeccion.mes}</span>
                      <span className={`font-semibold drop-shadow-sm ${proyeccion.beneficio >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        Beneficio: {formatearMoneda(proyeccion.beneficio)}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-white/70 drop-shadow-sm">Ingresos Proyectados: </span>
                        <span className="text-green-400 font-medium drop-shadow-sm">{formatearMoneda(proyeccion.ingresos)}</span>
                      </div>
                      <div>
                        <span className="text-white/70 drop-shadow-sm">Gastos Proyectados: </span>
                        <span className="text-red-400 font-medium drop-shadow-sm">{formatearMoneda(proyeccion.gastos)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case 'rentabilidad':
        const rentabilidad = generarAnalisisRentabilidad()
        return (
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6 shadow-2xl animate-slideInUp animate-cardHover" style={{ animationDelay: '0.5s' }}>
              <h3 className="text-lg font-semibold text-white mb-4 drop-shadow-lg">Análisis de Rentabilidad</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-green-500/20 border border-green-500/30 p-4 rounded-lg backdrop-blur-sm">
                  <p className="text-sm text-white/70 mb-1 drop-shadow-sm">Ingresos Totales</p>
                  <p className="text-xl font-semibold text-green-400 drop-shadow-sm">{formatearMoneda(rentabilidad.ingresos)}</p>
                </div>
                <div className="bg-red-500/20 border border-red-500/30 p-4 rounded-lg backdrop-blur-sm">
                  <p className="text-sm text-white/70 mb-1 drop-shadow-sm">Gastos Totales</p>
                  <p className="text-xl font-semibold text-red-400 drop-shadow-sm">{formatearMoneda(rentabilidad.gastos)}</p>
                </div>
                <div className="bg-blue-500/20 border border-blue-500/30 p-4 rounded-lg backdrop-blur-sm">
                  <p className="text-sm text-white/70 mb-1 drop-shadow-sm">Beneficio Neto</p>
                  <p className={`text-xl font-semibold drop-shadow-sm ${rentabilidad.beneficio >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {formatearMoneda(rentabilidad.beneficio)}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 border border-white/20 bg-white/5 rounded-lg backdrop-blur-sm">
                    <p className="text-sm text-white/70 mb-1 drop-shadow-sm">Margen de Ganancia</p>
                    <p className="text-2xl font-semibold text-white drop-shadow-sm">{rentabilidad.margen}%</p>
                  </div>
                  <div className="p-4 border border-white/20 bg-white/5 rounded-lg backdrop-blur-sm">
                    <p className="text-sm text-white/70 mb-1 drop-shadow-sm">ROI (Retorno de Inversión)</p>
                    <p className="text-2xl font-semibold text-white drop-shadow-sm">{rentabilidad.roi}%</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/20">
                  <h4 className="font-medium text-white/90 mb-3 drop-shadow-sm">Rentabilidad por Categoría</h4>
                  <div className="space-y-2">
                    {Object.entries(rentabilidad.rentabilidadPorCategoria).map(([categoria, datos]) => {
                      const promedio = datos.ingresos / datos.cantidad
                      return (
                        <div key={categoria} className="flex justify-between items-center p-3 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
                          <div>
                            <p className="font-medium text-white capitalize drop-shadow-sm">{categoria.replace('_', ' ')}</p>
                            <p className="text-xs text-white/60 drop-shadow-sm">{datos.cantidad} transacciones</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-green-400 drop-shadow-sm">{formatearMoneda(datos.ingresos)}</p>
                            <p className="text-xs text-white/60 drop-shadow-sm">Promedio: {formatearMoneda(promedio)}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return <div className="text-center text-white/60 py-12 drop-shadow-sm">Selecciona un tipo de reporte</div>
    }
  }

  return (
    <div className="space-y-6">
      {/* Selector de tipo de reporte y filtros */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6 shadow-2xl animate-fadeIn">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Tipo de Reporte</label>
            <select
              value={tipoReporte}
              onChange={(e) => setTipoReporte(e.target.value)}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
            >
              {TIPOS_REPORTES.map(tipo => (
                <option key={tipo.id} value={tipo.id} className="bg-[#1e081d]">{tipo.nombre}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Fecha Inicio</label>
            <input
              type="date"
              value={fechaInicio}
              onChange={(e) => setFechaInicio(e.target.value)}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Fecha Fin</label>
            <input
              type="date"
              value={fechaFin}
              onChange={(e) => setFechaFin(e.target.value)}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Formato Exportación</label>
            <select
              value={formatoExportacion}
              onChange={(e) => setFormatoExportacion(e.target.value)}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
            >
              {FORMATOS_EXPORTACION.map(formato => (
                <option key={formato.id} value={formato.id} className="bg-[#1e081d]">{formato.nombre}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <button
            onClick={exportarReporte}
            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 flex items-center gap-2 shadow-lg shadow-purple-500/30 transition-all"
          >
            <Download size={18} />
            Exportar Reporte
          </button>
        </div>
      </div>

      {/* Contenido del reporte */}
      {renderContenidoReporte()}
    </div>
  )
}

export default ReportesFinancieros

