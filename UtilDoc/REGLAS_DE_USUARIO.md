# 📋 REGLAS DE USUARIO - KELUMY

Este documento contiene todas las reglas, convenciones e instrucciones que deben seguirse en el desarrollo del proyecto Kelumy.

---

## 🎯 REGLAS FUNDAMENTALES

### 1. Metodología de Desarrollo
- **Siempre usar la metodología Modelo Vista Controlador (MVC)** para el proyecto
- Separar claramente la lógica de negocio, la presentación y el control

### 2. Gestión de Tareas
- **Gestionar minuciosamente los planes y listas To-Do** para hacer un trabajo limpio y organizado
- Usar el sistema de To-Do para rastrear el progreso
- Marcar las tareas como completadas cuando se finalicen

### 3. Idioma y Comunicación
- **Always respond in Spanish** - Siempre responder en español
- Todos los comentarios, documentación y mensajes deben estar en español

---

## 📁 CONVENCIONES DE NOMENCLATURA

### Regla CRÍTICA: Nombres en Español
- **ABSOLUTAMENTE TODOS los nuevos archivos, sea cualquier formato, deben tener nombres en español**
- Esta es una regla muy importante y no debe olvidarse
- Aplica a:
  - Archivos de componentes (`.jsx`, `.js`)
  - Archivos de utilidades (`.js`, `.ts`)
  - Archivos de estilos (`.css`)
  - Archivos de configuración (`.json`, `.md`)
  - Cualquier otro tipo de archivo

### Ejemplos Correctos:
```
✅ CampanasMarketing.jsx
✅ EmailsMarketing.jsx
✅ ayudantes.js
✅ formateadores.js
✅ constantes.js
✅ AnaliticasMarketing.jsx
```

### Ejemplos Incorrectos:
```
❌ CampaignsMarketing.jsx
❌ EmailMarketing.jsx
❌ helpers.js
❌ formatters.js
❌ constants.js
```

### Reorganización de Archivos Existentes
- Si existen archivos en inglés, **copiarlos y crear nuevos nombres de archivos en español**
- **Eliminar los que estaban en inglés pero conservando todo el código**
- Actualizar todas las importaciones para usar los nuevos nombres

---

## 🎨 REGLAS DE ESPACIADO Y DISEÑO

### Espaciado entre Secciones
- **Todas las secciones principales** deben tener un margen superior de `mt-6` (24px) para separarlas visualmente
- Esto aplica a:
  - Grids de tarjetas de métricas
  - Secciones de gráficos
  - Secciones de datos tabulares
  - Cualquier bloque de contenido independiente

### Espaciado Interno en Grids
- Los grids deben usar `gap-6` (24px) entre elementos
- Ejemplo: `<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">`

### Estructura Recomendada

```jsx
<div className="min-h-screen relative overflow-hidden pb-8">
  {/* Encabezado */}
  <div className="...">
    {/* Contenido del encabezado */}
  </div>
  
  {/* Sección 1 - Métricas */}
  <div className="grid ... gap-6 mt-6">
    {/* Tarjetas */}
  </div>
  
  {/* Sección 2 - Gráficos */}
  <div className="grid ... gap-6 mt-6">
    {/* Gráficos */}
  </div>
  
  {/* Sección 3 - Datos */}
  <div className="grid ... gap-6 mt-6">
    {/* Contenido */}
  </div>
  
  {/* Sección 4 - Tablas */}
  <div className="... mt-6">
    {/* Tabla */}
  </div>
</div>
```

### Reglas de Espaciado Específicas
- **No usar `space-y-6` en contenedores complejos**, preferir `mt-6` explícito en cada sección
- El contenedor principal debe tener `pb-8` para espacio al final
- Mantener consistencia: todas las secciones deben tener el mismo espaciado vertical

### Ejemplos de Aplicación

✅ **Correcto:**
```jsx
<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
  <MetricCard ... />
  <MetricCard ... />
  <MetricCard ... />
</div>

<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
  <ChartCard ... />
  <DataCard ... />
</div>
```

❌ **Incorrecto:**
```jsx
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  <MetricCard ... />
</div>

<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
  <ChartCard ... />
</div>
```

---

## 🧩 ORGANIZACIÓN DE COMPONENTES

### Separación de Componentes
- **Hacer los componentes restantes de manera separada** para tener un orden de las funciones que se vayan desarrollando
- Cada componente debe tener su propio archivo
- Mantener una estructura modular y escalable

### Separación de Subcomponentes (REGLA CRÍTICA)
- **Los componentes y subcomponentes DEBEN ir fuera del archivo principal**
- **NO hacer archivos grandes con todo el código dentro**
- **Hacerlo seccionado y modular** para mantener el código limpio y organizado
- **Ejemplos de subcomponentes a extraer:**
  - Modales (crear, editar, ver, confirmar eliminación)
  - Cards o tarjetas individuales
  - Formularios complejos
  - Filtros y búsquedas
  - Listas y tablas
  - Cualquier sección que pueda ser reutilizable o independiente

### Archivos Individuales (REGLA CRÍTICA)
- **CADA función, componente, subcomponente o componente de subcomponente DEBE tener su propio archivo individual**
- **NO agrupar múltiples componentes o funciones en un solo archivo**
- **Crear un archivo separado para cada elemento** y luego importarlo donde se necesite usar
- **Esto aplica a:**
  - Funciones utilitarias (cada función en su propio archivo o agrupadas lógicamente por tipo)
  - Componentes React (cada componente en su propio archivo `.jsx`)
  - Subcomponentes (cada subcomponente en su propio archivo `.jsx`)
  - Componentes dentro de subcomponentes (si un subcomponente tiene componentes internos complejos, extraerlos también)
  - Hooks personalizados (cada hook en su propio archivo)
  - Utilidades específicas (agrupar por funcionalidad, pero mantener separadas)

### Reglas de Creación de Archivos Individuales
1. **Un componente = Un archivo**
   - Cada componente React debe estar en su propio archivo
   - Nombre del archivo debe coincidir con el nombre del componente (PascalCase)

2. **Un subcomponente = Un archivo**
   - Cada subcomponente debe estar en su propio archivo dentro de `subcomponents/`
   - Ejemplo: `ModalCrearCampana.jsx`, `CardCampana.jsx`, `FiltrosCampanas.jsx`

3. **Funciones utilitarias = Archivos agrupados por tipo**
   - Las funciones relacionadas pueden estar en el mismo archivo
   - Ejemplo: `ayudantes.js` (validaciones, cálculos), `formateadores.js` (formateo de datos)
   - Si una función es muy compleja o grande, considerar su propio archivo

4. **Importar donde se necesite**
   - Después de crear el archivo individual, importarlo en los componentes que lo necesiten
   - Usar exportaciones centralizadas desde `index.js` cuando sea apropiado

### Ejemplos de Estructura Correcta

✅ **Correcto - Archivos Individuales:**
```
marketing/
├── components/
│   ├── CampanasMarketing.jsx      # Componente principal
│   ├── EmailsMarketing.jsx        # Componente principal
│   └── AnaliticasMarketing.jsx    # Componente principal
├── subcomponents/
│   ├── ModalCrearCampana.jsx      # Un archivo por modal
│   ├── ModalEditarCampana.jsx     # Un archivo por modal
│   ├── ModalVistaCampana.jsx      # Un archivo por modal
│   ├── CardCampana.jsx            # Un archivo por card
│   ├── FiltrosCampanas.jsx        # Un archivo por filtro
│   ├── ListaPlantillas.jsx        # Un archivo por lista
│   ├── ListaEnvios.jsx            # Un archivo por lista
│   ├── VistaMetricasEmail.jsx     # Un archivo por vista
│   └── EditorSimpleEmail.jsx      # Un archivo por editor
└── utils/
    ├── ayudantes.js               # Funciones de ayuda agrupadas
    ├── formateadores.js           # Funciones de formateo agrupadas
    └── constantes.js              # Constantes agrupadas
```

❌ **Incorrecto - Múltiples Componentes en un Archivo:**
```
marketing/
├── components/
│   └── CampanasMarketing.jsx       # ❌ Contiene modales, cards, filtros dentro
└── utils/
    └── helpers.js                 # ❌ Contiene todas las funciones mezcladas
```

### Beneficios de Archivos Individuales
- **Mantenibilidad:** Fácil encontrar y modificar código específico
- **Reutilización:** Componentes y funciones pueden importarse donde se necesiten
- **Escalabilidad:** Fácil agregar nuevos componentes sin afectar existentes
- **Colaboración:** Múltiples desarrolladores pueden trabajar sin conflictos
- **Testing:** Más fácil testear componentes individuales
- **Código limpio:** Archivos más pequeños y enfocados en una responsabilidad

### Reorganización de Código Existente
- **Si ya existen los componentes o subcomponentes**, crear los archivos nuevos
- **Mover el código** del componente principal al nuevo archivo
- **Eliminarlo del código principal** para tener mayor limpieza del código
- **Únicamente se reemplaza importando el archivo y llamando al componente**
- **Objetivo:** Reducir el tamaño de los archivos principales y mejorar la mantenibilidad

### Estructura de Carpetas Recomendada
```
modulo/
├── ModuloModule.jsx          # Componente principal (limpio y modular)
├── components/                # Componentes principales
│   ├── ComponentePrincipal.jsx
│   └── index.js
├── subcomponents/            # Subcomponentes (OBLIGATORIO para código modular)
│   ├── Subcomponente1.jsx   # Modales, Cards, Formularios, Filtros, etc.
│   ├── Subcomponente2.jsx
│   └── index.js              # Exportaciones centralizadas
├── utils/                    # Utilidades
│   ├── ayudantes.js
│   ├── formateadores.js
│   ├── constantes.js
│   └── index.js
└── index.js                  # Exportación principal
```

### Ejemplo de Refactorización
**ANTES (Incorrecto):**
```jsx
// ComponentePrincipal.jsx - 1000+ líneas con todo el código
const ComponentePrincipal = () => {
  // ... 500 líneas de estado y lógica ...
  
  return (
    <div>
      {/* ... 200 líneas de JSX con modales, cards, filtros, etc. ... */}
    </div>
  )
}
```

**DESPUÉS (Correcto):**
```jsx
// ComponentePrincipal.jsx - 300-400 líneas, limpio y modular
import { Filtros, CardItem, ModalCrear, ModalVer } from '../subcomponents'

const ComponentePrincipal = () => {
  // ... solo estado y lógica principal ...
  
  return (
    <div>
      <Filtros {...props} />
      <CardItem {...props} />
      <ModalCrear {...props} />
      <ModalVer {...props} />
    </div>
  )
}
```

---

## 🎯 NAVEGACIÓN CON SCROLL HORIZONTAL

### Botones de Navegación Horizontal (REGLA IMPORTANTE)
- **Los componentes con tabs o navegación horizontal que pueden tener más opciones de las visibles DEBEN incluir botones de scroll**
- Los botones deben aparecer solo cuando hay más contenido del que cabe en el ancho visible
- Los botones deben ocultarse cuando se alcanza el inicio o el final del scroll

### Configuración Requerida para Scroll Horizontal

#### Estructura del Contenedor
```jsx
<div className="flex items-center gap-2">
  {/* Botón izquierdo - solo visible cuando hay scroll hacia la izquierda */}
  {showLeftButton && (
    <button
      onClick={() => scrollTabs('left')}
      className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-300 flex-shrink-0 z-10 hover:scale-110 active:scale-95 hover:shadow-lg hover:shadow-purple-500/30"
    >
      <ChevronLeft className="w-5 h-5 text-white" />
    </button>
  )}
  
  {/* Contenedor con scroll */}
  <div
    ref={scrollContainerRef}
    className="flex-1 overflow-x-auto scrollbar-hide"
    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
  >
    {/* Contenedor interno - IMPORTANTE: usar width: max-content */}
    <div 
      ref={tabsContainerRef}
      className="flex space-x-1 bg-white/10 backdrop-blur-xl rounded-xl p-1 border border-white/20 relative overflow-hidden"
      style={{ width: 'max-content', minWidth: '100%' }}
    >
      {/* Tabs aquí */}
    </div>
  </div>
  
  {/* Botón derecho - solo visible cuando hay scroll hacia la derecha */}
  {showRightButton && (
    <button
      onClick={() => scrollTabs('right')}
      className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-300 flex-shrink-0 z-10 hover:scale-110 active:scale-95 hover:shadow-lg hover:shadow-purple-500/30"
    >
      <ChevronRight className="w-5 h-5 text-white" />
    </button>
  )}
</div>
```

#### Función de Verificación de Botones
```javascript
const checkScrollButtons = () => {
  if (scrollContainerRef.current && tabsContainerRef.current) {
    const container = scrollContainerRef.current
    const tabsContainer = tabsContainerRef.current
    
    // Verificar si hay scroll disponible
    const hasHorizontalScroll = tabsContainer.scrollWidth > container.clientWidth
    
    if (hasHorizontalScroll) {
      const scrollLeft = container.scrollLeft
      const scrollWidth = tabsContainer.scrollWidth
      const clientWidth = container.clientWidth
      const maxScroll = scrollWidth - clientWidth
      
      // Tolerancia de 5px para evitar falsos positivos
      const isAtStart = scrollLeft <= 5
      const isAtEnd = scrollLeft >= maxScroll - 5
      
      setShowLeftButton(!isAtStart)
      setShowRightButton(!isAtEnd)
    } else {
      setShowLeftButton(false)
      setShowRightButton(false)
    }
  }
}
```

#### Función de Scroll
```javascript
const scrollTabs = (direction) => {
  if (scrollContainerRef.current) {
    const scrollAmount = 300
    const currentScroll = scrollContainerRef.current.scrollLeft
    const newScroll = direction === 'left' 
      ? currentScroll - scrollAmount 
      : currentScroll + scrollAmount
    
    scrollContainerRef.current.scrollTo({
      left: newScroll,
      behavior: 'smooth'
    })
    
    // Verificar botones después del scroll
    setTimeout(() => {
      checkScrollButtons()
    }, 300)
  }
}
```

### Reglas Críticas para Scroll Horizontal
1. **El contenedor interno DEBE usar `width: max-content` con `minWidth: 100%`** - NO usar `w-full` que fuerza el ancho al contenedor padre
2. **Usar `scrollTo` en lugar de `scrollBy`** para mayor precisión
3. **Incluir tolerancia de 5px** en la verificación de posición para evitar falsos positivos
4. **Verificar botones después del scroll** con un delay adecuado (300ms)
5. **Los botones deben tener `flex-shrink-0` y `z-10`** para mantener su tamaño y estar por encima del contenido
6. **Agregar event listeners** para `scroll` y `resize` para actualizar los botones dinámicamente

### Ejemplo de useEffect para Scroll
```javascript
useEffect(() => {
  checkScrollButtons()
  
  const handleResize = () => {
    checkScrollButtons()
  }
  
  const handleScroll = () => {
    checkScrollButtons()
  }
  
  window.addEventListener('resize', handleResize)
  if (scrollContainerRef.current) {
    scrollContainerRef.current.addEventListener('scroll', handleScroll)
  }
  
  const timeoutId = setTimeout(() => {
    checkScrollButtons()
  }, 100)
  
  return () => {
    window.removeEventListener('resize', handleResize)
    if (scrollContainerRef.current) {
      scrollContainerRef.current.removeEventListener('scroll', handleScroll)
    }
    clearTimeout(timeoutId)
  }
}, [activeSection]) // Dependencias según corresponda
```

---

## 📋 CONFIGURACIÓN DE SELECTS (REGLA IMPORTANTE)

### Problema: Opciones de Select No Visibles
- **Las opciones de los elementos `<select>` pueden aparecer en blanco o no visibles** en fondos oscuros
- Esto ocurre porque los navegadores aplican estilos por defecto que no son compatibles con temas oscuros
- **Solución obligatoria:** Aplicar estilos específicos a todos los selects y sus opciones

### Configuración Requerida para Selects

#### Estructura del Select
```jsx
<select
  value={valor}
  onChange={(e) => handleChange(e.target.value)}
  className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
  style={{ color: 'white' }}
>
  <option value="valor1" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Opción 1</option>
  <option value="valor2" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Opción 2</option>
  <option value="valor3" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Opción 3</option>
</select>
```

### Reglas Críticas para Selects
1. **Agregar clases Tailwind:** `[&>option]:bg-gray-800 [&>option]:text-white` al elemento select
2. **Agregar estilo inline al select:** `style={{ color: 'white' }}` para asegurar que el texto seleccionado sea visible
3. **Agregar estilo inline a cada opción:** `style={{ backgroundColor: '#1f2937', color: '#ffffff' }}` en cada `<option>`
4. **Color de fondo:** Usar `#1f2937` (gray-800) para el fondo de las opciones
5. **Color de texto:** Usar `#ffffff` (blanco) para el texto de las opciones

### Ejemplo Completo

✅ **Correcto:**
```jsx
<select
  value={formatoExportacion}
  onChange={(e) => setFormatoExportacion(e.target.value)}
  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 [&>option]:bg-gray-800 [&>option]:text-white"
  style={{ color: 'white' }}
>
  <option value="pdf" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>PDF</option>
  <option value="excel" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Excel (.xlsx)</option>
  <option value="csv" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>CSV</option>
</select>
```

❌ **Incorrecto:**
```jsx
<select
  value={formatoExportacion}
  onChange={(e) => setFormatoExportacion(e.target.value)}
  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
>
  <option value="pdf">PDF</option>
  <option value="excel">Excel</option>
  <option value="csv">CSV</option>
</select>
```

### Componentes que Requieren Esta Configuración
- Todos los elementos `<select>` en el proyecto
- Selects en formularios
- Selects en filtros
- Selects en modales
- Selects en componentes de configuración
- Cualquier dropdown o lista desplegable

### Checklist para Selects
Antes de considerar un componente completo, verificar:
- [ ] El select tiene las clases `[&>option]:bg-gray-800 [&>option]:text-white`
- [ ] El select tiene `style={{ color: 'white' }}`
- [ ] Cada opción tiene `style={{ backgroundColor: '#1f2937', color: '#ffffff' }}`
- [ ] Las opciones son visibles al abrir el dropdown
- [ ] El texto seleccionado es visible en el select

---

## ✨ ANIMACIONES Y EFECTOS VISUALES

### Regla de Animaciones
- **No se te olvide agregar animaciones** a cada sección, módulo, ventana, actualización, notificación, ventana modal, barras de proceso, etc.
- Las animaciones deben ser:
  - **Estéticas** - Visualmente atractivas
  - **Bonitas** - Bien diseñadas
  - **Muy presentables** - Profesionales
  - **Responsivas** - Funcionar bien en todos los dispositivos
  - **Entre otras características** - Considerar accesibilidad y rendimiento

### Tipos de Animaciones a Incluir
- Animaciones de entrada/salida de componentes
- Transiciones suaves entre estados
- Animaciones de carga y progreso
- Efectos hover y focus
- Animaciones de modales y notificaciones
- Animaciones de barras de progreso
- Efectos de scroll y parallax (cuando sea apropiado)

### Clases de Animación Disponibles
- Usar las clases de animación definidas en `src/styles/animaciones.css`
- Ejemplos: `animate-fadeIn`, `animate-slideInLeft`, `animate-modalFadeIn`, etc.

---

## 📝 ESTRUCTURA DE ARCHIVOS

### Convenciones de Nomenclatura por Tipo

#### Módulos
- Formato: `[Nombre]Module.jsx`
- Ejemplo: `MarketingModule.jsx`, `ProductosModule.jsx`

#### Componentes Principales
- Formato: `[Funcion][Nombre].jsx` o `[Nombre]Component.jsx`
- Ejemplo: `CampanasMarketing.jsx`, `GestionProductos.jsx`

#### Subcomponentes
- Formato: `[Nombre]Subcomponent.jsx` o descriptivo
- Ejemplo: `CardProducto.jsx`, `ModalConfirmacion.jsx`

#### Utilidades
- Formato: `[funcion].js` (en español)
- Ejemplo: `ayudantes.js`, `formateadores.js`, `constantes.js`

#### Hooks
- Formato: `use[Nombre].js`
- Ejemplo: `useMarketing.js`, `useProductos.js`

---

## 🔄 FLUJO DE TRABAJO

### Al Crear Nuevos Componentes
1. Crear el archivo con nombre en español
2. Implementar el componente siguiendo MVC
3. **Identificar subcomponentes que deben extraerse** (modales, cards, filtros, formularios)
4. **Crear archivos separados para cada subcomponente** en la carpeta `subcomponents/`
5. **Mantener el componente principal limpio** (idealmente menos de 500 líneas)
6. Agregar animaciones apropiadas
7. Aplicar reglas de espaciado (`mt-6`, `gap-6`, `pb-8`)
8. Exportar desde `index.js` correspondiente
9. Actualizar documentación si es necesario

### Al Reorganizar Código
1. Identificar código que debe extraerse
2. Crear nuevo archivo con nombre en español
3. Mover código al nuevo archivo
4. Crear componente exportable
5. Importar y usar en el componente principal
6. Eliminar código duplicado del componente principal
7. Verificar que todo funcione correctamente

### Al Renombrar Archivos
1. Crear nuevo archivo con nombre en español
2. Copiar todo el contenido del archivo en inglés
3. Actualizar todas las importaciones
4. Eliminar el archivo en inglés
5. Verificar que no haya referencias rotas

---

## 📚 DOCUMENTACIÓN

### Comentarios en Código (REGLA IMPORTANTE)
- **Todos los comentarios deben estar en español**
- **Agregar comentarios que expliquen qué hace cada sección o línea importante**
- Los comentarios deben ser claros y descriptivos
- Usar formato consistente:
  ```javascript
  // ========================================
  // SECCIÓN - Descripción
  // ========================================
  ```

### Reglas para Comentarios
1. **Comentar secciones principales del código**
   - Cada sección importante debe tener un comentario explicativo
   - Ejemplo: `// Manejo de cambios de estado`, `// Renderizado del componente`

2. **Comentar líneas complejas o críticas**
   - Si una línea hace algo no obvio, agregar un comentario breve
   - Ejemplo: `// Generar ID único para evitar duplicados`

3. **Comentar lógica de negocio**
   - Explicar cálculos, validaciones y transformaciones de datos
   - Ejemplo: `// Calcular ROI: (ingresos - costos) / costos * 100`

4. **Comentar funciones y métodos**
   - Usar JSDoc para funciones complejas
   - Incluir descripción, parámetros y valores de retorno

5. **Mantener comentarios actualizados**
   - Si cambia el código, actualizar los comentarios correspondientes
   - Eliminar comentarios obsoletos

### Ejemplos de Comentarios

✅ **Correcto:**
```javascript
// ========================================
// MANEJO DE CAMBIOS
// ========================================

// Actualizar configuración cuando cambia un campo
const actualizarConfiguracion = (campo, valor) => {
  const nuevaConfig = { ...configuracion, [campo]: valor }
  setConfiguracion(nuevaConfig)
  // Notificar al componente padre del cambio
  onCambio && onCambio({ tipo: 'bienvenida', ...nuevaConfig })
}
```

❌ **Incorrecto:**
```javascript
const actualizarConfiguracion = (campo, valor) => {
  const nuevaConfig = { ...configuracion, [campo]: valor }
  setConfiguracion(nuevaConfig)
  onCambio && onCambio({ tipo: 'bienvenida', ...nuevaConfig })
}
```

### Documentación de Funciones
- Documentar funciones complejas con JSDoc en español
- Incluir descripción, parámetros y valores de retorno
- Ejemplo:
  ```javascript
  /**
   * Calcula el ROI de una campaña
   * @param {number} ingresos - Ingresos totales generados
   * @param {number} costos - Costos totales de la campaña
   * @returns {number} Porcentaje de ROI
   */
  ```

---

## ✅ CHECKLIST ANTES DE FINALIZAR

Antes de considerar una tarea completada, verificar:

- [ ] Todos los archivos tienen nombres en español
- [ ] **CADA componente tiene su propio archivo individual**
- [ ] **CADA subcomponente tiene su propio archivo individual**
- [ ] **CADA función compleja o componente interno tiene su propio archivo**
- [ ] **✅ OBLIGATORIO: Componente configurado para AMBOS temas (claro Y oscuro)**
  - [ ] Tema claro configurado (clases por defecto)
  - [ ] Tema oscuro configurado (clases `dark:`)
  - [ ] Textos legibles en ambos temas
  - [ ] Fondos adaptados para ambos temas
  - [ ] Bordes visibles en ambos temas
  - [ ] Iconos con colores apropiados para ambos temas
  - [ ] Contraste adecuado en ambos temas
- [ ] **✅ OBLIGATORIO: Botón de cambio de tema incluido** (si es módulo o vista principal)
- [ ] **Todos los selects tienen la configuración correcta** (clases y estilos inline)
- [ ] **Todas las opciones de los selects son visibles** (fondo oscuro, texto blanco)
- [ ] Se aplicó metodología MVC
- [ ] Se gestionaron los To-Do correctamente
- [ ] **Los componentes y subcomponentes están separados en archivos individuales**
- [ ] **Los archivos principales no exceden 500 líneas (idealmente menos)**
- [ ] **Se creó la carpeta `subcomponents/` con los subcomponentes extraídos**
- [ ] **Todos los archivos individuales están correctamente importados**
- [ ] Se aplicaron reglas de espaciado (`mt-6`, `gap-6`, `pb-8`)
- [ ] Se agregaron animaciones apropiadas
- [ ] Los componentes están bien organizados y separados
- [ ] Se eliminó código duplicado
- [ ] Todas las importaciones están actualizadas
- [ ] **Los comentarios están en español y explican qué hace cada sección o línea importante**
- [ ] **Se agregaron comentarios descriptivos a funciones, métodos y lógica compleja**
- [ ] El código es responsivo
- [ ] No hay errores de linting

---

## 📝 DOCUMENTACIÓN DIARIA DE CAMBIOS (REGLA OBLIGATORIA)

### Registro de Cambios Diarios
- **TODOS los cambios realizados en el proyecto DEBEN documentarse día con día en este archivo**
- **NUNCA olvidar actualizar el historial de actualizaciones al final del documento**
- **REGLA CRÍTICA: Usar fecha y hora actual** - Cada versión debe documentarse con la fecha y hora exacta del momento en que se documenta
- **OBTENER FECHA Y HORA:** Usar comando `python -c "from datetime import datetime; print(datetime.now().strftime('%d/%m/%Y - %H:%M:%S'))"` para obtener fecha y hora actual
- **Formato requerido:** `Versión X.X - DD/MM/YYYY - HH:MM:SS`
- **NO repetir fechas/horas anteriores** - Cada documentación debe tener su propia fecha y hora única
- Cada cambio significativo debe registrarse con:
  - Fecha y hora del cambio (fecha y hora actual del momento en que se documenta)
  - Descripción clara de lo que se implementó o modificó
  - Archivos afectados (si es relevante)
  - Funcionalidades nuevas agregadas

### Formato para Documentar Cambios
```
### Versión X.X - DD/MM/YYYY - HH:MM:SS
- **Descripción del cambio principal**
- Detalle 1 de lo implementado
- Detalle 2 de lo implementado
- Lista de funcionalidades nuevas o modificadas
- Archivos creados/modificados (opcional, solo si es relevante)
```

### Reglas para Documentación (REGLA CRÍTICA)
1. **OBTENER FECHA Y HORA ACTUAL ANTES DE DOCUMENTAR** - Usar comando: `python -c "from datetime import datetime; print(datetime.now().strftime('%d/%m/%Y - %H:%M:%S'))"`
2. **Actualizar INMEDIATAMENTE después de completar una tarea o funcionalidad**
3. **Usar fecha y hora actual** - La fecha y hora deben ser del momento exacto en que se documenta, NO repetir fechas/horas anteriores
4. **Formato obligatorio:** `Versión X.X - DD/MM/YYYY - HH:MM:SS`
5. **Agrupar cambios del mismo momento** - Si se hacen múltiples cambios en la misma sesión, agruparlos en la misma versión o usar subversiones (ej: 1.12.1, 1.12.2)
6. **Ser específico y descriptivo** - No solo "se hizo X", sino explicar qué y cómo
7. **Incluir todas las funcionalidades nuevas**, no solo las principales
8. **Mantener orden cronológico** - Los cambios más recientes al final
9. **Usar formato consistente** - Seguir el formato establecido
10. **Actualizar la fecha y hora de "Última actualización"** en la línea final del documento con la fecha y hora actual exacta

### Ejemplo de Documentación Correcta
```
### Versión 1.7 - 15/01/2026 - 14:30:45
- **Funcionalidad de Reporte Mensual desarrollada e implementada**
- Componente principal ReporteMensual.jsx creado con lógica de generación de reportes
- Subcomponentes creados: ModalGenerarReporte, BotonReporteMensual
- Utilidades creadas: formateadores.js, constantesReporte.js, ayudantesReporte.js
- Funcionalidad de exportación implementada (CSV, JSON, PDF, Excel)
- Integración con BotonesAccion y DashboardInicio completada
- Formatos de exportación: PDF (vista previa HTML), Excel (simulado), CSV y JSON (completos)
- Selección de períodos: Mes Actual, Mes Anterior, Trimestre, Año Actual, Personalizado
```

**Nota:** La fecha y hora (15/01/2026 - 14:30:45) es la del momento exacto en que se está documentando. Obtenerla con: `python -c "from datetime import datetime; print(datetime.now().strftime('%d/%m/%Y - %H:%M:%S'))"`. Si se hacen más cambios en la misma sesión, usar subversión (ej: Versión 1.7.1 - 15/01/2026 - 15:45:20) o agrupar todos los cambios en la misma versión.

---

## 📌 NOTAS ADICIONALES

### Para Futuras Instrucciones
- **Cualquier futura instrucción o indicación de configuración o ajuste debe guardarse en este archivo**
- **NO OLVIDAR actualizar el historial de actualizaciones día con día**
- Mantener este documento actualizado con nuevas reglas y convenciones
- Revisar periódicamente para asegurar cumplimiento

### Prioridades
1. **Nombres en español** - Regla crítica, nunca olvidar
2. **Documentación diaria de cambios** - Regla obligatoria: actualizar historial día con día
3. **Archivos individuales** - Regla crítica: cada componente/función en su propio archivo
4. **Separación de componentes y subcomponentes** - Regla crítica para código modular
5. **Adaptación al tema claro/oscuro (AMBOS TEMAS)** - Regla CRÍTICA Y OBLIGATORIA: todos los componentes, vistas, modales, submódulos, módulos, iconos DEBEN funcionar en ambos temas
6. **Botón de cambio de tema** - Regla obligatoria: incluir en todos los módulos y vistas principales
7. **Configuración de selects** - Regla importante: opciones visibles en todos los selects
8. **Metodología MVC** - Estructura fundamental
9. **Navegación con scroll horizontal** - Botones de navegación funcionando correctamente
10. **Espaciado consistente** - Importante para UX
11. **Animaciones** - Mejoran la experiencia del usuario
12. **Organización** - Facilita mantenimiento

---

## 🎨 ADAPTACIÓN DE COMPONENTES AL TEMA CLARO/OSCURO (REGLA CRÍTICA Y OBLIGATORIA)

### Regla Fundamental: Configuración de Ambos Temas
- **TODOS los componentes, vistas, modales, submódulos, módulos, iconos y elementos DEBEN configurarse para funcionar correctamente en AMBOS temas (claro y oscuro)**
- **ES OBLIGATORIO** configurar ambos temas en cada elemento nuevo o existente
- **NO se permite** crear componentes que solo funcionen en un tema
- Usar el patrón de clases de Tailwind: clases por defecto para tema claro, `dark:` para tema oscuro
- Mantener consistencia visual en ambos temas

### Botón de Cambio de Tema (REGLA OBLIGATORIA)
- **TODOS los módulos, vistas principales y áreas de navegación DEBEN incluir el botón de cambio de tema**
- El botón debe estar visible y accesible en:
  - Navbar principal (ya implementado)
  - Módulos principales
  - Vistas de administración
  - Cualquier área donde el usuario necesite cambiar el tema fácilmente
- Usar el componente `BotonCambiarTema` importado desde `components/common/BotonCambiarTema`
- Ejemplo de implementación:
  ```jsx
  import BotonCambiarTema from '../../common/BotonCambiarTema'
  
  // En el componente
  <BotonCambiarTema 
    className="p-2.5 rounded-lg"
    style={{
      background: 'linear-gradient(135deg, rgba(138, 43, 226, 0.2) 0%, rgba(75, 0, 130, 0.1) 100%)',
      border: '1px solid rgba(138, 43, 226, 0.3)'
    }}
  />
  ```

### Patrón de Clases Tailwind
```jsx
// Textos
className="text-gray-900 dark:text-white"           // Títulos principales
className="text-gray-600 dark:text-white/70"        // Descripciones
className="text-gray-700 dark:text-white/80"        // Textos secundarios

// Fondos
className="bg-white/95 dark:bg-white/10"            // Containers principales
className="bg-gray-50/80 dark:bg-white/5"           // Cards y secciones
className="bg-gray-100 dark:bg-white/10"            // Botones secundarios

// Bordes
className="border-gray-200/60 dark:border-white/20" // Bordes estándar
className="border-gray-200/80 dark:border-white/30"  // Bordes hover
```

---

## 🌞 CONFIGURACIONES PARA TEMA CLARO

### Overlays de Modales (Tema Claro)
- **Overlays de modales:** `bg-gray-900/60` (60% de opacidad para permitir ver el fondo con claridad)
- **IMPORTANTE:** Usar la misma opacidad (60%) en todos los modales para uniformidad visual

### Containers de Modales (Tema Claro)
- **Containers principales:** `bg-white/80` (80% de opacidad para permitir ver más el fondo detrás, manteniendo buena legibilidad)
- **Headers de modales:** `bg-gradient-to-r from-purple-100/80 via-pink-100/60 to-purple-100/80`
- **IMPORTANTE:** Usar `bg-white/80` para mantener transparencia y permitir que se vea el fondo detrás del modal

### Cards y Secciones (Tema Claro)
- **Cards internas:** `bg-gray-50/80`
- **Bordes de cards:** `border-gray-200/60`

### Botones (Tema Claro)
- **Botones primarios:** Mantener gradiente `from-purple-600 to-pink-600` (funciona en ambos temas)
- **Botones secundarios:** `bg-gray-100 hover:bg-gray-200 text-gray-700`
- **Botones de acción:** `bg-white hover:bg-gray-100`

### Inputs y Selects (Tema Claro)
- **Inputs:** `bg-gray-50 border-gray-200/60 text-gray-900`
- **Selects:** `bg-gray-50 text-gray-900` (mantener estilos inline para opciones)

### Iconos (Tema Claro)
- **Iconos con colores semánticos:** Usar variantes más oscuras (`text-red-600`, `text-yellow-600`, `text-green-600`, `text-blue-600`)

### Sidebar (Tema Claro)
- **Fondo:** `linear-gradient(135deg, rgba(54, 22, 53, 0.8) 0%, rgba(75, 0, 130, 0.6) 100%)`
- **Borde:** `1px solid rgba(138, 43, 226, 0.4)` (más opaco para mejor visibilidad)
- **Backdrop filter:** `blur(20px) saturate(180%)`
- **IMPORTANTE:** Debe usar el mismo color que el navbar para mantener consistencia visual

### Textos (Tema Claro)
- **Títulos principales:** `text-gray-900`
- **Descripciones:** `text-gray-600`
- **Textos secundarios:** `text-gray-700`

---

## 🌙 CONFIGURACIONES PARA TEMA OSCURO

### Overlays de Modales (Tema Oscuro)
- **Overlays de modales:** `bg-black/60` (60% de opacidad para mantener consistencia)
- **IMPORTANTE:** Usar la misma opacidad (60%) que en tema claro para uniformidad visual

### Containers de Modales (Tema Oscuro)
- **Containers principales:** `bg-[#1e081d]` (color sólido, NO usar gradiente para evitar destellos)
- **Headers de modales:** `bg-gradient-to-r from-purple-900/40 via-pink-900/30 to-purple-900/40`
- **Sombra:** `dark:shadow-black/50` (sombra más suave para reducir brillo)
- **IMPORTANTE:** Usar color sólido `bg-[#1e081d]` en lugar de gradiente para evitar efectos de destello blanco

### Cards y Secciones (Tema Oscuro)
- **Cards internas:** `bg-white/5`
- **Bordes de cards:** `border-white/10`

### Botones (Tema Oscuro)
- **Botones primarios:** Mantener gradiente `from-purple-600 to-pink-600` (funciona en ambos temas)
- **Botones secundarios:** `bg-white/10 hover:bg-white/20 text-white`
- **Botones de acción:** `bg-white/10 hover:bg-white/20`

### Inputs y Selects (Tema Oscuro)
- **Inputs:** `bg-white/10 border-white/20 text-white`
- **Selects:** `bg-white/10 text-white` (mantener estilos inline para opciones: `backgroundColor: '#1f2937', color: '#ffffff'`)

### Iconos (Tema Oscuro)
- **Iconos con colores semánticos:** Usar variantes más claras (`text-red-400`, `text-yellow-400`, `text-green-400`, `text-blue-400`)

### Sidebar (Tema Oscuro)
- **Fondo:** `linear-gradient(135deg, rgba(138, 43, 226, 0.15) 0%, rgba(75, 0, 130, 0.1) 100%)`
- **Borde:** `1px solid rgba(138, 43, 226, 0.2)`
- **Backdrop filter:** `blur(20px) saturate(180%)`
- **Ejemplo de implementación:**
  ```jsx
  import { useTheme } from '../../context/ThemeContext'
  
  const { esOscuro } = useTheme()
  
  <div style={{
    background: esOscuro
      ? 'linear-gradient(135deg, rgba(138, 43, 226, 0.15) 0%, rgba(75, 0, 130, 0.1) 100%)'
      : 'linear-gradient(135deg, rgba(54, 22, 53, 0.8) 0%, rgba(75, 0, 130, 0.6) 100%)',
    backdropFilter: 'blur(20px) saturate(180%)',
    WebkitBackdropFilter: 'blur(20px) saturate(180%)',
    border: esOscuro
      ? '1px solid rgba(138, 43, 226, 0.2)'
      : '1px solid rgba(138, 43, 226, 0.4)',
    boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
  }}>
  ```

### Textos (Tema Oscuro)
- **Títulos principales:** `text-white`
- **Descripciones:** `text-white/70`
- **Textos secundarios:** `text-white/80`

---

## 📐 CONFIGURACIONES COMPARTIDAS (AMBOS TEMAS)

### Modales Responsivos
- **Ancho de modales:** Los modales deben ajustarse cuando el sidebar se expande o contrae
  - Usar `calc()` para restar el ancho del sidebar del viewport disponible
  - Móviles: `w-[calc(100vw-80px)]` (reserva espacio para padding)
  - Pantallas pequeñas: `sm:w-[calc(100vw-120px)]`
  - Desktop: `lg:w-[calc(100vw-320px)]` (sidebar expandido w-64 = 256px + padding)
  - Desktop grande: `xl:w-[calc(100vw-352px)]` (sidebar expandido w-72 = 288px + padding)
  - Ejemplo: `className="w-[calc(100vw-80px)] sm:w-[calc(100vw-120px)] lg:w-[calc(100vw-320px)] xl:w-[calc(100vw-352px)] max-w-6xl"`
  - **IMPORTANTE:** Esto asegura que los modales no se corten o queden ocultos cuando el sidebar cambia de tamaño

### Checklist para Adaptación de Componentes
Antes de considerar un componente adaptado al tema claro, verificar:
- [ ] Overlays de modales adaptados (`bg-gray-900/60 dark:bg-black/60`)
- [ ] Containers principales adaptados (fondo blanco en claro, gradiente en oscuro)
- [ ] Headers de modales adaptados (gradientes suaves en claro)
- [ ] Textos adaptados (`text-gray-900 dark:text-white` para títulos)
- [ ] Cards y secciones adaptadas (`bg-gray-50/80 dark:bg-white/5`)
- [ ] Bordes adaptados (`border-gray-200/60 dark:border-white/20`)
- [ ] Botones adaptados (secundarios con variantes para ambos temas)
- [ ] Inputs y selects adaptados (fondos y textos)
- [ ] Iconos adaptados (colores semánticos con variantes)
- [ ] Sidebar configurado con el mismo color que el navbar
- [ ] Modales responsivos que se ajustan al ancho del sidebar
- [ ] Transiciones suaves entre temas funcionando
- [ ] Contraste adecuado en ambos temas para legibilidad

### Ejemplo de Componente Adaptado
```jsx
// ✅ Correcto - Componente adaptado
<div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-2xl border border-gray-200/60 dark:border-white/20">
  <h2 className="text-gray-900 dark:text-white text-xl font-semibold">
    Título del Componente
  </h2>
  <p className="text-gray-600 dark:text-white/70 text-sm">
    Descripción del componente
  </p>
  <button className="bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-700 dark:text-white rounded-lg px-4 py-2">
    Acción
  </button>
</div>

// ❌ Incorrecto - Solo tema oscuro
<div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20">
  <h2 className="text-white text-xl font-semibold">
    Título del Componente
  </h2>
  <p className="text-white/70 text-sm">
    Descripción del componente
  </p>
  <button className="bg-white/10 hover:bg-white/20 text-white rounded-lg px-4 py-2">
    Acción
  </button>
</div>
```

### Componentes que Requieren Adaptación (OBLIGATORIO)
**TODOS los siguientes elementos DEBEN configurarse para AMBOS temas (claro y oscuro):**
- ✅ Todos los modales (crear, editar, ver, confirmación, alertas, etc.)
- ✅ Todos los componentes de cards y tarjetas
- ✅ Todos los formularios y inputs
- ✅ Todos los botones (excepto primarios con gradiente que funcionan en ambos)
- ✅ Todos los headers y encabezados
- ✅ Todos los paneles y secciones
- ✅ Todos los componentes de navegación
- ✅ Todos los componentes de datos (tablas, listas, etc.)
- ✅ Todos los iconos (adaptar colores según el tema)
- ✅ Todos los submódulos y módulos
- ✅ Todas las vistas principales
- ✅ Todos los overlays y fondos
- ✅ Todos los textos y etiquetas
- ✅ Todos los bordes y sombras
- ✅ Todos los elementos interactivos

### Checklist Obligatorio para Nuevos Componentes
Antes de considerar un componente completo, verificar:
- [ ] **Componente configurado para tema claro** (clases por defecto)
- [ ] **Componente configurado para tema oscuro** (clases `dark:`)
- [ ] **Botón de cambio de tema incluido** (si es módulo o vista principal)
- [ ] **Textos legibles en ambos temas**
- [ ] **Fondos adaptados para ambos temas**
- [ ] **Bordes visibles en ambos temas**
- [ ] **Iconos con colores apropiados para ambos temas**
- [ ] **Contraste adecuado en ambos temas**
- [ ] **Transiciones suaves entre temas funcionando**

---

## 🔄 HISTORIAL DE ACTUALIZACIONES

### Versión 1.0 - Fecha de Creación
- Reglas fundamentales establecidas
- Convenciones de nomenclatura definidas
- Reglas de espaciado documentadas
- Guía de organización de componentes
- Requisitos de animaciones

### Versión 1.1 - 11/12/2025
- **Nueva regla crítica agregada:** Separación obligatoria de componentes y subcomponentes
- Los componentes y subcomponentes DEBEN ir fuera del archivo principal
- Estructura de carpetas `subcomponents/` documentada
- Ejemplos de refactorización agregados
- Checklist actualizado con verificación de separación de componentes
- Prioridades actualizadas

### Versión 1.2 - 11/12/2025
- **Nueva sección agregada:** Navegación con Scroll Horizontal
- Configuración requerida para botones de navegación horizontal documentada
- Reglas críticas para scroll horizontal (width: max-content, scrollTo, tolerancia, etc.)
- Ejemplos de código completos para implementación de scroll horizontal
- Función de verificación de botones y función de scroll documentadas
- Prioridades actualizadas para incluir navegación con scroll

### Versión 1.3 - 11/12/2025
- **Nueva regla crítica agregada:** Archivos Individuales
- Cada función, componente, subcomponente debe tener su propio archivo individual
- Reglas de creación de archivos individuales documentadas
- Ejemplos de estructura correcta e incorrecta agregados
- Beneficios de archivos individuales explicados
- Checklist actualizado con verificación de archivos individuales
- Prioridades actualizadas para incluir archivos individuales como prioridad #2

### Versión 1.4 - 11/12/2025
- **Nueva sección agregada:** Configuración de Selects
- Reglas para hacer visibles las opciones de los selects en fondos oscuros
- Configuración requerida documentada (clases Tailwind y estilos inline)
- Ejemplos de código correcto e incorrecto agregados
- Checklist para verificación de selects agregado
- Prioridades actualizadas para incluir configuración de selects

### Versión 1.5 - 11/12/2025
- **Regla actualizada:** Comentarios en Código
- Sección de comentarios expandida con reglas detalladas
- Reglas para comentar secciones principales, líneas complejas y lógica de negocio
- Ejemplos de comentarios correctos e incorrectos agregados
- Checklist actualizado para incluir verificación de comentarios descriptivos
- Prioridades actualizadas para incluir comentarios como práctica importante

### Versión 1.6 - 11/12/2025
- **Módulo de Soporte y Atención al Cliente desarrollado e implementado**
- Módulo completo con 8 subsecciones integradas:
  - Gestión de Tickets
  - Chat en Vivo
  - Gestión de FAQ
  - Base de Conocimiento
  - Gestión de Agentes
  - Plantillas de Respuestas
  - Estadísticas de Soporte
  - Configuración del Sistema
- Navegación por tabs implementada con scroll horizontal
- Diseño responsive aplicado en todo el módulo
- **Funcionalidad de Gestión de Tickets implementada:**
  - Creación, edición y eliminación de tickets
  - Asignación de agentes a tickets
  - Sistema de estados (abierto, en progreso, resuelto, cerrado)
  - Sistema de prioridades (baja, media, alta, urgente)
  - Sistema de mensajería interna con historial completo
  - Filtros avanzados (estado, prioridad, agente, categoría)
  - Búsqueda por término
  - Paginación (15 tickets por página)
  - Exportación de datos (CSV, Excel, PDF)
  - Vista de lista y vista de detalle con información del cliente

### Versión 1.7 - 11/12/2025
- **Nueva regla agregada:** Documentación Diaria de Cambios (REGLA OBLIGATORIA)
- **Funcionalidad de Reporte Mensual desarrollada e implementada**
- Componente principal `ReporteMensual.jsx` creado con lógica completa de generación de reportes
- Subcomponentes creados:
  - `BotonReporteMensual.jsx` - Botón para abrir el modal de reporte
  - `ModalGenerarReporte.jsx` - Modal completo con configuración de período y formato de exportación
- Utilidades creadas para el módulo de inicio:
  - `formateadores.js` - Funciones para formatear moneda, fechas, porcentajes y números
  - `constantesReporte.js` - Constantes para formatos de exportación y períodos de reporte
  - `ayudantesReporte.js` - Funciones auxiliares para generar datos, convertir formatos y descargar archivos
- Funcionalidad de exportación implementada:
  - CSV: Exportación completa funcional
  - JSON: Exportación completa funcional
  - PDF: Vista previa HTML (preparado para integración con jsPDF o react-pdf)
  - Excel: Preparado para integración con ExcelJS (actualmente exporta como CSV)
- Selección de períodos disponibles:
  - Mes Actual
  - Mes Anterior
  - Últimos 3 Meses (Trimestre)
  - Año Actual
  - Período Personalizado (con selector de fechas)
- Integración completa con `BotonesAccion.jsx` y `DashboardInicio.jsx`
- El componente ReporteMensual puede funcionar de forma independiente o controlado externamente
- Exportaciones actualizadas en `utils/index.js` para incluir todas las nuevas utilidades
- Archivos creados siguiendo todas las reglas: nombres en español, componentes separados, comentarios en español

### Versión 1.8 - 11/12/2025
- **Sistema de tema claro/oscuro desarrollado e implementado**
- Contexto `ThemeContext.jsx` creado para manejo global del tema
- Componente `BotonCambiarTema.jsx` creado para cambiar entre temas
- Componente `FondoGradiente.jsx` actualizado para soportar tema claro y oscuro
- `ThemeProvider` integrado en `App.tsx` para proveer el tema a toda la aplicación
- Botón de cambio de tema integrado en `Navbar.jsx`
- Configuración de Tailwind actualizada con `darkMode: 'class'` en `tailwind.config.js`
- Estilos CSS actualizados en `index.css` para soportar tema claro y oscuro
- Persistencia del tema en `localStorage` para mantener preferencia del usuario
- Transiciones suaves entre temas implementadas
- Fondo adaptativo según el tema (colores oscuros para modo oscuro, colores claros para modo claro)
- Partículas y efectos visuales adaptados según el tema
- El tema se aplica a todas las páginas y vistas mediante el contexto global

### Versión 1.9 - 11/12/2025
- **Adaptación completa de modales y componentes al tema claro**
- Todos los modales del dashboard adaptados para funcionar correctamente en tema claro y oscuro:
  - `ModalGenerarReporte.jsx` - Adaptado con overlay, container, textos, inputs, selects y botones
  - `ModalReporteAnual.jsx` - Adaptado con overlay, container, header, cards, botones y footer
  - `ModalCalendario.jsx` - Adaptado con calendario, panel de eventos y modal de detalle
  - `ModalAlertas.jsx` - Adaptado con header, filtros, lista de alertas y footer
- Componentes de botones de acción adaptados (`BotonesAccion.jsx`)
- Componentes de métricas adaptados (`TarjetaMetrica.jsx`, `GraficoIngresos.jsx`, `GraficoDistribucion.jsx`)
- Componente `EncabezadoModulo.jsx` adaptado para tema claro
- Patrones de adaptación documentados para futuros componentes
- **Ajuste de opacidad en containers de modales:** Configurado `bg-white/80` en todos los modales para permitir ver el fondo detrás del modal en modo claro, manteniendo consistencia visual con el modo oscuro (`bg-white/10`)
- **Configuración de overlays de modales:** Establecido `bg-gray-900/60 dark:bg-black/60` para todos los modales, manteniendo la misma opacidad (60%) en ambos temas para uniformidad visual
- **Énfasis en configuración obligatoria de ambos temas:** Actualizada la sección de adaptación de componentes para enfatizar que es OBLIGATORIO configurar AMBOS temas (claro y oscuro) para todos los componentes, vistas, modales, submódulos, módulos, iconos y elementos
- **Regla obligatoria del botón de cambio de tema:** Documentado que todos los módulos, vistas principales y áreas de navegación DEBEN incluir el botón de cambio de tema usando el componente `BotonCambiarTema`
- **Checklist obligatorio actualizado:** Agregado checklist específico para verificar que todos los componentes estén configurados para ambos temas antes de considerarlos completos
- **Configuración del Sidebar:** Documentado que el sidebar debe usar el mismo color que el navbar (`linear-gradient(135deg, rgba(54, 22, 53, 0.8) 0%, rgba(75, 0, 130, 0.6) 100%)` en modo claro) para mantener consistencia visual y mejorar legibilidad del texto
- **Modales responsivos:** Documentado que los modales deben usar `calc()` para ajustar su ancho cuando el sidebar se expande o contrae, evitando que se corten o queden ocultos

### Versión 1.11 - 11/12/2025
- **Corrección de destello en modales (tema oscuro):** Cambiado de gradiente `dark:bg-gradient-to-br dark:from-[#1e081d] dark:via-purple-900/20 dark:to-[#1e081d]` a color sólido `dark:bg-[#1e081d]` en todos los modales para eliminar el efecto de destello blanco en modo oscuro
- **Ajuste de sombra en modales (tema oscuro):** Configurado `dark:shadow-black/50` para reducir el brillo y mejorar la legibilidad
- **Reorganización de configuraciones de temas:** Separadas las configuraciones en dos secciones claras:
  - **🌞 CONFIGURACIONES PARA TEMA CLARO:** Todas las configuraciones específicas del tema claro agrupadas en una sección dedicada
  - **🌙 CONFIGURACIONES PARA TEMA OSCURO:** Todas las configuraciones específicas del tema oscuro agrupadas en una sección dedicada
  - **📐 CONFIGURACIONES COMPARTIDAS:** Configuraciones que aplican a ambos temas (como modales responsivos)
- **Documentación mejorada:** Cada ajuste o modificación ahora puede ser registrado en el modo correspondiente (claro u oscuro) de manera más clara y organizada
- **Configuración de containers de modales actualizada:** Documentado que en tema oscuro se debe usar `bg-[#1e081d]` (color sólido) en lugar de gradiente para evitar destellos
- **Corrección de destello en modales (tema oscuro):** Cambiado de gradiente `dark:bg-gradient-to-br dark:from-[#1e081d] dark:via-purple-900/20 dark:to-[#1e081d]` a color sólido `dark:bg-[#1e081d]` para eliminar el efecto de destello blanco en modo oscuro
- **Reorganización de configuraciones:** Separadas las configuraciones en dos secciones claras: "CONFIGURACIONES PARA TEMA CLARO" y "CONFIGURACIONES PARA TEMA OSCURO" para facilitar el registro de ajustes en el modo correspondiente

### Versión 1.12 - 11/12/2025
- **Reestructuración del módulo de gestión de materiales implementada:**
  - **Vista centralizada de materiales creada:** Componente `MaterialesCentralizados.jsx` desarrollado para gestionar materiales de todos los cursos desde un solo lugar
  - **Vista mixta curso + materiales creada:** Componente `VistaCursoMateriales.jsx` desarrollado que combina información del curso con gestión completa de materiales
  - **Actualización de pestañas:** Eliminada la pestaña `materials` y agregada la pestaña `materiales-centralizados` con icono `Folder` en `constants.js`
  - **Integración en CursosModule.jsx:**
    - Estado `showCourseMaterials` agregado para controlar la vista de materiales por curso
    - Funciones `handleViewCourseMaterials` y `handleBackFromCourseMaterials` implementadas
    - Renderizado condicional agregado para mostrar `VistaCursoMateriales` cuando se selecciona un curso
    - Botones `BookOpen` actualizados para abrir la vista mixta en lugar de cambiar de pestaña
    - Renderizado de pestaña `materiales-centralizados` configurado para mostrar `MaterialesCentralizados`
  - **Actualización de MaterialesCurso.jsx:**
    - Prop `course` opcional agregado además de `courseId` para compatibilidad con nuevo flujo
    - Lógica de embebido implementada: cuando se usa desde `VistaCursoMateriales`, oculta header y botón de retroceso
    - Compatibilidad mantenida con el uso actual del componente
  - **Exportaciones actualizadas:** `components/index.js` actualizado para exportar los nuevos componentes
- **Flujo de navegación mejorado:**
  - Desde pestaña "Materiales Centralizados": Muestra todos los cursos → Click en curso → Abre `VistaCursoMateriales`
  - Desde tarjeta de curso (botón BookOpen): Abre directamente `VistaCursoMateriales` para ese curso
  - Desde `VistaCursoMateriales`: Botón retroceso → Vuelve a la vista anterior
- **Características de MaterialesCentralizados:**
  - Muestra todos los cursos organizados por las 4 categorías (Ciencia, Tecnología, Educación, Idiomas)
  - Búsqueda y filtros por categoría implementados
  - Vista de cuadrícula y lista disponibles
  - Estadísticas de materiales por curso (módulos, lecciones, duración)
  - Botones para gestionar materiales de cada curso
- **Características de VistaCursoMateriales:**
  - Información básica del curso (título, instructor, descripción, características)
  - Gestión completa de materiales integrada usando `MaterialesCurso`
  - Botón de retroceso para volver a la vista anterior
  - Diseño cohesivo que integra ambos componentes sin duplicar información

### Versión 1.13 - 15/01/2026
- **Corrección de regla de documentación diaria:**
  - Actualizada la sección "Registro de Cambios Diarios" para enfatizar que se debe usar la fecha del día actual
  - Agregada regla explícita: "Usar la fecha del día actual - NO repetir fechas anteriores"
  - Documentado que si se hacen múltiples cambios el mismo día, se deben agrupar en la misma versión o usar subversiones
  - Actualizado el ejemplo de documentación para reflejar la fecha actual
  - Actualizada la fecha de "Última actualización" al final del documento

### Versión 1.14 - 22/01/2026 - 03:28:21
- **Eliminación de estructura duplicada y unificación completa del proyecto:**
  - **Eliminada carpeta duplicada `admin/client/admin/`** que causaba confusión en la estructura del proyecto
  - **Verificación exhaustiva realizada:** Confirmado que no existe ninguna referencia a la carpeta duplicada en el código
  - **Estructura unificada:** Todo el código de administración de Kelumy consolidado exclusivamente en `admin/client/src/admin/`
  - **Entrypoint actualizado:** `src/App.jsx` configurado para renderizar Kelumy por defecto como proyecto principal
  - **Sistema de rutas unificado implementado:**
    - Kelumy: Ruta principal por defecto (`/*`) - captura todas las rutas no específicas
    - MQERK: Ruta secundaria accesible vía `/mqerk/*` - mantiene funcionalidad completa
    - `MqerkRoutes` actualizado para funcionar sin `BrowserRouter` duplicado
  - **Actualización de `main.tsx`:** Cambiado para importar `App.jsx` principal en lugar de `@/admin/pages/kelumy/App` directamente
  - **Archivos de configuración Git reorganizados:**
    - `.gitattributes` movido de raíz a `admin/client/.gitattributes`
    - `.gitignore` fusionado: contenido de raíz agregado a `admin/client/.gitignore` (incluyendo `/generated/prisma`)
    - Archivos de raíz eliminados después de mover/fusionar
  - **README.md actualizado:** `admin/client/README.md` actualizado con documentación completa del proyecto Kelumy
  - **Verificación de duplicados:** Implementado proceso de verificación para evitar estructuras duplicadas en el futuro
  - **Estructura final confirmada y validada:**
    - ✅ `admin/client/src/admin/` - Todo el código de administración de Kelumy (CORRECTO - ÚNICA UBICACIÓN)
    - ✅ `admin/client/src/components/` - Componentes compartidos por proyecto (kelumy/, mqerk/, shared/)
    - ✅ `admin/client/src/pages/` - Páginas de alto nivel
    - ✅ `admin/client/src/routes/` - Configuración de rutas por proyecto
    - ❌ `admin/client/admin/` - NO DEBE EXISTIR (duplicado eliminado y verificado)
  - **Archivos de configuración del workspace:**
    - `package.json` y `package-lock.json` de la raíz mantenidos (son diferentes y necesarios para el workspace root)
    - `README.md` de la raíz mantenido (documentación del monorepo completo)
  - **Alias de Vite verificados:** Todos los alias `@/admin/*` funcionando correctamente y apuntando a `src/admin/`
  - **Sin errores de linter:** Todas las importaciones corregidas y funcionando correctamente
  - **Cumplimiento de REGLAS_DE_USUARIO.md:** Estructura MVC verificada, nombres en español confirmados, separación de componentes respetada

### Versión 1.15 - 22/01/2026 - 03:39:24
- **Eliminación de carpeta `admin` duplicada en `components/kelumy/`:**
  - **Carpeta `admin/client/src/components/kelumy/admin/` eliminada** para simplificar la estructura
  - **Archivos movidos directamente a `components/kelumy/`:**
    - `AdminCourseManager.jsx` movido de `components/kelumy/admin/` a `components/kelumy/`
    - `index.js` actualizado para exportar desde la nueva ubicación
  - **Imports actualizados:**
    - `AdminDashboard.jsx` actualizado: Cambiado de `@/admin/components/kelumy/admin` a `@/components/kelumy`
    - Verificación completa: No quedan referencias a la carpeta `admin` eliminada
  - **Estructura final simplificada:**
    - ✅ `admin/client/src/components/kelumy/AdminCourseManager.jsx` - Ubicación correcta
    - ✅ `admin/client/src/components/kelumy/index.js` - Exporta `AdminCourseManager`
    - ✅ `admin/client/src/components/kelumy/modules/` - Módulos de Kelumy (sin duplicados)
    - ❌ `admin/client/src/components/kelumy/admin/` - NO DEBE EXISTIR (eliminada)
  - **Imports verificados:** Todos los imports funcionando correctamente con la nueva estructura
  - **Sin errores críticos:** Solo warnings menores de Tailwind CSS v4 (optimizaciones opcionales)

---

**Última actualización:** 22/01/2026 - 03:39:24 - Versión 1.15
**Mantener este documento actualizado con todas las nuevas reglas y convenciones**
**RECORDATORIO CRÍTICO: Documentar TODOS los cambios con fecha y hora actual usando el comando: `python -c "from datetime import datetime; print(datetime.now().strftime('%d/%m/%Y - %H:%M:%S'))"`**

