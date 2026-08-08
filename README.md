# CV — Jonathan M. Mendoza

Currículum interactivo publicado en **https://idiomaswebespanol.github.io/cv/**

- Diseño editorial (Fraunces + Inter + Space Mono) con versión impresa A4 / PDF
- React 19 + Vite 7 + Tailwind 4 + Framer Motion
- Build de un solo archivo HTML (`dist/index.html`)

## Deploy automático en GitHub Pages

Este repo ya tiene un workflow en `.github/workflows/deploy.yml`.

1. En GitHub ve a **Settings → Pages**
2. En **Build and deployment → Source** cambia de `Deploy from a branch` a **`GitHub Actions`**
3. Guarda

Desde ese momento, cada `git push` a `main` construirá el sitio y lo publicará automáticamente en https://idiomaswebespanol.github.io/cv/

## Desarrollo local

```bash
npm install
npm run dev
npm run build   # genera dist/index.html
```

## Subir cambios

```bash
git add .
git commit -m "Actualiza CV"
git push
```

El push dispara el Action que despliega.
