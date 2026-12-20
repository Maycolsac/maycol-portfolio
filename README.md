# Maycol Sacari — Portafolio 3D Interactivo (Estética Anime)

Portafolio personal de **Maycol Sacari** (Estudiante de Ingeniería de Software), construido con **React + Vite + Tailwind CSS + Framer Motion + Spline 3D**, optimizado para desplegarse gratis en **GitHub Pages**.

## Características Principales

- **Selector de Aura Anime en Tiempo Real:** Alterna entre *Spider-Verse* (Rojo Carmesí & Cian Eléctrico + Halftone + Aberración Cromática), *Okarun* (Violeta Neón & Dorado + Estelas de Velocidad) y *Denji* (Naranja Industrial & Rojo Intenso + Cortes Agresivos).
- **Integración 3D con Spline (`@splinetool/react-spline`):** Loader HUD animado, `ErrorBoundary` de seguridad y escenario 3D interactivo de respaldo a 60 FPS mientras insertas tus escenas `.splinecode`.
- **Arquitectura Incremental (`src/data/portfolioData.js`):** Agrega proyectos, habilidades, escenas 3D o enlaces de contacto editando un único archivo de datos.
- **Despliegue Estático Gratuito:** Configurado con `base: './'` en `vite.config.js`, script `npm run deploy` (`gh-pages`) y workflow automático `.github/workflows/deploy.yml`.

## Cómo agregar tus escenas de Spline

1. Abre tu escena en [Spline](https://app.spline.design/home).
2. Ve a **Export -> Code Export -> React** y copia la URL terminada en `.splinecode`.
3. Pégala en `SPLINE_SCENES` dentro de `src/data/portfolioData.js`.

## Comandos Locales

```bash
npm install
npm run dev
npm run build
```

