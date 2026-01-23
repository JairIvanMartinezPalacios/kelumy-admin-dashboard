// ========================================
// IMPORTS - Importaciones de dependencias
// ========================================

// Importa React y el hook useState para manejar el estado del componente
import { useState } from 'react'

// Importa los componentes de páginas
import PanelControl from '@/admin/components/kelumy/PanelControl'
import ContenedorPanelEstudiante from '@/admin/components/kelumy/user/ContenedorPanelEstudiante'
import PaginaLogin from '@/admin/pages/kelumy/PaginaLogin'

// Importa el contexto global de la aplicación
import { AppProvider } from '@/context/kelumy/AppContext'
// Importa el provider de tema
import { ThemeProvider } from '@/context/kelumy/ThemeContext'

// Importa el servicio de autenticación
import {
    isAuthenticated,
    getCurrentUser,
    getCurrentUserRole,
    isAdmin
} from '@/api/authService'

// ========================================
// COMPONENTE PRINCIPAL - AplicacionKelumy
// ========================================

// Define el componente funcional AplicacionKelumy que es el componente raíz de la aplicación Kelumy
function AplicacionKelumy() {

    // ========================================
    // ESTADO DEL COMPONENTE - Hooks de React
    // ========================================

    // Estado para controlar si el usuario está autenticado
    const [estadoAutenticacion, setEstadoAutenticacion] = useState(() => {
        if (typeof window !== 'undefined') {
            const isAuth = isAuthenticated()
            const user = getCurrentUser()
            const role = getCurrentUserRole()
            return {
                estaAutenticado: isAuth,
                usuario: user,
                rol: role
            }
        }
        return {
            estaAutenticado: false,
            usuario: null,
            rol: null
        }
    })


    // ========================================
    // FUNCIONES - Funciones del componente
    // ========================================

    // Función para manejar el login exitoso
    const manejarLogin = () => {
        const isAuth = isAuthenticated()
        const user = getCurrentUser()
        const role = getCurrentUserRole()

        setEstadoAutenticacion({
            estaAutenticado: isAuth,
            usuario: user,
            rol: role
        })
    }

    // Función para manejar el logout
    const manejarLogout = () => {
        setEstadoAutenticacion({
            estaAutenticado: false,
            usuario: null,
            rol: null
        })
    }

    // ========================================
    // RENDERIZADO - Estructura JSX del componente
    // ========================================

    // Si el usuario no está autenticado, mostrar el login principal por defecto
    if (!estadoAutenticacion.estaAutenticado) {
        return (
            <ThemeProvider>
                <AppProvider>
                    <PaginaLogin alLoguearse={manejarLogin} />
                </AppProvider>
            </ThemeProvider>
        )
    }

    // Si el usuario está autenticado, mostrar el dashboard correspondiente según su rol
    return (
        <ThemeProvider>
            <AppProvider>
                {isAdmin() ? (
                    <PanelControl usuario={estadoAutenticacion.usuario} alDesloguearse={manejarLogout} />
                ) : (
                    <ContenedorPanelEstudiante usuario={estadoAutenticacion.usuario} alDesloguearse={manejarLogout} />
                )}
            </AppProvider>
        </ThemeProvider>
    )
}

// ========================================
// EXPORTACIÓN - Exporta el componente para uso en otros archivos
// ========================================

// Exporta el componente AplicacionKelumy como exportación por defecto
export default AplicacionKelumy
