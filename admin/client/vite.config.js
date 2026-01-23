import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
        resolve: {
          alias: {
            '@': path.resolve(__dirname, './src'),
            '@/api': path.resolve(__dirname, './src/api'),
            '@/components': path.resolve(__dirname, './src/components'),
            '@/context': path.resolve(__dirname, './src/context'),
            '@/css': path.resolve(__dirname, './src/css'),
            '@/pages': path.resolve(__dirname, './src/pages'),
            '@/routes': path.resolve(__dirname, './src/routes'),
            '@/hooks': path.resolve(__dirname, './src/hooks'),
            '@/types': path.resolve(__dirname, './src/types'),
            '@/utils': path.resolve(__dirname, './src/utils'),
            '@/config': path.resolve(__dirname, './src/config'),
            '@/examples': path.resolve(__dirname, './src/examples'),
            '@/assets': path.resolve(__dirname, './src/assets'),
            '@/modules': path.resolve(__dirname, './src/modules'),
            // Alias para admin (proyecto principal)
            '@/admin': path.resolve(__dirname, './src/admin'),
            '@/admin/components': path.resolve(__dirname, './src/admin/components'),
            '@/admin/modules': path.resolve(__dirname, './src/admin/modules'),
            '@/admin/pages': path.resolve(__dirname, './src/admin/pages'),
            '@/admin/css': path.resolve(__dirname, './src/admin/css'),
          }
        },
  server: {
    port: 5002, // Puerto en el que se ejecutará el servidor
    open: true, 
    cors: true,
    host: true, // Permite que el servidor se ejecute en todas las interfaces de red

  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          ui: ['lucide-react'],
          charts: ['recharts']
        } 
      }
    }
  }
})