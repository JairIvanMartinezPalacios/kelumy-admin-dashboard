// ========================================
// SUBCOMPONENTE - Formulario de Captura de Lead
// ========================================

import React, { useState } from 'react'
import { Plus, Save, X, User, Mail, Phone, Building, MapPin, FileText } from 'lucide-react'
import { FUENTES_LEAD } from '../utils'
import { validarEmail, validarTelefono } from '../utils'

/**
 * Componente para capturar nuevos leads mediante formulario
 * 
 * @param {Object} props
 * @param {Function} props.onGuardarLead - Función para guardar el nuevo lead
 * @param {Function} props.onCancelar - Función para cancelar la captura
 * @returns {JSX.Element} Formulario de captura de lead
 */
const FormularioCapturaLead = ({ onGuardarLead, onCancelar }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado que almacena los datos del formulario
  const [formulario, setFormulario] = useState({
    nombre: '',
    email: '',
    telefono: '',
    empresa: '',
    cargo: '',
    ubicacion: '',
    fuente: FUENTES_LEAD.FORMULARIO_WEB,
    notas: '',
    valorEstimado: ''
  })
  
  // Estado para errores de validación
  const [errores, setErrores] = useState({})

  // ========================================
  // MANEJO DE CAMBIOS
  // ========================================

  /**
   * Actualiza un campo específico del formulario
   * 
   * @param {string} campo - Nombre del campo a actualizar
   * @param {any} valor - Nuevo valor para el campo
   */
  const actualizarCampo = (campo, valor) => {
    setFormulario(prev => ({ ...prev, [campo]: valor }))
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
   * Valida todos los campos del formulario
   * Retorna true si el formulario es válido, false en caso contrario
   * 
   * @returns {boolean} Si el formulario es válido
   */
  const validarFormulario = () => {
    const nuevosErrores = {}

    // Validar nombre (requerido)
    if (!formulario.nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es requerido'
    }

    // Validar email (requerido y formato válido)
    if (!formulario.email.trim()) {
      nuevosErrores.email = 'El email es requerido'
    } else if (!validarEmail(formulario.email)) {
      nuevosErrores.email = 'El email no es válido'
    }

    // Validar teléfono (si se proporciona, debe ser válido)
    if (formulario.telefono && !validarTelefono(formulario.telefono)) {
      nuevosErrores.telefono = 'El teléfono no es válido'
    }

    // Validar valor estimado (si se proporciona, debe ser un número)
    if (formulario.valorEstimado && isNaN(parseFloat(formulario.valorEstimado))) {
      nuevosErrores.valorEstimado = 'El valor estimado debe ser un número'
    }

    setErrores(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  // ========================================
  // GUARDAR LEAD
  // ========================================

  /**
   * Guarda el nuevo lead después de validar el formulario
   */
  const handleGuardar = () => {
    // Validar formulario antes de guardar
    if (!validarFormulario()) {
      return
    }

    // Crear objeto del lead con todos los datos
    const nuevoLead = {
      id: Date.now(), // ID temporal, en producción vendría del backend
      ...formulario,
      fechaCreacion: new Date().toISOString(),
      estado: 'nuevo', // Estado inicial
      temperatura: 'frio', // Temperatura inicial
      score: 0, // Score inicial
      interacciones: [], // Array vacío de interacciones
      notas: formulario.notas ? [{
        id: Date.now(),
        contenido: formulario.notas,
        autor: 'Usuario Actual', // En producción sería el usuario autenticado
        fecha: new Date().toISOString()
      }] : []
    }

    // Llamar a la función de guardado pasada como prop
    onGuardarLead && onGuardarLead(nuevoLead)
    
    // Resetear formulario
    setFormulario({
      nombre: '',
      email: '',
      telefono: '',
      empresa: '',
      cargo: '',
      ubicacion: '',
      fuente: FUENTES_LEAD.FORMULARIO_WEB,
      notas: '',
      valorEstimado: ''
    })
    setErrores({})
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-green-500/20 rounded-lg">
            <Plus className="text-green-400" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Capturar Nuevo Lead</h3>
            <p className="text-sm text-white/70">Completa el formulario para agregar un nuevo lead</p>
          </div>
        </div>
        {onCancelar && (
          <button
            onClick={onCancelar}
            className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all"
          >
            <X className="text-white" size={20} />
          </button>
        )}
      </div>

      <div className="space-y-4">
        {/* Información básica */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Nombre */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Nombre Completo *
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
              <input
                type="text"
                value={formulario.nombre}
                onChange={(e) => actualizarCampo('nombre', e.target.value)}
                className={`w-full pl-10 pr-4 py-2 bg-white/10 border rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 ${
                  errores.nombre ? 'border-red-500/50 focus:ring-red-500' : 'border-white/20 focus:ring-purple-500'
                }`}
                placeholder="Ej: Juan Pérez"
              />
            </div>
            {errores.nombre && <p className="mt-1 text-sm text-red-400">{errores.nombre}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Email *
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
              <input
                type="email"
                value={formulario.email}
                onChange={(e) => actualizarCampo('email', e.target.value)}
                className={`w-full pl-10 pr-4 py-2 bg-white/10 border rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 ${
                  errores.email ? 'border-red-500/50 focus:ring-red-500' : 'border-white/20 focus:ring-purple-500'
                }`}
                placeholder="Ej: juan@empresa.com"
              />
            </div>
            {errores.email && <p className="mt-1 text-sm text-red-400">{errores.email}</p>}
          </div>

          {/* Teléfono */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Teléfono
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
              <input
                type="tel"
                value={formulario.telefono}
                onChange={(e) => actualizarCampo('telefono', e.target.value)}
                className={`w-full pl-10 pr-4 py-2 bg-white/10 border rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 ${
                  errores.telefono ? 'border-red-500/50 focus:ring-red-500' : 'border-white/20 focus:ring-purple-500'
                }`}
                placeholder="Ej: +52 55 1234 5678"
              />
            </div>
            {errores.telefono && <p className="mt-1 text-sm text-red-400">{errores.telefono}</p>}
          </div>

          {/* Empresa */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Empresa
            </label>
            <div className="relative">
              <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
              <input
                type="text"
                value={formulario.empresa}
                onChange={(e) => actualizarCampo('empresa', e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Ej: Empresa S.A."
              />
            </div>
          </div>

          {/* Cargo */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Cargo
            </label>
            <input
              type="text"
              value={formulario.cargo}
              onChange={(e) => actualizarCampo('cargo', e.target.value)}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Ej: Gerente de Marketing"
            />
          </div>

          {/* Ubicación */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Ubicación
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
              <input
                type="text"
                value={formulario.ubicacion}
                onChange={(e) => actualizarCampo('ubicacion', e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Ej: Ciudad de México, México"
              />
            </div>
          </div>
        </div>

        {/* Información adicional */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Fuente */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Fuente de Captura
            </label>
            <select
              value={formulario.fuente}
              onChange={(e) => actualizarCampo('fuente', e.target.value)}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
              style={{ color: 'white' }}
            >
              {Object.entries(FUENTES_LEAD).map(([key, value]) => (
                <option key={key} value={value} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>
                  {value.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </option>
              ))}
            </select>
          </div>

          {/* Valor estimado */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Valor Estimado (MXN)
            </label>
            <input
              type="number"
              value={formulario.valorEstimado}
              onChange={(e) => actualizarCampo('valorEstimado', e.target.value)}
              className={`w-full px-4 py-2 bg-white/10 border rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 ${
                errores.valorEstimado ? 'border-red-500/50 focus:ring-red-500' : 'border-white/20 focus:ring-purple-500'
              }`}
              placeholder="Ej: 50000"
              min="0"
            />
            {errores.valorEstimado && <p className="mt-1 text-sm text-red-400">{errores.valorEstimado}</p>}
          </div>
        </div>

        {/* Notas */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">
            Notas Iniciales
          </label>
          <div className="relative">
            <FileText className="absolute left-3 top-3 text-white/50" size={18} />
            <textarea
              value={formulario.notas}
              onChange={(e) => actualizarCampo('notas', e.target.value)}
              rows={3}
              className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              placeholder="Agrega notas adicionales sobre este lead..."
            />
          </div>
        </div>

        {/* Botones */}
        <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
          {onCancelar && (
            <button
              onClick={onCancelar}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-lg transition-all"
            >
              Cancelar
            </button>
          )}
          <button
            onClick={handleGuardar}
            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all text-white font-medium flex items-center gap-2"
          >
            <Save size={18} />
            Guardar Lead
          </button>
        </div>
      </div>
    </div>
  )
}

export default FormularioCapturaLead


