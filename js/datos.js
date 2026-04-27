/**
 * CARGADOR DE DATOS — Lee los JSON y rellena las páginas
 */

// ── Utilidades ─────────────────────────────────────
async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`No se pudo cargar: ${url}`);
  return res.json();
}

function getParam(nombre) {
  return new URLSearchParams(window.location.search).get(nombre);
}

// ── Imagen con fallback a placeholder ──────────────
function imgConFallback(src, alt, claseContenedor, iconoFallback = '📚') {
  return `
    <div class="${claseContenedor}">
      <img src="${src}" alt="${alt}"
           onerror="this.parentElement.innerHTML='<div class=\\'${claseContenedor.replace('wrapper','placeholder')}\\'>${iconoFallback}</div>'" />
    </div>
  `;
}

// ── HOMEPAGE: renderizar grid de libros ────────────
async function renderHome() {
  const [autor, libros] = await Promise.all([
    fetchJSON('data/autor.json'),
    fetchJSON('data/libros.json'),
  ]);

  // Nombre en hero
  const heroNombre = document.getElementById('hero-nombre');
  if (heroNombre) {
    const partes = autor.nombre.split(' ');
    const nombre = partes.slice(0, 1).join(' ');
    const apellidos = partes.slice(1).join(' ');
    heroNombre.innerHTML = `${nombre}<br><em>${apellidos}</em>`;
  }

  const heroTagline = document.getElementById('hero-tagline');
  if (heroTagline) heroTagline.textContent = autor.tagline;

  // Grid de libros
  const grid = document.getElementById('libros-grid');
  if (!grid) return;

  grid.innerHTML = libros.map(libro => `
    <a href="pages/libro.html?id=${libro.id}" class="libro-card">
      <div class="libro-card-inner">
        <div class="libro-portada-wrapper">
          <img src="${libro.portada}" alt="Portada de ${libro.titulo}"
               onerror="this.parentElement.innerHTML='<div class=\\'libro-portada-placeholder\\'>📖</div>'" />
          <div class="libro-overlay">
            <span class="libro-overlay-texto">Leer más →</span>
          </div>
        </div>
        <div class="libro-meta">
          <div class="libro-anio">${libro.año} · ${libro.genero}</div>
          <div class="libro-titulo">${libro.titulo}</div>
          <p class="libro-sinopsis-corta">${libro.sinopsis_corta}</p>
        </div>
      </div>
    </a>
  `).join('');
}

// ── PÁGINA DE LIBRO ────────────────────────────────
async function renderLibro() {
  const id = getParam('id');
  if (!id) { window.location.href = '../index.html'; return; }

  const libros = await fetchJSON('../data/libros.json');
  const libro = libros.find(l => l.id === id);
  if (!libro) { window.location.href = '../index.html'; return; }

  // Título de la pestaña
  document.title = `${libro.titulo} — Amparo Arastell`;

  // Acento de color del libro
  document.documentElement.style.setProperty('--color-acento-libro', libro.color_acento);

  const el = id => document.getElementById(id);

  // Género y año
  if (el('libro-genero')) el('libro-genero').textContent = libro.genero;

  // Título
  if (el('libro-titulo')) {
    const palabras = libro.titulo.split(' ');
    const mitad = Math.ceil(palabras.length / 2);
    el('libro-titulo').innerHTML = palabras.slice(0, mitad).join(' ') +
      (palabras.length > 1 ? `<em> ${palabras.slice(mitad).join(' ')}</em>` : '');
  }

  if (el('libro-anio')) el('libro-anio').textContent = `${libro.año} · ${libro.editorial}`;
  if (el('libro-sinopsis')) el('libro-sinopsis').textContent = libro.sinopsis_completa;

  // Portada
  if (el('libro-portada')) {
    el('libro-portada').innerHTML = `
      <div class="libro-portada-grande">
        <img src="../${libro.portada}" alt="Portada ${libro.titulo}"
             onerror="this.parentElement.innerHTML='<div class=\\'libro-portada-grande-placeholder\\'>📖</div>'" />
      </div>
    `;
  }

  // Datos
  if (el('libro-paginas')) el('libro-paginas').textContent = libro.paginas;
  if (el('libro-editorial')) el('libro-editorial').textContent = libro.editorial;

  // Premios
  if (el('libro-premios')) {
    if (libro.premios && libro.premios.length > 0) {
      el('libro-premios').innerHTML = libro.premios.map(p =>
        `<div class="libro-premio">${p}</div>`
      ).join('');
    } else {
      el('libro-premios').innerHTML = '';
    }
  }

  // Video YouTube
  if (el('video-iframe') && libro.youtube_id) {
    el('video-iframe').src = `https://www.youtube.com/embed/${libro.youtube_id}`;
  }
}

// ── SOBRE MÍ ───────────────────────────────────────
async function renderSobreMi() {
  const autor = await fetchJSON('../data/autor.json');

  const el = id => document.getElementById(id);

  if (el('autora-nombre')) el('autora-nombre').textContent = autor.nombre;
  if (el('autora-tagline')) el('autora-tagline').textContent = autor.tagline;

  if (el('autora-foto')) {
    el('autora-foto').innerHTML = `
      <img src="../${autor.foto}" alt="Fotografía de ${autor.nombre}"
           onerror="this.parentElement.innerHTML='<div class=\\'autora-foto-placeholder\\'>👤</div>'" />
    `;
  }

  if (el('autora-bio')) {
    el('autora-bio').innerHTML = autor.bio_larga
      .split('\n\n')
      .map(p => `<p>${p}</p>`)
      .join('');
  }

  if (el('autora-redes') && autor.redes) {
    const links = Object.entries(autor.redes)
      .map(([red, url]) => `<a href="${url}" target="_blank" class="autora-red">${red}</a>`)
      .join('');
    el('autora-redes').innerHTML = links;
  }

  if (el('autora-email')) {
    el('autora-email').textContent = autor.email_contacto;
    el('autora-email').href = `mailto:${autor.email_contacto}`;
  }

  document.title = `Sobre la autora — ${autor.nombre}`;
}

// ── Exportar ───────────────────────────────────────
window.MysteryWeb = { renderHome, renderLibro, renderSobreMi };
