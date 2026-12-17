/* JavaScript sencillo. No requiere servidor, cuentas ni instalaciones. */
'use strict';

// Si se retira una imagen, se muestra su nombre para poder reponerla.
function mostrarImagenPendiente(imagen) {
  if (imagen.dataset.errorMostrado) return;
  imagen.dataset.errorMostrado = 'true';
  const aviso = document.createElement('div');
  aviso.className = 'missing-media';
  aviso.setAttribute('role', 'img');
  aviso.setAttribute('aria-label', imagen.alt || 'Imagen pendiente');
  const texto = document.createElement('span');
  texto.textContent = imagen.alt || 'Imagen pendiente';
  const ruta = document.createElement('small');
  ruta.textContent = 'Añade el archivo ' + imagen.getAttribute('src');
  aviso.append(texto, ruta);
  imagen.hidden = true;
  imagen.after(aviso);
}
document.querySelectorAll('img').forEach(imagen => {
  imagen.addEventListener('error', () => mostrarImagenPendiente(imagen));
  if (imagen.complete && imagen.naturalWidth === 0) mostrarImagenPendiente(imagen);
});

const menu = document.getElementById('menu-principal');
const menuToggle = document.querySelector('.site-nav .navbar-toggler[aria-controls="menu-principal"]');

if (menu && menuToggle) {
  const desktopNav = window.matchMedia('(min-width: 768px)');
  const syncMenuState = () => {
    if (desktopNav.matches) menu.classList.remove('is-open');
    const isOpen = desktopNav.matches || menu.classList.contains('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  };

  menuToggle.addEventListener('click', () => {
    if (desktopNav.matches) return;
    const isOpen = menu.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  });
  desktopNav.addEventListener('change', syncMenuState);
  syncMenuState();
  menu.addEventListener('click', event => {
    if (event.target === menu && menu.classList.contains('is-open')) menuToggle.click();
  });
  document.addEventListener('keydown', event => {
    if (!desktopNav.matches && event.key === 'Escape' && menu.classList.contains('is-open')) {
      menuToggle.click();
    }
  });
}

// El póster cubre el reproductor hasta que la reproducción comienza.
document.querySelectorAll('[data-video-play]').forEach(button => {
  const stage = button.closest('.video-stage');
  const video = stage?.querySelector('video');
  const status = stage?.querySelector('.video-status');

  if (!(video instanceof HTMLVideoElement) || !(status instanceof HTMLParagraphElement)) {
    console.error('El control de reproducción necesita un vídeo y un mensaje de estado.');
    return;
  }

  const showError = message => {
    status.textContent = message;
    status.hidden = false;
  };

  button.addEventListener('click', async () => {
    status.hidden = true;
    try {
      await video.play();
    } catch (error) {
      console.error('No se pudo iniciar la reproducción del vídeo.', error);
      showError('No se pudo reproducir el vídeo. Inténtalo de nuevo.');
    }
  });

  video.addEventListener('playing', () => {
    button.classList.add('is-playing');
    status.hidden = true;
  });

  video.addEventListener('ended', () => {
    video.autoplay = false;
    video.removeAttribute('autoplay');
    video.pause();
    video.currentTime = 0;
    button.classList.remove('is-playing');
    status.hidden = true;
  });

  video.addEventListener('error', () => {
    console.error('No se pudo cargar el vídeo.', video.error);
    showError('No se pudo cargar el vídeo.');
  });
});
