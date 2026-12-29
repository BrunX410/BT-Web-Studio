/* ==========================================================================
   BT Web Studio — Script Principal
   Código limpio, modular y fácil de editar.
   ========================================================================== */

'use strict';

/**
 * CONFIGURACIÓN RÁPIDA (Edita aquí tus datos y enlaces antes de publicar)
 * - WHATSAPP_NUMBER: Número con código de país, sin '+' ni espacios (ej. '584121234567').
 * - CONTACT_EMAIL: Tu correo electrónico profesional para el botón "Enviar Correo".
 */
const WHATSAPP_NUMBER = '584141463987';
const CONTACT_EMAIL = 'btwebstudio6@gmail.com';

/**
 * DATOS DE DETALLES DE PROYECTOS (Para el modal "Detalles")
 * Puedes actualizar aquí el enlace "liveUrl" cuando tengas cada demo publicada.
 */
const PROJECTS_DATA = {
  'titan-gym': {
    category: 'Sistema Web / Gestión',
    title: 'Titan Gym',
    description:
      'Sistema web integral diseñado para automatizar la operación diaria de gimnasios, evitando el desorden en planillas manuales y mejorando el control administrativo.',
    features: [
      'Gestión completa de miembros, membresías y renovaciones.',
      'Control de roles y permisos de acceso para recepción y administradores.',
      'Panel de auditoría con registro de acciones realizadas en el sistema.',
      'Branding personalizable adaptado a la identidad visual de cada gimnasio.'
    ],
    fallbackImg: './assets/titan-gym.svg',
    gallery: [
      { src: './assets/titan-gym/01-dashboard.png', label: 'Panel principal (Dashboard)' },
      { src: './assets/titan-gym/02-dashboard2.png', label: 'Vista general del sistema' },
      { src: './assets/titan-gym/03-dashboard3.png', label: 'Gestión y control operativo' },
      { src: './assets/titan-gym/04-estadisticas.png', label: 'Estadísticas y métricas' },
      { src: './assets/titan-gym/05-inscripciones.png', label: 'Registro e inscripciones' },
      { src: './assets/titan-gym/06-busqueda.png', label: 'Búsqueda rápida de miembros' },
      { src: './assets/titan-gym/07-nomina.png', label: 'Control de nómina' },
      { src: './assets/titan-gym/08-entrada.png', label: 'Pantalla de acceso / entrada' }
    ],
    liveUrl: '#'
  },
  mimostore: {
    category: 'E-commerce',
    title: 'MimoStore',
    description:
      'Plataforma de comercio electrónico pensada para negocios que venden tanto al detal como al mayor, centralizando pedidos, clientes y logística en un solo lugar.',
    features: [
      'Catálogo optimizado para compras al detal y al mayor.',
      'Cuentas de usuario con historial de pedidos y seguimiento.',
      'Panel administrativo con auditoría y control de inventario.',
      'Gestión de envíos integrada para MRW, ZOOM y retiro local.'
    ],
    fallbackImg: './assets/mimostore.svg',
    gallery: [
      { src: './assets/MimoStore/01-catalogo.png', label: 'Catálogo principal de MimoStore' },
      { src: './assets/MimoStore/02-catalogo2.png', label: 'Vista secundaria del catálogo y productos' },
      { src: './assets/MimoStore/03-carrito-envios.png', label: 'Carrito y gestión de envíos' },
      { src: './assets/MimoStore/04-carrito-envios2.png', label: 'Opciones de entrega y retiro' },
      { src: './assets/MimoStore/05-estadisticas-ventas.png', label: 'Panel de estadísticas y métricas' },
      { src: './assets/MimoStore/06-estadisticas-ventas2.png', label: 'Detalle de rendimiento comercial' },
      { src: './assets/MimoStore/07-pedidos.png', label: 'Control y seguimiento de pedidos' },
      { src: './assets/MimoStore/08-datos-pagos.png', label: 'Configuración general de tienda y horario' }
    ],
    liveUrl: '#'
  },
  'nuestro-diciembre': {
    category: 'Web Interactiva',
    title: 'Nuestro Diciembre (Adviento Interactivo)',
    description:
      'Experiencia digital interactiva creada para sorprender con un calendario de adviento personalizado, combinando automatización diaria y facilidad de edición.',
    features: [
      'Desbloqueo diario automático exactamente a la medianoche.',
      'Personalización de mensajes, recuerdos y sorpresas por día.',
      'Modo editor integrado para gestionar el contenido sin tocar código.',
      'Diseño responsivo pensado para disfrutarse desde cualquier dispositivo.'
    ],
    fallbackImg: './assets/nuestro-diciembre.svg',
    gallery: [
      { src: './assets/adviento/01-adviento.png', label: 'Vista principal del calendario de adviento interactivo' },
      { src: './assets/adviento/02-adviento2.png', label: 'Desbloqueo diario y modo de edición integrado' }
    ],
    liveUrl: '#'
  },
  'experiencias-web': {
    category: 'Diseño a Medida',
    title: 'Experiencias Web Personalizadas',
    description:
      'Desarrollo de sitios web exclusivos para eventos especiales, invitaciones digitales y regalos memorables con alto nivel de detalle visual e interactividad.',
    features: [
      'Reproductores de audio integrados con controles personalizados.',
      'Animaciones fluidas y transiciones adaptadas a la temática del evento.',
      'Diseño 100% único enfocado en emocionar y sorprender.',
      'Carga rápida y compatibilidad total en teléfonos móviles.'
    ],
    fallbackImg: './assets/experiencias-web.svg',
    gallery: [
      { src: './assets/Dedicatorias/01-pin-acceso.png', label: 'Acceso protegido por PIN y estética a medida' },
      { src: './assets/Dedicatorias/02-rincon-menu.png', label: 'Menú de hitos, recuerdos y secciones interactivas' },
      { src: './assets/Dedicatorias/03-canciones.png', label: 'Reproductor integrado y dedicatorias multimedia' }
    ],
    liveUrl: '#'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  syncConfigurableLinks();
  initNavbar();
  initScrollReveal();
  initProjectModal();
  initContactForm();
});

/* ==========================================================================
   0. CAMBIO DE MODO OSCURO / MODO CLARO
   ========================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const THEME_KEY = 'bt-studio-theme';

  const applyTheme = (theme) => {
    if (theme === 'light') {
      root.setAttribute('data-theme', 'light');
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-label', 'Cambiar a modo oscuro');
        toggleBtn.setAttribute('title', 'Cambiar a modo oscuro');
      }
    } else {
      root.removeAttribute('data-theme');
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-label', 'Cambiar a modo claro');
        toggleBtn.setAttribute('title', 'Cambiar a modo claro');
      }
    }
  };

  // Cargar preferencia guardada (por defecto: modo oscuro)
  const savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
  applyTheme(savedTheme);

  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const isLight = root.getAttribute('data-theme') === 'light';
    const nextTheme = isLight ? 'dark' : 'light';
    applyTheme(nextTheme);
    localStorage.setItem(THEME_KEY, nextTheme);
  });
}

/* ==========================================================================
   SINCRONIZACIÓN DE ENLACES CONFIGURABLES
   ========================================================================== */
function syncConfigurableLinks() {
  // Sincroniza los enlaces "Ver Proyecto en Vivo" con PROJECTS_DATA
  document.querySelectorAll('[data-project-live]').forEach((link) => {
    const key = link.getAttribute('data-project-live');
    const project = PROJECTS_DATA[key];
    if (project && project.liveUrl && project.liveUrl !== '#') {
      link.setAttribute('href', project.liveUrl);
    }
  });

  // Sincroniza botones directos de WhatsApp y Correo
  const whatsappBtn = document.getElementById('direct-whatsapp-btn');
  if (whatsappBtn && WHATSAPP_NUMBER) {
    whatsappBtn.setAttribute(
      'href',
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        'Hola Bruno, me interesa cotizar un proyecto web.'
      )}`
    );
  }

  const emailBtn = document.getElementById('direct-email-btn');
  if (emailBtn && CONTACT_EMAIL) {
    emailBtn.setAttribute(
      'href',
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Consulta sobre proyecto web')}`
    );
  }
}

/* ==========================================================================
   1. NAVBAR FIJA Y MENÚ HAMBURGUESA MÓVIL
   ========================================================================== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.navbar__link, .navbar__cta');

  const handleScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add('navbar--scrolled');
    } else {
      navbar.classList.remove('navbar--scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (!navToggle || !navMenu) return;

  const closeMenu = () => {
    navMenu.classList.remove('is-open');
    navToggle.classList.remove('is-active');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menú de navegación');
  };

  const toggleMenu = () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.classList.toggle('is-active', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute(
      'aria-label',
      isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
    );
  };

  navToggle.addEventListener('click', toggleMenu);

  navLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
      closeMenu();
    }
  });
}

/* ==========================================================================
   2. ANIMACIONES AL HACER SCROLL (Intersection Observer)
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   3. MODAL DE DETALLES DEL PROYECTO
   ========================================================================== */
function initProjectModal() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;

  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');
  const modalFeatures = document.getElementById('modal-features');
  const modalQuoteBtn = document.getElementById('modal-quote-btn');

  const modalGallery = document.getElementById('modal-gallery');
  const galleryMainImg = document.getElementById('gallery-main-img');
  const galleryCaption = document.getElementById('gallery-caption');
  const galleryThumbs = document.getElementById('gallery-thumbs');
  const galleryPrev = document.getElementById('gallery-prev');
  const galleryNext = document.getElementById('gallery-next');

  let currentGallery = [];
  let currentFallback = '';
  let currentIndex = 0;

  const renderGallerySlide = (index) => {
    if (!currentGallery.length) return;
    currentIndex = (index + currentGallery.length) % currentGallery.length;
    const item = currentGallery[currentIndex];

    galleryMainImg.onerror = () => {
      galleryMainImg.onerror = null;
      if (currentFallback) galleryMainImg.src = currentFallback;
    };
    galleryMainImg.src = item.src;
    galleryMainImg.alt = item.label;
    galleryCaption.textContent = `${currentIndex + 1} / ${currentGallery.length} · ${item.label}`;

    galleryThumbs.querySelectorAll('.modal__gallery-thumb').forEach((thumb, i) => {
      thumb.classList.toggle('is-active', i === currentIndex);
    });
  };

  if (galleryPrev) {
    galleryPrev.addEventListener('click', () => renderGallerySlide(currentIndex - 1));
  }
  if (galleryNext) {
    galleryNext.addEventListener('click', () => renderGallerySlide(currentIndex + 1));
  }

  const openTriggers = document.querySelectorAll('[data-project-modal]');
  const closeTriggers = modal.querySelectorAll('[data-modal-close]');

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  const openModal = (projectKey) => {
    const project = PROJECTS_DATA[projectKey];
    if (!project) return;

    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;

    if (modalQuoteBtn) {
      const quoteMsg = `Hola Bruno, me interesa cotizar una solución similar a "${project.title}".`;
      modalQuoteBtn.setAttribute(
        'href',
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(quoteMsg)}`
      );
    }

    // Galería de capturas si el proyecto la tiene
    if (project.gallery && project.gallery.length && modalGallery) {
      currentGallery = project.gallery;
      currentFallback = project.fallbackImg || '';
      galleryThumbs.innerHTML = '';

      currentGallery.forEach((item, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'modal__gallery-thumb';
        btn.setAttribute('aria-label', `Ver ${item.label}`);

        const img = document.createElement('img');
        img.src = item.src;
        img.alt = item.label;
        img.onerror = () => {
          img.onerror = null;
          if (currentFallback) img.src = currentFallback;
        };

        btn.appendChild(img);
        btn.addEventListener('click', () => renderGallerySlide(idx));
        galleryThumbs.appendChild(btn);
      });

      modalGallery.hidden = false;
      renderGallerySlide(0);
    } else if (modalGallery) {
      currentGallery = [];
      modalGallery.hidden = true;
    }

    modalFeatures.innerHTML = '';
    project.features.forEach((feature) => {
      const li = document.createElement('li');
      li.textContent = feature;
      modalFeatures.appendChild(li);
    });

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  openTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-project-modal');
      openModal(key);
    });
  });

  closeTriggers.forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}

/* ==========================================================================
   4. FORMULARIO DE CONTACTO DIRECTO (Confirmación + WhatsApp pre-armado)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');

  if (!form || !feedback) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('contact-name').value.trim();
    const channel = document.getElementById('contact-channel').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !channel || !message) {
      feedback.hidden = false;
      feedback.className = 'form__feedback form__feedback--error';
      feedback.textContent = 'Por favor, completa todos los campos para poder ayudarte mejor.';
      return;
    }

    const composedText =
      `Hola Bruno, soy ${name}.\n` +
      `Contacto: ${channel}\n` +
      `Consulta: ${message}`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(composedText)}`;

    feedback.hidden = false;
    feedback.className = 'form__feedback form__feedback--success';
    feedback.innerHTML =
      `¡Gracias, <strong>${escapeHtml(name)}</strong>! Tu mensaje está listo. ` +
      `Se abrirá WhatsApp para enviarlo directamente. ` +
      `<a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline; color: inherit; font-weight: 600;">Haz clic aquí si no se abre automáticamente</a>.`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    form.reset();
  });
}

/**
 * Escapa caracteres HTML para evitar inyección en mensajes dinámicos.
 */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
