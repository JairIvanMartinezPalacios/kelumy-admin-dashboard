# 📁 Estructura Modular Estándar - KELUMY

## 🎯 Estructura Base para Cada Módulo

Cada módulo debe seguir esta estructura estándar:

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
│   └── index.js                  # Exportaciones de subcomponentes
├── utils/                        # Utilidades específicas del módulo
│   ├── helpers.js                # Funciones auxiliares
│   ├── constants.js              # Constantes del módulo
│   └── index.js                 # Exportaciones de utils
├── hooks/                        # Hooks personalizados del módulo
│   ├── useModulo.js
│   └── index.js
├── types/                        # Tipos TypeScript (si aplica)
│   └── index.ts
└── index.js                      # Exportación principal del módulo
```

## 📋 Ejemplo: Estructura del Módulo de Productos

```
productos/
├── ProductosModule.jsx           # Módulo principal
├── components/                    # Componentes principales
│   ├── GestionProductos.jsx
│   ├── GestionCategorias.jsx
│   ├── InventarioStock.jsx
│   ├── PreciosDescuentos.jsx
│   ├── AnaliticasProductos.jsx
│   └── index.js
├── subcomponents/                 # Subcomponentes
│   ├── CardProducto.jsx
│   ├── FormularioProducto.jsx
│   ├── FiltrosProductos.jsx
│   ├── TablaProductos.jsx
│   └── index.js
├── utils/                        # Utilidades
│   ├── helpers.js                # Funciones de formato, validación, etc.
│   ├── constants.js             # Constantes (estados, tipos, etc.)
│   └── index.js
├── hooks/                        # Hooks personalizados
│   ├── useProductos.js          # Hook para gestión de productos
│   ├── useInventario.js         # Hook para inventario
│   └── index.js
└── index.js                      # Exportación principal
```

## 🎨 Componentes Compartidos

Los componentes compartidos están en:
```
components/common/
├── FondoGradiente.jsx
├── EncabezadoModulo.jsx
├── TabsNavegacion.jsx
└── index.js
```

## 📝 Convenciones de Nomenclatura

- **Módulos**: `[Nombre]Module.jsx` (ej: `ProductosModule.jsx`)
- **Componentes**: `[Nombre]Component.jsx` o `[Funcion][Nombre].jsx` (ej: `GestionProductos.jsx`)
- **Subcomponentes**: `[Nombre]Subcomponent.jsx` o descriptivo (ej: `CardProducto.jsx`)
- **Hooks**: `use[Nombre].js` (ej: `useProductos.js`)
- **Utils**: `[funcion].js` (ej: `helpers.js`, `constants.js`)

## 🔄 Flujo de Importaciones

```javascript
// En ModuloModule.jsx
import { ComponentePrincipal } from './components'
import { Subcomponente1 } from './subcomponents'
import { helperFunction } from './utils'
import { useModulo } from './hooks'

// En components/ComponentePrincipal.jsx
import { Subcomponente1, Subcomponente2 } from '../subcomponents'
import { helperFunction } from '../utils'
```

