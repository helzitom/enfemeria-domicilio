# Sitio de enfermería a domicilio (Astro)

    npm install
    npm run dev      # http://localhost:4321
    npm run build    # genera /dist

## Antes de publicar
1. `src/config.ts`: CEP, teléfono WhatsApp, dominio, zonas, servicios y preguntas.
2. `astro.config.mjs`: `site` con tu dominio.
3. Reemplaza `public/lorena.svg` por una foto real (jpg/webp) y actualiza la ruta en `src/pages/index.astro`.
4. `src/components/Cookies.astro`: activa tu analítica dentro de `loadAnalytics()`.

## Netlify
Conecta el repo: build `npm run build`, publish `dist` (ya está en `netlify.toml`).
