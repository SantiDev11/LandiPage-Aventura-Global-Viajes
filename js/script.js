/**
 * AVENTURA GLOBAL - SCRIPT PRINCIPAL
 * "Descubre. Explora. Vive."
 * 
 * Funcionalidades:
 * 1. Menú Hamburguesa Responsive
 * 2. Carrusel de Imágenes con Autoplay y Controles
 * 3. Sección Interactiva "¿Qué tipo de viajero eres?" (Filtro Dinámico)
 * 4. Filtro por Regiones de la Sección Destinos (20 Destinos)
 * 5. Lightbox Modal para la Galería Fotográfica
 * 6. Validación de Formulario de Contacto y Feedback Visual
 * 7. Header con Efecto al Hacer Scroll & ScrollSpy
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. MENÚ HAMBURGUESA RESPONSIVE
     ========================================================================== */
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', !isExpanded);
      menuToggle.classList.toggle('active');
      mainNav.classList.toggle('open');
    });

    // Cerrar menú al hacer clic en cualquier enlace
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', (e) => {
      if (!mainNav.contains(e.target) && !menuToggle.contains(e.target) && mainNav.classList.contains('open')) {
        menuToggle.classList.remove('active');
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }


  /* ==========================================================================
     2. GALERÍA 3D 360° DE DESTINOS (GSAP + SCROLLTRIGGER)
     ========================================================================== */
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    const sphere = document.getElementById('card-sphere');
    const panelTitle = document.getElementById('card-title');
    const panelDesc = document.getElementById('card-desc');
    const panelCategory = document.getElementById('card-category');
    const currentIndexEl = document.getElementById('current-index');
    const totalCountEl = document.getElementById('total-count');

    if (sphere && panelTitle && panelDesc) {
      // Colección de Destinos de Colombia para la Galería 3D
      const destinos3D = [
        {
          title: "Parque Nacional Tayrona",
          tag: "Magdalena • Caribe",
          desc: "Encuentro místico entre la selva tropical de la Sierra Nevada y las bahías cristalinas del Caribe.",
          img: "img/destinos/bahias tayrona.jfif"
        },
        {
          title: "Santuario de Las Lajas",
          tag: "Nariño • Andes del Sur",
          desc: "El milagro de la arquitectura gótica suspendido sobre el imponente cañón del río Guáitara.",
          img: "img/destinos/santuariodelaslajas.jfif"
        },
        {
          title: "Cartagena de Indias",
          tag: "Bolívar • Caribe Colonial",
          desc: "Ciudad amurallada, balcones floridos y atardeceres mágicos frente al mar caribeño.",
          img: "img/destinos/cartagena.jfif"
        },
        {
          title: "Valle del Cocora",
          tag: "Quindío • Eje Cafetero",
          desc: "El santuario natural de las palmas de cera más altas del mundo entre la niebla andina.",
          img: "img/destinos/vallecocora.jpg"
        },
        {
          title: "Piedra del Peñol",
          tag: "Antioquia • Cordillera",
          desc: "Monolito gigante con más de 700 escalones hacia una vista panorámica sin igual en Colombia.",
          img: "img/destinos/piedradelpenol.jpg"
        },
        {
          title: "Guatapé Colonial",
          tag: "Antioquia • Pueblo Tradicional",
          desc: "El pueblo de los zócalos más colorido de Colombia, lleno de arte, artesanías y tradición.",
          img: "img/destinos/guatape.jpg"
        },
        {
          title: "Leticia & Amazonas",
          tag: "Amazonas • Selva Virgen",
          desc: "Pulmón del mundo, biodiversidad inigualable y navegación ancestral por el gran río.",
          img: "img/destinos/leticia.jpg"
        },
        {
          title: "San Andrés Islas",
          tag: "Archipiélago • Mar de 7 Colores",
          desc: "Aguas transparentes de tonos turquesa y coral bajo el sol caribeño y cultura raizal.",
          img: "img/destinos/san andres.jfif"
        }
      ];

      const totalCards = destinos3D.length;
      if (totalCountEl) {
        totalCountEl.textContent = String(totalCards).padStart(2, "0");
      }

      // Radio de la circunferencia 3D responsivo
      function getRadius() {
        if (window.innerWidth < 640) return 190;
        if (window.innerWidth < 992) return 240;
        if (window.innerWidth < 1200) return 300;
        return 340;
      }

      const angleStep = 360 / totalCards;
      const cardsElements = [];

      // Inyección Dinámica de Tarjetas
      destinos3D.forEach((item, i) => {
        const card = document.createElement('div');
        card.classList.add('clay-card');
        if (i === 0) card.classList.add('active-card');

        card.innerHTML = `
          <div class="card-img-wrapper">
            <img src="${item.img}" alt="${item.title}" loading="lazy" />
          </div>
          <div class="card-info">
            <span class="card-tag">${item.tag}</span>
            <h3 class="card-name">${item.title}</h3>
          </div>
        `;

        sphere.appendChild(card);
        cardsElements.push(card);
      });

      // Distribución Trigonométrica 3D
      function layoutCards() {
        const currentRadius = getRadius();
        cardsElements.forEach((card, i) => {
          const angleDeg = i * angleStep;
          const angleRad = (angleDeg * Math.PI) / 180;

          const x = Math.sin(angleRad) * currentRadius;
          const z = Math.cos(angleRad) * currentRadius;
          const y = 0;

          gsap.set(card, {
            x: x,
            y: y,
            z: z,
            rotationY: angleDeg,
            rotationX: 0,
            rotationZ: 0,
            xPercent: -50,
            yPercent: -50,
            transformOrigin: "50% 50%"
          });
        });
      }

      // Posicionar inicialmente
      layoutCards();

      // Recalcular posiciones en resize
      let resizeTimer;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(layoutCards, 120);
      });

      // Función para actualizar el panel de información con micro-animación GSAP
      function update3DPanel(index) {
        const data = destinos3D[index];
        if (currentIndexEl) {
          currentIndexEl.textContent = String(index + 1).padStart(2, "0");
        }

        gsap.timeline()
          .to([panelTitle, panelDesc], {
            opacity: 0,
            y: -10,
            duration: 0.16,
            ease: "power2.in",
            onComplete: () => {
              panelTitle.textContent = data.title;
              panelDesc.textContent = data.desc;
              if (panelCategory) {
                panelCategory.textContent = data.tag.toUpperCase();
              }
            }
          })
          .to([panelTitle, panelDesc], {
            opacity: 1,
            y: 0,
            duration: 0.22,
            stagger: 0.04,
            ease: "power2.out"
          });
      }

      // Inicializar primer destino
      update3DPanel(0);

      // Estado de rotación y animación
      let currentRotation = 0;
      let targetRotation = 0;
      let activeIndex = 0;
      let isDragging = false;
      let startX = 0;
      let startRotation = 0;
      let autoplayTimer = null;

      // Función para sincronizar la tarjeta activa y el panel de información
      function syncActiveCard() {
        // Calcular qué tarjeta está exactamente en el ángulo frontal (0 grados en el espacio visual)
        const normalizedAngle = (-targetRotation % 360 + 360) % 360;
        const newIndex = Math.round(normalizedAngle / angleStep) % totalCards;

        if (newIndex !== activeIndex) {
          activeIndex = newIndex;
          update3DPanel(activeIndex);
        }

        cardsElements.forEach((card, idx) => {
          if (idx === activeIndex) {
            card.classList.add('active-card');
          } else {
            card.classList.remove('active-card');
          }
        });
      }

      // Función para rotar la esfera a una rotación objetivo con GSAP
      function rotateSphereTo(deg, duration = 0.8) {
        targetRotation = deg;
        syncActiveCard();

        gsap.to(sphere, {
          rotationY: targetRotation,
          duration: duration,
          ease: "power2.out"
        });
      }

      // Ir a un índice de tarjeta específico
      function goToIndex(idx) {
        const stepDiff = idx - activeIndex;
        // Tomar el camino más corto
        let targetAngle = -idx * angleStep;
        
        // Ajustar targetRotation para que gire fluido sin dar vueltas innecesarias
        const currentBase = Math.round(targetRotation / 360) * 360;
        let adjustedTarget = currentBase - (idx * angleStep);

        while (adjustedTarget - targetRotation > 180) adjustedTarget -= 360;
        while (adjustedTarget - targetRotation < -180) adjustedTarget += 360;

        rotateSphereTo(adjustedTarget, 0.7);
        resetAutoplay();
      }

      // Siguiente y Anterior
      function nextCard() {
        rotateSphereTo(targetRotation - angleStep, 0.65);
        resetAutoplay();
      }

      function prevCard() {
        rotateSphereTo(targetRotation + angleStep, 0.65);
        resetAutoplay();
      }

      // 1. Botones Anterior y Siguiente
      const btnPrev = document.getElementById('btn-prev-3d');
      const btnNext = document.getElementById('btn-next-3d');

      if (btnPrev) btnPrev.addEventListener('click', prevCard);
      if (btnNext) btnNext.addEventListener('click', nextCard);

      // 2. Clic directo en cualquier tarjeta
      cardsElements.forEach((card, idx) => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', (e) => {
          if (!isDragging) {
            goToIndex(idx);
          }
        });
      });

      // 3. Arrastre interactivo (Drag & Touch) en el viewport
      const viewport = document.querySelector('.sphere-viewport') || sphere;

      function onPointerDown(e) {
        isDragging = true;
        startX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
        startRotation = targetRotation;
        gsap.killTweensOf(sphere);
        resetAutoplay();
      }

      function onPointerMove(e) {
        if (!isDragging) return;
        const currentX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
        const deltaX = currentX - startX;
        // Factor de sensibilidad de arrastre
        const sensitivity = 0.45;
        targetRotation = startRotation + (deltaX * sensitivity);
        gsap.set(sphere, { rotationY: targetRotation });
        syncActiveCard();
      }

      function onPointerUp() {
        if (!isDragging) return;
        isDragging = false;
        // Snap magnético al soltar al elemento más cercano
        const snappedRotation = Math.round(targetRotation / angleStep) * angleStep;
        rotateSphereTo(snappedRotation, 0.5);
      }

      viewport.addEventListener('mousedown', onPointerDown);
      window.addEventListener('mousemove', onPointerMove);
      window.addEventListener('mouseup', onPointerUp);

      viewport.addEventListener('touchstart', onPointerDown, { passive: true });
      window.addEventListener('touchmove', onPointerMove, { passive: true });
      window.addEventListener('touchend', onPointerUp);

      // 4. Arrastre táctil y con cursor habilitado (sin bloquear scroll vertical de la página)


      // 5. Autoplay suave
      function startAutoplay() {
        autoplayTimer = setInterval(() => {
          if (!isDragging) {
            rotateSphereTo(targetRotation - angleStep, 1.2);
          }
        }, 4500);
      }

      function resetAutoplay() {
        clearInterval(autoplayTimer);
        startAutoplay();
      }

      // Pausar autoplay al hacer hover en la sección
      const sceneEl = document.querySelector('.scene');
      if (sceneEl) {
        sceneEl.addEventListener('mouseenter', () => clearInterval(autoplayTimer));
        sceneEl.addEventListener('mouseleave', resetAutoplay);
      }

      startAutoplay();
    }
  }


  /* ==========================================================================
     3. INTERACTIVA "¿QUÉ TIPO DE VIAJERO ERES?" (FILTROS PERSONALIZADOS)
     ========================================================================== */
  const travelerData = [
    {
      type: 'naturaleza',
      title: 'Parque Nacional Natural Tayrona',
      region: 'Magdalena · Caribe',
      desc: 'Senderos de selva virgen, playas cristalinas y aves exóticas.',
      img: 'img/destinos/bahias tayrona.jfif'
    },
    {
      type: 'naturaleza',
      title: 'Valle del Cocora',
      region: 'Quindío · Eje Cafetero',
      desc: 'El hogar de las palmas de cera gigantes y paisajes andinos de ensueño.',
      img: 'img/destinos/vallecocora.jpg'
    },
    {
      type: 'naturaleza',
      title: 'Amazonas – Leticia',
      region: 'Amazonas · Pulmón del Mundo',
      desc: 'Navegación por el río más caudaloso, delfines rosados y fauna salvaje.',
      img: 'img/destinos/leticia.jpg'
    },
    {
      type: 'naturaleza',
      title: 'Desierto de la Tatacoa',
      region: 'Huila · Zona Árida',
      desc: 'Cielos estrellados limpios y laberintos rojizos esculpidos por el viento.',
      img: 'img/destinos/villavieja.jpg'
    },
    {
      type: 'playa',
      title: 'Cartagena de Indias',
      region: 'Bolívar · Caribe',
      desc: 'Playas caribeñas, islas del Rosario y atardeceres frente a las murallas.',
      img: 'img/destinos/cartagena.jfif'
    },
    {
      type: 'playa',
      title: 'Palomino',
      region: 'La Guajira · Caribe',
      desc: 'Ríos cristalinos que bajan de la Sierra Nevada y desembocan en el mar.',
      img: 'img/destinos/palomino.jpg'
    },
    {
      type: 'playa',
      title: 'San Andrés Islas',
      region: 'Caribe Insular',
      desc: 'El legendario mar de los siete colores, barreras de coral y cultura raizal.',
      img: 'img/destinos/san andres.jfif'
    },
    {
      type: 'playa',
      title: 'Bahías del Tayrona',
      region: 'Magdalena · Caribe',
      desc: 'Playas de arena dorada rodeadas de exuberante selva y arrecifes protegidos.',
      img: 'img/destinos/Cabo_San_Juan,_Colombia.jpg'
    },
    {
      type: 'cultura',
      title: 'Comuna 13 & Graffiti Tour',
      region: 'Medellín · Antioquia',
      desc: 'Historia viva de resiliencia, arte urbano y música en las laderas paisas.',
      img: 'img/destinos/comuna13.jpg'
    },
    {
      type: 'cultura',
      title: 'Barichara Colonial',
      region: 'Santander · Andes',
      desc: 'Arquitectura en tapia pisada, talleres artesanales y tranquilidad total.',
      img: 'img/destinos/barichara.jfif'
    },
    {
      type: 'cultura',
      title: 'Villa de Leyva',
      region: 'Boyacá · Andes',
      desc: 'Plaza mayor colonial empedrada, museos paleontológicos y gastronomía típica.',
      img: 'img/destinos/villadeleyva.jpg'
    },
    {
      type: 'cultura',
      title: 'Santuario de Las Lajas',
      region: 'Nariño · Andes',
      desc: 'Joya de la arquitectura religiosa gótica suspendida sobre el cañón del Guáitara.',
      img: 'img/destinos/santuariodelaslajas.jfif'
    },
    {
      type: 'cultura',
      title: 'Medellín Innovación & Cultura',
      region: 'Antioquia · Valle de Aburrá',
      desc: 'Metrocable, museos de arte contemporáneo y jardines botánicos.',
      img: 'img/destinos/medellin.jpg'
    },
    {
      type: 'aventura',
      title: 'Piedra del Peñol & Guatapé',
      region: 'Antioquia · Andes',
      desc: 'Sube más de 700 escalones hacia una de las vistas más impresionantes.',
      img: 'img/destinos/piedradelpenol.jpg'
    },
    {
      type: 'aventura',
      title: 'Mirador La Mano del Gigante',
      region: 'Huila · Alto Magdalena',
      desc: 'Panorámicas imponentes sobre las montañas cafeteras y el gran cañón.',
      img: 'img/destinos/manodelgigante.jpg'
    },
    {
      type: 'aventura',
      title: 'Expedición La Guajira',
      region: 'La Guajira · Extremo Norte',
      desc: 'Travesía en 4x4 por dunas infinitas hasta llegar al Cabo de la Vela.',
      img: 'img/destinos/expedicion ala guajira.jpg'
    },
    {
      type: 'cafe',
      title: 'Parque del Café & Haciendas',
      region: 'Quindío · Eje Cafetero',
      desc: 'Aprende el proceso del mejor café suave del mundo entre cafetales verdes.',
      img: 'img/destinos/parque del cafe.jfif'
    },
    {
      type: 'historia',
      title: 'Plaza de Bolívar & La Candelaria',
      region: 'Bogotá · Cundinamarca',
      desc: 'Museo del Oro, casonas republicanas y arquitectura colonial histórica.',
      img: 'img/destinos/bogota.jpg'
    },
    {
      type: 'historia',
      title: 'Villavieja & Fósiles',
      region: 'Huila · Desierto',
      desc: 'Poblado colonial y museo paleontológico con restos de criaturas prehistóricas.',
      img: 'img/destinos/villavieja_pueblo.jpg'
    }
  ];

  const travelerFilterBtns = document.querySelectorAll('#travelerFilters .filter-btn');
  const travelerResults = document.getElementById('travelerResults');

  function renderTravelerDestinations(filterType) {
    if (!travelerResults) return;

    travelerResults.innerHTML = '';
    const filtered = (filterType === 'todos') 
      ? travelerData 
      : travelerData.filter(item => item.type === filterType);

    filtered.forEach(item => {
      const card = document.createElement('article');
      card.classList.add('traveler-card');
      card.innerHTML = `
        <img src="${item.img}" alt="${item.title}" class="traveler-card-img" loading="lazy">
        <div class="traveler-card-content">
          <span class="traveler-card-tag">${item.region}</span>
          <h3 class="traveler-card-title">${item.title}</h3>
          <p class="traveler-card-desc">${item.desc}</p>
          <a href="#contacto" class="dest-btn">Planear este viaje →</a>
        </div>
      `;
      travelerResults.appendChild(card);
    });

    // Animación suave de entrada de resultados
    if (typeof gsap !== 'undefined') {
      const cards = travelerResults.querySelectorAll('.traveler-card');
      gsap.fromTo(cards, 
        { opacity: 0, scale: 0.94, y: 25 },
        { opacity: 1, scale: 1, y: 0, stagger: 0.06, duration: 0.45, ease: 'power2.out' }
      );
    }
  }

  if (travelerFilterBtns.length > 0) {
    travelerFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        travelerFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const type = btn.getAttribute('data-type');
        renderTravelerDestinations(type);
      });
    });

    // Carga inicial (Todos)
    renderTravelerDestinations('todos');
  }


  /* ==========================================================================
     4. FILTRO DE REGIONES CON ANIMACIÓN GSAP (SECCIÓN DESTINOS)
     ========================================================================== */
  const regionTabs = document.querySelectorAll('#regionTabs .tab-btn');
  const destCards = document.querySelectorAll('#destinationsGrid .dest-card');

  if (regionTabs.length > 0 && destCards.length > 0) {
    regionTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        regionTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const selectedRegion = tab.getAttribute('data-region');
        const visibleCards = [];

        destCards.forEach(card => {
          const cardRegion = card.getAttribute('data-region');
          if (selectedRegion === 'todas' || cardRegion === selectedRegion) {
            card.style.display = 'flex';
            visibleCards.push(card);
          } else {
            card.style.display = 'none';
          }
        });

        // Animación GSAP de entrada fluida de tarjetas filtradas
        if (typeof gsap !== 'undefined' && visibleCards.length > 0) {
          gsap.fromTo(visibleCards,
            { opacity: 0, scale: 0.95, y: 20 },
            { opacity: 1, scale: 1, y: 0, stagger: 0.04, duration: 0.4, ease: 'power2.out' }
          );
        }
      });
    });
  }


  /* ==========================================================================
     5. LIGHTBOX MODAL (GALERÍA FOTOGRÁFICA)
     ========================================================================== */
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  if (lightbox && galleryItems.length > 0) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const fullSrc = item.getAttribute('data-src');
        const caption = item.getAttribute('data-caption');

        if (lightboxImg && lightboxCaption) {
          lightboxImg.src = fullSrc;
          lightboxImg.alt = caption;
          lightboxCaption.textContent = caption;
          lightbox.classList.add('active');
          lightbox.setAttribute('aria-hidden', 'false');
          document.body.style.overflow = 'hidden';

          if (typeof gsap !== 'undefined') {
            gsap.fromTo('.lightbox-content', 
              { scale: 0.85, opacity: 0 },
              { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(1.5)' }
            );
          }
        }
      });
    });

    function closeLightbox() {
      if (typeof gsap !== 'undefined') {
        gsap.to('.lightbox-content', {
          scale: 0.9,
          opacity: 0,
          duration: 0.2,
          ease: 'power2.in',
          onComplete: () => {
            lightbox.classList.remove('active');
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            if (lightboxImg) lightboxImg.src = '';
          }
        });
      } else {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lightboxImg) lightboxImg.src = '';
      }
    }

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }


  /* ==========================================================================
     6. VALIDACIÓN DEL FORMULARIO DE CONTACTO
     ========================================================================== */
  const contactForm = document.getElementById('contactForm');
  const formSuccessAlert = document.getElementById('formSuccessAlert');

  if (contactForm) {
    const nombreInput = document.getElementById('nombre');
    const correoInput = document.getElementById('correo');
    const destinoInput = document.getElementById('destino');
    const mensajeInput = document.getElementById('mensaje');

    function isValidEmail(email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    }

    function setFieldValidation(input, isValid) {
      const formGroup = input.closest('.form-group');
      if (isValid) {
        formGroup.classList.remove('has-error');
      } else {
        formGroup.classList.add('has-error');
      }
      return isValid;
    }

    [nombreInput, correoInput, destinoInput, mensajeInput].forEach(field => {
      if (field) {
        field.addEventListener('input', () => {
          const formGroup = field.closest('.form-group');
          if (formGroup) formGroup.classList.remove('has-error');
        });
      }
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isFormValid = true;

      if (!nombreInput.value.trim()) {
        setFieldValidation(nombreInput, false);
        isFormValid = false;
      } else {
        setFieldValidation(nombreInput, true);
      }

      if (!correoInput.value.trim() || !isValidEmail(correoInput.value.trim())) {
        setFieldValidation(correoInput, false);
        isFormValid = false;
      } else {
        setFieldValidation(correoInput, true);
      }

      if (!destinoInput.value) {
        setFieldValidation(destinoInput, false);
        isFormValid = false;
      } else {
        setFieldValidation(destinoInput, true);
      }

      if (!mensajeInput.value.trim() || mensajeInput.value.trim().length < 10) {
        setFieldValidation(mensajeInput, false);
        isFormValid = false;
      } else {
        setFieldValidation(mensajeInput, true);
      }

      if (isFormValid) {
        if (formSuccessAlert) {
          formSuccessAlert.classList.add('show');
          if (typeof gsap !== 'undefined') {
            gsap.fromTo(formSuccessAlert,
              { opacity: 0, y: 15, scale: 0.95 },
              { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'back.out(1.4)' }
            );
          }
        }

        contactForm.reset();

        setTimeout(() => {
          if (formSuccessAlert) {
            formSuccessAlert.classList.remove('show');
          }
        }, 6000);
      }
    });
  }


  /* ==========================================================================
     7. HEADER SCROLL, SCROLLSPY, PROGRESO DE LECTURA Y BOTÓN VOLVER ARRIBA
     ========================================================================== */
  const header = document.getElementById('header');
  const sections = document.querySelectorAll('section[id]');
  const progressBar = document.getElementById('scrollProgressBar');
  const backToTopBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // 1. Barra de progreso de lectura superior
    if (progressBar && docHeight > 0) {
      const scrollPercent = (scrollY / docHeight) * 100;
      progressBar.style.width = `${Math.min(100, Math.max(0, scrollPercent))}%`;
    }

    // 2. Botón Volver Arriba
    if (backToTopBtn) {
      if (scrollY > 450) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }

    // 3. Efecto Header
    if (header) {
      if (scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // 4. ScrollSpy
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 130;
      const sectionId = current.getAttribute('id');
      const navLink = document.querySelector(`.nav-list a[href*="${sectionId}"]`);

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        if (navLink) navLink.classList.add('active');
      } else {
        if (navLink) navLink.classList.remove('active');
      }
    });
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }


  /* ==========================================================================
     8. ANIMACIONES GLOBALES DE SCROLL GSAP (SECCIONES Y ELEMENTOS)
     ========================================================================== */
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // A. Animación de Entrada del Hero Principal
    gsap.timeline({ defaults: { ease: "power3.out" } })
      .fromTo('.hero-badge', { opacity: 0, y: -25, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, delay: 0.2, clearProps: "all" })
      .fromTo('.hero-title', { opacity: 0, y: 35 }, { opacity: 1, y: 0, duration: 1, clearProps: "all" }, "-=0.5")
      .fromTo('.hero-subtitle', { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 0.9, clearProps: "all" }, "-=0.6")
      .fromTo('.hero-actions .btn', { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.15, duration: 0.75, clearProps: "all" }, "-=0.5");

    // B. Parallax suave en el fondo del Hero
    gsap.to('.hero-overlay', {
      yPercent: 25,
      ease: "none",
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    // C. Revelado general de títulos de sección y textos guía
    gsap.utils.toArray('.section-tag, .section-title, .section-subtitle, .discover-lead, .traveler-lead, .packages-header p, .reviews-header p').forEach(el => {
      gsap.fromTo(el, 
        { opacity: 0, y: 28 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          ease: "power3.out", 
          clearProps: "all",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            toggleActions: "play none none none"
          }
        }
      );
    });

    // D. Tarjetas de Regiones (Sección 3)
    gsap.fromTo('.regions-grid .region-card', 
      { opacity: 0, y: 40, scale: 0.96 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.1,
        duration: 0.75,
        ease: "power3.out",
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: '.regions-grid',
          start: 'top 88%',
          toggleActions: 'play none none none'
        }
      }
    );

    // E. Tarjetas de Destinos en Cuadrícula (Sección 5) con ScrollTrigger.batch
    ScrollTrigger.batch('.destinations-grid .dest-card', {
      onEnter: batch => gsap.fromTo(batch,
        { opacity: 0, y: 35, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, stagger: 0.06, duration: 0.6, ease: "power2.out", clearProps: "opacity,transform", overwrite: "auto" }
      ),
      start: "top 92%"
    });

    // F. Tarjetas de Paquetes Turísticos y Precios (Sección 6)
    gsap.fromTo('.packages-grid .package-card', 
      { opacity: 0, y: 40, scale: 0.96 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: '.packages-grid',
          start: 'top 88%',
          toggleActions: 'play none none none'
        }
      }
    );

    // G. Galería Fotográfica (Sección 7)
    ScrollTrigger.batch('.gallery-grid .gallery-item', {
      onEnter: batch => gsap.fromTo(batch,
        { opacity: 0, scale: 0.92, y: 25 },
        { opacity: 1, scale: 1, y: 0, stagger: 0.04, duration: 0.55, ease: "power2.out", clearProps: "opacity,transform", overwrite: "auto" }
      ),
      start: "top 94%"
    });

    // H. Reseñas de Viajeros (Sección 8)
    gsap.fromTo('.reviews-grid .review-card', 
      { opacity: 0, y: 35 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.12,
        duration: 0.75,
        ease: "power3.out",
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: '.reviews-grid',
          start: 'top 88%',
          toggleActions: 'play none none none'
        }
      }
    );

    // I. Sección de Contacto (Sección 9)
    gsap.fromTo('.contact-info', 
      { opacity: 0, x: -40 },
      {
        opacity: 1,
        x: 0,
        duration: 0.85,
        ease: "power3.out",
        clearProps: "all",
        scrollTrigger: {
          trigger: '.contact-wrapper',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );

    gsap.fromTo('.contact-form-card', 
      { opacity: 0, x: 40 },
      {
        opacity: 1,
        x: 0,
        duration: 0.85,
        ease: "power3.out",
        clearProps: "all",
        scrollTrigger: {
          trigger: '.contact-wrapper',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Recalcular ScrollTrigger cuando carguen completamente imágenes y recursos
    window.addEventListener('load', () => {
      ScrollTrigger.refresh();
    });
  }


  /* ==========================================================================
     9. MICRO-INTERACCIÓN DE INCLINACIÓN 3D (3D TILT EFFECT AL PASAR EL CURSOR)
     ========================================================================== */
  function initCardTilt() {
    const tiltCards = document.querySelectorAll('.region-card, .package-card, .dest-card, .review-card');
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;
        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-8px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
      });
    });
  }

  initCardTilt();

});

