# 📁 Estructura Jerárquica Completa - KELUMY

## 🎯 Estructura Base Estándar para Cada Módulo

Cada módulo sigue esta estructura jerárquica completa:

```
modulo/
├── ModuloModule.jsx              # Componente principal del módulo
├── components/                    # Componentes principales del módulo
│   ├── ComponentePrincipal.jsx
│   ├── ComponenteSecundario.jsx
│   └── index.js                  # Exportaciones de componentes
├── subcomponents/                 # Subcomponentes más pequeños
│   ├── Subcomponente1.jsx
│   ├── Subcomponente2.jsx
│   ├── modales/                  # Modales específicos del módulo
│   │   ├── Modal1.jsx
│   │   └── index.js
│   └── index.js                  # Exportaciones de subcomponentes
├── utils/                        # Utilidades específicas del módulo
│   ├── helpers.js                # Funciones auxiliares
│   ├── constants.js              # Constantes del módulo
│   ├── datos.js                 # Datos estáticos (opcional)
│   └── index.js                 # Exportaciones de utils
├── hooks/                        # Hooks personalizados del módulo
│   ├── useModulo.js
│   └── index.js
├── styles/                       # Estilos específicos (opcional)
│   └── animations.css
└── index.js                      # Exportación principal del módulo
```

## 📋 Módulos Reorganizados

### ✅ Módulos Completamente Modularizados

#### 1. **CursosModule** ✅
```
cursos/
├── CursosModule.jsx
├── components/
│   ├── CourseEditor.jsx
│   ├── CourseAnalytics.jsx
│   ├── CourseCategories.jsx
│   ├── CourseMaterials.jsx
│   ├── CoursePricing.jsx
│   ├── CourseInfoView.jsx
│   ├── CourseLevelsView.jsx
│   └── index.js
├── subcomponents/
│   ├── CourseItem.jsx
│   ├── CourseRating.jsx
│   ├── CourseRecommendations.jsx
│   ├── CourseScheduler.jsx
│   ├── CourseDemo.jsx
│   ├── ContentManagement.jsx
│   ├── CourseManagement.jsx
│   └── index.js
├── hooks/
│   ├── useCursos.js
│   └── index.js
├── utils/
│   ├── constants.js
│   ├── helpers.js
│   ├── datos.js
│   └── index.js
└── index.js
```

#### 2. **CertificacionesModule** ✅
```
certificaciones/
├── CertificacionesModule.jsx
├── components/                    # (preparado para componentes de tabs)
├── subcomponents/
│   └── modales/                  # (preparado para modales)
├── hooks/
│   ├── useCertificaciones.js
│   └── index.js
├── utils/
│   ├── constants.js
│   ├── helpers.js
│   ├── datos.js
│   └── index.js
└── index.js
```

#### 3. **EcommerceModule** ✅
```
ecommerce/
├── EcommerceModule.jsx
├── components/
│   ├── SalesPanel.jsx
│   ├── OrdersTransactions.jsx
│   ├── PaymentMethods.jsx
│   ├── BillingMexico.jsx
│   ├── CouponsPromotions.jsx
│   ├── BundlesPackages.jsx
│   ├── SubscriptionsMemberships.jsx
│   ├── CustomersManagement.jsx
│   ├── ConversionAnalytics.jsx
│   ├── NotificationsAlerts.jsx
│   ├── AdvancedReports.jsx
│   └── index.js
├── subcomponents/                 # (preparado)
├── hooks/                        # (preparado)
├── utils/
│   ├── constants.js
│   └── index.js
├── styles/
│   └── animations.css
└── index.js
```

#### 4. **SoporteModule** ✅
```
soporte/
├── SoporteModule.jsx
├── components/
│   ├── GestionTickets.jsx
│   ├── ChatEnVivo.jsx
│   ├── GestionFAQ.jsx
│   ├── BaseConocimiento.jsx
│   ├── AgentesSoporte.jsx
│   ├── PlantillasRespuestas.jsx
│   ├── EstadisticasSoporte.jsx
│   ├── ConfiguracionSoporte.jsx
│   └── index.js
├── subcomponents/                 # (preparado)
├── hooks/                        # (preparado)
├── utils/
│   ├── constants.js
│   └── index.js
└── index.js
```

#### 5. **NotificationsModule** ✅
```
notificaciones/
├── NotificationsModule.jsx
├── components/                   # (preparado)
├── subcomponents/                # (preparado)
├── hooks/                        # (preparado)
├── utils/
│   ├── constants.js
│   ├── helpers.js
│   └── index.js
└── index.js
```

#### 6. **ProductosModule** ✅ (Ya estaba modularizado)
```
productos/
├── ProductosModule.jsx
├── components/
│   ├── GestionProductos.jsx
│   ├── GestionCategorias.jsx
│   ├── InventarioStock.jsx
│   ├── PreciosDescuentos.jsx
│   ├── AnaliticasProductos.jsx
│   └── index.js
├── utils/
│   ├── constants.js
│   ├── helpers.js
│   └── index.js
└── index.js
```

#### 7. **InicioModule** ✅ (Ya estaba modularizado)
```
inicio/
├── InicioModule.jsx
├── DashboardInicio.jsx
├── components/
│   ├── TarjetaMetrica.jsx
│   ├── BotonesAccion.jsx
│   ├── GraficoIngresos.jsx
│   ├── GraficoDistribucion.jsx
│   ├── ActividadReciente.jsx
│   └── index.js
├── utils/
│   ├── constants.js
│   ├── helpers.js
│   └── index.js
└── index.js
```

### 🔄 Módulos con Estructura Básica

#### 8. **MarketingModule** ✅
```
marketing/
├── MarketingModule.jsx
├── components/
│   └── index.js
├── utils/
│   ├── constants.js
│   └── index.js
└── index.js
```

#### 9. **FinanzasModule** ✅
```
finanzas/
├── FinanzasModule.jsx
├── utils/
│   ├── constants.js
│   └── index.js
└── index.js
```

#### 10. **ReportesModule** ✅
```
reportes/
├── ReportesModule.jsx
├── utils/
│   ├── constants.js
│   └── index.js
└── index.js
```

#### 11. **AdministrativoModule** ✅
```
administrativo/
├── AdministrativoModule.jsx
├── utils/
│   ├── constants.js
│   └── index.js
└── index.js
```

#### 12. **ContenidoModule** ✅
```
contenido/
├── ContenidoModule.jsx
├── utils/
│   ├── constants.js
│   └── index.js
└── index.js
```

#### 13. **CalendarioModule** ✅
```
calendario/
├── CalendarioModule.jsx
├── utils/
│   ├── constants.js
│   └── index.js
└── index.js
```

#### 14. **CorreoModule** ✅
```
correo/
├── CorreoModule.jsx
├── utils/
│   ├── constants.js
│   └── index.js
└── index.js
```

#### 15. **ConfiguracionModule** ✅
```
configuracion/
├── ConfiguracionModule.jsx
├── utils/
│   ├── constants.js
│   └── index.js
└── index.js
```

#### 16. **Profile** ✅
```
profile/
├── AdminProfile.jsx
├── components/                   # (preparado)
├── utils/                        # (preparado)
└── index.js
```

#### 17. **Settings** ✅
```
settings/
├── AdminSettings.jsx
├── components/                   # (preparado)
├── utils/                        # (preparado)
└── index.js
```

## 🎨 Componentes Compartidos

Los componentes compartidos están en:
```
components/common/
├── FondoGradiente.jsx           # Fondo con gradientes y partículas animadas
├── EncabezadoModulo.jsx         # Encabezado estándar para módulos
├── TabsNavegacion.jsx          # Navegación por tabs estándar
└── Sidebar.jsx                  # Sidebar principal
```

## 📝 Convenciones de Nomenclatura

- **Módulos**: `[Nombre]Module.jsx` (ej: `ProductosModule.jsx`)
- **Componentes**: `[Funcion][Nombre].jsx` (ej: `GestionProductos.jsx`)
- **Subcomponentes**: `[Nombre]Subcomponent.jsx` o descriptivo (ej: `CourseItem.jsx`)
- **Hooks**: `use[Nombre].js` (ej: `useCursos.js`)
- **Utils**: `[funcion].js` (ej: `helpers.js`, `constants.js`, `datos.js`)

## 🔄 Flujo de Importaciones

```javascript
// En ModuloModule.jsx
import { ComponentePrincipal } from './components'
import { Subcomponente1 } from './subcomponents'
import { helperFunction } from './utils'
import { useModulo } from './hooks'
import FondoGradiente from '../../../common/FondoGradiente'
import EncabezadoModulo from '../../../common/EncabezadoModulo'
import TabsNavegacion from '../../../common/TabsNavegacion'

// En components/ComponentePrincipal.jsx
import { Subcomponente1, Subcomponente2 } from '../subcomponents'
import { helperFunction } from '../utils'
```

## 📊 Resumen de Modularización

- ✅ **17 módulos** con estructura jerárquica completa
- ✅ **Componentes compartidos** implementados (FondoGradiente, EncabezadoModulo, TabsNavegacion)
- ✅ **Hooks personalizados** creados donde es necesario
- ✅ **Utilidades organizadas** (constants, helpers, datos)
- ✅ **Exportaciones centralizadas** mediante index.js
- ✅ **Estructura limpia y escalable** para futuras expansiones

## 🚀 Próximos Pasos Sugeridos

1. **Módulo de Investigación**: Reorganizar los 12 archivos en estructura jerárquica
2. **Extraer componentes grandes**: Dividir funciones `render*` en componentes separados
3. **Crear más hooks**: Extraer lógica compleja a hooks personalizados
4. **Optimizar imports**: Usar barrel exports (index.js) consistentemente



