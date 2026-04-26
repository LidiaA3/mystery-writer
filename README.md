# 🔍 Web de Amparo Arastell — Guía de uso

## Estructura del proyecto

```
mystery-writer/
│
├── index.html              ← Página principal (home)
├── css/
│   └── estilos.css         ← Todos los estilos (NO tocar la sección "FONDO")
├── js/
│   ├── huellas.js          ← Animación de huellas en el canvas (el efecto principal)
│   └── datos.js            ← Carga los JSON y rellena el HTML
├── data/
│   ├── autor.json          ← Datos de la autora
│   └── libros.json         ← Array con los 3 libros
├── pages/
│   ├── libro.html          ← Plantilla para cualquier libro (usa ?id=slug)
│   └── sobre-mi.html       ← Página de biografía
└── img/
    ├── autora.png          ← Foto de la autora
    ├── libro1.png          ← Portada de "El legado de las campanas"
    ├── libro2.png          ← Portada de "El secreto de Amanda Soler"
    └── libro3.png          ← Portada de "El enigma del pasado"
```

---

## ⚡ Cómo probarlo en local

Necesitas un servidor local (no funciona abriendo el HTML directamente por las peticiones fetch).

### Opción A — Python (recomendado, sin instalar nada extra)
```bash
cd mystery-writer
python -m http.server 8080
# Abrir: http://localhost:8080
```

### Opción B — Node.js
```bash
npx serve mystery-writer
```

### Opción C — VS Code
Instala la extensión **Live Server** y haz clic derecho sobre `index.html` → "Open with Live Server".

---

## ✏️ Cómo personalizar el contenido

### Cambiar datos de la autora
Edita `data/autor.json`:
- `nombre` → nombre completo
- `tagline` → frase que aparece en el hero
- `foto` → ruta relativa a la imagen (ej: `img/autora.png`)
- `bio_larga` → texto completo. Separa párrafos con línea en blanco (`\n\n`)
- `redes` → añade/elimina redes sociales con formato `"nombre": "url"`

### Cambiar datos de los libros
Edita `data/libros.json` (es un array):
- `id` → slug único, sin espacios (ej: `mi-nuevo-libro`). **No uses tildes.**
- `portada` → ruta a la imagen (ej: `img/libro1.png`)
- `youtube_id` → solo el ID del vídeo de YouTube (lo que va después de `?v=`)
  - Ejemplo: en `https://www.youtube.com/watch?v=dQw4w9WgXcQ` el ID es `dQw4w9WgXcQ`
- `color_acento` → color hexadecimal que se usa en la página individual del libro
- `premios` → array de strings. Si no hay premios, deja `[]`

### Añadir un cuarto libro
Simplemente añade un objeto más al array en `libros.json` siguiendo la misma estructura.
La home lo mostrará automáticamente (ajusta el grid en CSS si quieres 4 columnas).

---

## 🖼️ Imágenes

Coloca todas las imágenes en la carpeta `img/`.

- **Portadas de libros**: formato 2:3 (vertical), mínimo 400×600px, JPG o WebP.
- **Foto de la autora**: formato 3:4 (vertical), mínimo 600×800px.

Si una imagen no carga, se muestra un **placeholder** automático con emoji (no se rompe la web).

---

## 🎨 Personalización visual

### Cambiar la paleta de colores
Edita las variables CSS al inicio de `css/estilos.css`:
```css
:root {
  --dorado: #b8955a;        ← Color principal dorado
  --rojo-sangre: #8b1a1a;   ← Usado en las huellas de "sangre"
  --crema: #e8e0d0;         ← Color del texto principal
  ...
}
```

### Ajustar la opacidad/intensidad de las huellas
En `css/estilos.css`, busca `#crime-canvas` y cambia `opacity`:
```css
#crime-canvas { opacity: 0.55; }  /* Más alto = más visibles */
```

### Ajustar la lupa
En `css/estilos.css`, busca `body::after` y cambia:
- `width` / `height` → tamaño de la lupa
- `bottom` / `right` → posición
- `opacity` dentro del SVG inline (`opacity='0.12'`) → intensidad

### Cambiar colores de las huellas
En `js/huellas.js`, edita el objeto `COLORS`:
```js
const COLORS = {
  huella:   'rgba(184, 149, 90, 0.18)',   ← Huellas principales (dorado)
  huellaFX: 'rgba(184, 149, 90, 0.08)',   ← Huellas secundarias (más tenues)
  rojo:     'rgba(139, 26, 26, 0.12)',    ← Camino "rojo" (a la víctima)
};
```

---

## 🚀 Publicar en producción

### GitHub Pages (gratuito)
```bash
# 1. Crear repositorio en GitHub
# 2. Subir los archivos
git init
git add .
git commit -m "Primera versión"
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git push -u origin main

# 3. En GitHub → Settings → Pages → Branch: main → /root → Save
# La web estará en: https://TU_USUARIO.github.io/TU_REPO/
```

### Netlify (gratuito, más fácil)
1. Arrastra la carpeta `mystery-writer` a https://app.netlify.com/drop
2. Listo. Te da una URL en segundos.

---

## 🔧 Requisitos técnicos

- **Sin dependencias**. No hay npm, no hay build step, no hay framework.
- Solo HTML, CSS y JavaScript vanilla.
- Las fuentes se cargan de Google Fonts (necesita conexión a internet).
- Los datos se leen con `fetch()` → necesita servidor local para desarrollo.
