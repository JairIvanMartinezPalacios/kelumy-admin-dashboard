// ========================================
// COMPONENTE - SistemaNotificaciones
// ========================================

import React, { useState, useCallback } from 'react'
import Notificacion from './Notificacion'

let notificacionId = 0

export const useNotificaciones = () => {
  const [notificaciones, setNotificaciones] = useState([])

  const agregarNotificacion = useCallback((notificacion) => {
    const id = ++notificacionId
    const nuevaNotificacion = {
      id,
      tipo: notificacion.tipo || 'info',
      titulo: notificacion.titulo,
      mensaje: notificacion.mensaje,
      duracion: notificacion.duracion || 5000
    }
    
    setNotificaciones(prev => [...prev, nuevaNotificacion])
    return id
  }, [])

  const eliminarNotificacion = useCallback((id) => {
    setNotificaciones(prev => prev.filter(n => n.id !== id))
  }, [])

  const mostrarExito = useCallback((mensaje, titulo = 'Éxito') => {
    return agregarNotificacion({ tipo: 'success', titulo, mensaje })
  }, [agregarNotificacion])

  const mostrarError = useCallback((mensaje, titulo = 'Error') => {
    return agregarNotificacion({ tipo: 'error', titulo, mensaje, duracion: 7000 })
  }, [agregarNotificacion])

  const mostrarAdvertencia = useCallback((mensaje, titulo = 'Advertencia') => {
    return agregarNotificacion({ tipo: 'warning', titulo, mensaje })
  }, [agregarNotificacion])

  const mostrarInfo = useCallback((mensaje, titulo = 'Información') => {
    return agregarNotificacion({ tipo: 'info', titulo, mensaje })
  }, [agregarNotificacion])

  return {
    notificaciones,
    agregarNotificacion,
    eliminarNotificacion,
    mostrarExito,
    mostrarError,
    mostrarAdvertencia,
    mostrarInfo
  }
}

const SistemaNotificaciones = ({ notificaciones, onCerrar }) => {
  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-md">
      {notificaciones.map(notificacion => (
        <Notificacion
          key={notificacion.id}
          {...notificacion}
          onCerrar={onCerrar}
        />
      ))}
    </div>
  )
}

export default SistemaNotificaciones

