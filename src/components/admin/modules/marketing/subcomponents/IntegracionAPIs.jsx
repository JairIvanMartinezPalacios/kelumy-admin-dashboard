// ========================================
// SUBCOMPONENTE - Integración con APIs de Redes Sociales
// ========================================

import React, { useState } from 'react'
import { Link, CheckCircle, XCircle, RefreshCw, Settings } from 'lucide-react'
import { PLATAFORMAS_REDES } from '../utils'

/**
 * Componente para gestionar la integración con APIs de redes sociales
 * 
 * @param {Object} props
 * @param {Object} props.conexiones - Estado de las conexiones actuales
 * @param {Function} props.onConectar - Función para conectar una plataforma
 * @param {Function} props.onDesconectar - Función para desconectar una plataforma
 * @returns {JSX.Element} Integración con APIs
 */
const IntegracionAPIs = ({ conexiones = {}, onConectar, onDesconectar }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado para las credenciales de conexión
  const [credenciales, setCredenciales] = useState({})
  
  // Estado para controlar qué plataforma se está configurando
  const [plataformaConfigurando, setPlataformaConfigurando] = useState(null)

  // ========================================
  // DATOS DE PLATAFORMAS
  // ========================================

  /**
   * Obtiene la información de cada plataforma
   */
  const informacionPlataformas = {
    [PLATAFORMAS_REDES.FACEBOOK]: {
      nombre: 'Facebook',
      descripcion: 'Conecta tu cuenta de Facebook para publicar y analizar',
      color: 'blue',
      icono: '📘',
      urlApi: 'https://developers.facebook.com/'
    },
    [PLATAFORMAS_REDES.INSTAGRAM]: {
      nombre: 'Instagram',
      descripcion: 'Conecta tu cuenta de Instagram para publicar y analizar',
      color: 'pink',
      icono: '📷',
      urlApi: 'https://developers.facebook.com/docs/instagram-api/'
    },
    [PLATAFORMAS_REDES.TWITTER]: {
      nombre: 'Twitter',
      descripcion: 'Conecta tu cuenta de Twitter para publicar y analizar',
      color: 'sky',
      icono: '🐦',
      urlApi: 'https://developer.twitter.com/'
    },
    [PLATAFORMAS_REDES.LINKEDIN]: {
      nombre: 'LinkedIn',
      descripcion: 'Conecta tu cuenta de LinkedIn para publicar y analizar',
      color: 'blue',
      icono: '💼',
      urlApi: 'https://www.linkedin.com/developers/'
    },
    [PLATAFORMAS_REDES.TIKTOK]: {
      nombre: 'TikTok',
      descripcion: 'Conecta tu cuenta de TikTok para publicar y analizar',
      color: 'black',
      icono: '🎵',
      urlApi: 'https://developers.tiktok.com/'
    },
    [PLATAFORMAS_REDES.YOUTUBE]: {
      nombre: 'YouTube',
      descripcion: 'Conecta tu cuenta de YouTube para publicar y analizar',
      color: 'red',
      icono: '📺',
      urlApi: 'https://developers.google.com/youtube'
    }
  }

  // ========================================
  // MANEJO DE CAMBIOS
  // ========================================

  /**
   * Maneja la conexión a una plataforma
   * 
   * @param {string} plataforma - Código de la plataforma
   */
  const handleConectar = (plataforma) => {
    // En producción, aquí se haría la autenticación OAuth real
    // Por ahora, simulamos la conexión
    setPlataformaConfigurando(plataforma)
    
    // Simular proceso de autenticación
    setTimeout(() => {
      onConectar && onConectar(plataforma, {
        token: 'token_simulado_' + plataforma,
        fechaConexion: new Date().toISOString()
      })
      setPlataformaConfigurando(null)
    }, 1500)
  }

  /**
   * Maneja la desconexión de una plataforma
   * 
   * @param {string} plataforma - Código de la plataforma
   */
  const handleDesconectar = (plataforma) => {
    if (confirm(`¿Estás seguro de desconectar ${informacionPlataformas[plataforma]?.nombre}?`)) {
      onDesconectar && onDesconectar(plataforma)
    }
  }

  /**
   * Obtiene el estado de conexión de una plataforma
   * 
   * @param {string} plataforma - Código de la plataforma
   * @returns {boolean} Si está conectada
   */
  const estaConectada = (plataforma) => {
    return conexiones[plataforma]?.conectada === true
  }

  /**
   * Obtiene las clases de color según la plataforma
   * 
   * @param {string} plataforma - Código de la plataforma
   * @returns {string} Clases de color
   */
  const obtenerClasesColor = (plataforma) => {
    const info = informacionPlataformas[plataforma]
    if (!info) return 'bg-white/10 border-white/20'
    
    const colores = {
      blue: 'bg-blue-500/20 border-blue-500/30',
      pink: 'bg-pink-500/20 border-pink-500/30',
      sky: 'bg-sky-500/20 border-sky-500/30',
      red: 'bg-red-500/20 border-red-500/30',
      black: 'bg-black/20 border-white/30'
    }
    
    return colores[info.color] || 'bg-white/10 border-white/20'
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-orange-500/20 rounded-lg">
          <Link className="text-orange-400" size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Integración con APIs</h3>
          <p className="text-sm text-white/70">Conecta tus cuentas de redes sociales para automatizar publicaciones</p>
        </div>
      </div>

      {/* Lista de Plataformas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.values(PLATAFORMAS_REDES).map((plataforma, index) => {
          const info = informacionPlataformas[plataforma]
          const conectada = estaConectada(plataforma)
          const configurando = plataformaConfigurando === plataforma

          return (
            <div
              key={plataforma}
              className={`rounded-lg p-4 border ${obtenerClasesColor(plataforma)} animate-fadeInUp`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{info.icono}</span>
                  <div>
                    <h4 className="text-white font-semibold">{info.nombre}</h4>
                    <p className="text-xs text-white/50">{info.descripcion}</p>
                  </div>
                </div>
                {conectada ? (
                  <CheckCircle className="text-green-400 flex-shrink-0" size={20} />
                ) : (
                  <XCircle className="text-red-400 flex-shrink-0" size={20} />
                )}
              </div>

              {/* Estado de Conexión */}
              <div className="mb-4">
                {conectada ? (
                  <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-green-400 font-medium">Conectado</p>
                        <p className="text-xs text-white/50 mt-1">
                          Conectado el {new Date(conexiones[plataforma]?.fechaConexion).toLocaleDateString()}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDesconectar(plataforma)}
                        className="px-3 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg text-sm transition-all"
                      >
                        Desconectar
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                    <p className="text-sm text-red-400 font-medium">No conectado</p>
                  </div>
                )}
              </div>

              {/* Botón de Acción */}
              {!conectada && (
                <button
                  onClick={() => handleConectar(plataforma)}
                  disabled={configurando}
                  className="w-full px-4 py-2 bg-white/10 hover:bg-white/20 disabled:bg-white/5 disabled:cursor-not-allowed text-white rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  {configurando ? (
                    <>
                      <RefreshCw className="animate-spin" size={16} />
                      Conectando...
                    </>
                  ) : (
                    <>
                      <Link size={16} />
                      Conectar
                    </>
                  )}
                </button>
              )}

              {/* Link a Documentación */}
              <a
                href={info.urlApi}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center gap-2 text-xs text-white/50 hover:text-white transition-all"
              >
                <Settings size={12} />
                Ver documentación de la API
              </a>
            </div>
          )
        })}
      </div>

      {/* Información Adicional */}
      <div className="mt-6 bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
        <p className="text-sm text-white/70">
          <strong className="text-blue-300">Nota:</strong> La conexión con las APIs de redes sociales utiliza OAuth 2.0 
          para autenticación segura. Necesitarás crear aplicaciones en cada plataforma y configurar las credenciales 
          correspondientes.
        </p>
      </div>
    </div>
  )
}

export default IntegracionAPIs


