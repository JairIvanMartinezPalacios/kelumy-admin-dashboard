// ========================================
// COMPONENTE - Botón para Cambiar Tema
// ========================================

import React from 'react'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '@/context/kelumy/ThemeContext'

/**
 * Componente de botón para cambiar entre tema claro y oscuro
 * @param {Object} props - Propiedades del componente
 * @param {string} props.className - Clases CSS adicionales
 * @param {Object} props.style - Estilos inline adicionales
 * @returns {JSX.Element} Botón de cambio de tema
 */
const BotonCambiarTema = ({ className = '', style = {} }) => {
  // ========================================
  // HOOKS
  // ========================================
  
  const { tema, cambiarTema, esOscuro } = useTheme()

  // ========================================
  // RENDERIZADO
  // ========================================
  
  return (
    <button
      onClick={cambiarTema}
      className={`
        p-2.5 rounded-lg
        bg-white/10 hover:bg-white/20 
        border border-white/20 hover:border-white/30
        text-white transition-all duration-300
        flex items-center justify-center
        hover:scale-110 active:scale-95
        shadow-lg hover:shadow-xl
        backdrop-blur-sm
        ${className}
      `}
      style={style}
      title={esOscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      aria-label={esOscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
    >
      {esOscuro ? (
        <Sun size={20} className="text-yellow-300" />
      ) : (
        <Moon size={20} className="text-purple-300" />
      )}
    </button>
  )
}

export default BotonCambiarTema

