# KELUMY Admin Dashboard

Panel de administración completo para la plataforma educativa KELUMY, construido con React, TypeScript, y Express.

## 📋 Tabla de Contenidos

- [Descripción](#descripción)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
- [Scripts Disponibles](#scripts-disponibles)
- [Estructura Detallada de Directorios](#estructura-detallada-de-directorios)
- [Configuración](#configuración)
- [Desarrollo](#desarrollo)
- [Arquitectura](#arquitectura)
- [Base de Datos](#base-de-datos)
- [Documentación Adicional](#documentación-adicional)

## 📝 Descripción

KELUMY Admin Dashboard es una aplicación web completa para la gestión de una plataforma educativa en línea. El proyecto está dividido en dos partes principales:

- **Frontend**: Aplicación React moderna con Vite, TypeScript, y Tailwind CSS
- **Backend**: API REST con Express.js, TypeScript, y Prisma ORM

El sistema soporta múltiples dominios (KELUMY y MQerK) con componentes compartidos y específicos para cada uno.

## 📁 Estructura del Proyecto

```
kelumy-admin-dashboard/
├── admin/                    # Frontend - Panel de administración
│   └── client/              # Aplicación React con Vite
│       ├── src/
│       │   ├── api/         # Servicios API y autenticación
│       │   ├── assets/      # Imágenes y recursos estáticos
│       │   ├── components/  # Componentes React organizados por dominio
│       │   ├── config/      # Configuración de la aplicación
│       │   ├── context/     # Contextos de React (AppContext, ThemeContext)
│       │   ├── css/         # Estilos CSS personalizados
│       │   ├── data/        # Datos estáticos y modelos
│       │   ├── examples/    # Componentes de ejemplo
│       │   ├── hooks/       # Custom hooks de React
│       │   ├── pages/       # Páginas principales
│       │   ├── routes/      # Configuración de rutas
│       │   ├── types/       # Definiciones TypeScript
│       │   └── utils/       # Funciones utilitarias
│       ├── docs/            # Documentación técnica
│       ├── public/          # Archivos públicos
│       ├── package.json     # Dependencias del frontend
│       ├── vite.config.js   # Configuración de Vite
│       └── tailwind.config.js # Configuración de Tailwind
├── server/                   # Backend - API REST con Express
│   └── src/
│       ├── api/             # Endpoints PHP (legacy)
│       ├── config/          # Configuración del servidor
│       ├── controllers/     # Controladores de la API
│       ├── lib/             # Prisma Client y utilidades de BD
│       ├── middleware/      # Middleware de Express
│       ├── routes/          # Definición de rutas
│       └── utils/           # Utilidades del servidor
│   ├── package.json         # Dependencias del backend
│   └── tsconfig.json        # Configuración de TypeScript
├── database/                 # Scripts SQL y esquemas
│   ├── kelumy.sql           # Script SQL principal
│   └── schema.sql           # Esquema de base de datos
├── UtilDoc/                  # Documentación adicional del proyecto
│   ├── docs/                # Documentación técnica
│   ├── diagramas/           # Diagramas del proyecto
│   └── guías/               # Guías de uso
├── package.json             # Scripts de conveniencia (raíz)
└── README.md                # Este archivo
```

## 🛠 Tecnologías Utilizadas

### Frontend

- **React** 19.1.1 - Biblioteca de UI
- **Vite** 7.1.7 - Build tool y dev server
- **TypeScript** 5.9.3 - Tipado estático
- **Tailwind CSS** 4.1.18 - Framework CSS utility-first
- **React Router DOM** 7.9.4 - Enrutamiento
- **Axios** 1.12.2 - Cliente HTTP
- **Recharts** 3.2.1 - Librería de gráficos
- **Framer Motion** 12.23.24 - Animaciones
- **Lucide React** 0.545.0 - Iconos

### Backend

- **Node.js** - Runtime de JavaScript
- **Express** 5.1.0 - Framework web
- **TypeScript** 5.9.3 - Tipado estático
- **Prisma** 6.17.0 - ORM para base de datos
- **JWT** (jsonwebtoken 9.0.2) - Autenticación
- **bcryptjs** 3.0.2 - Hash de contraseñas
- **Helmet** 8.1.0 - Seguridad HTTP
- **CORS** 2.8.5 - Control de acceso
- **Morgan** 1.10.1 - Logging HTTP
- **Multer** 2.0.2 - Manejo de archivos
- **Compression** 1.8.1 - Compresión de respuestas
- **Express Rate Limit** 8.1.0 - Rate limiting

### Base de Datos

- **Prisma ORM** 6.17.0 - ORM y migraciones
- **MySQL/PostgreSQL** - Base de datos (según configuración)

### Herramientas de Desarrollo

- **ESLint** 9.36.0 - Linter de código
- **TypeScript** - Compilador y type checker
- **tsx** 4.20.6 - Ejecutor de TypeScript
- **Nodemon** 3.1.10 - Auto-reload en desarrollo

## 📦 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** (versión 18 o superior)
- **npm** o **yarn** (gestor de paquetes)
- **Base de datos** (MySQL o PostgreSQL)
- **Git** (para clonar el repositorio)

## 🚀 Instalación

### Paso 1: Clonar el repositorio

```bash
git clone [url-del-repositorio]
cd kelumy-admin-dashboard
```

### Paso 2: Instalar dependencias del frontend

```bash
cd admin/client
npm install
```

### Paso 3: Instalar dependencias del backend

```bash
cd ../../server
npm install
```

### Paso 4: Configurar variables de entorno

**Frontend (`admin/client/.env`):**
```env
VITE_API_URL=http://localhost:3000/api
```

**Backend (`server/.env`):**
```env
DATABASE_URL="mysql://usuario:password@localhost:3306/kelumy"
JWT_SECRET=tu-secreto-jwt-super-seguro
PORT=3000
NODE_ENV=development
```

### Paso 5: Configurar base de datos

```bash
cd server
npm run db:generate  # Genera el cliente de Prisma
npm run db:push     # Sincroniza el esquema con la BD
# o
npm run db:migrate  # Ejecuta migraciones
```

## 📜 Scripts Disponibles

### Desde la raíz del proyecto

```bash
# Desarrollo
npm run dev:client      # Inicia el servidor de desarrollo del frontend
npm run dev:server      # Inicia el servidor de desarrollo del backend

# Build
npm run build:client    # Construye el frontend para producción
npm run build:server    # Construye el backend para producción
npm run build           # Construye ambos proyectos

# Base de datos
npm run db:generate     # Genera el cliente de Prisma
npm run db:push         # Sincroniza el esquema con la base de datos
npm run db:migrate      # Ejecuta migraciones
npm run db:reset        # Resetea la base de datos
npm run db:studio       # Abre Prisma Studio (interfaz visual de BD)
```

### Desde `admin/client/`

```bash
npm run dev      # Servidor de desarrollo (puerto 5002)
npm run build    # Build de producción
npm run lint     # Ejecuta ESLint
npm run preview  # Preview del build de producción
```

### Desde `server/`

```bash
npm run dev          # Servidor de desarrollo con hot-reload (tsx watch)
npm run build        # Compila TypeScript a JavaScript
npm run start        # Inicia el servidor en producción
npm run type-check   # Verifica tipos sin compilar
```

## 📂 Estructura Detallada de Directorios

### `admin/client/src/`

#### `api/`
Servicios de API, autenticación, y comunicación con el backend.
- `api.ts` - Cliente API principal
- `auth.ts` - Servicios de autenticación
- `authService.js` - Servicio de autenticación (legacy)
- `axios.js` - Configuración de Axios
- `cursos.js` - Servicios de cursos
- `previews.js` - Servicios de previews
- `index.js` - Exportaciones centralizadas

#### `assets/`
Imágenes, logos, y recursos estáticos organizados por dominio.
- `kelumy/` - Recursos de KELUMY
- `mqerk/` - Recursos de MQerK
- `vivirparapensarmejor/` - Recursos adicionales

#### `components/`
Componentes React organizados por dominio y funcionalidad.

**`kelumy/`** - Componentes específicos de KELUMY:
- `admin/` - Componentes de administración
  - `AdminCourseManager.jsx` - Gestor de cursos
  - `modules/` - Módulos administrativos (246 archivos)
- `charts/` - Componentes de gráficos y visualización
- `common/` - Componentes comunes de KELUMY
- `forms/` - Formularios
- `modules/` - Módulos funcionales
- `user/` - Componentes de usuario/estudiante
- `ui/` - Componentes de UI reutilizables
- `Dashboard.jsx` - Dashboard principal
- `UnifiedLogin.jsx` - Login unificado
- `RegistrationForm.jsx` - Formulario de registro
- `AuthGuard.jsx` - Guard de autenticación

**`mqerk/`** - Componentes específicos de MQerK (21 archivos)

**`shared/`** - Componentes compartidos entre dominios:
- `Cards.jsx` - Tarjetas reutilizables
- `ChoiceModal.jsx` - Modal de selección
- `Topbar.jsx` - Barra superior

#### `config/`
Configuración de la aplicación.
- `api.js` - Configuración de endpoints de API

#### `context/`
Contextos de React para estado global y temas.
- `kelumy/`
  - `AppContext.jsx` - Contexto principal de la aplicación
  - `ThemeContext.jsx` - Contexto de temas (claro/oscuro)
- `mqerk/`
  - `CursosContext.jsx` - Contexto de cursos
  - `PreviewContext.jsx` - Contexto de previews

#### `css/`
Estilos CSS personalizados y animaciones.
- `animaciones.css` - Animaciones personalizadas
- `animations.css` - Animaciones adicionales
- `styles-diagramas.css` - Estilos para diagramas
- `styles-map-container.css` - Estilos para mapas
- `kelumy/` - Estilos específicos de KELUMY

#### `data/`
Datos estáticos y modelos de negocio.
- `modelosNegocio.js` - Modelos de negocio de KELUMY

#### `examples/`
Componentes de ejemplo y demos.
- `ChartExamples.jsx` - Ejemplos de gráficos
- `SyncExample.jsx` - Ejemplos de sincronización

#### `hooks/`
Custom hooks de React.
- `useAuth.ts` - Hook de autenticación
- `useCourses.ts` - Hook de cursos

#### `pages/`
Páginas principales organizadas por dominio.
- `kelumy/`
  - `App.tsx` - Componente principal de KELUMY
  - `AdminDashboard.jsx` - Dashboard de administrador
  - `Dashboard.jsx` - Dashboard principal
  - `LoginPage.jsx` - Página de login
  - `StudentLoginPage.jsx` - Login de estudiante
  - `UserDashboard.jsx` - Dashboard de usuario
- `mqerk/` - Páginas de MQerK (8 archivos)
- `Index.jsx` - Página índice
- `Login.jsx` - Login general

#### `routes/`
Configuración de rutas de React Router.
- `Kelumy.routes.jsx` - Rutas de KELUMY
- `Mqerk.Routes.jsx` - Rutas de MQerK

#### `types/`
Definiciones TypeScript para tipos compartidos.
- `auth.ts` - Tipos de autenticación
- `common.ts` - Tipos comunes
- `course.ts` - Tipos de cursos
- `user.ts` - Tipos de usuario
- `index.ts` - Exportaciones centralizadas

#### `utils/`
Funciones utilitarias.
- `chartUtils.js` - Utilidades para gráficos
- `formatUtils.js` - Utilidades de formateo
- `validationUtils.js` - Utilidades de validación
- `index.js` - Exportaciones centralizadas

### `server/src/`

#### `api/`
Endpoints PHP legacy (mantenidos por compatibilidad).
- `admin.php` - API de administración (PHP)
- `auth.php` - API de autenticación (PHP)

#### `config/`
Configuración del servidor Express.
- `server.ts` - Configuración del servidor

#### `controllers/`
Lógica de negocio organizada por entidad.
- `auth.controller.ts` - Controlador de autenticación
- `user.controller.ts` - Controlador de usuarios
- `course.controller.ts` - Controlador de cursos
- `enrollment.controller.ts` - Controlador de inscripciones
- `progress.controller.ts` - Controlador de progreso
- `certificate.controller.ts` - Controlador de certificados
- `review.controller.ts` - Controlador de reseñas
- `notification.controller.ts` - Controlador de notificaciones

#### `lib/`
Prisma Client y utilidades de base de datos.
- `prisma.ts` - Cliente de Prisma y utilidades

#### `middleware/`
Middleware de Express.
- `auth.middleware.ts` - Middleware de autenticación JWT
- `error.middleware.ts` - Manejo de errores
- `notFound.middleware.ts` - Manejo de rutas no encontradas

#### `routes/`
Definición de rutas de la API REST.
- `auth.routes.ts` - Rutas de autenticación
- `user.routes.ts` - Rutas de usuarios
- `course.routes.ts` - Rutas de cursos
- `enrollment.routes.ts` - Rutas de inscripciones
- `progress.routes.ts` - Rutas de progreso
- `certificate.routes.ts` - Rutas de certificados
- `review.routes.ts` - Rutas de reseñas
- `notification.routes.ts` - Rutas de notificaciones

#### `utils/`
Utilidades del servidor.

### `database/`
Scripts SQL y esquemas de base de datos.
- `kelumy.sql` - Script SQL principal
- `schema.sql` - Esquema de base de datos

### `UtilDoc/`
Documentación adicional del proyecto.
- Documentación técnica
- Diagramas del proyecto
- Guías de uso y arquitectura

## ⚙️ Configuración

### Variables de Entorno del Frontend (`admin/client/.env`)

```env
# URL base de la API
VITE_API_URL=http://localhost:3000/api
```

### Variables de Entorno del Backend (`server/.env`)

```env
# Base de datos
DATABASE_URL="mysql://usuario:password@localhost:3306/kelumy"
# o para PostgreSQL:
# DATABASE_URL="postgresql://usuario:password@localhost:5432/kelumy"

# Autenticación
JWT_SECRET=tu-secreto-jwt-super-seguro-aqui

# Servidor
PORT=3000
NODE_ENV=development

# Opcional: Configuración de CORS
CORS_ORIGIN=http://localhost:5002
```

## 💻 Desarrollo

### Ejecutar en modo desarrollo

**Opción 1: Desde la raíz (recomendado)**

Terminal 1 - Backend:
```bash
npm run dev:server
```

Terminal 2 - Frontend:
```bash
npm run dev:client
```

**Opción 2: Directamente en cada proyecto**

Frontend:
```bash
cd admin/client
npm run dev
# Servidor disponible en http://localhost:5002
```

Backend:
```bash
cd server
npm run dev
# API disponible en http://localhost:3000
```

### Hot Reload

- **Frontend**: Vite proporciona HMR (Hot Module Replacement) automático
- **Backend**: tsx watch recarga automáticamente al detectar cambios

## 🏗 Arquitectura

### Frontend

- **Arquitectura basada en componentes React**
  - Componentes funcionales con hooks
  - Separación de responsabilidades
  - Reutilización de componentes

- **Separación por dominios**
  - `kelumy/` - Componentes específicos de KELUMY
  - `mqerk/` - Componentes específicos de MQerK
  - `shared/` - Componentes compartidos

- **Gestión de estado**
  - Context API para estado global
  - Hooks personalizados para lógica reutilizable
  - Estado local con useState/useReducer

- **Enrutamiento**
  - React Router DOM para navegación
  - Rutas organizadas por dominio
  - Guards de autenticación

- **Build y desarrollo**
  - Vite como bundler y dev server
  - Optimización automática de assets
  - Code splitting por rutas

### Backend

- **Arquitectura REST API**
  - Endpoints RESTful organizados por recurso
  - Separación de rutas, controladores y servicios

- **Framework Express.js**
  - Middleware para autenticación, CORS, logging
  - Manejo centralizado de errores
  - Rate limiting para seguridad

- **Acceso a datos**
  - Prisma ORM para queries type-safe
  - Migraciones versionadas
  - Prisma Studio para gestión visual

- **Seguridad**
  - JWT para autenticación
  - bcryptjs para hash de contraseñas
  - Helmet para headers de seguridad
  - Rate limiting para prevenir abusos

- **TypeScript**
  - Type safety en todo el código
  - Interfaces y tipos compartidos
  - Compilación a JavaScript para producción

## 🗄 Base de Datos

### Prisma ORM

El proyecto utiliza Prisma como ORM principal para gestionar la base de datos.

**Comandos principales:**
```bash
cd server

# Generar cliente de Prisma
npm run db:generate

# Sincronizar esquema (desarrollo)
npm run db:push

# Crear migración
npm run db:migrate

# Abrir Prisma Studio (interfaz visual)
npm run db:studio
```

**Estructura:**
- Esquema definido en `server/prisma/schema.prisma` (si existe)
- Scripts SQL en `database/`
- Migraciones gestionadas automáticamente por Prisma

### Scripts SQL

- `database/kelumy.sql` - Script SQL principal con estructura completa
- `database/schema.sql` - Esquema de base de datos

## 📚 Documentación Adicional

### Documentación Técnica

- `admin/client/docs/CHART_UTILITIES.md` - Utilidades para gráficos
- `admin/client/docs/SYNC_SYSTEM.md` - Sistema de sincronización

### Documentación del Proyecto

- `UtilDoc/` - Contiene documentación completa del proyecto:
  - Arquitectura y diseño
  - Diagramas y mapas conceptuales
  - Guías de uso
  - Planes de migración
  - Estructura modular

## 🔧 Troubleshooting

### Problemas comunes

**Error: Cannot find module**
- Asegúrate de haber ejecutado `npm install` en ambos proyectos

**Error de conexión a la base de datos**
- Verifica las variables de entorno en `server/.env`
- Asegúrate de que la base de datos esté corriendo
- Ejecuta `npm run db:push` para sincronizar el esquema

**Puerto ya en uso**
- Cambia el puerto en `vite.config.js` (frontend) o `server/.env` (backend)

**Errores de TypeScript**
- Ejecuta `npm run type-check` en el proyecto correspondiente
- Verifica que los tipos estén correctamente importados

## 📝 Notas

- El proyecto soporta múltiples dominios (KELUMY y MQerK) con componentes compartidos
- Los endpoints PHP en `server/src/api/` son legacy y se mantienen por compatibilidad
- El frontend usa Vite con alias de paths configurados (ver `vite.config.js`)
- El backend usa TypeScript con paths configurados (ver `server/tsconfig.json`)

## 📄 Licencia

[Especificar licencia aquí]

---

**Desarrollado con ❤️ para KELUMY**
