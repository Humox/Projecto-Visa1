# VIZA INGENIERÍA SPA

Sitio web corporativo de **VIZA INGENIERÍA SPA**, construido con React, TypeScript, Vite y Tailwind CSS, listo para **GitHub Pages**.

## Publicar en GitHub Pages (evitar pantalla blanca)

En tu repositorio de GitHub ve a **Settings → Pages** y elige **una** de estas dos opciones:

### Opción A — Más rápida (carpeta `/docs` ya compilada)
1. En **Build and deployment → Source**, elige **Deploy from a branch**.
2. Selecciona la rama **`main`** y la carpeta **`/docs`** (no `/ (root)`, ya que la raíz contiene archivos fuente `.tsx` que GitHub Pages no compila por sí solo).
3. Guarda y espera 1 minuto.

### Opción B — Despliegue automático con GitHub Actions
1. En **Build and deployment → Source**, elige **GitHub Actions**.
2. Cada cambio enviado a `main` o `master` compilará y publicará automáticamente el sitio mediante `.github/workflows/deploy.yml`.

## Actualizar la carpeta `/docs` si modificas el código

```bash
npm install --legacy-peer-deps
npm run build:pages
```

## Desarrollo local

```bash
npm install --legacy-peer-deps
npm run dev
```
