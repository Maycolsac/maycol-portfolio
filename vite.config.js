import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuración optimizada para GitHub Pages.
// `base: './'` permite que los assets estáticos carguen correctamente tanto en
// https://Maycolsac.github.io/ como en https://Maycolsac.github.io/<nombre-repo>/
// Si usas rutas con React Router en el futuro, cámbialo a '/<nombre-repo>/'.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        // Separa librerías pesadas (3D y animación) para mejorar la carga inicial
        manualChunks: {
          vendor: ['react', 'react-dom'],
          motion: ['framer-motion'],
          spline: ['@splinetool/react-spline', '@splinetool/runtime'],
        },
      },
    },
  },
});
