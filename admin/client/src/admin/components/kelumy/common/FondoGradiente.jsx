// ========================================
// COMPONENTE COMPARTIDO - Fondo Gradiente
// ========================================
// Fondo reutilizable para todos los módulos con gradientes y partículas animadas

import React from 'react'
import { useTheme } from '@/context/kelumy/ThemeContext'

const FondoGradiente = ({ children, className = '' }) => {
  // ========================================
  // HOOKS
  // ========================================
  
  const { tema, esOscuro } = useTheme()

  // ========================================
  // ESTILOS DINÁMICOS
  // ========================================
  
  // Colores de fondo según el tema
  const fondoOscuro = '#1e081d'
  const fondoClaro = '#ffffff' // Fondo blanco para tema claro
  
  // Estilos de fondo según el tema
  const estiloFondo = {
    background: esOscuro ? fondoOscuro : fondoClaro
  }

  // ========================================
  // RENDERIZADO
  // ========================================
  
  return (
    <div className={`p-6 min-h-screen relative overflow-hidden transition-colors duration-300 ${className}`} style={estiloFondo}>
      {/* Efectos de fondo removidos - Fondo sólido sin opacidad/neblina */}
      
      {/* Partículas flotantes - Ajustadas según el tema */}
      {esOscuro ? (
        <>
          <div className="fixed top-20 left-20 w-4 h-4 bg-purple-400/40 rounded-full kelumy-float pointer-events-none"></div>
          <div className="fixed top-40 right-32 w-6 h-6 bg-pink-400/50 rounded-full kelumy-pulse delay-1000 pointer-events-none"></div>
          <div className="fixed bottom-32 left-40 w-3 h-3 bg-purple-300/60 rounded-full kelumy-float delay-2000 pointer-events-none"></div>
          <div className="fixed bottom-20 right-20 w-5 h-5 bg-pink-300/45 rounded-full kelumy-pulse delay-500 pointer-events-none"></div>
          <div className="fixed top-60 left-1/3 w-2 h-2 bg-purple-500/50 rounded-full kelumy-float delay-700 pointer-events-none"></div>
          <div className="fixed bottom-40 right-1/3 w-4 h-4 bg-pink-500/40 rounded-full kelumy-pulse delay-300 pointer-events-none"></div>
          <div className="fixed top-1/2 left-10 w-3 h-3 bg-purple-400/55 rounded-full kelumy-float delay-1200 pointer-events-none"></div>
          <div className="fixed bottom-1/3 right-10 w-4 h-4 bg-pink-400/45 rounded-full kelumy-pulse delay-800 pointer-events-none"></div>
        </>
      ) : (
        <>
          <div className="fixed top-20 left-20 w-4 h-4 bg-purple-300/30 rounded-full kelumy-float pointer-events-none"></div>
          <div className="fixed top-40 right-32 w-6 h-6 bg-pink-300/35 rounded-full kelumy-pulse delay-1000 pointer-events-none"></div>
          <div className="fixed bottom-32 left-40 w-3 h-3 bg-purple-200/40 rounded-full kelumy-float delay-2000 pointer-events-none"></div>
          <div className="fixed bottom-20 right-20 w-5 h-5 bg-pink-200/30 rounded-full kelumy-pulse delay-500 pointer-events-none"></div>
          <div className="fixed top-60 left-1/3 w-2 h-2 bg-purple-400/35 rounded-full kelumy-float delay-700 pointer-events-none"></div>
          <div className="fixed bottom-40 right-1/3 w-4 h-4 bg-pink-400/30 rounded-full kelumy-pulse delay-300 pointer-events-none"></div>
          <div className="fixed top-1/2 left-10 w-3 h-3 bg-purple-300/40 rounded-full kelumy-float delay-1200 pointer-events-none"></div>
          <div className="fixed bottom-1/3 right-10 w-4 h-4 bg-pink-300/35 rounded-full kelumy-pulse delay-800 pointer-events-none"></div>
        </>
      )}
      
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}

export default FondoGradiente

