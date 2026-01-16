// ========================================
// COMPONENTE - Gestión de Transacciones
// ========================================

import React, { useState, useMemo, useEffect } from 'react'
import {
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Trash2,
  Download,
  Calendar,
  DollarSign,
  ChevronDown,
  ChevronUp,
  X,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  ArrowLeftRight,
  MoreVertical
} from 'lucide-react'
import {
  transaccionesEjemplo,
  categoriasTransacciones,
  metodosPago,
  FILTROS_TIPO,
  FILTROS_ESTADO,
  CAMPOS_ORDENAMIENTO,
  formatearMoneda,
  formatearFecha,
  getEstadoColor,
  getEstadoTexto,
  getTipoColor,
  filtrarTransacciones,
  ordenarTransacciones
} from '../utils'

const GestionTransacciones = () => {
  // Estados principales
  const [transacciones, setTransacciones] = useState(transaccionesEjemplo)
  const [busqueda, setBusqueda] = useState('')
  const [filtros, setFiltros] = useState({
    tipo: 'todos',
    estado: 'todos',
    categoria: 'todas',
    metodoPago: 'todos',
    fechaDesde: '',
    fechaHasta: ''
  })
  const [ordenamiento, setOrdenamiento] = useState({
    campo: 'fecha',
    direccion: 'desc'
  })
  const [mostrarFiltros, setMostrarFiltros] = useState(false)
  const [transaccionSeleccionada, setTransaccionSeleccionada] = useState(null)
  const [mostrarModalDetalle, setMostrarModalDetalle] = useState(false)
  const [mostrarModalEditar, setMostrarModalEditar] = useState(false)
  const [mostrarModalCrear, setMostrarModalCrear] = useState(false)
  const [mostrarModalEliminar, setMostrarModalEliminar] = useState(false)
  const [transaccionAEliminar, setTransaccionAEliminar] = useState(null)
  const [mensajeExito, setMensajeExito] = useState('')
  const [mensajeError, setMensajeError] = useState('')
  const [paginaActual, setPaginaActual] = useState(1)
  const itemsPorPagina = 10

  // Formulario de nueva transacción
  const [nuevaTransaccion, setNuevaTransaccion] = useState({
    tipo: 'ingreso',
    categoria: '',
    descripcion: '',
    monto: '',
    moneda: 'MXN',
    estado: 'pendiente',
    metodoPago: '',
    fecha: new Date().toISOString().slice(0, 16),
    cliente: '',
    referencia: '',
    notas: ''
  })
  
  // Estado para controlar si se usa fecha actual o personalizada
  const [usarFechaActual, setUsarFechaActual] = useState(true)

  // Filtrar y ordenar transacciones
  const transaccionesFiltradas = useMemo(() => {
    let resultado = filtrarTransacciones(transacciones, {
      ...filtros,
      busqueda
    })
    resultado = ordenarTransacciones(resultado, ordenamiento.campo, ordenamiento.direccion)
    return resultado
  }, [transacciones, filtros, busqueda, ordenamiento])

  // Paginación
  const totalPaginas = Math.ceil(transaccionesFiltradas.length / itemsPorPagina)
  const transaccionesPaginadas = useMemo(() => {
    const inicio = (paginaActual - 1) * itemsPorPagina
    return transaccionesFiltradas.slice(inicio, inicio + itemsPorPagina)
  }, [transaccionesFiltradas, paginaActual])

  // Obtener todas las categorías disponibles
  const todasLasCategorias = useMemo(() => {
    return [
      ...categoriasTransacciones.ingresos,
      ...categoriasTransacciones.egresos,
      ...categoriasTransacciones.transferencias
    ]
  }, [])

  // Manejar cambio de filtros
  const handleFiltroChange = (campo, valor) => {
    setFiltros(prev => ({ ...prev, [campo]: valor }))
    setPaginaActual(1)
  }

  // Manejar ordenamiento
  const handleOrdenar = (campo) => {
    setOrdenamiento(prev => ({
      campo,
      direccion: prev.campo === campo && prev.direccion === 'asc' ? 'desc' : 'asc'
    }))
  }

  // Abrir modal de detalle
  const abrirDetalle = (transaccion) => {
    setTransaccionSeleccionada(transaccion)
    setMostrarModalDetalle(true)
  }

  // Estado para formulario de edición
  const [transaccionEditando, setTransaccionEditando] = useState(null)

  // Abrir modal de edición
  const abrirEditar = (transaccion) => {
    setTransaccionSeleccionada(transaccion)
    setTransaccionEditando({
      ...transaccion,
      fecha: new Date(transaccion.fecha).toISOString().slice(0, 16)
    })
    setMostrarModalEditar(true)
  }

  // Guardar transacción editada
  const guardarEdicion = () => {
    if (!transaccionEditando) return
    
    setTransacciones(prev => prev.map(t => 
      t.id === transaccionEditando.id 
        ? {
            ...transaccionEditando,
            monto: parseFloat(transaccionEditando.monto),
            fecha: new Date(transaccionEditando.fecha).toISOString(),
            fechaCompletada: transaccionEditando.estado === 'completada' && !t.fechaCompletada
              ? new Date().toISOString()
              : transaccionEditando.estado !== 'completada' ? null : t.fechaCompletada,
            impuestos: parseFloat(transaccionEditando.monto) * 0.16,
            comision: parseFloat(transaccionEditando.monto) * 0.03,
            neto: parseFloat(transaccionEditando.monto) * 0.81
          }
        : t
    ))
    setMensajeExito('Transacción actualizada correctamente')
    setTimeout(() => setMensajeExito(''), 3000)
    setMostrarModalEditar(false)
    setTransaccionSeleccionada(null)
    setTransaccionEditando(null)
  }

  // Crear nueva transacción
  const crearTransaccion = () => {
    // Usar fecha actual si está seleccionado, sino usar la fecha personalizada
    const fechaTransaccion = usarFechaActual 
      ? new Date() 
      : new Date(nuevaTransaccion.fecha)
    
    const nueva = {
      ...nuevaTransaccion,
      id: `TXN-${String(transacciones.length + 1).padStart(3, '0')}`,
      monto: parseFloat(nuevaTransaccion.monto),
      fecha: fechaTransaccion.toISOString(),
      fechaCompletada: nuevaTransaccion.estado === 'completada' ? fechaTransaccion.toISOString() : null,
      impuestos: parseFloat(nuevaTransaccion.monto) * 0.16,
      comision: parseFloat(nuevaTransaccion.monto) * 0.03,
      neto: parseFloat(nuevaTransaccion.monto) * 0.81
    }
    setTransacciones(prev => [nueva, ...prev])
    setMensajeExito('Transacción creada correctamente')
    setTimeout(() => setMensajeExito(''), 3000)
    setMostrarModalCrear(false)
    setUsarFechaActual(true) // Resetear a fecha actual por defecto
    setNuevaTransaccion({
      tipo: 'ingreso',
      categoria: '',
      descripcion: '',
      monto: '',
      moneda: 'MXN',
      estado: 'pendiente',
      metodoPago: '',
      fecha: new Date().toISOString().slice(0, 16),
      cliente: '',
      referencia: '',
      notas: ''
    })
  }

  // Abrir modal de confirmación de eliminación
  const confirmarEliminar = (transaccion) => {
    setTransaccionAEliminar(transaccion)
    setMostrarModalEliminar(true)
  }

  // Eliminar transacción
  const eliminarTransaccion = () => {
    if (transaccionAEliminar) {
      setTransacciones(prev => prev.filter(t => t.id !== transaccionAEliminar.id))
      setMensajeExito(`Transacción ${transaccionAEliminar.id} eliminada correctamente`)
      setTimeout(() => setMensajeExito(''), 3000)
      setMostrarModalEliminar(false)
      setTransaccionAEliminar(null)
    }
  }

  // Exportar transacciones
  const exportarTransacciones = () => {
    try {
      // Convertir transacciones filtradas a CSV
      const headers = ['ID', 'Fecha', 'Tipo', 'Categoría', 'Descripción', 'Monto', 'Estado', 'Método de Pago', 'Cliente', 'Referencia']
      const rows = transaccionesFiltradas.map(t => [
        t.id,
        formatearFecha(t.fecha),
        t.tipo,
        t.categoria,
        t.descripcion,
        t.monto,
        t.estado,
        t.metodoPago,
        t.cliente || '',
        t.referencia || ''
      ])
      
      const csvContent = [
        headers.join(','),
        ...rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      ].join('\n')
      
      // Crear blob y descargar
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
      const link = document.createElement('a')
      const url = URL.createObjectURL(blob)
      link.setAttribute('href', url)
      link.setAttribute('download', `transacciones_${new Date().toISOString().split('T')[0]}.csv`)
      link.style.visibility = 'hidden'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error('Error al exportar:', error)
      alert('Error al exportar las transacciones. Por favor, inténtalo de nuevo.')
    }
  }

  // Obtener icono según tipo
  const getTipoIcono = (tipo) => {
    switch (tipo) {
      case 'ingreso':
        return <TrendingUp size={18} className="text-green-400" />
      case 'egreso':
        return <TrendingDown size={18} className="text-red-400" />
      case 'transferencia':
        return <ArrowLeftRight size={18} className="text-blue-400" />
      default:
        return <DollarSign size={18} className="text-white/60" />
    }
  }

  // Bloquear scroll cuando hay modales abiertos y manejar tecla ESC
  useEffect(() => {
    if (mostrarModalDetalle || mostrarModalEditar || mostrarModalCrear) {
      document.body.style.overflow = 'hidden'
      
      // Manejar tecla ESC para cerrar modales
      const handleEscape = (e) => {
        if (e.key === 'Escape') {
          if (mostrarModalCrear) {
            setMostrarModalCrear(false)
            setNuevaTransaccion({
              tipo: 'ingreso',
              categoria: '',
              descripcion: '',
              monto: '',
              moneda: 'MXN',
              estado: 'pendiente',
              metodoPago: '',
              fecha: new Date().toISOString().slice(0, 16),
              cliente: '',
              referencia: '',
              notas: ''
            })
          }
          if (mostrarModalEditar) {
            setMostrarModalEditar(false)
            setTransaccionSeleccionada(null)
            setTransaccionEditando(null)
          }
          if (mostrarModalDetalle) {
            setMostrarModalDetalle(false)
            setTransaccionSeleccionada(null)
          }
        }
      }
      
      window.addEventListener('keydown', handleEscape)
      return () => {
        document.body.style.overflow = 'unset'
        window.removeEventListener('keydown', handleEscape)
      }
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [mostrarModalDetalle, mostrarModalEditar, mostrarModalCrear])

  return (
    <div className="space-y-6">
      {/* Mensajes de éxito y error */}
      {mensajeExito && (
        <div className="bg-green-500/20 backdrop-blur-xl border border-green-500/30 text-green-400 px-4 py-3 rounded-lg flex items-center justify-between shadow-lg shadow-green-500/20 animate-slideInUp">
          <div className="flex items-center gap-2">
            <CheckCircle size={20} />
            <span className="drop-shadow-sm">{mensajeExito}</span>
          </div>
          <button onClick={() => setMensajeExito('')} className="text-green-400 hover:text-green-300 transition-colors">
            <X size={18} />
          </button>
        </div>
      )}
      {mensajeError && (
        <div className="bg-red-500/20 backdrop-blur-xl border border-red-500/30 text-red-400 px-4 py-3 rounded-lg flex items-center justify-between shadow-lg shadow-red-500/20 animate-slideInUp">
          <div className="flex items-center gap-2">
            <AlertCircle size={20} />
            <span className="drop-shadow-sm">{mensajeError}</span>
          </div>
          <button onClick={() => setMensajeError('')} className="text-red-400 hover:text-red-300 transition-colors">
            <X size={18} />
          </button>
        </div>
      )}

      {/* Barra de herramientas */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-4 border border-white/20 shadow-2xl animate-fadeIn animate-cardHover">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Búsqueda */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={20} />
            <input
              type="text"
              placeholder="Buscar transacciones..."
              value={busqueda}
              onChange={(e) => {
                setBusqueda(e.target.value)
                setPaginaActual(1)
              }}
              className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50 focus:bg-white/15"
            />
          </div>

          {/* Botones de acción */}
          <div className="flex gap-2">
            <button
              onClick={() => setMostrarFiltros(!mostrarFiltros)}
              className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 text-white flex items-center gap-2 transition-all"
            >
              <Filter size={18} />
              Filtros
              {mostrarFiltros ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            <button
              onClick={() => {
                // Resetear a fecha actual antes de abrir el modal
                setUsarFechaActual(true)
                setNuevaTransaccion(prev => ({
                  ...prev,
                  fecha: new Date().toISOString().slice(0, 16)
                }))
                setMostrarModalCrear(true)
              }}
              className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 flex items-center gap-2 shadow-lg shadow-purple-500/30 transition-all"
            >
              <Plus size={18} />
              Nueva Transacción
            </button>
            <button
              onClick={exportarTransacciones}
              className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 text-white flex items-center gap-2 transition-all"
            >
              <Download size={18} />
              Exportar
            </button>
          </div>
        </div>

        {/* Panel de filtros expandible */}
        {mostrarFiltros && (
          <div className="mt-4 pt-4 border-t border-white/20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Tipo</label>
              <select
                value={filtros.tipo}
                onChange={(e) => handleFiltroChange('tipo', e.target.value)}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
              >
                {FILTROS_TIPO.map(filtro => (
                  <option key={filtro.value} value={filtro.value}>{filtro.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Estado</label>
              <select
                value={filtros.estado}
                onChange={(e) => handleFiltroChange('estado', e.target.value)}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
              >
                {FILTROS_ESTADO.map(filtro => (
                  <option key={filtro.value} value={filtro.value} className="bg-[#1e081d]">{filtro.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Fecha Desde</label>
              <input
                type="date"
                value={filtros.fechaDesde}
                onChange={(e) => handleFiltroChange('fechaDesde', e.target.value)}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Fecha Hasta</label>
              <input
                type="date"
                value={filtros.fechaHasta}
                onChange={(e) => handleFiltroChange('fechaHasta', e.target.value)}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
              />
            </div>
          </div>
        )}
      </div>

      {/* Tabla de transacciones */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 shadow-2xl overflow-hidden animate-fadeIn">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5 border-b border-white/20">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-white/70 uppercase tracking-wider drop-shadow-sm">
                  <button
                    onClick={() => handleOrdenar('fecha')}
                    className="flex items-center gap-1 hover:text-white transition-colors"
                  >
                    Fecha
                    {ordenamiento.campo === 'fecha' && (
                      ordenamiento.direccion === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />
                    )}
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-white/70 uppercase tracking-wider drop-shadow-sm">
                  <button
                    onClick={() => handleOrdenar('descripcion')}
                    className="flex items-center gap-1 hover:text-white transition-colors"
                  >
                    Descripción
                    {ordenamiento.campo === 'descripcion' && (
                      ordenamiento.direccion === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />
                    )}
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-white/70 uppercase tracking-wider drop-shadow-sm">
                  Tipo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-white/70 uppercase tracking-wider drop-shadow-sm">
                  <button
                    onClick={() => handleOrdenar('monto')}
                    className="flex items-center gap-1 hover:text-white transition-colors"
                  >
                    Monto
                    {ordenamiento.campo === 'monto' && (
                      ordenamiento.direccion === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />
                    )}
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-white/70 uppercase tracking-wider drop-shadow-sm">
                  Estado
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-white/70 uppercase tracking-wider drop-shadow-sm">
                  Método de Pago
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-white/70 uppercase tracking-wider drop-shadow-sm">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white/5 divide-y divide-white/10">
              {transaccionesPaginadas.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-white/60">
                    No se encontraron transacciones
                  </td>
                </tr>
              ) : (
                transaccionesPaginadas.map((transaccion, index) => (
                  <tr key={transaccion.id} className="hover:bg-white/10 transition-all duration-200 animate-tableRowIn" style={{ animationDelay: `${index * 0.05}s` }}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white drop-shadow-sm">
                      {formatearFecha(transaccion.fecha)}
                    </td>
                    <td className="px-6 py-4 text-sm text-white">
                      <div className="max-w-xs truncate" title={transaccion.descripcion}>
                        {transaccion.descripcion}
                      </div>
                      {transaccion.cliente && (
                        <div className="text-xs text-white/60 mt-1">{transaccion.cliente}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {getTipoIcono(transaccion.tipo)}
                        <span className="text-sm capitalize text-white drop-shadow-sm">{transaccion.tipo}</span>
                      </div>
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm font-semibold ${
                      transaccion.tipo === 'ingreso' ? 'text-green-400' : 
                      transaccion.tipo === 'egreso' ? 'text-red-400' : 'text-blue-400'
                    } drop-shadow-sm`}>
                      {transaccion.tipo === 'ingreso' ? '+' : '-'}
                      {formatearMoneda(Math.abs(transaccion.monto))}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full border ${
                        transaccion.estado === 'completada' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                        transaccion.estado === 'pendiente' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                        transaccion.estado === 'cancelada' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                        transaccion.estado === 'reembolsada' ? 'bg-purple-500/20 text-purple-400 border-purple-500/30' :
                        'bg-blue-500/20 text-blue-400 border-blue-500/30'
                      }`}>
                        {getEstadoTexto(transaccion.estado)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white/70 drop-shadow-sm">
                      {transaccion.metodoPago}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => abrirDetalle(transaccion)}
                          className="text-blue-400 hover:text-blue-300 p-1 transition-colors"
                          title="Ver detalles"
                        >
                          <Eye size={18} />
                        </button>
                        <button
                          onClick={() => abrirEditar(transaccion)}
                          className="text-purple-400 hover:text-purple-300 p-1 transition-colors"
                          title="Editar"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => confirmarEliminar(transaccion)}
                          className="text-red-400 hover:text-red-300 p-1 transition-colors"
                          title="Eliminar"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Paginación */}
        {totalPaginas > 1 && (
          <div className="bg-white/5 px-6 py-4 border-t border-white/20 flex items-center justify-between">
            <div className="text-sm text-white/70 drop-shadow-sm">
              Mostrando {((paginaActual - 1) * itemsPorPagina) + 1} a {Math.min(paginaActual * itemsPorPagina, transaccionesFiltradas.length)} de {transaccionesFiltradas.length} transacciones
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setPaginaActual(prev => Math.max(1, prev - 1))}
                disabled={paginaActual === 1}
                className="px-3 py-1 bg-white/10 border border-white/20 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20 transition-all"
              >
                Anterior
              </button>
              <div className="flex gap-1">
                {[...Array(totalPaginas)].map((_, index) => {
                  const pagina = index + 1
                  if (
                    pagina === 1 ||
                    pagina === totalPaginas ||
                    (pagina >= paginaActual - 1 && pagina <= paginaActual + 1)
                  ) {
                    return (
                      <button
                        key={pagina}
                        onClick={() => setPaginaActual(pagina)}
                        className={`px-3 py-1 border rounded-lg transition-all ${
                          pagina === paginaActual
                            ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white border-purple-500 shadow-lg shadow-purple-500/30'
                            : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                        }`}
                      >
                        {pagina}
                      </button>
                    )
                  } else if (pagina === paginaActual - 2 || pagina === paginaActual + 2) {
                    return <span key={pagina} className="px-2 text-white/60">...</span>
                  }
                  return null
                })}
              </div>
              <button
                onClick={() => setPaginaActual(prev => Math.min(totalPaginas, prev + 1))}
                disabled={paginaActual === totalPaginas}
                className="px-3 py-1 bg-white/10 border border-white/20 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20 transition-all"
              >
                Siguiente
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modal de Detalle */}
      {mostrarModalDetalle && transaccionSeleccionada && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-backdropFadeIn">
          <div className="bg-gradient-to-br from-[#1e081d] via-purple-900/40 to-[#1e081d] border border-white/30 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-modalFadeIn">
            <div className="sticky top-0 bg-gradient-to-r from-purple-900/60 via-pink-900/40 to-purple-900/60 border-b border-white/20 px-6 py-4 flex items-center justify-between backdrop-blur-xl">
              <h2 className="text-xl font-semibold text-white drop-shadow-lg">Detalles de Transacción</h2>
              <button
                onClick={() => {
                  setMostrarModalDetalle(false)
                  setTransaccionSeleccionada(null)
                }}
                className="text-white/60 hover:text-white transition-colors p-1 hover:bg-white/20 rounded-lg"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1 drop-shadow-sm">ID</label>
                  <p className="text-sm text-white drop-shadow-sm">{transaccionSeleccionada.id}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1 drop-shadow-sm">Estado</label>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full border ${
                    transaccionSeleccionada.estado === 'completada' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                    transaccionSeleccionada.estado === 'pendiente' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                    transaccionSeleccionada.estado === 'cancelada' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                    transaccionSeleccionada.estado === 'reembolsada' ? 'bg-purple-500/20 text-purple-400 border-purple-500/30' :
                    'bg-blue-500/20 text-blue-400 border-blue-500/30'
                  }`}>
                    {getEstadoTexto(transaccionSeleccionada.estado)}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1 drop-shadow-sm">Tipo</label>
                  <p className="text-sm text-white capitalize drop-shadow-sm">{transaccionSeleccionada.tipo}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1 drop-shadow-sm">Categoría</label>
                  <p className="text-sm text-white drop-shadow-sm">{transaccionSeleccionada.categoria}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1 drop-shadow-sm">Fecha</label>
                  <p className="text-sm text-white drop-shadow-sm">{formatearFecha(transaccionSeleccionada.fecha)}</p>
                </div>
                {transaccionSeleccionada.fechaCompletada && (
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-1 drop-shadow-sm">Fecha Completada</label>
                    <p className="text-sm text-white drop-shadow-sm">{formatearFecha(transaccionSeleccionada.fechaCompletada)}</p>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1 drop-shadow-sm">Monto</label>
                  <p className={`text-lg font-semibold drop-shadow-sm ${
                    transaccionSeleccionada.tipo === 'ingreso' ? 'text-green-400' : 
                    transaccionSeleccionada.tipo === 'egreso' ? 'text-red-400' : 'text-blue-400'
                  }`}>
                    {transaccionSeleccionada.tipo === 'ingreso' ? '+' : '-'}
                    {formatearMoneda(Math.abs(transaccionSeleccionada.monto))}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1 drop-shadow-sm">Método de Pago</label>
                  <p className="text-sm text-white drop-shadow-sm">{transaccionSeleccionada.metodoPago}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1 drop-shadow-sm">Cliente</label>
                  <p className="text-sm text-white drop-shadow-sm">{transaccionSeleccionada.cliente || 'N/A'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1 drop-shadow-sm">Referencia</label>
                  <p className="text-sm text-white drop-shadow-sm">{transaccionSeleccionada.referencia || 'N/A'}</p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-white/70 mb-1 drop-shadow-sm">Descripción</label>
                <p className="text-sm text-white drop-shadow-sm">{transaccionSeleccionada.descripcion}</p>
              </div>
              {transaccionSeleccionada.notas && (
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1 drop-shadow-sm">Notas</label>
                  <p className="text-sm text-white drop-shadow-sm">{transaccionSeleccionada.notas}</p>
                </div>
              )}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/20">
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1 drop-shadow-sm">Impuestos</label>
                  <p className="text-sm text-white drop-shadow-sm">{formatearMoneda(transaccionSeleccionada.impuestos || 0)}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1 drop-shadow-sm">Comisión</label>
                  <p className="text-sm text-white drop-shadow-sm">{formatearMoneda(transaccionSeleccionada.comision || 0)}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1 drop-shadow-sm">Neto</label>
                  <p className="text-sm font-semibold text-white drop-shadow-sm">{formatearMoneda(transaccionSeleccionada.neto || 0)}</p>
                </div>
              </div>
            </div>
            <div className="sticky bottom-0 bg-gradient-to-r from-purple-900/60 via-pink-900/40 to-purple-900/60 border-t border-white/20 px-6 py-4 flex justify-end gap-2 backdrop-blur-xl">
              <button
                onClick={() => {
                  setMostrarModalDetalle(false)
                  abrirEditar(transaccionSeleccionada)
                }}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 shadow-lg shadow-purple-500/30 transition-all"
              >
                Editar
              </button>
              <button
                onClick={() => {
                  setMostrarModalDetalle(false)
                  setTransaccionSeleccionada(null)
                }}
                className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 text-white transition-all"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Crear Transacción */}
      {mostrarModalCrear && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-backdropFadeIn">
          <div className="bg-gradient-to-br from-[#1e081d] via-purple-900/40 to-[#1e081d] border border-white/30 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-modalFadeIn">
            <div className="sticky top-0 bg-gradient-to-r from-purple-900/60 via-pink-900/40 to-purple-900/60 border-b border-white/20 px-6 py-4 flex items-center justify-between backdrop-blur-xl">
              <h2 className="text-xl font-semibold text-white drop-shadow-lg">Nueva Transacción</h2>
              <button
                onClick={() => {
                  setMostrarModalCrear(false)
                  setNuevaTransaccion({
                    tipo: 'ingreso',
                    categoria: '',
                    descripcion: '',
                    monto: '',
                    moneda: 'MXN',
                    estado: 'pendiente',
                    metodoPago: '',
                    fecha: new Date().toISOString().slice(0, 16),
                    cliente: '',
                    referencia: '',
                    notas: ''
                  })
                }}
                className="text-white/60 hover:text-white transition-colors p-1 hover:bg-white/20 rounded-lg"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Tipo *</label>
                  <select
                    value={nuevaTransaccion.tipo}
                    onChange={(e) => setNuevaTransaccion(prev => ({ ...prev, tipo: e.target.value, categoria: '' }))}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
                  >
                    <option value="ingreso" className="bg-[#1e081d]">Ingreso</option>
                    <option value="egreso" className="bg-[#1e081d]">Egreso</option>
                    <option value="transferencia" className="bg-[#1e081d]">Transferencia</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Categoría *</label>
                  <select
                    value={nuevaTransaccion.categoria}
                    onChange={(e) => setNuevaTransaccion(prev => ({ ...prev, categoria: e.target.value }))}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
                  >
                    <option value="" className="bg-[#1e081d]">Seleccionar...</option>
                    {(nuevaTransaccion.tipo === 'ingreso' ? categoriasTransacciones.ingresos :
                      nuevaTransaccion.tipo === 'egreso' ? categoriasTransacciones.egresos :
                      categoriasTransacciones.transferencias).map(cat => (
                      <option key={cat.id} value={cat.id} className="bg-[#1e081d]">{cat.nombre}</option>
                    ))}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Descripción *</label>
                  <input
                    type="text"
                    value={nuevaTransaccion.descripcion}
                    onChange={(e) => setNuevaTransaccion(prev => ({ ...prev, descripcion: e.target.value }))}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
                    placeholder="Descripción de la transacción"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Monto *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={nuevaTransaccion.monto}
                    onChange={(e) => setNuevaTransaccion(prev => ({ ...prev, monto: e.target.value }))}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Estado *</label>
                  <select
                    value={nuevaTransaccion.estado}
                    onChange={(e) => setNuevaTransaccion(prev => ({ ...prev, estado: e.target.value }))}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
                  >
                    <option value="pendiente" className="bg-[#1e081d]">Pendiente</option>
                    <option value="completada" className="bg-[#1e081d]">Completada</option>
                    <option value="en_proceso" className="bg-[#1e081d]">En Proceso</option>
                    <option value="cancelada" className="bg-[#1e081d]">Cancelada</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Método de Pago</label>
                  <select
                    value={nuevaTransaccion.metodoPago}
                    onChange={(e) => setNuevaTransaccion(prev => ({ ...prev, metodoPago: e.target.value }))}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
                  >
                    <option value="" className="bg-[#1e081d]">Seleccionar...</option>
                    {metodosPago.map(metodo => (
                      <option key={metodo.id} value={metodo.nombre} className="bg-[#1e081d]">{metodo.nombre}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2 drop-shadow-sm">Fecha y Hora *</label>
                  
                  {/* Opciones de fecha */}
                  <div className="flex gap-4 mb-3">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="tipoFecha"
                        checked={usarFechaActual}
                        onChange={() => setUsarFechaActual(true)}
                        className="w-4 h-4 text-purple-600 bg-white/10 border-white/20 focus:ring-purple-500 focus:ring-2"
                      />
                      <span className="text-sm text-white drop-shadow-sm">Fecha y hora actual</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="tipoFecha"
                        checked={!usarFechaActual}
                        onChange={() => setUsarFechaActual(false)}
                        className="w-4 h-4 text-purple-600 bg-white/10 border-white/20 focus:ring-purple-500 focus:ring-2"
                      />
                      <span className="text-sm text-white drop-shadow-sm">Fecha personalizada</span>
                    </label>
                  </div>

                  {/* Mostrar fecha actual o campo de fecha personalizada */}
                  {usarFechaActual ? (
                    <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                      <div className="flex items-center gap-2">
                        <Calendar size={18} className="text-white/60 flex-shrink-0" />
                        <div className="flex-1">
                          <p className="text-sm text-white drop-shadow-sm font-medium">
                            {new Date().toLocaleString('es-MX', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                              second: '2-digit'
                            })}
                          </p>
                          <p className="text-xs text-white/50 mt-0.5 drop-shadow-sm">
                            Se usará la fecha y hora actual al crear la transacción
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <input
                        type="datetime-local"
                        value={nuevaTransaccion.fecha}
                        onChange={(e) => setNuevaTransaccion(prev => ({ ...prev, fecha: e.target.value }))}
                        max={new Date().toISOString().slice(0, 16)}
                        className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
                      />
                      <p className="text-xs text-white/50 mt-1 drop-shadow-sm">
                        Selecciona la fecha y hora deseada para la transacción
                      </p>
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Cliente</label>
                  <input
                    type="text"
                    value={nuevaTransaccion.cliente}
                    onChange={(e) => setNuevaTransaccion(prev => ({ ...prev, cliente: e.target.value }))}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
                    placeholder="Nombre del cliente"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Referencia</label>
                  <input
                    type="text"
                    value={nuevaTransaccion.referencia}
                    onChange={(e) => setNuevaTransaccion(prev => ({ ...prev, referencia: e.target.value }))}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
                    placeholder="Número de referencia"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Notas</label>
                  <textarea
                    value={nuevaTransaccion.notas}
                    onChange={(e) => setNuevaTransaccion(prev => ({ ...prev, notas: e.target.value }))}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
                    rows="3"
                    placeholder="Notas adicionales..."
                  />
                </div>
              </div>
            </div>
            <div className="sticky bottom-0 bg-gradient-to-r from-purple-900/60 via-pink-900/40 to-purple-900/60 border-t border-white/20 px-6 py-4 flex justify-end gap-2 backdrop-blur-xl">
              <button
                onClick={() => {
                  setMostrarModalCrear(false)
                  setNuevaTransaccion({
                    tipo: 'ingreso',
                    categoria: '',
                    descripcion: '',
                    monto: '',
                    moneda: 'MXN',
                    estado: 'pendiente',
                    metodoPago: '',
                    fecha: new Date().toISOString().slice(0, 16),
                    cliente: '',
                    referencia: '',
                    notas: ''
                  })
                }}
                className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 text-white transition-all"
              >
                Cancelar
              </button>
              <button
                onClick={crearTransaccion}
                disabled={!nuevaTransaccion.descripcion || !nuevaTransaccion.monto || !nuevaTransaccion.categoria}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-purple-500/30 transition-all"
              >
                Crear Transacción
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Editar Transacción */}
      {mostrarModalEditar && transaccionEditando && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-backdropFadeIn">
          <div className="bg-gradient-to-br from-[#1e081d] via-purple-900/40 to-[#1e081d] border border-white/30 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-modalFadeIn">
            <div className="sticky top-0 bg-gradient-to-r from-purple-900/60 via-pink-900/40 to-purple-900/60 border-b border-white/20 px-6 py-4 flex items-center justify-between backdrop-blur-xl">
              <h2 className="text-xl font-semibold text-white drop-shadow-lg">Editar Transacción</h2>
              <button
                onClick={() => {
                  setMostrarModalEditar(false)
                  setTransaccionSeleccionada(null)
                  setTransaccionEditando(null)
                }}
                className="text-white/60 hover:text-white transition-colors p-1 hover:bg-white/20 rounded-lg"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1 drop-shadow-sm">ID</label>
                  <p className="text-sm text-white/60 drop-shadow-sm">{transaccionEditando.id}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Tipo *</label>
                  <select
                    value={transaccionEditando.tipo}
                    onChange={(e) => setTransaccionEditando(prev => ({ ...prev, tipo: e.target.value, categoria: prev.categoria && prev.tipo === e.target.value ? prev.categoria : '' }))}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
                  >
                    <option value="ingreso" className="bg-[#1e081d]">Ingreso</option>
                    <option value="egreso" className="bg-[#1e081d]">Egreso</option>
                    <option value="transferencia" className="bg-[#1e081d]">Transferencia</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Categoría *</label>
                  <select
                    value={transaccionEditando.categoria}
                    onChange={(e) => setTransaccionEditando(prev => ({ ...prev, categoria: e.target.value }))}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
                  >
                    <option value="" className="bg-[#1e081d]">Seleccionar...</option>
                    {(transaccionEditando.tipo === 'ingreso' ? categoriasTransacciones.ingresos :
                      transaccionEditando.tipo === 'egreso' ? categoriasTransacciones.egresos :
                      categoriasTransacciones.transferencias).map(cat => (
                      <option key={cat.id} value={cat.id} className="bg-[#1e081d]">{cat.nombre}</option>
                    ))}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Descripción *</label>
                  <input
                    type="text"
                    value={transaccionEditando.descripcion}
                    onChange={(e) => setTransaccionEditando(prev => ({ ...prev, descripcion: e.target.value }))}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
                    placeholder="Descripción de la transacción"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Monto *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={transaccionEditando.monto}
                    onChange={(e) => setTransaccionEditando(prev => ({ ...prev, monto: e.target.value }))}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Estado *</label>
                  <select
                    value={transaccionEditando.estado}
                    onChange={(e) => setTransaccionEditando(prev => ({ ...prev, estado: e.target.value }))}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
                  >
                    <option value="pendiente" className="bg-[#1e081d]">Pendiente</option>
                    <option value="completada" className="bg-[#1e081d]">Completada</option>
                    <option value="en_proceso" className="bg-[#1e081d]">En Proceso</option>
                    <option value="cancelada" className="bg-[#1e081d]">Cancelada</option>
                    <option value="reembolsada" className="bg-[#1e081d]">Reembolsada</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Método de Pago</label>
                  <select
                    value={transaccionEditando.metodoPago}
                    onChange={(e) => setTransaccionEditando(prev => ({ ...prev, metodoPago: e.target.value }))}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
                  >
                    <option value="" className="bg-[#1e081d]">Seleccionar...</option>
                    {metodosPago.map(metodo => (
                      <option key={metodo.id} value={metodo.nombre} className="bg-[#1e081d]">{metodo.nombre}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Fecha *</label>
                  <input
                    type="datetime-local"
                    value={transaccionEditando.fecha}
                    onChange={(e) => setTransaccionEditando(prev => ({ ...prev, fecha: e.target.value }))}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Cliente</label>
                  <input
                    type="text"
                    value={transaccionEditando.cliente || ''}
                    onChange={(e) => setTransaccionEditando(prev => ({ ...prev, cliente: e.target.value }))}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
                    placeholder="Nombre del cliente"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Referencia</label>
                  <input
                    type="text"
                    value={transaccionEditando.referencia || ''}
                    onChange={(e) => setTransaccionEditando(prev => ({ ...prev, referencia: e.target.value }))}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
                    placeholder="Número de referencia"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-white/80 mb-1 drop-shadow-sm">Notas</label>
                  <textarea
                    value={transaccionEditando.notas || ''}
                    onChange={(e) => setTransaccionEditando(prev => ({ ...prev, notas: e.target.value }))}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-purple-500 focus:border-purple-500/50"
                    rows="3"
                    placeholder="Notas adicionales..."
                  />
                </div>
              </div>
            </div>
            <div className="sticky bottom-0 bg-gradient-to-r from-purple-900/60 via-pink-900/40 to-purple-900/60 border-t border-white/20 px-6 py-4 flex justify-end gap-2 backdrop-blur-xl">
              <button
                onClick={() => {
                  setMostrarModalEditar(false)
                  setTransaccionSeleccionada(null)
                  setTransaccionEditando(null)
                }}
                className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 text-white transition-all"
              >
                Cancelar
              </button>
              <button
                onClick={guardarEdicion}
                disabled={!transaccionEditando.descripcion || !transaccionEditando.monto || !transaccionEditando.categoria}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-purple-500/30 transition-all"
              >
                Guardar Cambios
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Confirmación de Eliminación */}
      {mostrarModalEliminar && transaccionAEliminar && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-backdropFadeIn">
          <div className="bg-gradient-to-br from-[#1e081d] via-purple-900/40 to-[#1e081d] border border-white/30 rounded-2xl max-w-md w-full shadow-2xl animate-modalFadeIn">
            <div className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-red-500/20 border border-red-500/30 p-3 rounded-full">
                  <AlertCircle size={24} className="text-red-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white drop-shadow-lg">Confirmar Eliminación</h3>
                  <p className="text-sm text-white/70 mt-1 drop-shadow-sm">Esta acción no se puede deshacer</p>
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 p-4 rounded-lg mb-4 backdrop-blur-sm">
                <p className="text-sm text-white drop-shadow-sm">
                  ¿Estás seguro de que deseas eliminar la transacción <span className="font-semibold">{transaccionAEliminar.id}</span>?
                </p>
                <p className="text-xs text-white/60 mt-2 drop-shadow-sm">
                  {transaccionAEliminar.descripcion}
                </p>
                <p className="text-sm font-semibold text-white mt-2 drop-shadow-sm">
                  Monto: {formatearMoneda(Math.abs(transaccionAEliminar.monto))}
                </p>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => {
                    setMostrarModalEliminar(false)
                    setTransaccionAEliminar(null)
                  }}
                  className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 text-white transition-all"
                >
                  Cancelar
                </button>
                <button
                  onClick={eliminarTransaccion}
                  className="px-4 py-2 bg-gradient-to-r from-red-600 to-rose-600 text-white rounded-lg hover:from-red-700 hover:to-rose-700 shadow-lg shadow-red-500/30 transition-all"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default GestionTransacciones

