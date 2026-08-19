document.addEventListener('DOMContentLoaded', () => {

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

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (!mainNav.contains(e.target) && !menuToggle.contains(e.target) && mainNav.classList.contains('open')) {
        menuToggle.classList.remove('active');
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const cinematicData = [
    {
      place: 'Magdalena • Sierra Nevada',
      title: 'PARQUE',
      title2: 'TAYRONA',
      description: 'El encuentro místico entre la selva tropical de la Sierra Nevada y las bahías cristalinas de Cabo San Juan.',
      image: 'img/destinos/Cabo_San_Juan,_Colombia.jpg'
    },
    {
      place: 'Antioquia • Embalse Esmeralda',
      title: 'GUATAPÉ',
      title2: '& EL PEÑOL',
      description: 'El monolito gigante que se eleva sobre un archipiélago de aguas verdes y el pueblo de los zócalos multicolores.',
      image: 'img/destinos/piedradelpenol.jpg'
    },
    {
      place: 'San Andrés • Mar de 7 Colores',
      title: 'SAN ANDRÉS',
      title2: 'ISLAS',
      description: 'Arrecifes de coral vivos, aguas turquesas cristalinas y la brisa caribeña en el paraíso insular.',
      image: 'img/destinos/san andres.jfif'
    },
    {
      place: 'Nariño • Andes del Sur',
      title: 'SANTUARIO',
      title2: 'LAS LAJAS',
      description: 'El milagro arquitectónico neogótico suspendido sobre el abismo del cañón del río Guáitara.',
      image: 'img/destinos/santuariodelaslajas.jfif'
    },
    {
      place: 'Huila • Valle del Magdalena',
      title: 'MANO DEL',
      title2: 'GIGANTE',
      description: 'Majestuoso mirador artesanal con panorámica infinita sobre el valle y las montañas cafeteras del Huila.',
      image: 'img/destinos/manodelgigante.jpg'
    },
    {
      place: 'Cundinamarca • Sabana Andina',
      title: 'BOGOTÁ',
      title2: 'HISTÓRICA',
      description: 'La Plaza de Bolívar, el centro histórico de La Candelaria y los cerros tutelares de Monserrate.',
      image: 'img/destinos/bogota.jpg'
    }
  ];

  const cinematicDemo = document.getElementById('cinematicDemo');
  const cinematicSlideNumbers = document.getElementById('cinematicSlideNumbers');

  if (cinematicDemo && cinematicSlideNumbers && typeof gsap !== 'undefined') {
    const cardsHTML = cinematicData.map((item, index) => 
      `<div class="cinematic-card" id="cin-card-${index}" style="background-image:url('${item.image}')"></div>`
    ).join('');

    const cardContentsHTML = cinematicData.map((item, index) => 
      `<div class="cinematic-card-content" id="cin-content-${index}">
        <div class="cinematic-content-start"></div>
        <div class="cinematic-content-place">${item.place}</div>
        <div class="cinematic-content-title-1">${item.title}</div>
        <div class="cinematic-content-title-2">${item.title2}</div>
      </div>`
    ).join('');

    const slideNumbersHTML = cinematicData.map((_, index) => 
      `<div class="item" id="cin-slide-item-${index}">0${index + 1}</div>`
    ).join('');

    cinematicDemo.innerHTML = cardsHTML + cardContentsHTML;
    cinematicSlideNumbers.innerHTML = slideNumbersHTML;

    let order = [0, 1, 2, 3, 4, 5];
    let detailsEven = true;
    let isTransitioning = false;
    let loopTimeout = null;

    let offsetTop = 200;
    let offsetLeft = 700;
    let cardWidth = 200;
    let cardHeight = 280;
    let gap = 28;
    let numberSize = 48;
    const ease = "sine.inOut";

    function updateCinematicMetrics() {
      const height = window.innerHeight;
      const width = window.innerWidth;
      
      if (width < 480) {
        cardWidth = 110;
        cardHeight = 150;
        gap = 10;
        offsetTop = height - 200;
        offsetLeft = Math.max(12, width - (cardWidth * 2 + gap + 16));
        numberSize = 36;
      } else if (width < 768) {
        cardWidth = 135;
        cardHeight = 180;
        gap = 14;
        offsetTop = height - 250;
        offsetLeft = Math.max(16, width - (cardWidth * 2 + gap + 20));
        numberSize = 42;
      } else if (width < 1024) {
        cardWidth = 165;
        cardHeight = 225;
        gap = 18;
        offsetTop = height - 320;
        offsetLeft = width - 420;
        numberSize = 48;
      } else {
        cardWidth = 200;
        cardHeight = 280;
        gap = 28;
        offsetTop = height - 380;
        offsetLeft = width - 750;
        numberSize = 48;
      }
    }

    function getCard(index) { return `#cin-card-${index}`; }
    function getCardContent(index) { return `#cin-content-${index}`; }
    function getSliderItem(index) { return `#cin-slide-item-${index}`; }

    function animateElem(target, duration, properties) {
      return new Promise((resolve) => {
        gsap.to(target, {
          ...properties,
          duration: duration,
          onComplete: resolve,
        });
      });
    }

    function initCinematicHero() {
      updateCinematicMetrics();
      const [active, ...rest] = order;
      const detailsActive = detailsEven ? "#details-even" : "#details-odd";
      const detailsInactive = detailsEven ? "#details-odd" : "#details-even";

      gsap.set("#cinematicPagination", {
        top: offsetTop + cardHeight + 20,
        left: offsetLeft,
        y: 60,
        opacity: 0,
        zIndex: 60,
      });

      gsap.set(getCard(active), {
        x: 0,
        y: 0,
        width: window.innerWidth,
        height: window.innerHeight,
        zIndex: 10,
        borderRadius: 0
      });

      gsap.set(getCardContent(active), { x: 0, y: 0, opacity: 0 });
      gsap.set(detailsActive, { opacity: 0, zIndex: 22, x: -100 });
      gsap.set(detailsInactive, { opacity: 0, zIndex: 12 });
      gsap.set(`${detailsInactive} .text`, { y: 60 });
      gsap.set(`${detailsInactive} .title-1`, { y: 70 });
      gsap.set(`${detailsInactive} .title-2`, { y: 70 });
      gsap.set(`${detailsInactive} .desc`, { y: 40 });
      gsap.set(`${detailsInactive} .cta`, { y: 40 });

      gsap.set(".cinematic-pagination .progress-sub-foreground", {
        width: `${(100 / order.length) * (active + 1)}%`,
      });

      rest.forEach((i, index) => {
        gsap.set(getCard(i), {
          x: offsetLeft + 300 + index * (cardWidth + gap),
          y: offsetTop,
          width: cardWidth,
          height: cardHeight,
          zIndex: 30,
          borderRadius: 14,
        });
        gsap.set(getCardContent(i), {
          x: offsetLeft + 300 + index * (cardWidth + gap),
          zIndex: 40,
          y: offsetTop + cardHeight - 110,
          opacity: 1
        });
        gsap.set(getSliderItem(i), { x: (index + 1) * numberSize });
      });

      gsap.set("#cinematicIndicator", { x: -window.innerWidth });

      const startDelay = 0.4;

      rest.forEach((i, index) => {
        gsap.to(getCard(i), {
          x: offsetLeft + index * (cardWidth + gap),
          zIndex: 30,
          ease,
          delay: startDelay + 0.06 * index,
        });
        gsap.to(getCardContent(i), {
          x: offsetLeft + index * (cardWidth + gap),
          zIndex: 40,
          ease,
          delay: startDelay + 0.06 * index,
        });
      });

      gsap.to("#cinematicPagination", { y: 0, opacity: 1, ease, delay: startDelay });
      gsap.to(detailsActive, { opacity: 1, x: 0, ease, delay: startDelay });

      setTimeout(() => {
        cinematicLoop();
      }, 1000);
    }

    function stepCinematic(direction = 'next') {
      if (isTransitioning) return Promise.resolve();
      isTransitioning = true;

      return new Promise((resolve) => {
        if (direction === 'next') {
          order.push(order.shift());
        } else {
          order.unshift(order.pop());
        }

        detailsEven = !detailsEven;
        const detailsActive = detailsEven ? "#details-even" : "#details-odd";
        const detailsInactive = detailsEven ? "#details-odd" : "#details-even";
        const cur = cinematicData[order[0]];

        const activeElem = document.querySelector(detailsActive);
        if (activeElem) {
          activeElem.querySelector('.place-box .text').textContent = cur.place;
          activeElem.querySelector('.title-1').textContent = cur.title;
          activeElem.querySelector('.title-2').textContent = cur.title2;
          activeElem.querySelector('.desc').textContent = cur.description;
        }

        gsap.set(detailsActive, { zIndex: 22 });
        gsap.to(detailsActive, { opacity: 1, delay: 0.35, ease });
        gsap.to(`${detailsActive} .text`, { y: 0, delay: 0.08, duration: 0.65, ease });
        gsap.to(`${detailsActive} .title-1`, { y: 0, delay: 0.12, duration: 0.65, ease });
        gsap.to(`${detailsActive} .title-2`, { y: 0, delay: 0.12, duration: 0.65, ease });
        gsap.to(`${detailsActive} .desc`, { y: 0, delay: 0.25, duration: 0.45, ease });
        gsap.to(`${detailsActive} .cta`, { y: 0, delay: 0.3, duration: 0.45, ease });
        gsap.set(detailsInactive, { zIndex: 12 });

        const [active, ...rest] = order;
        const prv = rest[rest.length - 1];

        gsap.set(getCard(prv), { zIndex: 10 });
        gsap.set(getCard(active), { zIndex: 20 });
        gsap.to(getCard(prv), { scale: 1.35, duration: 0.8, ease });

        gsap.to(getCardContent(active), {
          y: offsetTop + cardHeight,
          opacity: 0,
          duration: 0.25,
          ease,
        });

        gsap.to(getSliderItem(active), { x: 0, ease });
        gsap.to(getSliderItem(prv), { x: -numberSize, ease });
        gsap.to(".cinematic-pagination .progress-sub-foreground", {
          width: `${(100 / order.length) * (active + 1)}%`,
          ease,
        });

        gsap.to(getCard(active), {
          x: 0,
          y: 0,
          ease,
          duration: 0.85,
          width: window.innerWidth,
          height: window.innerHeight,
          borderRadius: 0,
          onComplete: () => {
            updateCinematicMetrics();
            const xNew = offsetLeft + (rest.length - 1) * (cardWidth + gap);
            gsap.set(getCard(prv), {
              x: xNew,
              y: offsetTop,
              width: cardWidth,
              height: cardHeight,
              zIndex: 30,
              borderRadius: 14,
              scale: 1,
            });

            gsap.set(getCardContent(prv), {
              x: xNew,
              y: offsetTop + cardHeight - 110,
              opacity: 1,
              zIndex: 40,
            });
            gsap.set(getSliderItem(prv), { x: rest.length * numberSize });

            gsap.set(detailsInactive, { opacity: 0 });
            gsap.set(`${detailsInactive} .text`, { y: 60 });
            gsap.set(`${detailsInactive} .title-1`, { y: 70 });
            gsap.set(`${detailsInactive} .title-2`, { y: 70 });
            gsap.set(`${detailsInactive} .desc`, { y: 40 });
            gsap.set(`${detailsInactive} .cta`, { y: 40 });

            isTransitioning = false;
            resolve();
          },
        });

        rest.forEach((i, index) => {
          if (i !== prv) {
            const xNew = offsetLeft + index * (cardWidth + gap);
            gsap.set(getCard(i), { zIndex: 30 });
            gsap.to(getCard(i), {
              x: xNew,
              y: offsetTop,
              width: cardWidth,
              height: cardHeight,
              ease,
              delay: 0.08 * (index + 1),
            });

            gsap.to(getCardContent(i), {
              x: xNew,
              y: offsetTop + cardHeight - 110,
              opacity: 1,
              zIndex: 40,
              ease,
              delay: 0.08 * (index + 1),
            });
            gsap.to(getSliderItem(i), { x: (index + 1) * numberSize, ease });
          }
        });
      });
    }

    async function cinematicLoop() {
      if (document.hidden) {
        loopTimeout = setTimeout(cinematicLoop, 2000);
        return;
      }
      await animateElem("#cinematicIndicator", 4.5, { x: 0, ease: "none" });
      await animateElem("#cinematicIndicator", 0.6, { x: window.innerWidth, delay: 0.2, ease: "power2.in" });
      gsap.set("#cinematicIndicator", { x: -window.innerWidth });
      await stepCinematic('next');
      cinematicLoop();
    }

    const prevBtn = document.getElementById('cinematicPrev');
    const nextBtn = document.getElementById('cinematicNext');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        clearTimeout(loopTimeout);
        gsap.killTweensOf("#cinematicIndicator");
        gsap.set("#cinematicIndicator", { x: -window.innerWidth });
        stepCinematic('prev');
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        clearTimeout(loopTimeout);
        gsap.killTweensOf("#cinematicIndicator");
        gsap.set("#cinematicIndicator", { x: -window.innerWidth });
        stepCinematic('next');
      });
    }

    cinematicDemo.addEventListener('click', (e) => {
      const card = e.target.closest('.cinematic-card');
      if (card && card.id) {
        const clickedIdx = parseInt(card.id.replace('cin-card-', ''), 10);
        if (!isNaN(clickedIdx) && clickedIdx !== order[0]) {
          clearTimeout(loopTimeout);
          gsap.killTweensOf("#cinematicIndicator");
          gsap.set("#cinematicIndicator", { x: -window.innerWidth });
          stepCinematic('next');
        }
      }
    });

    window.addEventListener('resize', () => {
      updateCinematicMetrics();
      const [active, ...rest] = order;
      gsap.set(getCard(active), { width: window.innerWidth, height: window.innerHeight });
      gsap.set("#cinematicPagination", { top: offsetTop + cardHeight + 16, left: offsetLeft });
      rest.forEach((i, index) => {
        gsap.set(getCard(i), {
          x: offsetLeft + index * (cardWidth + gap),
          y: offsetTop,
          width: cardWidth,
          height: cardHeight
        });
        gsap.set(getCardContent(i), {
          x: offsetLeft + index * (cardWidth + gap),
          y: offsetTop + cardHeight - (window.innerWidth < 480 ? 75 : 100)
        });
      });
    });

    initCinematicHero();
  }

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

    renderTravelerDestinations('todos');
  }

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

        if (typeof gsap !== 'undefined' && visibleCards.length > 0) {
          gsap.fromTo(visibleCards,
            { opacity: 0, scale: 0.95, y: 20 },
            { opacity: 1, scale: 1, y: 0, stagger: 0.04, duration: 0.4, ease: 'power2.out' }
          );
        }
      });
    });
  }

  const expandCards = document.querySelectorAll('.expand-card');
  if (expandCards.length > 0) {
    expandCards.forEach(card => {
      card.addEventListener('click', (e) => {
        
        if (card.classList.contains('active') && (e.target.closest('.btn-expand-view') || e.target.closest('.expand-card-content'))) {
          const src = card.getAttribute('data-src');
          const caption = card.getAttribute('data-caption');
          openLightboxBySrc(src, caption);
          return;
        }

        expandCards.forEach(c => {
          c.classList.remove('active');
          c.setAttribute('aria-expanded', 'false');
        });
        card.classList.add('active');
        card.setAttribute('aria-expanded', 'true');
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.click();
        }
      });
    });
  }

  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  const lightboxPhotos = [];
  galleryItems.forEach(item => {
    lightboxPhotos.push({
      src: item.getAttribute('data-src'),
      caption: item.getAttribute('data-caption')
    });
  });

  let currentPhotoIndex = 0;

  function updateLightboxImage(index) {
    if (!lightboxPhotos[index]) return;
    currentPhotoIndex = index;
    const photo = lightboxPhotos[currentPhotoIndex];

    if (typeof gsap !== 'undefined') {
      gsap.to(lightboxImg, {
        opacity: 0,
        scale: 0.95,
        duration: 0.15,
        onComplete: () => {
          lightboxImg.src = photo.src;
          lightboxImg.alt = photo.caption;
          if (lightboxCaption) lightboxCaption.textContent = photo.caption;
          gsap.to(lightboxImg, { opacity: 1, scale: 1, duration: 0.25, ease: 'power2.out' });
        }
      });
    } else {
      lightboxImg.src = photo.src;
      lightboxImg.alt = photo.caption;
      if (lightboxCaption) lightboxCaption.textContent = photo.caption;
    }
  }

  function openLightboxByIndex(index) {
    if (!lightbox) return;
    currentPhotoIndex = index;
    const photo = lightboxPhotos[currentPhotoIndex];
    if (lightboxImg && photo) {
      lightboxImg.src = photo.src;
      lightboxImg.alt = photo.caption;
      if (lightboxCaption) lightboxCaption.textContent = photo.caption;
      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      if (typeof gsap !== 'undefined') {
        gsap.fromTo('.lightbox-content', 
          { scale: 0.85, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(1.4)' }
        );
      }
    }
  }

  function openLightboxBySrc(src, caption) {
    const foundIndex = lightboxPhotos.findIndex(p => p.src === src);
    if (foundIndex !== -1) {
      openLightboxByIndex(foundIndex);
    } else {
      if (lightboxImg) {
        lightboxImg.src = src;
        lightboxImg.alt = caption;
        if (lightboxCaption) lightboxCaption.textContent = caption;
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      }
    }
  }

  if (lightbox && galleryItems.length > 0) {
    galleryItems.forEach((item, index) => {
      item.addEventListener('click', () => {
        openLightboxByIndex(index);
      });

      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightboxByIndex(index);
        }
      });
    });

    function showNextPhoto() {
      const nextIndex = (currentPhotoIndex + 1) % lightboxPhotos.length;
      updateLightboxImage(nextIndex);
    }

    function showPrevPhoto() {
      const prevIndex = (currentPhotoIndex - 1 + lightboxPhotos.length) % lightboxPhotos.length;
      updateLightboxImage(prevIndex);
    }

    if (lightboxNext) lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); showNextPhoto(); });
    if (lightboxPrev) lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); showPrevPhoto(); });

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
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        showNextPhoto();
      } else if (e.key === 'ArrowLeft') {
        showPrevPhoto();
      }
    });
  }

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

  const header = document.getElementById('header');
  const sections = document.querySelectorAll('section[id]');
  const progressBar = document.getElementById('scrollProgressBar');
  const backToTopBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (progressBar && docHeight > 0) {
      const scrollPercent = (scrollY / docHeight) * 100;
      progressBar.style.width = `${Math.min(100, Math.max(0, scrollPercent))}%`;
    }

    if (backToTopBtn) {
      if (scrollY > 450) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }

    if (header) {
      if (scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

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

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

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

    ScrollTrigger.batch('.destinations-grid .dest-card', {
      onEnter: batch => gsap.fromTo(batch,
        { opacity: 0, y: 35, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, stagger: 0.06, duration: 0.6, ease: "power2.out", clearProps: "opacity,transform", overwrite: "auto" }
      ),
      start: "top 92%"
    });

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

    ScrollTrigger.batch('.hex-grid .hex', {
      onEnter: batch => gsap.fromTo(batch,
        { opacity: 0, scale: 0.88, y: 30 },
        { opacity: 1, scale: 1, y: 0, stagger: 0.05, duration: 0.6, ease: "back.out(1.4)", clearProps: "opacity,transform", overwrite: "auto" }
      ),
      start: "top 92%"
    });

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

    window.addEventListener('load', () => {
      ScrollTrigger.refresh();
    });
  }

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
