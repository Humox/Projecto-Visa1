# VIZA INGENIERÍA SPA

Sitio web corporativo de **VIZA INGENIERÍA SPA**, construido con React, TypeScript, Vite y Tailwind CSS, y preparado para publicarse en **GitHub Pages**.

## Publicar en GitHub Pages

1. Sube este proyecto a tu repositorio en GitHub (rama `main`).
2. Ve a **Settings → Pages** en tu repositorio.
3. En **Build and deployment → Source**, selecciona **GitHub Actions**.
4. Cada cambio enviado a `main` compilará y publicará automáticamente el sitio mediante `.github/workflows/deploy.yml`.

## Desarrollo local

```bash
npm install --legacy-peer-deps
npm run dev
```

Para generar la compilación estática:

```bash
npm run build
```
