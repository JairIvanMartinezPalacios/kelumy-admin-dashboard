# Kelumy Admin Dashboard

Panel de administración para la plataforma Kelumy, construido con React, Vite y Tailwind CSS v4.

## 🚀 Inicio Rápido

### Instalación

```bash
npm install
```

### Desarrollo

```bash
npm run dev
```

La aplicación se ejecutará en `http://localhost:5002`

### Build para Producción

```bash
npm run build
```

### Preview del Build

```bash
npm run preview
```

## 📁 Estructura del Proyecto

```
admin/client/
├── src/
│   ├── admin/              # Módulos y componentes de administración
│   │   ├── components/     # Componentes específicos de admin
│   │   ├── modules/        # Módulos funcionales (cursos, usuarios, etc.)
│   │   ├── pages/          # Páginas principales
│   │   └── css/            # Estilos específicos de admin
│   ├── components/         # Componentes compartidos (kelumy/, mqerk/, shared/)
│   ├── pages/              # Páginas de alto nivel
│   ├── routes/             # Configuración de rutas
│   ├── api/                # Servicios HTTP y autenticación
│   ├── context/            # Contextos de React (kelumy/, mqerk/)
│   ├── hooks/              # Custom hooks
│   ├── utils/              # Utilidades y helpers
│   ├── types/              # Definiciones TypeScript
│   └── assets/             # Recursos estáticos
├── public/                 # Archivos públicos
└── docs/                   # Documentación técnica
```

## 🎯 Proyectos Soportados

- **Kelumy** (default): Panel principal de administración
- **MQERK** (secundario): Accesible vía `/mqerk/*`

## 🛠️ Tecnologías

- **React 19** - Biblioteca UI
- **Vite 7** - Build tool y dev server
- **Tailwind CSS v4** - Framework CSS
- **React Router v7** - Enrutamiento
- **TypeScript** - Tipado estático
- **Framer Motion** - Animaciones
- **Recharts** - Gráficos y visualizaciones
- **Axios** - Cliente HTTP

## 📝 Scripts Disponibles

- `npm run dev` - Inicia servidor de desarrollo
- `npm run build` - Construye para producción
- `npm run preview` - Preview del build de producción
- `npm run lint` - Ejecuta ESLint

## 🔧 Configuración

Las variables de entorno se configuran en `.env` (ver `env.example` para referencia).

## 📚 Documentación Adicional

- [Sistema de Sincronización](./docs/SYNC_SYSTEM.md)
- [Utilidades de Gráficos](./docs/CHART_UTILITIES.md)
- [Reglas de Usuario](../../UtilDoc/REGLAS_DE_USUARIO.md)

## 📄 Licencia

Proyecto privado - Kelumy Platform
