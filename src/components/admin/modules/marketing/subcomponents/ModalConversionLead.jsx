// ========================================
// SUBCOMPONENTE - Modal de Conversión de Lead a Cliente
// ========================================

import React, { useState } from 'react'
import { CheckCircle, X, DollarSign, Calendar, FileText, AlertCircle } from 'lucide-react'
import { formatearMoneda } from '../utils'

/**
 * Componente modal para convertir un lead en cliente
 * 
 * @param {Object} props
 * @param {Object} props.lead - Datos del lead a convertir
 * @param {Function} props.onConvertir - Función para realizar la conversión
 * @param {Function} props.onCancelar - Función para cancelar la conversión
 * @returns {JSX.Element} Modal de conversión
 */
const ModalConversionLead = ({ lead, onConvertir, onCancelar }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado para los datos de la conversión
  const [datosConversion, setDatosConversion] = useState({
    valorVenta: lead?.valorEstimado || '',
    fechaConversion: new Date().toISOString().split('T')[0],
    metodoPago: 'transferencia', // 'transferencia' | 'tarjeta' | 'efectivo' | 'otro'
    notas: '',
    crearCliente: true // Si crear un registro de cliente completo
  })
  
  // Estado para errores de validación
  const [errores, setErrores] = useState({})

  // ========================================
  // MANEJO DE CAMBIOS
  // ========================================

  /**
   * Actualiza un campo específico de los datos de conversión
   * 
   * @param {string} campo - Nombre del campo a actualizar
   * @param {any} valor - Nuevo valor para el campo
   */
  const actualizarCampo = (campo, valor) => {
    setDatosConversion(prev => ({ ...prev, [campo]: valor }))
    // Limpiar error del campo cuando se modifica
    if (errores[campo]) {
      setErrores(prev => {
        const nuevosErrores = { ...prev }
        delete nuevosErrores[campo]
        return nuevosErrores
      })
    }
  }

  // ========================================
  // VALIDACIÓN
  // ========================================

  /**
   * Valida los datos de conversión antes de proceder
   * Retorna true si los datos son válidos, false en caso contrario
   * 
   * @returns {boolean} Si los datos son válidos
   */
  const validarDatos = () => {
    const nuevosErrores = {}

    // Validar valor de venta (requerido y debe ser un número positivo)
    if (!datosConversion.valorVenta || datosConversion.valorVenta <= 0) {
      nuevosErrores.valorVenta = 'El valor de venta debe ser mayor a 0'
    }

    // Validar fecha de conversión (requerida)
    if (!datosConversion.fechaConversion) {
      nuevosErrores.fechaConversion = 'La fecha de conversión es requerida'
    }

    setErrores(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  // ========================================
  // CONVERSIÓN
  // ========================================

  /**
   * Realiza la conversión del lead a cliente
   */
  const handleConvertir = () => {
    // Validar datos antes de convertir
    if (!validarDatos()) {
      return
    }

    // Crear objeto con los datos de conversión
    const datosCompletos = {
      leadId: lead.id,
      valorVenta: parseFloat(datosConversion.valorVenta),
      fechaConversion: datosConversion.fechaConversion,
      metodoPago: datosConversion.metodoPago,
      notas: datosConversion.notas,
      crearCliente: datosConversion.crearCliente,
      datosLead: {
        nombre: lead.nombre,
        email: lead.email,
        telefono: lead.telefono,
        empresa: lead.empresa,
        ubicacion: lead.ubicacion
      }
    }

    // Llamar a la función de conversión pasada como prop
    onConvertir && onConvertir(datosCompletos)
  }

  // ========================================
  // RENDER
  // ========================================

  if (!lead) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 animate-modalFadeIn">
      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-8 border border-white/20 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-lg animate-scaleIn">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/20 rounded-lg">
              <CheckCircle className="text-emerald-400" size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">Convertir Lead a Cliente</h3>
              <p className="text-sm text-white/70">Completa la información para convertir este lead</p>
            </div>
          </div>
          <button
            onClick={onCancelar}
            className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all"
          >
            <X className="text-white" size={20} />
          </button>
        </div>

        {/* Información del lead */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10 mb-6">
          <h4 className="text-white font-semibold mb-3">Información del Lead</h4>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-white/50">Nombre</p>
              <p className="text-white font-medium">{lead.nombre}</p>
            </div>
            <div>
              <p className="text-white/50">Email</p>
              <p className="text-white font-medium">{lead.email}</p>
            </div>
            {lead.empresa && (
              <div>
                <p className="text-white/50">Empresa</p>
                <p className="text-white font-medium">{lead.empresa}</p>
              </div>
            )}
            {lead.score !== undefined && (
              <div>
                <p className="text-white/50">Score</p>
                <p className="text-white font-medium">{lead.score}/100</p>
              </div>
            )}
          </div>
        </div>

        {/* Formulario de conversión */}
        <div className="space-y-4">
          {/* Valor de venta */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Valor de Venta (MXN) *
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
              <input
                type="number"
                value={datosConversion.valorVenta}
                onChange={(e) => actualizarCampo('valorVenta', e.target.value)}
                className={`w-full pl-10 pr-4 py-2 bg-white/10 border rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 ${
                  errores.valorVenta ? 'border-red-500/50 focus:ring-red-500' : 'border-white/20 focus:ring-purple-500'
                }`}
                placeholder="Ej: 50000"
                min="0"
                step="0.01"
              />
            </div>
            {errores.valorVenta && <p className="mt-1 text-sm text-red-400">{errores.valorVenta}</p>}
          </div>

          {/* Fecha de conversión */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Fecha de Conversión *
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
              <input
                type="date"
                value={datosConversion.fechaConversion}
                onChange={(e) => actualizarCampo('fechaConversion', e.target.value)}
                className={`w-full pl-10 pr-4 py-2 bg-white/10 border rounded-lg text-white focus:outline-none focus:ring-2 ${
                  errores.fechaConversion ? 'border-red-500/50 focus:ring-red-500' : 'border-white/20 focus:ring-purple-500'
                }`}
              />
            </div>
            {errores.fechaConversion && <p className="mt-1 text-sm text-red-400">{errores.fechaConversion}</p>}
          </div>

          {/* Método de pago */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Método de Pago
            </label>
            <select
              value={datosConversion.metodoPago}
              onChange={(e) => actualizarCampo('metodoPago', e.target.value)}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
              style={{ color: 'white' }}
            >
              <option value="transferencia" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Transferencia Bancaria</option>
              <option value="tarjeta" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Tarjeta de Crédito/Débito</option>
              <option value="efectivo" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Efectivo</option>
              <option value="otro" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Otro</option>
            </select>
          </div>

          {/* Notas */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Notas de Conversión
            </label>
            <div className="relative">
              <FileText className="absolute left-3 top-3 text-white/50" size={18} />
              <textarea
                value={datosConversion.notas}
                onChange={(e) => actualizarCampo('notas', e.target.value)}
                rows={3}
                className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                placeholder="Agrega notas sobre la conversión..."
              />
            </div>
          </div>

          {/* Opción crear cliente */}
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={datosConversion.crearCliente}
                onChange={(e) => actualizarCampo('crearCliente', e.target.checked)}
                className="w-5 h-5 rounded border-white/20 bg-white/10 text-purple-600 focus:ring-purple-500"
              />
              <div>
                <span className="text-white font-medium">Crear registro completo de cliente</span>
                <p className="text-xs text-white/50">Se creará un perfil completo de cliente con toda la información del lead</p>
              </div>
            </label>
          </div>

          {/* Advertencia */}
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="text-yellow-400 mt-1" size={20} />
              <div>
                <h4 className="text-yellow-300 font-semibold mb-1">Confirmación Requerida</h4>
                <p className="text-sm text-white/70">
                  Al convertir este lead, se cambiará su estado a "Convertido" y se creará un registro de cliente si está habilitado.
                  Esta acción no se puede deshacer fácilmente.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Botones */}
        <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-white/10">
          <button
            onClick={onCancelar}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-lg transition-all"
          >
            Cancelar
          </button>
          <button
            onClick={handleConvertir}
            className="px-6 py-2 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 rounded-lg transition-all text-white font-medium flex items-center gap-2"
          >
            <CheckCircle size={18} />
            Convertir a Cliente
          </button>
        </div>
      </div>
    </div>
  )
}

export default ModalConversionLead


