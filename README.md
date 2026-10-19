# Web de boda (React + Vite + Tailwind)

## Qué editar
- `src/content.js`: todos tus datos (`CONFIG`) y los textos ES/EN (`T`). Busca los comentarios 👈.
- `public/music.mp3`: añade tu canción (el nombre se cambia en `CONFIG.music`).
- `vite.config.js`: `base` debe ser `"/NOMBRE-DE-TU-REPO/"`.
- Formulario: crea un form en Formspree y pega la URL en `CONFIG.formEndpoint`.
  Con Web3Forms usa `https://api.web3forms.com/submit` y tu clave en `web3formsKey`.

## Probar en local (Node 18+)
```
npm install
npm run dev
```
Abre http://localhost:5173/boda/

## Desplegar en GitHub Pages
1. Crea un repositorio en GitHub (p. ej. `boda`) y sube el proyecto:
   ```
   git init && git add . && git commit -m "boda"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/boda.git
   git push -u origin main
   ```
2. Publica: `npm run build && npm run deploy` (crea la rama `gh-pages`).
3. En GitHub: Settings → Pages → Source: rama `gh-pages`, carpeta `/ (root)`.
4. Tu web estará en `https://TU_USUARIO.github.io/boda/`.
