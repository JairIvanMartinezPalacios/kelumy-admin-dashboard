// ========================================
// SUBCOMPONENTE - Pixel de Seguimiento
// ========================================

import React, { useState } from 'react'
import { Eye, Copy, CheckCircle, Code, Settings, Info } from 'lucide-react'
import { PLATAFORMAS_REDES } from '../utils'

/**
 * Componente para gestionar pixels de seguimiento de redes sociales
 * 
 * @param {Object} props
 * @param {Object} props.pixels - Configuración de pixels actuales
 * @param {Function} props.onGuardarPixel - Función para guardar configuración de pixel
 * @returns {JSX.Element} Pixel de seguimiento
 */
const PixelSeguimiento = ({ pixels = {}, onGuardarPixel }) => {
  // ========================================
  // ESTADO DEL COMPONENTE
  // ========================================
  
  // Estado para los IDs de pixel
  const [pixelIds, setPixelIds] = useState({
    [PLATAFORMAS_REDES.FACEBOOK]: pixels[PLATAFORMAS_REDES.FACEBOOK]?.id || '',
    [PLATAFORMAS_REDES.INSTAGRAM]: pixels[PLATAFORMAS_REDES.INSTAGRAM]?.id || '',
    [PLATAFORMAS_REDES.TWITTER]: pixels[PLATAFORMAS_REDES.TWITTER]?.id || '',
    [PLATAFORMAS_REDES.LINKEDIN]: pixels[PLATAFORMAS_REDES.LINKEDIN]?.id || '',
    [PLATAFORMAS_REDES.TIKTOK]: pixels[PLATAFORMAS_REDES.TIKTOK]?.id || ''
  })
  
  // Estado para controlar qué pixel se está copiando
  const [pixelCopiado, setPixelCopiado] = useState(null)

  // ========================================
  // DATOS DE PIXELS
  // ========================================

  /**
   * Información sobre los pixels de cada plataforma
   */
  const informacionPixels = {
    [PLATAFORMAS_REDES.FACEBOOK]: {
      nombre: 'Facebook Pixel',
      descripcion: 'Rastrea conversiones y optimiza anuncios en Facebook',
      codigoEjemplo: `<!-- Facebook Pixel Code -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', 'TU_PIXEL_ID');
fbq('track', 'PageView');
</script>
<noscript><img height="1" width="1" style="display:none"
src="https://www.facebook.com/tr?id=TU_PIXEL_ID&ev=PageView&noscript=1"
/></noscript>`,
      urlConfig: 'https://business.facebook.com/events_manager'
    },
    [PLATAFORMAS_REDES.INSTAGRAM]: {
      nombre: 'Instagram Pixel',
      descripcion: 'Utiliza el mismo pixel de Facebook para Instagram',
      codigoEjemplo: 'Utiliza el Facebook Pixel (Instagram usa la misma tecnología)',
      urlConfig: 'https://business.facebook.com/events_manager'
    },
    [PLATAFORMAS_REDES.TWITTER]: {
      nombre: 'Twitter Pixel',
      descripcion: 'Rastrea conversiones y optimiza anuncios en Twitter',
      codigoEjemplo: `<!-- Twitter universal website tag code -->
<script>
!function(e,t,n,s,u,a){e.twq||(s=e.twq=function(){s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);
},s.version='1.1',s.queue=[],u=t.createElement(n),u.async=!0,u.src='https://static.ads-twitter.com/uwt.js',
a=t.getElementsByTagName(n)[0],a.parentNode.insertBefore(u,a))}(window,document,'script');
twq('init','TU_PIXEL_ID');
twq('track','PageView');
</script>`,
      urlConfig: 'https://ads.twitter.com/'
    },
    [PLATAFORMAS_REDES.LINKEDIN]: {
      nombre: 'LinkedIn Insight Tag',
      descripcion: 'Rastrea conversiones y optimiza anuncios en LinkedIn',
      codigoEjemplo: `<!-- LinkedIn Insight Tag -->
<script type="text/javascript">
_linkedin_partner_id = "TU_PIXEL_ID";
window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
window._linkedin_data_partner_ids.push(_linkedin_partner_id);
</script><script type="text/javascript">
(function(l) {
if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
window.lintrk.q=[]}
var s = document.getElementsByTagName("script")[0];
var b = document.createElement("script");
b.type = "text/javascript";b.async = true;
b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
s.parentNode.insertBefore(b, s);})(window.lintrk);
</script>
<noscript>
<img height="1" width="1" style="display:none;" alt="" src="https://px.ads.linkedin.com/collect/?pid=TU_PIXEL_ID&fmt=gif" />
</noscript>`,
      urlConfig: 'https://www.linkedin.com/campaignmanager/accounts'
    },
    [PLATAFORMAS_REDES.TIKTOK]: {
      nombre: 'TikTok Pixel',
      descripcion: 'Rastrea conversiones y optimiza anuncios en TikTok',
      codigoEjemplo: `<!-- TikTok Pixel Code -->
<script>
!function (w, d, t) {
  w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};
  ttq.load('TU_PIXEL_ID');
  ttq.page();
}(window, document, 'ttq');
</script>`,
      urlConfig: 'https://ads.tiktok.com/'
    }
  }

  // ========================================
  // MANEJO DE CAMBIOS
  // ========================================

  /**
   * Maneja el cambio en un ID de pixel
   * 
   * @param {string} plataforma - Código de la plataforma
   * @param {string} id - Nuevo ID de pixel
   */
  const handleCambioPixelId = (plataforma, id) => {
    setPixelIds(prev => ({ ...prev, [plataforma]: id }))
  }

  /**
   * Guarda la configuración de un pixel
   * 
   * @param {string} plataforma - Código de la plataforma
   */
  const handleGuardarPixel = (plataforma) => {
    if (!pixelIds[plataforma]?.trim()) {
      alert('El ID del pixel es requerido')
      return
    }

    onGuardarPixel && onGuardarPixel(plataforma, {
      id: pixelIds[plataforma],
      activo: true,
      fechaConfiguracion: new Date().toISOString()
    })

    alert(`Pixel de ${informacionPixels[plataforma]?.nombre} guardado correctamente`)
  }

  /**
   * Copia el código del pixel al portapapeles
   * 
   * @param {string} plataforma - Código de la plataforma
   */
  const copiarCodigo = async (plataforma) => {
    const info = informacionPixels[plataforma]
    if (!info) return

    const codigo = info.codigoEjemplo.replace(/TU_PIXEL_ID/g, pixelIds[plataforma] || 'TU_PIXEL_ID')
    
    try {
      await navigator.clipboard.writeText(codigo)
      setPixelCopiado(plataforma)
      setTimeout(() => setPixelCopiado(null), 2000)
    } catch (err) {
      alert('Error al copiar el código')
    }
  }

  /**
   * Obtiene las clases de color según la plataforma
   * 
   * @param {string} plataforma - Código de la plataforma
   * @returns {string} Clases de color
   */
  const obtenerClasesColor = (plataforma) => {
    const colores = {
      [PLATAFORMAS_REDES.FACEBOOK]: 'bg-blue-500/20 border-blue-500/30',
      [PLATAFORMAS_REDES.INSTAGRAM]: 'bg-pink-500/20 border-pink-500/30',
      [PLATAFORMAS_REDES.TWITTER]: 'bg-sky-500/20 border-sky-500/30',
      [PLATAFORMAS_REDES.LINKEDIN]: 'bg-blue-600/20 border-blue-600/30',
      [PLATAFORMAS_REDES.TIKTOK]: 'bg-black/20 border-white/30'
    }
    return colores[plataforma] || 'bg-white/10 border-white/20'
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 animate-fadeIn">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-cyan-500/20 rounded-lg">
          <Eye className="text-cyan-400" size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Pixel de Seguimiento</h3>
          <p className="text-sm text-white/70">Configura pixels de seguimiento para rastrear conversiones</p>
        </div>
      </div>

      {/* Lista de Pixels */}
      <div className="space-y-4">
        {Object.values(PLATAFORMAS_REDES).filter(p => p !== PLATAFORMAS_REDES.YOUTUBE).map((plataforma, index) => {
          const info = informacionPixels[plataforma]
          if (!info) return null

          return (
            <div
              key={plataforma}
              className={`rounded-lg p-4 border ${obtenerClasesColor(plataforma)} animate-fadeInUp`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-white font-semibold mb-1">{info.nombre}</h4>
                  <p className="text-sm text-white/50">{info.descripcion}</p>
                </div>
                <Code className="text-white/30" size={20} />
              </div>

              {/* Campo de ID de Pixel */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-white mb-2">
                  ID del Pixel
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={pixelIds[plataforma]}
                    onChange={(e) => handleCambioPixelId(plataforma, e.target.value)}
                    placeholder="Ingresa el ID del pixel"
                    className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <button
                    onClick={() => handleGuardarPixel(plataforma)}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-all"
                  >
                    Guardar
                  </button>
                </div>
              </div>

              {/* Código del Pixel */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-white">
                    Código del Pixel
                  </label>
                  <button
                    onClick={() => copiarCodigo(plataforma)}
                    className="flex items-center gap-1 px-3 py-1 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm transition-all"
                  >
                    {pixelCopiado === plataforma ? (
                      <>
                        <CheckCircle size={14} />
                        Copiado
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        Copiar
                      </>
                    )}
                  </button>
                </div>
                <div className="bg-black/30 rounded-lg p-4 border border-white/10">
                  <pre className="text-xs text-white/70 overflow-x-auto">
                    <code>{info.codigoEjemplo.replace(/TU_PIXEL_ID/g, pixelIds[plataforma] || 'TU_PIXEL_ID')}</code>
                  </pre>
                </div>
              </div>

              {/* Link a Configuración */}
              <a
                href={info.urlConfig}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-all"
              >
                <Settings size={14} />
                Configurar pixel en {info.nombre}
              </a>
            </div>
          )
        })}
      </div>

      {/* Información Adicional */}
      <div className="mt-6 bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Info className="text-cyan-400 mt-0.5" size={18} />
          <div>
            <h4 className="text-cyan-300 font-semibold mb-1">¿Qué es un Pixel?</h4>
            <p className="text-sm text-white/70">
              Un pixel de seguimiento es un código que se instala en tu sitio web para rastrear las acciones 
              de los visitantes. Esto te permite medir la efectividad de tus anuncios y optimizar tus campañas 
              de marketing en redes sociales.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PixelSeguimiento


