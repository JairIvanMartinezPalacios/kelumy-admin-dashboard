// ========================================
// CONTEXTO DE TEMA - Manejo global del tema claro/oscuro
// ========================================

import React, { createContext, useContext, useState, useEffect } from 'react'

// Crear el contexto de tema
const ThemeContext = createContext()

/**
 * Hook personalizado para usar el contexto de tema
 * @returns {Object} Objeto con tema actual y función para cambiar el tema
 */
export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme debe ser usado dentro de ThemeProvider')
  }
  return context
}

/**
 * Provider del contexto de tema
 * @param {Object} props - Propiedades del componente
 * @param {ReactNode} props.children - Componentes hijos
 * @returns {JSX.Element} Provider del contexto de tema
 */
export const ThemeProvider = ({ children }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Obtener el tema guardado en localStorage o usar 'dark' por defecto
  const [tema, setTema] = useState(() => {
    const temaGuardado = localStorage.getItem('kelumy-tema')
    return temaGuardado || 'dark'
  })

  // ========================================
  // EFECTOS
  // ========================================
  
  // Guardar el tema en localStorage cuando cambie
  useEffect(() => {
    localStorage.setItem('kelumy-tema', tema)
    // Aplicar clase al elemento html para que Tailwind pueda usar dark: classes
    document.documentElement.classList.remove('light', 'dark')
    document.documentElement.classList.add(tema)
  }, [tema])

  // ========================================
  // FUNCIONES
  // ========================================
  
  // Cambiar entre tema claro y oscuro
  const cambiarTema = () => {
    setTema(temaActual => temaActual === 'dark' ? 'light' : 'dark')
  }

  // Establecer tema específico
  const establecerTema = (nuevoTema) => {
    if (nuevoTema === 'light' || nuevoTema === 'dark') {
      setTema(nuevoTema)
    }
  }

  // ========================================
  // VALOR DEL CONTEXTO
  // ========================================
  
  const valor = {
    tema,              // Tema actual ('light' o 'dark')
    esOscuro: tema === 'dark',  // Boolean para saber si está en modo oscuro
    esClaro: tema === 'light',  // Boolean para saber si está en modo claro
    cambiarTema,       // Función para alternar entre claro y oscuro
    establecerTema     // Función para establecer un tema específico
  }

  return (
    <ThemeContext.Provider value={valor}>
      {children}
    </ThemeContext.Provider>
  )
}

export default ThemeContext

