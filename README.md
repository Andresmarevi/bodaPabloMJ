# Invitación de boda de Pablo y María José

Web de invitación para la boda de Pablo y María José, publicada con GitHub Pages:

**https://andresmarevi.github.io/bodaPabloMJ/**

La web incluye la información del evento, ubicación y enlaces a mapas, indicaciones para llegar, confirmación de asistencia y una portada interactiva que inicia la música al abrir la invitación. Está disponible en español e inglés y se adapta a móviles.

## Desarrollo local

Necesitas Node.js 18 o posterior y npm.

```bash
npm install
npm run dev
```

Vite mostrará la dirección local en la terminal (normalmente `http://localhost:5173/bodaPabloMJ/`).

Para comprobar la versión de producción:

```bash
npm run build
npm run preview
```

## Actualizar el contenido

La configuración y los textos están en [`content.js`](./content.js):

- `CONFIG`: nombres, fecha, localidad, lugar, enlaces, música y datos del formulario.
- `T`: textos de la web en español (`es`) e inglés (`en`).

La música se carga desde `public/`; el nombre del archivo debe coincidir con `CONFIG.music`. Los datos configurados en el código del cliente se incluyen en la web pública: no guardes aquí contraseñas, credenciales privadas ni información confidencial. La clave de acceso de Web3Forms está pensada para usarse desde el formulario público; consulta las opciones de seguridad y límites de ese servicio.

### IBAN y Bizum

El IBAN y el Bizum no se guardan en `content.js`. Para desarrollo local, copia `.env.example` a `.env.local` y completa los valores:

```env
VITE_IBAN=ES00 0000 0000 0000 0000 0000
VITE_BIZUM=+34 600 00 00 00
```

`.env.local` está excluido de Git. Para que aparezcan en GitHub Pages, crea en el repositorio los **Actions secrets** `VITE_IBAN` y `VITE_BIZUM` desde **Settings → Secrets and variables → Actions**. El workflow los utiliza al generar la web.

## Fotos

La invitación usa `public/fotos/portada.jpg` en la portada inicial y como fondo del hero. Añade las 14 fotos del recorrido a `public/fotos/` con los nombres `foto-01.jpg` hasta `foto-14.jpg`. Se mostrarán en pares a lo largo de la página, intercaladas entre las secciones; la sección y el enlace de galería se han eliminado. Si tus archivos tienen otro formato o nombre, actualiza `coverPhoto` y `photos` en `content.js`. Las imágenes que falten se omiten hasta que añadas los archivos.

## Formulario de asistencia

El formulario envía las respuestas al endpoint configurado en `CONFIG.formEndpoint`. Para usar Web3Forms, configura ahí su endpoint y añade la clave de acceso en `CONFIG.web3formsKey`. Antes de publicar, comprueba el envío desde la web desplegada y revisa que los datos y destinatarios configurados en el servicio sean los correctos.

## Publicación en GitHub Pages

El proyecto está configurado para publicarse en el repositorio `bodaPabloMJ` mediante la rama `gh-pages`.

1. Instala las dependencias con `npm install`.
2. Ejecuta `npm run deploy`. El script compila la web y publica el contenido de `dist/` en `gh-pages`.
3. En GitHub, abre **Settings → Pages** y selecciona la rama `gh-pages` y la carpeta `/(root)` como origen.

La URL publicada es https://andresmarevi.github.io/bodaPabloMJ/. Si cambias el nombre del repositorio, actualiza también `base` en [`vite.config.js`](./vite.config.js) y la dirección `homepage` en [`package.json`](./package.json).

## Tecnologías

- React 18
- Vite 5
- Tailwind CSS 4
- GitHub Pages (`gh-pages`)
