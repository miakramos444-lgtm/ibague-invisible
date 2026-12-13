document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. NAVEGACIÓN ACTIVA, MENÚ MÓVIL, SCROLLSPY Y PASAPORTE DE SELLOS
  // ==========================================
  const navLinks = document.querySelectorAll('#sidebarNav .nav-link');
  const btnMenuMovil = document.getElementById('btnMenuMovil');
  const sidebarNavWrapper = document.getElementById('sidebarNavWrapper');
  const sellosVisitados = new Set();

  const actualizarPasaporte = (sectionId) => {
    const selloEl = document.querySelector(`.sello-pasaporte[data-sello="${sectionId}"]`);
    if (selloEl && !sellosVisitados.has(sectionId)) {
      sellosVisitados.add(sectionId);
      selloEl.classList.add('sellado');
      const contador = document.getElementById('contadorSellos');
      const texto = document.getElementById('textoPasaporte');
      if (contador) contador.textContent = `${sellosVisitados.size}/4`;
      if (texto) {
        texto.textContent =
          sellosVisitados.size === 4
            ? '¡Ruta completada! 4/4 crónicas exploradas'
            : `Has sellado ${sellosVisitados.size} de 4 crónicas`;
      }
    }
  };

  const setActiveNav = (hash) => {
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === hash);
    });
    const cleanId = hash?.replace('#', '');
    if (cleanId) actualizarPasaporte(cleanId);
  };

  if (btnMenuMovil && sidebarNavWrapper) {
    btnMenuMovil.addEventListener('click', () => {
      const open = sidebarNavWrapper.classList.toggle('open');
      btnMenuMovil.setAttribute('aria-expanded', String(open));
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const href = link.getAttribute('href');
      if (href) setActiveNav(href);
      if (sidebarNavWrapper?.classList.contains('open')) {
        sidebarNavWrapper.classList.remove('open');
        btnMenuMovil?.setAttribute('aria-expanded', 'false');
      }
    });
  });

  if ('IntersectionObserver' in window) {
    const sectionIds = Array.from(navLinks)
      .map((l) => l.getAttribute('href')?.replace('#', ''))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );
    sectionIds.forEach((id) => {
      const sec = document.getElementById(id);
      if (sec) observer.observe(sec);
    });
  }

  // ==========================================
  // 2. DATOS Y DIRECCIONES EXACTAS DE LOS 4 PUNTOS
  // ==========================================
  const puntos = [
    {
      id: 'boqueron',
      coords: [4.4148, -75.2612],
      color: '#9E2A2B',
      icono: '☕',
      tag: 'DOCUMENTAL',
      claseTag: 'tag-documental',
      titulo: 'El Color Tinto de la Montaña',
      sub: '📍 Vía principal Boquerón – Variante, Ibagué',
      historiaSector: 'Corredor vial que articula el tradicional barrio Boquerón con la Variante de Ibagué, punto de paso obligado entre la vida vecinal de la ladera y la salida hacia el occidente.',
      datoCurioso: 'Por su clima fresco de montaña, compartir un tinto en este corredor es el ritual cotidiano donde se cruzan vecinos, familias y viajeros.',
      foto: 'assets/img/portada-documental.jpg',
      link: '#doc-boqueron'
    },
    {
      id: 'fritos',
      coords: [4.4426, -75.1885],
      color: '#B57614',
      icono: '⚡',
      tag: 'HISTORIETA',
      claseTag: 'tag-historieta',
      titulo: 'La Heroína de los Fritos',
      sub: '📍 Cra. 1 #64-57, Ibagué, Tolima',
      historiaSector: 'Esquina residencial y comercial de alta vida nocturna en Ibagué donde la parrilla de arepas y fritos ilumina la cuadra al caer la tarde.',
      datoCurioso: 'De día es una mamá más en el ruido de Ibagué; al amarrarse el delantal en la Cra. 1 #64-57, enciende el cuartel general donde el barrio se reúne y se organiza.',
      foto: 'assets/img/portada-historieta.jpg',
      link: '#historieta-fritos'
    },
    {
      id: 'hierberos',
      coords: [4.4442, -75.2403],
      color: '#2D5A27',
      icono: '🌿',
      tag: 'FOTOGRAFÍA',
      claseTag: 'tag-fotografia',
      titulo: 'Los Saberes de la 16',
      sub: '📍 Cl. 16 #4-07, Ibagué, Tolima',
      historiaSector: 'Corredor comercial tradicional en el centro de Ibagué entre carreras 4ª y 5ª, punto histórico de galerías y comercio popular.',
      datoCurioso: 'Luz Marina cultivaba directamente las hierbas antes de venderlas 5 años en la calle; hoy atiende su local en la Cl. 16 #4-07, donde además vende pociones de amor, riegos para el dinero y baños de suerte.',
      foto: 'assets/img/portada-hierbas.jpg',
      link: '#foto-hierberos'
    },
    {
      id: 'libros',
      coords: [4.4375, -75.2289],
      color: '#5C3A72',
      icono: '📖',
      tag: 'NOVELA CORTA',
      claseTag: 'tag-cuentos',
      titulo: 'Cuentos del Galarza',
      sub: '📍 Cra. 3 #18-109 • Parque Galarza, Ibagué',
      historiaSector: 'Costado comercial sobre la carrera Tercera junto al Parque Andrés López de Galarza, donde hoy se mantienen los estantes rojos de libros usados tras la lucha por un espacio digno en el centro.',
      datoCurioso: 'Narra la historia de Cheno, Luz Mila y Luis, vendedores de libros que resistieron los desalojos policiales acompañados por Leonor y Yadira hasta lograr su reubicación con casetas.',
      foto: 'assets/img/portada-libros.jpg',
      link: '#cuentos-galarza'
    }
  ];

  let puntoSeleccionado = puntos[0];
  let tabMapaActual = 'historia';

  const tabInfoHistoria = document.getElementById('tabInfoHistoria');
  const tabInfoCurioso = document.getElementById('tabInfoCurioso');
  const textoTabMapa = document.getElementById('textoTabMapa');

  const renderTextoTabMapa = () => {
    if (!textoTabMapa) return;
    if (tabMapaActual === 'historia') {
      textoTabMapa.textContent = puntoSeleccionado.historiaSector;
      tabInfoHistoria?.classList.replace('btn-outline-dark', 'btn-dark');
      tabInfoCurioso?.classList.replace('btn-dark', 'btn-outline-dark');
    } else {
      textoTabMapa.textContent = puntoSeleccionado.datoCurioso;
      tabInfoCurioso?.classList.replace('btn-outline-dark', 'btn-dark');
      tabInfoHistoria?.classList.replace('btn-dark', 'btn-outline-dark');
    }
  };

  tabInfoHistoria?.addEventListener('click', () => {
    tabMapaActual = 'historia';
    renderTextoTabMapa();
  });

  tabInfoCurioso?.addEventListener('click', () => {
    tabMapaActual = 'curioso';
    renderTextoTabMapa();
  });

  const actualizarPanelPunto = (p) => {
    puntoSeleccionado = p;
    const badge = document.getElementById('badgePunto');
    const img = document.getElementById('imgPunto');
    const tit = document.getElementById('tituloPunto');
    const sub = document.getElementById('subPunto');
    const link = document.getElementById('linkPunto');

    if (badge) {
      badge.textContent = p.tag;
      badge.className = `badge-formato ${p.claseTag} position-static d-inline-block mb-2`;
    }
    if (img) {
      img.src = p.foto;
      img.alt = p.titulo;
    }
    if (tit) tit.textContent = p.titulo;
    if (sub) sub.textContent = p.sub;
    if (link) link.href = p.link;
    renderTextoTabMapa();
  };

  // ==========================================
  // 3. MAPA ESTILO PERGAMINO ANTIGUO (LEAFLET)
  // ==========================================
  if (typeof L !== 'undefined') {
    const el = document.getElementById('mapaPrincipalIbague');
    if (el) {
      try {
        const map = L.map('mapaPrincipalIbague').setView([4.4330, -75.2300], 13);
        L.tileLayer('[https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/](https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/){z}/{y}/{x}', {
          attribution: 'Cartografía &copy; Esri • Archivo Ibagué Invisible',
          maxZoom: 19
        }).addTo(map);

        const coordsRuta = puntos.map((p) => p.coords);
        L.polyline(coordsRuta, {
          color: '#3B2818',
          weight: 3,
          dashArray: '8, 8',
          opacity: 0.85
        }).addTo(map);

        map.fitBounds(coordsRuta, { padding: [38, 38] });

        puntos.forEach((p) => {
          const pinIcon = L.divIcon({
            className: '',
            html: `<div class="pin-ibague" style="background:${p.color};"><span>${p.icono}</span></div>`,
            iconSize: [32, 32],
            iconAnchor: [16, 32],
            popupAnchor: [0, -30]
          });

          const marker = L.marker(p.coords, { icon: pinIcon }).addTo(map);
          marker.bindPopup(
            `<div style="font-family:'Courier Prime',monospace;min-width:205px;color:#181311;">
              <strong style="color:${p.color};">${p.tag}</strong><br>
              <strong>${p.titulo}</strong><br>
              <small>${p.sub}</small><br>
              <a href="${p.link}" style="display:inline-block;margin-top:6px;font-weight:bold;color:#181311;">Ir a la historia &darr;</a>
            </div>`
          );
          marker.on('click', () => {
            map.flyTo(p.coords, 15, { duration: 0.7 });
            actualizarPanelPunto(p);
          });
        });

        setTimeout(() => map.invalidateSize(), 250);
        window.addEventListener('resize', () => map.invalidateSize());
      } catch (e) {
        el.innerHTML = '<div class="p-3 small fw-bold">Mapa interactivo de Ibagué.</div>';
      }
    }
  }

  // ==========================================
  // 4. CARÁTULA Y VIDEO DEL DOCUMENTAL
  // ==========================================
  const caratulaDoc = document.getElementById('caratulaDoc');
  const videoDocumental = document.getElementById('videoDocumental');

  if (caratulaDoc && videoDocumental) {
    caratulaDoc.addEventListener('click', () => {
      caratulaDoc.classList.add('oculta');
      caratulaDoc.setAttribute('aria-hidden', 'true');
      actualizarPasaporte('doc-boqueron');
      const playPromise = videoDocumental.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    });

    videoDocumental.addEventListener('ended', () => {
      caratulaDoc.classList.remove('oculta');
      caratulaDoc.setAttribute('aria-hidden', 'false');
    });
  }

  // ==========================================
  // 5. LIGHTBOX UNIFICADO (FOTOGRAFÍAS E HISTORIETA)
  // ==========================================
  let lightboxItems = [];
  let lightboxIdx = 0;

  const lightbox = document.getElementById('lightboxModal');
  const lbImg = document.getElementById('lightboxImg');
  const lbTit = document.getElementById('lightboxTitulo');
  const lbDesc = document.getElementById('lightboxDesc');

  const renderLightboxItem = (idx) => {
    if (!lightboxItems.length || !lightbox) return;
    lightboxIdx = (idx + lightboxItems.length) % lightboxItems.length;
    const item = lightboxItems[lightboxIdx];
    lbImg.src = item.src;
    lbImg.alt = item.titulo;
    lbTit.textContent = item.titulo;
    lbDesc.textContent = item.desc;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  };

  const abrirLightboxGrupo = (items, startIdx, selloId) => {
    lightboxItems = items;
    renderLightboxItem(startIdx);
    if (selloId) actualizarPasaporte(selloId);
  };

  const cerrarLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  document.getElementById('btnPrevFoto')?.addEventListener('click', () => renderLightboxItem(lightboxIdx - 1));
  document.getElementById('btnNextFoto')?.addEventListener('click', () => renderLightboxItem(lightboxIdx + 1));
  document.getElementById('btnCerrarLightbox')?.addEventListener('click', cerrarLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) cerrarLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('open')) return;
    if (e.key === 'Escape') cerrarLightbox();
    if (e.key === 'ArrowLeft') renderLightboxItem(lightboxIdx - 1);
    if (e.key === 'ArrowRight') renderLightboxItem(lightboxIdx + 1);
  });

  // ==========================================
  // 6. HISTORIETA: LA HEROÍNA DE LOS FRITOS (PORTADA + 4 LÁMINAS REALES)
  // ==========================================
  let audioCtx = null;
  let comicSfxOn = true;

  const playComicPop = () => {
    if (!comicSfxOn) return;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
      }
      if (!audioCtx) return;
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(280, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(620, audioCtx.currentTime + 0.09);
      gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.12);
    } catch (e) {}
  };

  const comicPanels = [
    {
      src: 'assets/img/portada-historieta.jpg',
      label: 'Portada',
      sfx: '¡FRITOS!',
      poder: 'Capítulo 1 • Cra. 1 #64-57',
      titulo: 'PORTADA — LA HEROÍNA DE LOS FRITOS',
      dialogo: '“Una mirada a lo popular (Noviembre 2026): la historia ilustrada de quien sostiene el hogar de día y enciende el cuartel general del barrio de noche.”',
      desc: 'Portada oficial de la historieta “La Heroína de los Fritos”, inspirada en el puesto de arepas y fritos de la Cra. 1 #64-57, Ibagué.'
    },
    {
      src: 'assets/img/historieta-pagina-1.jpg',
      label: 'Pág. 1',
      sfx: '¡ZRAAAP!',
      poder: 'El delantal es su armadura',
      titulo: 'PÁGINA 1 DE 4 — DOBLE IDENTIDAD EN IBAGUÉ',
      dialogo: '“De día es una mamá más en el ruido de Ibagué. Nadie sospecha de su segunda vida... Cuentas, mandados, filas y el peso de sostener un hogar en silencio. Pero cuando cae la tarde sobre las montañas... ¡ZRAAAP! El delantal es su armadura. De noche no solo vende comida: enciende el cuartel general del barrio.”',
      desc: 'Página 1: De día mamá en silencio; al caer la tarde sobre las montañas, se amarra el delantal y enciende el cuartel general del barrio.'
    },
    {
      src: 'assets/img/historieta-pagina-2.jpg',
      label: 'Pág. 2',
      sfx: '¡CRACK! ¡FSSSS!',
      poder: 'Calor y palabra del barrio',
      titulo: 'PÁGINA 2 DE 4 — CADA BRASA ENCENDIDA ES UNA SEÑAL',
      dialogo: '“Cada brisa encendida es una señal para la ciudad. ¡CRACK! ¡FSSSS! ¡FWHIP! ¡FWIF! — ‘¡Arepas, pues, que la tanda no espera!’ — ‘¡Buenas noches, vecina! Qué noche tan movida ha estado en el sector.’ — Mientras se asan las arepas, se calienta la palabra de quienes viven la ciudad: ‘Coma caliente primero y cuénteme qué está pasando en el barrio.’”',
      desc: 'Página 2: Entre arepas asándose en la parrilla, vecinos y clientes comparten lo que ocurre en el sector.'
    },
    {
      src: 'assets/img/historieta-pagina-3.jpg',
      label: 'Pág. 3',
      sfx: '¡SKRRRRRR!',
      poder: '9:20 PM • Alerta en la cuadra',
      titulo: 'PÁGINA 3 DE 4 — REPORTE DE EMERGENCIA A LAS 9:20 PM',
      dialogo: '“9:20 pm. Llega un reporte que cambia el ritmo de la noche. ¡SKRRRRRR! — ‘¡JEFA! ¡Cortaron la luz en tres cuadras y mañana quieren despejar los puestos de la plaza!’ — ‘¡Otra vez nos dejan a oscuras sin avisar! Si sacan a los vendedores, ¿de qué van a vivir tantas familias?’ — Entre humo y los avisos de ‘SE ARRIENDA’, se juega la raíz de la cuadra: ‘Este puesto no es solo comida, es donde nos organizamos para no dejarnos borrar.’”',
      desc: 'Página 3: A las 9:20 pm llega un motociclista con la alerta del corte de luz y la amenaza de desalojo de los puestos.'
    },
    {
      src: 'assets/img/historieta-pagina-4.jpg',
      label: 'Pág. 4',
      sfx: '¡BRUUUM!',
      poder: 'Continuará en el Cap. 2...',
      titulo: 'PÁGINA 4 DE 4 — MAMÁ DE DÍA, REVOLUCIONARIA DE NOCHE',
      dialogo: '“‘¡Tú pasas el aviso con los moteros y ustedes reúnen a la cuadra antes de que amanezca!’ — ¡BRUUUM! — ‘Central... la del puesto ya movió a toda la cuadra. Esto apenas empieza.’ — De mamá en silencio a líder que convoca a su gente. ‘Entre fritos también se cuentan historias’. ¿Podrá defender la cuadra antes del amanecer? Continuará en el capítulo 2...”',
      desc: 'Página 4: La red de moteros y vecinos se activa antes del amanecer. Continuará en el capítulo 2.'
    }
  ];

  let comicIdx = 0;
  const visorComic = document.getElementById('visorComic');
  const comicSfxBadge = document.getElementById('comicSfxBadge');
  const comicSfxTag = document.getElementById('comicSfxTag');
  const comicPanelTitle = document.getElementById('comicPanelTitle');
  const comicDialogo = document.getElementById('comicDialogo');
  const comicThumbs = document.getElementById('comicThumbs');

  const renderComicPanel = (idx, withSound = false) => {
    comicIdx = (idx + comicPanels.length) % comicPanels.length;
    const p = comicPanels[comicIdx];
    if (visorComic) {
      visorComic.src = p.src;
      visorComic.alt = p.titulo;
    }
    if (comicSfxBadge) comicSfxBadge.textContent = p.sfx;
    if (comicSfxTag) comicSfxTag.textContent = p.poder;
    if (comicPanelTitle) comicPanelTitle.textContent = p.titulo;
    if (comicDialogo) comicDialogo.textContent = p.dialogo;
    if (comicThumbs) {
      comicThumbs.querySelectorAll('img').forEach((img, i) => {
        img.classList.toggle('active', i === comicIdx);
      });
    }
    if (withSound) {
      playComicPop();
      actualizarPasaporte('historieta-fritos');
    }
  };

  comicPanels.forEach((p, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'comic-thumb-item';
    wrap.tabIndex = 0;
    wrap.setAttribute('role', 'button');
    wrap.setAttribute('aria-label', p.titulo);

    const t = document.createElement('img');
    t.src = p.src;
    t.alt = p.label;
    t.className = 'comic-thumb';

    const cap = document.createElement('small');
    cap.style.fontSize = '0.68rem';
    cap.style.fontWeight = 'bold';
    cap.textContent = p.label;

    wrap.append(t, cap);
    wrap.addEventListener('click', () => renderComicPanel(i, true));
    wrap.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        renderComicPanel(i, true);
      }
    });
    comicThumbs?.appendChild(wrap);
  });
  renderComicPanel(0, false);

  document.getElementById('btnPrevComic')?.addEventListener('click', () => renderComicPanel(comicIdx - 1, true));
  document.getElementById('btnNextComic')?.addEventListener('click', () => renderComicPanel(comicIdx + 1, true));
  document.getElementById('btnComicSfx')?.addEventListener('click', function () {
    comicSfxOn = !comicSfxOn;
    this.textContent = comicSfxOn ? '⚡ Sonido: ON' : '⚡ Sonido: OFF';
    this.setAttribute('aria-pressed', String(comicSfxOn));
  });

  const abrirComicAmpliado = () => abrirLightboxGrupo(comicPanels, comicIdx, 'historieta-fritos');
  document.getElementById('btnAmpliarComic')?.addEventListener('click', abrirComicAmpliado);
  visorComic?.addEventListener('click', abrirComicAmpliado);

  // ==========================================
  // 7. GALERÍA LUZ MARINA (7 FOTOS + MOSTRADOR DE PLANTAS Y POCIONES)
  // ==========================================
  const fotosHierberos = [
    {
      src: 'assets/img/hierbas 1.jpg',
      titulo: '1/7 • El nuevo localcito de Luz Marina (Cl. 16 #4-07)',
      desc: 'Tras trabajar cultivando hierbas y vender 5 años en la calle, Luz Marina atiende hoy su nuevo localcito justo al frente de su antiguo puesto.'
    },
    {
      src: 'assets/img/hierbas 2.jpg',
      titulo: '2/7 • Saberes de cultivadora',
      desc: 'Su experiencia previa cultivando plantas medicinales se refleja en el cuidado y selección de cada manojo.'
    },
    {
      src: 'assets/img/hierbas 3.jpg',
      titulo: '3/7 • Cinco años de oficio en la 16',
      desc: 'Cinco años de trabajo constante acompañando a los compradores de Ibagué con remedios naturales, riegos y preparados.'
    },
    {
      src: 'assets/img/hierbas 4.jpg',
      titulo: '4/7 • Del surco al mostrador',
      desc: 'Plantas frescas que conservan el aroma del campo tolimense y la tradición familiar.'
    },
    {
      src: 'assets/img/hierbas 5.jpg',
      titulo: '5/7 • Manos que conocen la tierra',
      desc: 'Cada atado y cada frasco es preparado siguiendo los saberes populares de generaciones.'
    },
    {
      src: 'assets/img/hierbas 6.jpg',
      titulo: '6/7 • Memoria frente a la calle',
      desc: 'Su nuevo espacio en la Cl. 16 #4-07 mira de frente al lugar donde comenzó su camino como vendedora.'
    },
    {
      src: 'assets/img/hierbas 7.jpg',
      titulo: '7/7 • Un sueño que echó raíces',
      desc: 'El localcito de Luz Marina simboliza la perseverancia de los oficios populares del centro de Ibagué.'
    }
  ];

  document.querySelectorAll('[data-lightbox-idx]').forEach((card) => {
    card.addEventListener('click', () => {
      abrirLightboxGrupo(fotosHierberos, Number(card.dataset.lightboxIdx), 'foto-hierberos');
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        abrirLightboxGrupo(fotosHierberos, Number(card.dataset.lightboxIdx), 'foto-hierberos');
      }
    });
  });

  const catalogoLuzMarina = {
    plantas: [
      {
        nombre: '🌼 Manzanilla',
        etiqueta: 'PLANTA MEDICINAL',
        uso: 'Calma el estómago, alivia el estrés del día y acompaña las noches frías de Ibagué en infusión tibia.',
        tip: 'Se toma sola o combinada con toronjil antes de dormir.'
      },
      {
        nombre: '🌿 Eucalipto',
        etiqueta: 'PLANTA MEDICINAL',
        uso: 'Sus hojas hervidas en vaporizaciones despejan las vías respiratorias cuando bajan las lluvias del Cañón del Combeima.',
        tip: 'Muy buscado en temporada de lluvias para vapores en casa.'
      },
      {
        nombre: '🌱 Romero',
        etiqueta: 'PLANTA MEDICINAL Y BAÑO',
        uso: 'Usado tanto en infusión para la memoria como en baños de frescura, limpieza energética y cuidado capilar.',
        tip: 'Es el puente favorito entre lo medicinal y los baños de buena energía.'
      },
      {
        nombre: '🍃 Hierbabuena',
        etiqueta: 'AROMÁTICA DIGESTIVA',
        uso: 'Aromática cotidiana para aliviar la pesadez estomacal y refrescar el ánimo, recomendada de voz en voz entre vecinos.',
        tip: 'Infaltable en el atado diario de las cocinas ibaguereñas.'
      },
      {
        nombre: '🍀 Ruda',
        etiqueta: 'PLANTA TRADICIONAL',
        uso: 'Conocida en la tradición popular para calmar cólicos y, en atados frescos, para proteger los negocios y hogares de las malas energías.',
        tip: 'Los comerciantes de la 16 suelen poner una ramita detrás de la puerta.'
      },
      {
        nombre: '🌻 Caléndula',
        etiqueta: 'PLANTA CICATRIZANTE',
        uso: 'Famosa por desinflamar, aliviar gastritis en infusión suave y lavar heridas o irritaciones de la piel.',
        tip: 'Una de las plantas más pedidas por sus propiedades regeneradoras.'
      },
      {
        nombre: '🌿 Prontoalivio',
        etiqueta: 'PLANTA CALMANTE',
        uso: 'Como su nombre lo dice, se prepara en agua aromática para calmar dolores de cabeza, nervios y malestares pasajeros.',
        tip: 'Tradición campesina tolimense para recuperar la calma.'
      },
      {
        nombre: '🌱 Toronjil',
        etiqueta: 'PLANTA RELAJANTE',
        uso: 'Aromática de olor cítrico usada para tranquilizar el corazón acelerado, bajar la ansiedad y conciliar el sueño.',
        tip: 'Luz Marina la recomienda fresca recién cortada.'
      }
    ],
    pociones: [
      {
        nombre: '❤️ Pociones de Amor y Atracción',
        etiqueta: 'MUY PEDIDA EN LA 16',
        uso: 'Preparados con esencias dulces, pétalos, canela y hierbas aromáticas que la gente busca para endulzar la relación, atraer pareja o avivar el cariño.',
        tip: 'Se usan en baños dulces o unas gotas detrás de las orejas antes de una cita.'
      },
      {
        nombre: '💰 Riegos para el Dinero y Prosperidad',
        etiqueta: 'FAVORITA DE COMERCIANTES',
        uso: 'Mezclas de albahaca, canela, girasol y esencias doradas pensadas para atraer clientela, mover las ventas y que rinda la plata en el bolsillo.',
        tip: 'Muchos vendedores del centro riegan la entrada de su local temprano en la mañana.'
      },
      {
        nombre: '✨ Baños de Suerte Rápida y Destranque',
        etiqueta: 'LIMPIEZA Y SUERTE',
        uso: 'Combinación de plantas amargas y dulces para quitar la “sal”, cortar rachas pesadas y abrir oportunidades de trabajo o negocios.',
        tip: 'Se acostumbra hacer primero el baño amargo y luego el baño dulce.'
      },
      {
        nombre: '🔑 Esencias Abrecaminos y Protección',
        etiqueta: 'TRADICIÓN POPULAR',
        uso: 'Extractos y lociones preparadas para acompañar viajes, entrevistas o nuevos comienzos con seguridad y buena energía.',
        tip: 'Cada cliente le cuenta a Luz Marina su situación y ella le recomienda la mezcla ideal.'
      }
    ]
  };

  let categoriaLuzMarina = 'plantas';
  const botiquinBtns = document.getElementById('botiquinBotones');
  const botiquinDetalle = document.getElementById('botiquinDetalle');
  const filtroPlantas = document.getElementById('filtroPlantas');
  const filtroPociones = document.getElementById('filtroPociones');

  const renderDetalleItem = (idx) => {
    const lista = catalogoLuzMarina[categoriaLuzMarina];
    const item = lista[idx] || lista[0];
    if (botiquinDetalle) {
      const badgeColor = categoriaLuzMarina === 'plantas' ? 'bg-success' : 'bg-danger';
      botiquinDetalle.innerHTML = `
        <span class="badge ${badgeColor} align-self-start mb-2">${item.etiqueta}</span>
        <h4 class="fw-bold mb-2">${item.nombre}</h4>
        <p class="small mb-2">${item.uso}</p>
        <div class="p-2 border border-dark bg-light small mb-0">
          <strong>Consejo de Luz Marina:</strong> ${item.tip}
        </div>
      `;
    }
    botiquinBtns?.querySelectorAll('button').forEach((b, i) => {
      b.classList.toggle('active', i === idx);
      b.setAttribute('aria-pressed', String(i === idx));
    });
  };

  const renderListaLuzMarina = (cat) => {
    categoriaLuzMarina = cat;
    if (filtroPlantas && filtroPociones) {
      if (cat === 'plantas') {
        filtroPlantas.className = 'btn btn-sm btn-success rounded-0 fw-bold';
        filtroPociones.className = 'btn btn-sm btn-outline-dark rounded-0 fw-bold';
      } else {
        filtroPociones.className = 'btn btn-sm btn-danger rounded-0 fw-bold';
        filtroPlantas.className = 'btn btn-sm btn-outline-dark rounded-0 fw-bold';
      }
    }
    if (!botiquinBtns) return;
    botiquinBtns.innerHTML = '';
    catalogoLuzMarina[cat].forEach((item, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'planta-btn';
      b.textContent = item.nombre;
      b.addEventListener('click', () => renderDetalleItem(i));
      botiquinBtns.appendChild(b);
    });
    renderDetalleItem(0);
  };

  filtroPlantas?.addEventListener('click', () => renderListaLuzMarina('plantas'));
  filtroPociones?.addEventListener('click', () => renderListaLuzMarina('pociones'));
  renderListaLuzMarina('plantas');

  // ==========================================
  // 8. CUENTOS DEL GALARZA — NOVELA COMPLETA (CAPÍTULOS I AL IX)
  // ==========================================
  const cuentos = [
    {
      corto: 'Cap. I • La amenaza en el andén',
      titulo: 'Capítulo I — La amenaza en el andén',
      sub: 'Dedicatoria: “Para ellos, por supuesto.” — Cien años de soledad (1967), Gabriel García Márquez.',
      epigrafe: '«¡Cabrones! —gritó—. Les regalamos el minuto que falta.» — Cien años de soledad (1967), Gabriel García Márquez.',
      parrafos: [
        '—¡Fuera! Lárguese de aquí, viejo, si no quiere que lo saque a punta de golpes.',
        'Escuchó Cheno mientras que el joven patrullero de la policía lo amenazaba, empujando con las puntas de las botas las pilas de libros que se encontraban sobre las viejas bancas de madera, que él siempre acomodaba a la misma hora todos los días.',
        '—No trate así las cosas, mijo, que no sea tan evidente que lo que usted está sacando ahorita es lo que más le hace falta.',
        'El patrullero trató de conectar las palabras, pero le resultó imposible, así que con un gesto de desprecio le dijo: —Si llego a pasar mañana y lo veo aquí mismo, voy a hacer que lo recojan con todo y sus chécheres.',
        'Cheno lo miró sin asombro; era la tercera vez en la semana que venía un policía diferente a decirle lo mismo. Así se habían convertido los días desde que quedó como alcalde el viejo misterioso que nunca se había tomado una gaseosa en la tienda, sino que toda su vida se acostumbró al coñac en reuniones de lavaperros y ricos.',
        '—Siempre quedan los mismos y siempre hacen lo mismo —dijo Cheno en voz baja—. Si no quiere que me haga aquí, entonces mañana me hago en la calle del frente, pero de aquí no me saca nadie.',
        'Cheno se acurrucó con esfuerzo para organizar de nuevo la pila de libros. El día había estado suave y las ventas no daban ni para comprar un almuerzo donde Leonor, la dueña del restaurante de la esquina en la 15 con primera. Finalmente terminó de acomodar los libros; ya eran casi las once y el día había estado sofocante: en los ventanales del edificio del Banco Agrario el calor se direccionaba precisamente en la cuadra donde siempre estaban los vendedores de libros, dejando un bochorno que combinado con las pocas ventas y la hostilidad de los policías que buscaban desalojarlos, hacían ver entre brillantes gotas de sudor el verdadero esfuerzo de salir adelante.',
        '—Con estas monedas que reuní me alcanza para una sopita; menos mal las ventas estuvieron buenas ayer, que entraron otra vez los chinos de la universidad y con eso saqué lo del arriendo —comentaba de nuevo Cheno para sí mismo.',
        'Así transcurrieron las horas, y casi a las dos, le pidió el favor a Luz Mila que le echara un ojo a su puesto. Luz también vendía libros en la cuadra, y al igual que Cheno había sido increpada toda la semana por la policía.',
        '—Hágale, pero no se demore, que yo también ando en las mismas; estoy que me voy a buscar algo de comer, porque de aquí a que llegue a la casa.',
        'Cheno le hizo una seña con la mano y se alejó mezclándose con la gente que transcurría vorazmente la Tercera a esa hora. Luz miró hacia la izquierda, buscando a Luis, otro eterno compañero de oficio, porque, aunque paradójicamente eran competencia, allí se ayudaban todos con todos. Al no encontrarlo buscó entre sus bolsillos el teléfono y en él el contacto de su hija.',
        '—Aló, mami, ¿cómo le ha ido en el colegio? ¿Ya salió? —dijo Luz con infalible tono maternal.',
        'Del otro lado del teléfono contestó su hija, con mayor preocupación que la de una madre: —Mamá, yo bien, ¿usted cómo está? Me dijeron que la policía estuvo molestando otra vez allá en el puesto.',
        '—Sí, hija, a mí no me dijeron nada, pero uno nunca sabe, de pronto vuelven; pero, ¿usted ya salió? Yo le dejé almuercito en la cocina, llegue y lo calienta, más tarde nos vemos —dijo Luz, colgando la llamada y buscando entre la gente nuevamente a Cheno.'
      ]
    },
    {
      corto: 'Cap. II • Donde Leonor y la rocola',
      titulo: 'Capítulo II — Donde Leonor y la rocola',
      sub: 'Esquina de la 15 con Primera, Ibagué.',
      parrafos: [
        'En la mesa de al lado de la rocola estaba Cheno sentado, leyendo por encima La rebelión de las ratas, de Soto Aparicio. Cuando de sorpresa aparece Leonor con una libreta en la mano y el infaltable delantal de bodegones que parecía hecho solo para ella, porque a nadie más se le había visto.',
        '—Entonces, Chenito, ¿cómo le fue hoy? —Sin esperar a que Cheno le contestara le hizo otra pregunta—: ¿Qué va a pedir?',
        'Él la miró pensativo, recordando con fuerza lo que había leído en el menú escrito con marcador en el letrero de Coca-Cola.',
        '—Deme unos frijoles con res, Leito, por favor. Tengo que volver rápido al puesto porque la policía anda jodiendo y se lo dejé encargado a Luz —le contestó mirándola con esperanza de acelerar las cosas.',
        '—¿Otra vez? Ya es como la tercera vez de la semana; esa gente sí que no tiene oficio, haciéndole caso a un idiota con corbata que los dejaría morir si quisiera.',
        'Cheno volteó a mirar el libro sobre la mesa, sonrió levemente y la miró de nuevo diciendo con total seguridad: —Usted sabe cómo son las cosas, los pobres nos jodemos entre nosotros para que los ricos vivan sabroso.',
        'Leo, que no anotó en la libreta porque Cheno siempre pedía lo mismo los jueves, le contestó con una ligera sátira: —Va a tocar organizarnos como en ese libro, aunque esperando que las cosas sean diferentes —se rió ligeramente y se fue hacia el mesón donde les gritaba a las cocineras los pedidos.',
        'Después de siete minutos volvió con una bandeja y una pequeña jarra de limonada de panela, la cual sudaba de frío como si el calor también la sofocara. Cheno, que estaba leyendo el libro, abrió espacio en la mesa y recibió el almuerzo.',
        '—Gracias, Leonor —le dijo mientras ella ponía la bandeja en la mesa y se retiraba dando la espalda—. Pero, ¿sabe qué? De pronto sí tenga razón con lo que me dijo antes: esta plaga quiere sacarnos y mandarnos quién sabe dónde —replicó rascándose las sienes.',
        'Cheno se comió el almuerzo con hambre y amargura, se levantó, pagó, y se paró en la puerta del restaurante con un palillo entre los dientes y dijo en voz baja: —Organizarnos, será la única.'
      ]
    },
    {
      corto: 'Cap. III • Espacio Público y el Galarza',
      titulo: 'Capítulo III — Espacio Público y el Parque Galarza',
      sub: 'Entre oficinas calientes y un Piel Roja en la 19 con Tercera.',
      parrafos: [
        'Luis no había vuelto después del almuerzo ese día; se encontraba averiguando en Espacio Público alguna opción para que no los desahuciaran a él y a sus compañeros. La oficina estaba como un horno, y los asesores parecían demorarse una eternidad atendiendo a cada persona. Llevaba casi una hora y por fin escuchó que llamaban su turno.',
        '—Buenas, vengo a averiguar cómo solicitar unos permisos para poder vender mis libritos en el centro, ¿qué podría hacer?',
        'La asesora lo miró, y como si no hubiera escuchado nada de lo que le dijo, contestó: —Deme el número de turno y su cédula.',
        'Luis se lo alcanzó y después de tres minutos de tecleo en silencio, lo miró y con tono despectivo le respondió: —Usted es vendedor ambulante y nunca ha pagado ningún permiso, ¿qué pretende que hagan? Pues por eso los están recogiendo.',
        'Luis la miró sin sorpresa; ya sabía cómo eran esos lugares. Recogió su cédula en silencio y se fue sin despedirse; al fin y al cabo, ni lo merecía.',
        'Se fue caminando una eternidad, hasta que llegó al parque de Galarza. Allí se sentó; aunque se sentía intranquilo, ya nada lo sorprendería más. Al fondo, en el viejo parque infantil, observó una muchacha que estaba siendo molestada por unos ñeros y antes de que pudiera decirles algo, vio después de ademanes de ella cómo los ñeros se marchaban. Después de eso la muchacha desapareció en la esquina de la 19 con Tercera.',
        'Sacó del bolsillo un paquete de Piel Roja, que como un milagro anunciado aún tenía uno en su interior. Encendió el fósforo y se lo colocó como tiene que ser, con el indio en la punta, porque como decía la leyenda: "El indio prefiere morir quemado que por la boca del blanco".'
      ]
    },
    {
      corto: 'Cap. IV • La Peste bajo el farol',
      titulo: 'Capítulo IV — La Peste bajo el farol',
      sub: 'Las cajas pesadas y el regreso a casa de Luz Mila.',
      parrafos: [
        'Ya eran las seis, la noche caía como pomarrosas en las calles y los pocos que quedaban estaban empezando a recoger. La tarde había transcurrido con tranquilidad, sin novedades ni problemas, pero era una paz invisible, ya que sabían que al otro día volvería el mismo policía o tal vez otro para increparlos. Luz estaba recogiendo los libros empacados en bolsas transparentes, ya lista para irse a su casa a poder almorzar por fin lo que había preparado en la mañana.',
        '—¡Luz! —la llamó Cheno, que estaba acurrucado guardando los libros de su puesto en las cajas—. ¿Qué vamos a hacer si las cosas siguen así? Ese man nos quiere sacar de verdad; mañana hagámonos en la calle del otro lado, a ver si allá nos joden también.',
        'Luz le asintió con la cabeza y ya terminando de empacar le dijo: —Mañana miramos qué hacemos.',
        'Las cajas eran pesadas, pero después de tantos problemas con Espacio Público ya nadie quería hacer el favor de guardarlas, así que cada uno tenía que llevarla a su casa y volver al otro día con ellas en brazos. Luz no vivía lejos, pero la misma rutina ya la estaba desgastando, y la tristeza de que las cosas cambien a mal le quitaba la fuerza. Finalmente llegó a su casa, acomodó las cajas en la entrada y fue a la cocina a calentar la comida.',
        'En la cocina estaba su hija, haciendo el calentao para su madre, porque sabía que el día había estado difícil y que los siguientes estarían igual. —Mami, siéntese en el comedor, ya le sirvo.',
        'Luz en silencio le hizo caso, se sentó en la silla de la mitad y antes de que llegara el plato, rompió en un llanto silencioso, inmóvil y prácticamente furtivo. Su hija le dejó el plato y le acarició el cabello diciéndole: —Las cosas van a mejorar, eso molestan unos días, pero después ya se relajan.',
        'Luz asintió ligeramente con la cabeza y le agarró la mano con cariño. —Hija, póngase a hacer tareas, voy a comer y me acuesto.',
        'Luz quedó en completo silencio, escuchando cada sonido del ambiente: el compresor de la nevera, los carros que pasaban lejos, el reloj de la sala y finalmente escuchó en la distancia como si fuera en su propio subconsciente la canción de Garzón y Collazos, "Ayer me echaron de mi pueblo", y como quien ni siquiera lo piensa, tuvo una sensación de pesadez, como si nada le perteneciera, ni sus libros, ni las calles que había habitado siempre.',
        'Con la intención de organizar bien las cajas, alzó una que terminó por desfondarse y al piso cayeron todos los libros que había en ella; entre todos los que cayeron uno se fue más lejos, así que primero fue por ese a recogerlo: era "La Peste", de Albert Camus. Luz sintió curiosidad por el libro y justo donde estaba agachada se sentó en el piso y empezó a leerlo con la poca iluminación que le brindaban las viejas y rústicas lámparas de la calle.'
      ]
    },
    {
      corto: 'Cap. V • Viernes desde Picaleña',
      titulo: 'Capítulo V — Viernes desde Picaleña',
      sub: 'Veinte minutos de ultimátum en la Tercera.',
      parrafos: [
        'La mañana llegó como de costumbre, alumbrando el horizonte desde Picaleña. Luis había madrugado más de lo normal; tenía planeado llegar un poco más temprano para cubrir las horas que había perdido ayer. Se hizo en el mismo lugar, sin conocer el acuerdo de sus compañeros de hacerse en la calle del frente. Organizó todo muy rápido; sabía que era viernes y esos días se vendía mucho porque los pelados de la universidad buscan los libros que les dejan los profesores para leer el fin de semana.',
        'Después de una hora había vendido cuatro libros, cuando vio en la otra calle a Cheno llegando con sus cajas; le chifló y le alzó la mano para saludarlo. Cruzó la calle, mirando hacia atrás que no hubiera nadie que le robara la mercancía y cuando llegó le dijo a Cheno: —¿Qué hizo, viejito? Ayer estuve en Espacio Público, pero no solucionaron nada, como siempre.',
        'Cheno lo miró y le contestó: —Usted sabe cómo son por allá, es perder el tiempo; lo único que podemos hacer es defendernos a nosotros mismos y no dejarnos sacar de aquí.',
        'Al otro lado de la calle llegó la moto con dos policías y empezaron a buscar alzando la cabeza al dueño del puesto de libros que estaba solo. Luis cruzó corriendo y amablemente los saludó: —Buenos días, ¿están buscando algún libro en especial?',
        '—Hermano, usted sabe a qué vinimos, no se haga el loco, recoja eso y váyase para su casa, porque si no llamo a la patrulla y que le recoja todo. Y dígale a su amigo que también se vaya; ya la alcaldía dio la orden de recoger todo lo que esté por estos lados. Le doy veinte minutos y si no de todas formas ya viene el carro.',
        'Luis le hizo una seña a Cheno; ellos ya la entendían, así que empacaron los libros y se fueron caminando al restaurante de Leonor: allá se podían quedar un rato mientras la policía se iba a buscar oficio. Llegaron y descargaron las cajas detrás de la mesa de siempre, la que quedaba al lado de la rocola, y Leonor, sabiendo lo que había pasado, les sirvió un tinto.'
      ]
    },
    {
      corto: 'Cap. VI • El pacto y el bolillazo',
      titulo: 'Capítulo VI — El pacto en la mesa y el bolillazo',
      sub: 'La portada despedazada de La rebelión de las ratas.',
      parrafos: [
        'Eran casi las nueve y la alarma no había sonado; Luz se despertó como de una pesadilla con el libro en la mano, se alistó y salió rápido al lugar acordado: ella sabía que los viernes eran de buena espalda. Cuando llegó quedó sorprendida de que sus compañeros no estaban en los espacios de siempre, así que le preguntó a doña María, la señora que vendía minutos al lado.',
        '—Eso los sacó la policía como a las siete y media; llegaron al ratico con un camión a ver qué se podían llevar, pero como ya se habían ido quedaron mamando. Se fueron para donde Leonor.',
        'Cuando Luz llegó al restaurante los vio sentados, tomándose cada uno una pola y hablando seriamente. Leonor llegó con dos tintos más y contó lo que sabía: —Yo escuché que los querían mandar para el parque Galarza, que allá los quieren poner sobre la Tercera.',
        '—¿Galarza? ¿Quién se supone que nos va a comprar allá? —dijo Luis—. Nos va a tocar organizarnos y hacer algo —añadió Cheno—; no pueden cambiar todo después de tanto tiempo en el mismo lugar.',
        '—Tiene razón, anoche me quedé engomada con un libro y caí más en cuenta que no le importamos a esa gente; tenemos que ayudarnos entre nosotros —dijo Luz apretando el vaso de icopor vacío.',
        'Ese sería el primer acuerdo sobre la mesa: defender su espacio y su dignidad. Los tres regresaron al puesto acordado. Había pasado poco más de una hora, cuando de entre la multitud apareció el mismo patrullero que había increpado a Cheno el día anterior y violentamente empezó a empacar los libros en las cajas.',
        '—Si se acerca lo agarro a bolillazos; yo le dije ayer y ustedes creen que pueden hacer lo que se les dé la puta gana con todo este poco de basura que no sirve para nada —gritó desenfundando el bolillo.',
        'En la confusión, el policía dejó caer un libro y lo pateó con fuerza hasta que sus hojas salieron volando. Con la brisa del viento llegó a los pies de Cheno la portada del libro despedazado: era, sin más, La rebelión de las ratas. Cheno dio siete pasos en dos segundos, empujado por la ira y la impotencia; el policía le lanzó con el bolillo. El golpe fue seco y silenció toda la cuadra, pero ese silencio solo duraría siete segundos más.'
      ]
    },
    {
      corto: 'Cap. VII • Mediodía en la 15',
      titulo: 'Capítulo VII — Mediodía ardiente en la 15',
      sub: 'La línea imaginaria en el centro de Ibagué.',
      parrafos: [
        'Ese mismo viernes a las doce del mediodía, debajo de la brasa ardiente del sol, el centro de Ibagué estalló.',
        'Los vendedores gritaban, arrojaban piedras, palos y hasta su propia mercancía; las motos llegaban, los auxiliares corrían golpeando a los vendedores de ropa, comida y minutos. Sonaban las sirenas y de fondo se veían llegar los antimotines en sus carros de catorce toneladas.',
        'Como un cuento de realismo mágico el silencio arropó de nuevo la 15; el bujar del motor diésel de las tanquetas despertó desde el interior de cada uno de los vendedores y comerciantes ese jaguar criollo, esa bandera libertadora.',
        'Como una ilusión se dibujó la línea imaginaria: a la izquierda de la calle estaban los vendedores, comerciantes, trabajadores sexuales, habitantes de calle, placeros y obviamente Luz, Luis y Cheno, sangrando en las sienes, pero con más fuerza que nunca. A la derecha estaban los policías, auxiliares, antimotines, gases, motos y tanquetas.',
        'El silencio se quebró; sonó en ese ensordecedor silencio un grito como consigna: —¡Hijueputas, siempre jodiéndonos, son igual de pobres que nosotros, pero al menos nosotros somos libres!'
      ]
    },
    {
      corto: 'Cap. VIII • Refugio y Yadira',
      titulo: 'Capítulo VIII — Refugio tras las rejas y Yadira',
      sub: '“Los olvidados ahora eran los todo, los humanos.”',
      parrafos: [
        'Llovían latas, balas de goma y gas hasta que la calle se volvió intransitable. Los pocos que quedaron en el centro se refugiaron en el restaurante de Leonor; bajaron las rejas y ahí era agua de aquí para allá y pregunte "¿Está bien?, ¿Le pasó algo?". Nadie se quedó quieto esa tarde.',
        '—Al fin y al cabo, solo nosotros nos ayudamos; lo importante es que sigamos siendo la comunidad que somos —dijo Luz a Cheno mientras él limpiaba la sangre seca de la herida en las sienes.',
        'Luis estaba con Leonor ayudando a lavar los ojos de las personas, cuando de fondo vio a la misma mujer del parque, quieta y en silencio. Se le acercó con una coca de agua, y allá mismo llegó Luz, y con una preocupación maternal le preguntó su nombre.',
        '—Yadira —contestó la muchacha con acento de la zona sur de la costa colombiana.',
        'Yadira era una sardina de veintidós años que por malos azares del destino terminó en el parque de Galarza, consumida por los vicios y olvidada por la vida. A Luz se le salieron lágrimas de los ojos y volteó a mirar a las demás personas en el restaurante: eran las personas olvidadas, los nadie, a quienes todo mundo les hacía el feo, y habían sido los que habían peleado y frenado los bolillazos con sus espaldas. Los olvidados ahora eran los todo, los humanos. En ese instante la idea de ser trasladados se pintó de otro color: al menos no estarían solos ni desprotegidos.'
      ]
    },
    {
      corto: 'Cap. IX • El acta y la dignidad',
      titulo: 'Capítulo IX — El acta de reubicación y la dignidad',
      sub: 'Amanecer en la Tercera con 15 y el nuevo rumbo en el Galarza.',
      parrafos: [
        'Las horas pasaron y poco a poco empezó a salir el sol por el horizonte, entrando por los pequeños agujeros de óxido de la reja del restaurante. Luis la subió con esfuerzo y empezaron a salir de uno en uno a que el sol besara los cortes y morados en la cara. Ya no quedaba nada: los libros, las chozas y todo lo que se vendía en los andenes había quedado destrozado, pero nadie lloró; llegaron las escobitas y entre todos recogieron el desorden en menos de una hora.',
        'Cheno se sentó en el bordillo de la Tercera con 15, y se quedó en silencio un rato hasta que llegaron Luz y Luis a acompañarlo. Bajando por la Tercera venían dos muchachas jóvenes con carpetas en las manos, chaleco azul y camiseta blanca, y una de ellas le dijo a Cheno con pena:',
        '—Buenos días, disculpen, los estábamos buscando. Somos de Espacio Público y queríamos hablar con ustedes. Esta es un acta de reubicación; supimos del incidente ayer y después de una reunión, personas de DD. HH. abogaron por una reubicación digna: ahí indica que se le entregará a cada uno un espacio, una caseta y se reforzará la seguridad.',
        'Luis la miró y después miró a sus compañeros, que con una digna resignación alzaron los hombros y siguieron mirando hacia la Tercera: —¿Se supone que estas son las garantías? No necesitamos que nos cuide nadie, nosotros nos cuidamos solos —dijo Luis, tomando el lapicero y firmando.',
        'Finalmente le pasó la carpeta a Cheno y Luz, quienes firmaron después de cuatro minutos tras leer toda la documentación. En silencio entregaron la carpeta; las muchachas se fueron y ellos se despidieron haciendo un gesto con la cabeza.'
      ]
    }
  ];

  let cuentoIdx = 0;
  const cuentoTitulo = document.getElementById('cuentoTitulo');
  const cuentoSub = document.getElementById('cuentoSub');
  const cuentoCuerpo = document.getElementById('cuentoCuerpo');
  const cuentoProgreso = document.getElementById('cuentoProgreso');
  const botonesCuentos = document.getElementById('botonesCuentos');
  const btnLeerCuento = document.getElementById('btnLeerCuento');
  const romanos = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'];

  const stopSpeech = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    if (btnLeerCuento) btnLeerCuento.textContent = '🔊 Escuchar capítulo en voz alta';
  };

  const renderCuento = (i) => {
    stopSpeech();
    cuentoIdx = (i + cuentos.length) % cuentos.length;
    const c = cuentos[cuentoIdx];
    if (cuentoTitulo) cuentoTitulo.textContent = c.titulo;
    if (cuentoSub) cuentoSub.textContent = c.sub;
    if (cuentoCuerpo) {
      cuentoCuerpo.innerHTML = '';
      if (c.epigrafe) {
        const bq = document.createElement('blockquote');
        bq.className = 'epigrafe-libro small';
        bq.textContent = c.epigrafe;
        cuentoCuerpo.appendChild(bq);
      }
      c.parrafos.forEach((textoP) => {
        const p = document.createElement('p');
        p.textContent = textoP;
        cuentoCuerpo.appendChild(p);
      });
      cuentoCuerpo.scrollTop = 0;
    }
    if (cuentoProgreso) {
      cuentoProgreso.textContent = `Capítulo ${romanos[cuentoIdx]} de IX`;
    }
    botonesCuentos?.querySelectorAll('button').forEach((b, idx) => {
      b.className = idx === cuentoIdx
        ? 'btn btn-sm btn-dark border border-dark rounded-0 text-start fw-bold'
        : 'btn btn-sm btn-warning border border-dark rounded-0 text-start fw-bold';
    });
  };

  cuentos.forEach((c, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = c.corto;
    btn.addEventListener('click', () => {
      renderCuento(i);
      actualizarPasaporte('cuentos-galarza');
    });
    botonesCuentos?.appendChild(btn);
  });
  renderCuento(0);

  document.getElementById('btnPrevCuento')?.addEventListener('click', () => {
    renderCuento(cuentoIdx - 1);
    actualizarPasaporte('cuentos-galarza');
  });
  document.getElementById('btnNextCuento')?.addEventListener('click', () => {
    renderCuento(cuentoIdx + 1);
    actualizarPasaporte('cuentos-galarza');
  });

  btnLeerCuento?.addEventListener('click', () => {
    if (!('speechSynthesis' in window)) {
      btnLeerCuento.textContent = 'Narración no disponible en este navegador';
      return;
    }
    if (window.speechSynthesis.speaking) {
      stopSpeech();
      return;
    }
    actualizarPasaporte('cuentos-galarza');
    const c = cuentos[cuentoIdx];
    const utter = new SpeechSynthesisUtterance(`${c.titulo}. ${c.parrafos.join(' ')}`);
    utter.lang = 'es-CO';
    utter.rate = 0.96;
    utter.onend = () => { btnLeerCuento.textContent = '🔊 Escuchar capítulo en voz alta'; };
    utter.onerror = () => { btnLeerCuento.textContent = '🔊 Escuchar capítulo en voz alta'; };
    btnLeerCuento.textContent = '⏹ Detener narración';
    window.speechSynthesis.speak(utter);
  });

  // ==========================================
  // 9. FORMULARIO PARTICIPA (CON ESCAPE SEGURO)
  // ==========================================
  const formAporte = document.getElementById('formAporte');
  const listaAportes = document.getElementById('listaAportes');
  const estadoAporte = document.getElementById('estadoAporte');

  if (formAporte && listaAportes) {
    formAporte.addEventListener('submit', (e) => {
      e.preventDefault();
      const nombre = document.getElementById('nombreAporte').value.trim();
      const lugar = document.getElementById('lugarAporte').value.trim();
      const historia = document.getElementById('historiaAporte').value.trim();

      if (!nombre || !lugar || !historia) {
        if (estadoAporte) {
          estadoAporte.className = 'small fw-bold text-danger mt-2 mb-0';
          estadoAporte.textContent = 'Por favor completa tu nombre, la dirección o barrio y la historia.';
        }
        return;
      }

      const card = document.createElement('div');
      card.className = 'ficha-papel-interior bg-white mb-3';
      const strong = document.createElement('strong');
      strong.textContent = nombre;
      const sep = document.createTextNode(' — ');
      const span = document.createElement('span');
      span.className = 'text-danger fw-bold';
      span.textContent = `📍 ${lugar}`;
      const p = document.createElement('p');
      p.className = 'mt-2 mb-0 small';
      p.textContent = historia;

      card.append(strong, sep, span, p);
      listaAportes.prepend(card);
      formAporte.reset();

      if (estadoAporte) {
        estadoAporte.className = 'small fw-bold text-success mt-2 mb-0';
        estadoAporte.textContent = '¡Gracias! Tu propuesta quedó publicada en el Muro de Voces.';
      }
    });
  }
});