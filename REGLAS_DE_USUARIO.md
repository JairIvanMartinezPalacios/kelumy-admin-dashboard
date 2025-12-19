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

## 📌 NOTAS ADICIONALES

### Para Futuras Instrucciones
- **Cualquier futura instrucción o indicación de configuración o ajuste debe guardarse en este archivo**
- Mantener este documento actualizado con nuevas reglas y convenciones
- Revisar periódicamente para asegurar cumplimiento

### Prioridades
1. **Nombres en español** - Regla crítica, nunca olvidar
2. **Archivos individuales** - Regla crítica: cada componente/función en su propio archivo
3. **Separación de componentes y subcomponentes** - Regla crítica para código modular
4. **Configuración de selects** - Regla importante: opciones visibles en todos los selects
5. **Metodología MVC** - Estructura fundamental
6. **Navegación con scroll horizontal** - Botones de navegación funcionando correctamente
7. **Espaciado consistente** - Importante para UX
8. **Animaciones** - Mejoran la experiencia del usuario
9. **Organización** - Facilita mantenimiento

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

---

**Última actualización:** 11/12/2025
**Mantener este documento actualizado con todas las nuevas reglas y convenciones**

