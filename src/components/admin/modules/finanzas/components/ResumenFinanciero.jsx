// ========================================
// COMPONENTE - Resumen Financiero
// ========================================

import React, { useMemo } from 'react'
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  BarChart3,
  CheckCircle,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  PieChart,
  Calendar,
  Target
} from 'lucide-react'
import {
  transaccionesEjemplo,
  datosGraficos,
  calcularIngresosTotales,
  calcularGastosTotales,
  calcularBeneficioNeto,
  calcularMargen,
  formatearMoneda,
  generarEstadisticas
} from '../utils'

const ResumenFinanciero = () => {
  // Calcular métricas principales
  const estadisticas = useMemo(() => {
    return generarEstadisticas(transaccionesEjemplo)
  }, [])

  // Obtener transacciones recientes (últimas 5)
  const transaccionesRecientes = useMemo(() => {
    return [...transaccionesEjemplo]
      .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))
      .slice(0, 5)
  }, [])

  // Calcular tendencias (comparación con período anterior simulado)
  const tendencias = useMemo(() => {
    const ingresosActuales = estadisticas.ingresos
    const gastosActuales = estadisticas.gastos
    const ingresosAnteriores = ingresosActuales * 0.92 // Simulación: 8% menos
    const gastosAnteriores = gastosActuales * 1.05 // Simulación: 5% más

    return {
      ingresos: {
        valor: ingresosActuales,
        anterior: ingresosAnteriores,
        cambio: ((ingresosActuales - ingresosAnteriores) / ingresosAnteriores) * 100
      },
      gastos: {
        valor: gastosActuales,
        anterior: gastosAnteriores,
        cambio: ((gastosActuales - gastosAnteriores) / gastosAnteriores) * 100
      }
    }
  }, [estadisticas])

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Tarjetas de Métricas Principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Ingresos Totales */}
        <div className="bg-white/10 backdrop-blur-xl rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 relative overflow-hidden group animate-slideInUp animate-cardHover" style={{ animationDelay: '0.1s' }}>
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex-1 min-w-0">
              <p className="text-xs text-white/70 mb-1 drop-shadow-sm">Ingresos Totales</p>
              <p className="text-xl sm:text-2xl font-semibold text-white truncate drop-shadow-lg">
                {formatearMoneda(estadisticas.ingresos)}
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 p-3 rounded-xl border border-green-500/30 shadow-lg flex-shrink-0 ml-2">
              <DollarSign size={24} className="text-green-400" />
            </div>
          </div>
          <div className="flex items-center text-xs sm:text-sm">
            {tendencias.ingresos.cambio >= 0 ? (
              <>
                <ArrowUpRight size={14} className="text-green-400 mr-1" />
                <span className="text-green-400 font-medium">
                  {Math.abs(tendencias.ingresos.cambio).toFixed(1)}%
                </span>
              </>
            ) : (
              <>
                <ArrowDownRight size={14} className="text-red-400 mr-1" />
                <span className="text-red-400 font-medium">
                  {Math.abs(tendencias.ingresos.cambio).toFixed(1)}%
                </span>
              </>
            )}
            <span className="text-white/60 ml-1 drop-shadow-sm">vs período anterior</span>
          </div>
        </div>

        {/* Gastos */}
        <div className="bg-white/10 backdrop-blur-xl rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 relative overflow-hidden group animate-slideInUp animate-cardHover" style={{ animationDelay: '0.2s' }}>
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-rose-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex-1 min-w-0">
              <p className="text-xs text-white/70 mb-1 drop-shadow-sm">Gastos</p>
              <p className="text-xl sm:text-2xl font-semibold text-white truncate drop-shadow-lg">
                {formatearMoneda(estadisticas.gastos)}
              </p>
            </div>
            <div className="bg-gradient-to-br from-red-500/20 to-rose-500/20 p-3 rounded-xl border border-red-500/30 shadow-lg flex-shrink-0 ml-2">
              <TrendingUp size={24} className="text-red-400" />
            </div>
          </div>
          <div className="flex items-center text-xs sm:text-sm">
            {tendencias.gastos.cambio >= 0 ? (
              <>
                <ArrowUpRight size={14} className="text-red-400 mr-1" />
                <span className="text-red-400 font-medium">
                  {Math.abs(tendencias.gastos.cambio).toFixed(1)}%
                </span>
              </>
            ) : (
              <>
                <ArrowDownRight size={14} className="text-green-400 mr-1" />
                <span className="text-green-400 font-medium">
                  {Math.abs(tendencias.gastos.cambio).toFixed(1)}%
                </span>
              </>
            )}
            <span className="text-white/60 ml-1 drop-shadow-sm">vs período anterior</span>
          </div>
        </div>

        {/* Beneficio Neto */}
        <div className="bg-white/10 backdrop-blur-xl rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 relative overflow-hidden group animate-slideInUp animate-cardHover" style={{ animationDelay: '0.3s' }}>
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex-1 min-w-0">
              <p className="text-xs text-white/70 mb-1 drop-shadow-sm">Beneficio Neto</p>
              <p className={`text-xl sm:text-2xl font-semibold truncate drop-shadow-lg ${
                estadisticas.beneficio >= 0 ? 'text-white' : 'text-red-400'
              }`}>
                {formatearMoneda(estadisticas.beneficio)}
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-3 rounded-xl border border-blue-500/30 shadow-lg flex-shrink-0 ml-2">
              <BarChart3 size={24} className="text-blue-400" />
            </div>
          </div>
          <div className="flex items-center text-xs sm:text-sm text-white/60">
            <Activity size={14} className="mr-1" />
            <span className="drop-shadow-sm">Ingresos - Gastos</span>
          </div>
        </div>

        {/* Margen */}
        <div className="bg-white/10 backdrop-blur-xl rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 relative overflow-hidden group animate-slideInUp animate-cardHover" style={{ animationDelay: '0.4s' }}>
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex-1 min-w-0">
              <p className="text-xs text-white/70 mb-1 drop-shadow-sm">Margen</p>
              <p className="text-xl sm:text-2xl font-semibold text-white truncate drop-shadow-lg">
                {parseFloat(estadisticas.margen).toFixed(1)}%
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-3 rounded-xl border border-purple-500/30 shadow-lg flex-shrink-0 ml-2">
              <CheckCircle size={24} className="text-purple-400" />
            </div>
          </div>
          <div className="flex items-center text-xs sm:text-sm text-white/60">
            <Target size={14} className="mr-1" />
            <span className="drop-shadow-sm">Margen de ganancia</span>
          </div>
        </div>
      </div>

      {/* Gráficos y Análisis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de Ingresos vs Gastos */}
        <div className="bg-white/10 backdrop-blur-xl rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 animate-slideInUp animate-cardHover" style={{ animationDelay: '0.5s' }}>
          <h3 className="text-lg font-semibold text-white mb-4 drop-shadow-lg">Ingresos vs Gastos</h3>
          <div className="space-y-4">
            {datosGraficos.ingresosMensuales.map((mes, index) => {
              const porcentajeIngresos = (mes.ingresos / 150000) * 100
              const porcentajeGastos = (mes.gastos / 150000) * 100
              
              return (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-white drop-shadow-sm">{mes.mes}</span>
                    <div className="flex gap-4">
                      <span className="text-green-400 font-medium">{formatearMoneda(mes.ingresos)}</span>
                      <span className="text-red-400 font-medium">{formatearMoneda(mes.gastos)}</span>
                    </div>
                  </div>
                  <div className="relative h-8 bg-white/10 rounded-full overflow-hidden border border-white/20">
                    <div
                      className="absolute left-0 top-0 h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-l-full transition-all duration-500"
                      style={{ width: `${porcentajeIngresos}%` }}
                    />
                    <div
                      className="absolute right-0 top-0 h-full bg-gradient-to-r from-red-500 to-rose-500 rounded-r-full transition-all duration-500"
                      style={{ width: `${porcentajeGastos}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
          <div className="flex justify-center mt-4 gap-6">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-400 rounded-full mr-2 shadow-lg"></div>
              <span className="text-sm text-white/80 drop-shadow-sm">Ingresos</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-400 rounded-full mr-2 shadow-lg"></div>
              <span className="text-sm text-white/80 drop-shadow-sm">Gastos</span>
            </div>
          </div>
        </div>

        {/* Distribución de Ingresos por Categoría */}
        <div className="bg-white/10 backdrop-blur-xl rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 animate-slideInUp animate-cardHover" style={{ animationDelay: '0.6s' }}>
          <h3 className="text-lg font-semibold text-white mb-4 drop-shadow-lg">Ingresos por Categoría</h3>
          <div className="space-y-4">
            {datosGraficos.ingresosPorCategoria.map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-white drop-shadow-sm">{item.categoria}</span>
                  <span className="text-white/90 font-medium">{formatearMoneda(item.monto)}</span>
                </div>
                <div className="relative h-3 bg-white/10 rounded-full overflow-hidden border border-white/20">
                  <div
                    className="absolute left-0 top-0 h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
                    style={{ width: `${item.porcentaje}%` }}
                  />
                </div>
                <div className="text-xs text-white/70 drop-shadow-sm">{item.porcentaje}% del total</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Distribución de Gastos y Transacciones Recientes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Distribución de Gastos */}
        <div className="bg-white/10 backdrop-blur-xl rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 animate-slideInUp animate-cardHover" style={{ animationDelay: '0.7s' }}>
          <h3 className="text-lg font-semibold text-white mb-4 drop-shadow-lg">Gastos por Categoría</h3>
          <div className="space-y-4">
            {datosGraficos.gastosPorCategoria.map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-white drop-shadow-sm">{item.categoria}</span>
                  <span className="text-white/90 font-medium">{formatearMoneda(item.monto)}</span>
                </div>
                <div className="relative h-3 bg-white/10 rounded-full overflow-hidden border border-white/20">
                  <div
                    className="absolute left-0 top-0 h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full transition-all duration-500"
                    style={{ width: `${item.porcentaje}%` }}
                  />
                </div>
                <div className="text-xs text-white/70 drop-shadow-sm">{item.porcentaje}% del total</div>
              </div>
            ))}
          </div>
        </div>

        {/* Transacciones Recientes */}
        <div className="bg-white/10 backdrop-blur-xl rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 animate-slideInUp animate-cardHover" style={{ animationDelay: '0.8s' }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white drop-shadow-lg">Transacciones Recientes</h3>
            <Calendar size={18} className="text-white/60" />
          </div>
          <div className="space-y-3">
            {transaccionesRecientes.map((transaccion) => (
              <div
                key={transaccion.id}
                className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors border border-white/10"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full shadow-lg ${
                      transaccion.tipo === 'ingreso' ? 'bg-green-400' : 
                      transaccion.tipo === 'egreso' ? 'bg-red-400' : 'bg-blue-400'
                    }`} />
                    <p className="text-sm font-medium text-white truncate drop-shadow-sm">
                      {transaccion.descripcion}
                    </p>
                  </div>
                  <p className="text-xs text-white/60 mt-1 drop-shadow-sm">
                    {new Date(transaccion.fecha).toLocaleDateString('es-MX', {
                      day: '2-digit',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
                <div className="text-right flex-shrink-0 ml-2">
                  <p className={`text-sm font-semibold drop-shadow-sm ${
                    transaccion.tipo === 'ingreso' ? 'text-green-400' : 
                    transaccion.tipo === 'egreso' ? 'text-red-400' : 'text-blue-400'
                  }`}>
                    {transaccion.tipo === 'ingreso' ? '+' : '-'}
                    {formatearMoneda(Math.abs(transaccion.monto))}
                  </p>
                  <p className={`text-xs mt-1 px-2 py-0.5 rounded-full inline-block border ${
                    transaccion.estado === 'completada' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                    transaccion.estado === 'pendiente' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                    'bg-white/10 text-white/70 border-white/20'
                  }`}>
                    {transaccion.estado}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* KPIs Adicionales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/10 backdrop-blur-xl rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 animate-slideInUp animate-cardHover" style={{ animationDelay: '0.9s' }}>
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <p className="text-xs text-white/70 mb-1 drop-shadow-sm">Total Transacciones</p>
              <p className="text-xl sm:text-2xl font-semibold text-white truncate drop-shadow-lg">
                {estadisticas.totalTransacciones}
              </p>
            </div>
            <Activity size={24} className="text-white/40 flex-shrink-0 ml-2" />
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-xl rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 animate-slideInUp animate-cardHover" style={{ animationDelay: '1s' }}>
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <p className="text-xs text-white/70 mb-1 drop-shadow-sm">Transacciones Completadas</p>
              <p className="text-xl sm:text-2xl font-semibold text-white truncate drop-shadow-lg">
                {estadisticas.porEstado.completada || 0}
              </p>
            </div>
            <CheckCircle size={24} className="text-green-400 flex-shrink-0 ml-2" />
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-xl rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 animate-slideInUp animate-cardHover" style={{ animationDelay: '1.1s' }}>
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <p className="text-xs text-white/70 mb-1 drop-shadow-sm">Transacciones Pendientes</p>
              <p className="text-xl sm:text-2xl font-semibold text-white truncate drop-shadow-lg">
                {estadisticas.porEstado.pendiente || 0}
              </p>
            </div>
            <Calendar size={24} className="text-yellow-400 flex-shrink-0 ml-2" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResumenFinanciero

