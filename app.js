(() => {
  'use strict';

  const PLAY_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.6-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/></svg>';
  const PAUSE_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';

  // Cohesive 1.5px-stroke minimalist geometric SVGs
  const ICONS = {
    apps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.8"/><rect x="14" y="14" width="7" height="7" rx="1.8"/></svg>',
    ai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2.5v3.5M12 18v3.5M5.3 5.3l2.5 2.5M16.2 16.2l2.5 2.5M2.5 12H6M18 12h3.5M5.3 18.7l2.5-2.5M16.2 7.8l2.5-2.5"/></svg>',
    studio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4"/><path d="M9 9.5v.01M9 12.5v.01M9 15.5v.01"/></svg>',
    store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2.5" width="14" height="19" rx="3"/><path d="M10 18h4"/></svg>',
    growth: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>',
    rnd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6.5L5.2 18a2 2 0 0 0 1.7 3h10.2a2 2 0 0 0 1.7-3L14 9.5V3"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg>',
    blocks: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="1.8"/><rect x="13" y="13" width="8" height="8" rx="1.8"/><path d="M14 6h4a2 2 0 0 1 2 2v2M10 18H6a2 2 0 0 1-2-2v-2"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9.5 12l2 2 3.5-3.5"/></svg>',
    trend: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8"/><path d="M16 7h5v5"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="14" height="14" rx="2"/><path d="M17 10l4-2.5v9L17 14"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-8 8H5l-2 2V12a8 8 0 1 1 18 0z"/></svg>',
    server: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="6" rx="1.8"/><rect x="3" y="14" width="18" height="6" rx="1.8"/><circle cx="7" cy="7" r="0.9" fill="currentColor"/><circle cx="7" cy="17" r="0.9" fill="currentColor"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16"/><rect x="6" y="12" width="3" height="8" rx="1"/><rect x="11" y="8" width="3" height="12" rx="1"/><rect x="16" y="4" width="3" height="16" rx="1"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 3 8 12 13 21 8 12 3"/><path d="M3 13l9 5 9-5M3 17.5l9 5 9-5"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/></svg>',
    laptop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/></svg>',
    network: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.8"/><circle cx="5" cy="6" r="1.8"/><circle cx="19" cy="6" r="1.8"/><circle cx="5" cy="18" r="1.8"/><circle cx="19" cy="18" r="1.8"/><path d="M6.6 7.4l3.3 2.8M17.4 7.4l-3.3 2.8M6.6 16.6l3.3-2.8M17.4 16.6l-3.3-2.8"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="5" width="14" height="14" rx="2.5"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg>'
  };

  function escapeHtml(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function getIcon(key) {
    return ICONS[key] || ICONS.spark;
  }

  // =========================================================
  // NOW PLAYING CONTROLLER
  // =========================================================
  const playerState = {
    queue: [],
    currentIndex: 0,
    isPlaying: false,
    progress: 24,
    durationSec: 6,
    timerId: null
  };

  function updateNowPlayingUI() {
    const track = playerState.queue[playerState.currentIndex];
    if (!track) return;

    const artEl = document.getElementById('np-art');
    const titleEl = document.getElementById('np-title');
    const subEl = document.getElementById('np-sub');
    const eqEl = document.getElementById('np-eq');
    const playBtn = document.getElementById('np-play');
    const heroPlayBtn = document.getElementById('hero-play-btn');
    const fillEl = document.getElementById('np-progress-fill');
    const trackBar = document.getElementById('np-progress-track');
    const elapsedEl = document.getElementById('np-elapsed');
    const queueLabelEl = document.getElementById('np-queue-label');
    const openBtn = document.getElementById('np-open-btn');

    if (artEl) {
      artEl.style.color = track.art.color || '#34d399';
      artEl.style.background = `radial-gradient(circle at 30% 25%, ${track.art.tint || 'rgba(29, 185, 84, 0.18)'}, #13161b)`;
      artEl.innerHTML = getIcon(track.art.icon);
    }
    if (titleEl) titleEl.textContent = track.title;
    if (subEl) subEl.textContent = track.sub;
    if (eqEl) eqEl.classList.toggle('is-playing', playerState.isPlaying);

    if (playBtn) {
      playBtn.innerHTML = playerState.isPlaying ? PAUSE_SVG : PLAY_SVG;
      playBtn.setAttribute('aria-label', playerState.isPlaying ? '一時停止' : '再生');
    }
    if (heroPlayBtn) {
      heroPlayBtn.innerHTML = playerState.isPlaying ? PAUSE_SVG : PLAY_SVG;
      heroPlayBtn.setAttribute(
        'aria-label',
        playerState.isPlaying ? 'ハイライトツアーを一時停止' : 'ハイライトツアーを再生'
      );
    }

    const pct = Math.max(0, Math.min(100, playerState.progress));
    if (fillEl) fillEl.style.width = `${pct}%`;
    if (trackBar) trackBar.setAttribute('aria-valuenow', String(Math.round(pct)));

    if (elapsedEl) {
      const sec = Math.floor((pct / 100) * playerState.durationSec);
      elapsedEl.textContent = `0:0${Math.min(sec, playerState.durationSec)}`;
    }

    if (queueLabelEl) {
      const cur = String(playerState.currentIndex + 1).padStart(2, '0');
      const tot = String(playerState.queue.length).padStart(2, '0');
      queueLabelEl.textContent = `${cur} / ${tot}`;
    }

    if (openBtn) {
      openBtn.setAttribute('href', track.url || '#top');
      const isExternal = (track.url || '').startsWith('http');
      if (isExternal) {
        openBtn.setAttribute('target', '_blank');
        openBtn.setAttribute('rel', 'noopener noreferrer');
        openBtn.textContent = '開く ↗';
      } else {
        openBtn.removeAttribute('target');
        openBtn.removeAttribute('rel');
        openBtn.textContent = '見る ↓';
      }
    }

    document.querySelectorAll('#pillars-tracklist .track-row').forEach((row) => {
      const idx = Number(row.getAttribute('data-queue-index'));
      const isActive = idx === playerState.currentIndex;
      row.classList.toggle('is-active', isActive);
      const eq = row.querySelector('.track-active-eq');
      if (eq) eq.classList.toggle('is-playing', isActive && playerState.isPlaying);
    });
  }

  function startPlaybackTimer() {
    stopPlaybackTimer();
    const tickMs = 120;
    const step = (tickMs / (playerState.durationSec * 1000)) * 100;
    playerState.timerId = window.setInterval(() => {
      playerState.progress += step;
      if (playerState.progress >= 100) {
        playerState.progress = 0;
        playerState.currentIndex = (playerState.currentIndex + 1) % playerState.queue.length;
      }
      updateNowPlayingUI();
    }, tickMs);
  }

  function stopPlaybackTimer() {
    if (playerState.timerId !== null) {
      window.clearInterval(playerState.timerId);
      playerState.timerId = null;
    }
  }

  function setPlaying(nextState) {
    playerState.isPlaying = nextState;
    if (playerState.isPlaying) {
      startPlaybackTimer();
    } else {
      stopPlaybackTimer();
    }
    updateNowPlayingUI();
  }

  function selectQueueTrack(index, autoPlay = true) {
    if (!playerState.queue.length) return;
    playerState.currentIndex = (index + playerState.queue.length) % playerState.queue.length;
    playerState.progress = 0;
    if (autoPlay) {
      setPlaying(true);
    } else {
      updateNowPlayingUI();
    }
  }

  function initPlayerControls() {
    const heroPlayBtn = document.getElementById('hero-play-btn');
    const playBtn = document.getElementById('np-play');
    const prevBtn = document.getElementById('np-prev');
    const nextBtn = document.getElementById('np-next');
    const progressTrack = document.getElementById('np-progress-track');

    const togglePlay = () => setPlaying(!playerState.isPlaying);
    if (heroPlayBtn) heroPlayBtn.addEventListener('click', togglePlay);
    if (playBtn) playBtn.addEventListener('click', togglePlay);

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        selectQueueTrack(playerState.currentIndex - 1, playerState.isPlaying);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        selectQueueTrack(playerState.currentIndex + 1, playerState.isPlaying);
      });
    }
    if (progressTrack) {
      progressTrack.addEventListener('click', (event) => {
        const rect = progressTrack.getBoundingClientRect();
        if (!rect.width) return;
        const pct = ((event.clientX - rect.left) / rect.width) * 100;
        playerState.progress = Math.max(0, Math.min(100, pct));
        updateNowPlayingUI();
      });
    }
  }

  // =========================================================
  // SCROLL SPY
  // =========================================================
  function initScrollSpy() {
    const navItems = Array.from(document.querySelectorAll('[data-nav-target]'));
    if (!navItems.length) return;

    const sectionIds = ['top', 'pillars', 'infra', 'ai-team', 'apps', 'now'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    function setActive(id) {
      navItems.forEach((el) => {
        el.classList.toggle('is-active', el.getAttribute('data-nav-target') === id);
      });
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible[0]?.target?.id) {
            setActive(visible[0].target.id);
          }
        },
        { rootMargin: '-18% 0px -60% 0px', threshold: [0.05, 0.25, 0.5] }
      );
      sections.forEach((sec) => {
        if (sec.id !== 'top') observer.observe(sec);
      });
    }

    window.addEventListener(
      'scroll',
      () => {
        if (window.scrollY < 160) setActive('top');
      },
      { passive: true }
    );
  }

  // =========================================================
  // INTERACTIVE 3D DOT-MATRIX GLOBE (Shopify BFCM Inspired)
  // =========================================================
  const LAND_POLYGONS = [
    // North America
    [[-168,66],[-154,70],[-130,70],[-105,68],[-82,64],[-62,53],[-55,46],[-67,44],[-76,35],[-81,25],[-90,21],[-97,26],[-105,20],[-117,32],[-124,42],[-130,54],[-148,60],[-165,61]],
    // Greenland
    [[-52,60],[-40,65],[-20,76],[-35,82],[-60,79],[-58,68]],
    // South America
    [[-81,9],[-68,12],[-50,2],[-35,-6],[-38,-22],[-52,-34],[-66,-54],[-74,-46],[-71,-18],[-81,-4]],
    // Europe
    [[-9,37],[3,43],[15,44],[26,41],[30,47],[40,56],[36,68],[24,70],[12,67],[5,60],[10,55],[2,51],[-5,48],[-9,43]],
    // UK & Ireland
    [[-10,52],[-6,58],[1,57],[2,51],[-5,50]],
    // Africa
    [[-17,15],[-6,35],[10,37],[32,31],[42,12],[51,11],[41,-10],[35,-26],[20,-35],[14,-22],[9,4],[-6,5],[-16,11]],
    // Madagascar
    [[44,-25],[50,-13],[49,-19],[45,-25]],
    // Asia mainland
    [[28,41],[42,42],[56,26],[68,24],[77,8],[88,22],[100,14],[105,10],[109,18],[121,25],[122,36],[129,35],[131,43],[142,54],[160,60],[175,66],[140,72],[105,74],[70,71],[44,67],[38,56]],
    // Japan archipelago (crisp silhouette)
    [[130,31],[134,34],[140,35],[142,38],[141,42],[145,44],[141,45],[138,39],[135,36],[130,33]],
    // Maritime SE Asia (Sumatra / Java / Borneo / Philippines)
    [[96,5],[105,-6],[116,-8],[119,4],[114,6],[109,1]],
    [[120,18],[126,10],[125,6],[121,12]],
    // Australia
    [[114,-22],[130,-12],[143,-11],[153,-26],[148,-38],[136,-35],[115,-34]],
    // New Zealand
    [[167,-46],[174,-41],[178,-36],[173,-36],[168,-43]]
  ];

  function pointInPolygon(lon, lat, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1];
      const xj = poly[j][0], yj = poly[j][1];
      const intersect = ((yi > lat) !== (yj > lat)) && (lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function isLand(lon, lat) {
    for (let i = 0; i < LAND_POLYGONS.length; i++) {
      if (pointInPolygon(lon, lat, LAND_POLYGONS[i])) return true;
    }
    return false;
  }

  function latLonToVec3(latDeg, lonDeg) {
    const lat = (latDeg * Math.PI) / 180;
    const lon = (lonDeg * Math.PI) / 180;
    const cosLat = Math.cos(lat);
    return {
      x: cosLat * Math.sin(lon),
      y: Math.sin(lat),
      z: cosLat * Math.cos(lon)
    };
  }

  function createGlobeController(canvas) {
    if (!canvas) return null;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Build Fibonacci-sphere dot-matrix landmass points
    const landDots = [];
    const totalSamples = 4200;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < totalSamples; i++) {
      const y = 1 - (i / (totalSamples - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;
      const lat = (Math.asin(y) * 180) / Math.PI;
      const lon = (Math.atan2(x, z) * 180) / Math.PI;
      if (isLand(lon, lat)) {
        const isJapan = lon >= 129 && lon <= 146 && lat >= 30 && lat <= 46;
        const isUS = lon >= -126 && lon <= -70 && lat >= 25 && lat <= 49;
        landDots.push({ x, y, z, isJapan, isUS });
      }
    }

    const hubs = [
      { id: 'tokyo', label: 'TOKYO MESH', lat: 35.68, lon: 139.69, color: '#34d399', primary: true },
      { id: 'us-west', label: 'US APP STORE', lat: 37.77, lon: -122.42, color: '#22d3ee', primary: true },
      { id: 'us-east', label: 'US EDGE', lat: 39.04, lon: -77.49, color: '#22d3ee', primary: false },
      { id: 'sg', label: 'APAC EDGE', lat: 1.35, lon: 103.82, color: '#34d399', primary: false },
      { id: 'eu', label: 'EU EDGE', lat: 51.51, lon: -0.13, color: '#60a5fa', primary: false }
    ].map((h) => ({ ...h, vec: latLonToVec3(h.lat, h.lon) }));

    // Build elevated geodesic arcs from Tokyo to global destinations
    const tokyoVec = hubs[0].vec;
    const arcs = [
      { from: tokyoVec, to: hubs[1].vec, colorA: '#34d399', colorB: '#22d3ee', speed: 0.28, offset: 0.0, alt: 0.24 },
      { from: tokyoVec, to: hubs[2].vec, colorA: '#34d399', colorB: '#22d3ee', speed: 0.22, offset: 0.35, alt: 0.32 },
      { from: tokyoVec, to: hubs[3].vec, colorA: '#1db954', colorB: '#34d399', speed: 0.34, offset: 0.6, alt: 0.16 },
      { from: tokyoVec, to: hubs[4].vec, colorA: '#34d399', colorB: '#60a5fa', speed: 0.19, offset: 0.18, alt: 0.3 }
    ].map((arc) => {
      const steps = 44;
      const pts = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const ix = arc.from.x * (1 - t) + arc.to.x * t;
        const iy = arc.from.y * (1 - t) + arc.to.y * t;
        const iz = arc.from.z * (1 - t) + arc.to.z * t;
        const len = Math.hypot(ix, iy, iz) || 1;
        const lift = 1 + Math.sin(Math.PI * t) * arc.alt;
        pts.push({ x: (ix / len) * lift, y: (iy / len) * lift, z: (iz / len) * lift });
      }
      return { ...arc, pts };
    });

    // State: start centered over Japan / Western Pacific so Tokyo + US arc are immediately visible
    const state = {
      rotY: (-152 * Math.PI) / 180,
      rotX: (22 * Math.PI) / 180,
      velY: 0,
      velX: 0,
      targetRotY: null,
      targetRotX: null,
      dragging: false,
      lastX: 0,
      lastY: 0,
      width: 480,
      height: 400,
      dpr: 1,
      time: 0
    };

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      state.width = Math.max(260, Math.floor(rect.width));
      state.height = Math.max(260, Math.floor(rect.height));
      state.dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = state.width * state.dpr;
      canvas.height = state.height * state.dpr;
      canvas.style.width = `${state.width}px`;
      canvas.style.height = `${state.height}px`;
      draw();
    }

    function project(v, cx, cy, r, sinY, cosY, sinX, cosX) {
      // Rotate around Y (longitude)
      const x1 = v.x * cosY + v.z * sinY;
      const z1 = -v.x * sinY + v.z * cosY;
      // Rotate around X (latitude tilt)
      const y2 = v.y * cosX - z1 * sinX;
      const z2 = v.y * sinX + z1 * cosX;
      return {
        sx: cx + x1 * r,
        sy: cy - y2 * r,
        z: z2
      };
    }

    function draw() {
      const { width, height, dpr } = state;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.49;
      const r = Math.min(width * 0.435, height * 0.415);

      const sinY = Math.sin(state.rotY);
      const cosY = Math.cos(state.rotY);
      const sinX = Math.sin(state.rotX);
      const cosX = Math.cos(state.rotX);

      // 1. Atmospheric outer aura
      const aura = ctx.createRadialGradient(cx, cy, r * 0.72, cx, cy, r * 1.38);
      aura.addColorStop(0, 'rgba(29, 185, 84, 0.14)');
      aura.addColorStop(0.55, 'rgba(34, 211, 238, 0.06)');
      aura.addColorStop(1, 'rgba(5, 6, 7, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.38, 0, Math.PI * 2);
      ctx.fill();

      // 2. Dark obsidian globe body with subtle lighting
      const sphereGrad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.12, cx, cy, r);
      sphereGrad.addColorStop(0, '#141d24');
      sphereGrad.addColorStop(0.55, '#0b0f14');
      sphereGrad.addColorStop(1, '#06080b');
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      // 3. Subtle latitude / longitude wireframe rings
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.lineWidth = 0.8;

      // Latitude parallels
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 6) {
          const p = project(latLonToVec3(lat, lon), cx, cy, r, sinY, cosY, sinX, cosX);
          if (p.z > -0.05) {
            if (!started) {
              ctx.moveTo(p.sx, p.sy);
              started = true;
            } else {
              ctx.lineTo(p.sx, p.sy);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Longitude meridians
      for (let lon = -180; lon < 180; lon += 30) {
        ctx.beginPath();
        let started = false;
        for (let lat = -84; lat <= 84; lat += 6) {
          const p = project(latLonToVec3(lat, lon), cx, cy, r, sinY, cosY, sinX, cosX);
          if (p.z > -0.05) {
            if (!started) {
              ctx.moveTo(p.sx, p.sy);
              started = true;
            } else {
              ctx.lineTo(p.sx, p.sy);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // 4. Dot-matrix continents
      for (let i = 0; i < landDots.length; i++) {
        const d = landDots[i];
        const p = project(d, cx, cy, r, sinY, cosY, sinX, cosX);
        if (p.z < -0.15) {
          // Very faint back hemisphere
          ctx.fillStyle = 'rgba(148, 163, 184, 0.055)';
          ctx.fillRect(p.sx - 0.6, p.sy - 0.6, 1.2, 1.2);
          continue;
        }
        const depth = Math.max(0, Math.min(1, (p.z + 0.15) / 1.15));
        const dotSize = 1.15 + depth * 1.15;
        if (d.isJapan) {
          ctx.fillStyle = `rgba(52, 211, 153, ${0.42 + depth * 0.58})`;
        } else if (d.isUS) {
          ctx.fillStyle = `rgba(34, 211, 238, ${0.32 + depth * 0.56})`;
        } else {
          ctx.fillStyle = `rgba(212, 224, 236, ${0.18 + depth * 0.58})`;
        }
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, dotSize, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      // 5. Crisp Fresnel rim light
      const rimGrad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
      rimGrad.addColorStop(0, 'rgba(34, 211, 238, 0.34)');
      rimGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.1)');
      rimGrad.addColorStop(1, 'rgba(52, 211, 153, 0.36)');
      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      // 6. Geodesic glowing arcs + animated light packets
      arcs.forEach((arc) => {
        const projected = arc.pts.map((pt) => project(pt, cx, cy, r, sinY, cosY, sinX, cosX));

        ctx.save();
        ctx.lineCap = 'round';
        for (let i = 0; i < projected.length - 1; i++) {
          const a = projected[i];
          const b = projected[i + 1];
          const avgZ = (a.z + b.z) * 0.5;
          if (avgZ < -0.18) continue;
          const alpha = Math.max(0.08, Math.min(0.85, (avgZ + 0.18) * 0.75));
          ctx.strokeStyle = i < projected.length * 0.5
            ? `rgba(52, 211, 153, ${alpha})`
            : `rgba(34, 211, 238, ${alpha})`;
          ctx.lineWidth = 1.45;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }

        // Animated light pulse traveling along the arc
        const prog = (state.time * arc.speed + arc.offset) % 1;
        const idx = Math.floor(prog * (projected.length - 1));
        const pulsePt = projected[idx];
        if (pulsePt && pulsePt.z > -0.05) {
          const glow = ctx.createRadialGradient(pulsePt.sx, pulsePt.sy, 0, pulsePt.sx, pulsePt.sy, 9);
          glow.addColorStop(0, '#ffffff');
          glow.addColorStop(0.35, arc.colorB);
          glow.addColorStop(1, 'rgba(34, 211, 238, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(pulsePt.sx, pulsePt.sy, 9, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      // 7. Pulsing city beacons + crisp monospace labels
      const pulsePhase = (Math.sin(state.time * 2.6) + 1) * 0.5;
      hubs.forEach((hub) => {
        const p = project(hub.vec, cx, cy, r, sinY, cosY, sinX, cosX);
        if (p.z < 0.04) return;

        const baseRadius = hub.primary ? 4 : 2.8;
        const ringRadius = baseRadius + 4 + pulsePhase * (hub.primary ? 9 : 5);

        // Expanding pulse ring
        ctx.strokeStyle = hub.color;
        ctx.globalAlpha = (1 - pulsePhase) * 0.65 * Math.min(1, p.z * 1.6);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, ringRadius, 0, Math.PI * 2);
        ctx.stroke();

        // Luminous core dot
        ctx.globalAlpha = Math.min(1, p.z * 1.8);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, baseRadius * 0.65, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = hub.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, baseRadius, 0, Math.PI * 2);
        ctx.stroke();

        // Crisp pill label for primary hubs (and secondary when near center), clamped inside canvas
        if (hub.primary || p.z > 0.55) {
          ctx.font = '600 10px "JetBrains Mono", monospace';
          const textW = ctx.measureText(hub.label).width;
          const preferLeft = p.sx + 10 + textW + 10 > width;
          let lx = preferLeft ? p.sx - textW - 14 : p.sx + 10;
          lx = Math.max(10, Math.min(width - textW - 12, lx));
          const ly = Math.max(18, Math.min(height - 12, p.sy - 6));
          ctx.fillStyle = 'rgba(5, 6, 7, 0.84)';
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          if (ctx.roundRect) {
            ctx.roundRect(lx - 5, ly - 10, textW + 10, 16, 4);
          } else {
            ctx.rect(lx - 5, ly - 10, textW + 10, 16);
          }
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = hub.color;
          ctx.fillText(hub.label, lx, ly + 1.5);
        }
        ctx.globalAlpha = 1;
      });
    }

    // Pointer interaction (drag + inertia)
    canvas.addEventListener('pointerdown', (e) => {
      state.dragging = true;
      state.targetRotY = null;
      state.targetRotX = null;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.velY = 0;
      state.velX = 0;
      canvas.classList.add('is-dragging');
      canvas.setPointerCapture?.(e.pointerId);
    });

    window.addEventListener('pointermove', (e) => {
      if (!state.dragging) return;
      const dx = e.clientX - state.lastX;
      const dy = e.clientY - state.lastY;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.rotY += dx * 0.0065;
      state.rotX = Math.max(-0.95, Math.min(0.95, state.rotX + dy * 0.0055));
      state.velY = dx * 0.0022;
      state.velX = dy * 0.0018;
      if (prefersReducedMotion) draw();
    });

    const endDrag = () => {
      if (!state.dragging) return;
      state.dragging = false;
      canvas.classList.remove('is-dragging');
    };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    function focusLatLon(lat, lon) {
      const nextRotY = (-lon * Math.PI) / 180;
      const nextRotX = Math.max(-0.85, Math.min(0.85, (lat * Math.PI) / 180 * 0.68));
      // Shortest angular path for rotY
      let delta = (nextRotY - state.rotY) % (Math.PI * 2);
      if (delta > Math.PI) delta -= Math.PI * 2;
      if (delta < -Math.PI) delta += Math.PI * 2;
      state.targetRotY = state.rotY + delta;
      state.targetRotX = nextRotX;
      state.velY = 0;
      state.velX = 0;
      if (prefersReducedMotion) {
        state.rotY = state.targetRotY;
        state.rotX = state.targetRotX;
        state.targetRotY = null;
        state.targetRotX = null;
        draw();
      }
    }

    let lastTs = performance.now();
    function tick(now) {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      state.time += dt;

      if (!state.dragging) {
        if (state.targetRotY !== null && state.targetRotX !== null) {
          const ease = 1 - Math.pow(0.001, dt);
          state.rotY += (state.targetRotY - state.rotY) * ease;
          state.rotX += (state.targetRotX - state.rotX) * ease;
          if (Math.abs(state.targetRotY - state.rotY) < 0.004 && Math.abs(state.targetRotX - state.rotX) < 0.004) {
            state.targetRotY = null;
            state.targetRotX = null;
          }
        } else {
          state.rotY += state.velY + 0.14 * dt;
          state.rotX = Math.max(-0.9, Math.min(0.9, state.rotX + state.velX));
          state.velY *= 0.94;
          state.velX *= 0.94;
        }
      }

      draw();
      window.requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener('resize', resize);

    if (!prefersReducedMotion) {
      window.requestAnimationFrame(tick);
    }

    return { focusLatLon, resize, draw };
  }

  // =========================================================
  // TAILSCALE TOPOLOGY & HARDWARE SPEC INSPECTOR
  // =========================================================
  function renderInfrastructure(data) {
    const infra = data.infrastructure;
    const globeCanvas = document.getElementById('infra-globe');
    const topoEl = document.getElementById('infra-topology');
    const inspectorEl = document.getElementById('infra-inspector');
    const focusLabelEl = document.getElementById('globe-focus-label');

    const globeCtrl = createGlobeController(globeCanvas);
    if (!infra || !topoEl || !inspectorEl || !Array.isArray(infra.nodes)) return;

    const nodesById = new Map(infra.nodes.map((n) => [n.id, n]));
    let selectedId = infra.defaultNodeId || infra.nodes[0].id;

    // Order nodes visually: [MacBook Pro, Mac mini], [Tailscale Mesh (center span)], [Cloud Edge, Mac Studio]
    const orderedIds = ['macbook-pro', 'mac-mini', 'tailscale-mesh', 'cloud-edge', 'mac-studio'];
    const orderedNodes = orderedIds.map((id) => nodesById.get(id)).filter(Boolean);

    function statusDotClass(tone) {
      if (tone === 'planned') return 'live-dot is-planned';
      if (tone === 'active24' || tone === 'mesh' || tone === 'edge') return 'live-dot is-cyan';
      return 'live-dot';
    }

    function drawTopologyNodes() {
      const buttonsHtml = orderedNodes
        .map((node) => {
          const isCenter = node.id === 'tailscale-mesh';
          const isSelected = node.id === selectedId;
          const classes = [
            'topo-node',
            isCenter ? 'is-center' : '',
            node.planned ? 'is-planned' : '',
            isSelected ? 'is-selected' : ''
          ]
            .filter(Boolean)
            .join(' ');

          const shortMeta =
            node.id === 'macbook-pro'
              ? 'M4 Pro · 12c · 24GB'
              : node.id === 'mac-mini'
                ? 'M4 · 10c · 16GB · 24H'
                : node.id === 'tailscale-mesh'
                  ? 'WireGuard P2P 暗号化メッシュ'
                  : node.id === 'cloud-edge'
                    ? 'JP 17 / US 8 · Edge'
                    : '増築検討中 · Planned';

          return `
            <button type="button" class="${classes}" data-node-id="${escapeHtml(node.id)}" aria-pressed="${isSelected}">
              <span class="topo-node-icon" aria-hidden="true">${getIcon(node.icon)}</span>
              <span class="topo-node-body">
                <span class="topo-node-top">
                  <span class="topo-node-name">${escapeHtml(node.shortName || node.name)}</span>
                  <span class="${statusDotClass(node.statusTone)}" aria-hidden="true"></span>
                </span>
                <span class="topo-node-meta">${escapeHtml(shortMeta)}</span>
              </span>
            </button>`;
        })
        .join('');

      topoEl.innerHTML = `<svg id="topology-lines" class="topology-lines-svg" aria-hidden="true"></svg>${buttonsHtml}`;
      drawTopologyLines();
    }

    function drawTopologyLines() {
      const svg = document.getElementById('topology-lines');
      if (!svg) return;
      const containerRect = topoEl.getBoundingClientRect();
      if (!containerRect.width || !containerRect.height) return;

      const centerBtn = topoEl.querySelector('[data-node-id="tailscale-mesh"]');
      if (!centerBtn) return;

      const cRect = centerBtn.getBoundingClientRect();
      const cx = cRect.left - containerRect.left + cRect.width / 2;
      const cy = cRect.top - containerRect.top + cRect.height / 2;

      const spokes = ['macbook-pro', 'mac-mini', 'cloud-edge', 'mac-studio'];
      const paths = [];

      spokes.forEach((spokeId) => {
        const btn = topoEl.querySelector(`[data-node-id="${spokeId}"]`);
        if (!btn) return;
        const r = btn.getBoundingClientRect();
        const x = r.left - containerRect.left + r.width / 2;
        const y = r.top - containerRect.top + r.height / 2;
        const midY = (y + cy) / 2;
        const d = `M ${x.toFixed(1)} ${y.toFixed(1)} C ${x.toFixed(1)} ${midY.toFixed(1)}, ${cx.toFixed(1)} ${midY.toFixed(1)}, ${cx.toFixed(1)} ${cy.toFixed(1)}`;
        const isPlanned = spokeId === 'mac-studio';
        const isHighlighted = selectedId === 'tailscale-mesh' || selectedId === spokeId;
        paths.push(
          `<path class="topo-line${isPlanned ? ' is-planned' : ''}${isHighlighted ? ' is-highlighted' : ''}" d="${d}"/>`
        );
        if (!isPlanned) {
          paths.push(
            `<path class="topo-line-pulse${isHighlighted ? ' is-highlighted' : ''}" d="${d}"/>`
          );
        }
      });

      svg.setAttribute('viewBox', `0 0 ${containerRect.width} ${containerRect.height}`);
      svg.innerHTML = `
        <defs>
          <linearGradient id="meshLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#34d399"/>
            <stop offset="100%" stop-color="#22d3ee"/>
          </linearGradient>
        </defs>
        ${paths.join('')}
      `;
    }

    function renderInspector(node) {
      if (!node) return;
      const pillToneClass =
        node.statusTone === 'planned'
          ? ' is-planned'
          : node.statusTone === 'mesh'
            ? ' is-mesh'
            : node.statusTone === 'edge'
              ? ' is-edge'
              : '';

      inspectorEl.innerHTML = `
        <div class="inspector-head">
          <div>
            <span class="inspector-kicker">HARDWARE SPEC INSPECTOR · ${escapeHtml(node.location)}</span>
            <h3 class="inspector-title">${escapeHtml(node.name)}</h3>
            <p class="inspector-subtitle">${escapeHtml(node.roleBadge)}</p>
          </div>
          <span class="inspector-status-pill${pillToneClass}">
            <span class="${statusDotClass(node.statusTone)}" aria-hidden="true"></span>
            <span>${escapeHtml(node.status)}</span>
          </span>
        </div>

        <div class="spec-grid">
          <div class="spec-cell">
            <span class="spec-label">MODEL</span>
            <span class="spec-value">${escapeHtml(node.specs.model)}</span>
          </div>
          <div class="spec-cell">
            <span class="spec-label">CHIP / ENGINE</span>
            <span class="spec-value">${escapeHtml(node.specs.chip)}</span>
          </div>
          <div class="spec-cell">
            <span class="spec-label">CORES / CAPACITY</span>
            <span class="spec-value">${escapeHtml(node.specs.cores)}</span>
          </div>
          <div class="spec-cell">
            <span class="spec-label">MEMORY / SCOPE</span>
            <span class="spec-value">${escapeHtml(node.specs.memory)}</span>
          </div>
          <div class="spec-cell">
            <span class="spec-label">NETWORK</span>
            <span class="spec-value">${escapeHtml(node.specs.network)}</span>
          </div>
          <div class="spec-cell">
            <span class="spec-label">OS / RUNTIME</span>
            <span class="spec-value">${escapeHtml(node.specs.os)}</span>
          </div>
        </div>

        <p class="inspector-summary">${escapeHtml(node.summary)}</p>

        <div class="inspector-roles-wrap">
          <span class="inspector-roles-title">ACTIVE ROLES</span>
          <ul class="inspector-roles-list">
            ${(node.workloads || []).map((w) => `<li>${escapeHtml(w)}</li>`).join('')}
          </ul>
        </div>
      `;

      if (focusLabelEl && node.focus?.label) {
        focusLabelEl.textContent = node.focus.label;
      }
    }

    function selectNode(id, animateGlobe = true) {
      const node = nodesById.get(id);
      if (!node) return;
      selectedId = id;
      drawTopologyNodes();
      renderInspector(node);
      if (animateGlobe && globeCtrl && node.focus) {
        globeCtrl.focusLatLon(node.focus.lat, node.focus.lon);
      }
    }

    topoEl.addEventListener('click', (event) => {
      const btn = event.target.closest('button[data-node-id]');
      if (!btn) return;
      const id = btn.getAttribute('data-node-id');
      if (id) selectNode(id, true);
    });

    window.addEventListener('resize', drawTopologyLines);

    selectNode(selectedId, false);
    window.requestAnimationFrame(drawTopologyLines);
  }

  // =========================================================
  // RENDER HERO, SIDEBAR, PILLARS, AI TEAM, APPS, NOW
  // =========================================================
  function renderHeroAndSidebar(data) {
    const verifiedEl = document.getElementById('verified-label');
    if (verifiedEl && data.meta?.verifiedLabel) verifiedEl.textContent = data.meta.verifiedLabel;

    const titleEl = document.getElementById('hero-display-title');
    if (titleEl && data.hero?.displayName) titleEl.textContent = data.hero.displayName;

    const latinEl = document.getElementById('hero-latin-tag');
    if (latinEl && data.hero?.latinName) latinEl.textContent = data.hero.latinName;

    const sublineEl = document.getElementById('hero-subline');
    if (sublineEl && data.hero?.subline) sublineEl.textContent = data.hero.subline;

    const bioEl = document.getElementById('hero-bio');
    if (bioEl && data.hero?.bio) bioEl.textContent = data.hero.bio;

    const updatedEl = document.getElementById('updated-at');
    if (updatedEl && data.meta?.updatedAt) {
      updatedEl.innerHTML = `<span class="live-dot" aria-hidden="true"></span><span>${escapeHtml(data.meta.updatedAt)} 現在</span>`;
    }

    const pillsEl = document.getElementById('hero-action-pills');
    const libEl = document.getElementById('sidebar-library');
    if (Array.isArray(data.hero?.primaryLinks)) {
      if (pillsEl) {
        pillsEl.innerHTML = data.hero.primaryLinks
          .map(
            (link) => `
            <a class="action-pill${link.accent ? ' is-featured' : ''}" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(link.label)} <span aria-hidden="true">↗</span>
            </a>`
          )
          .join('');
      }
      if (libEl) {
        libEl.innerHTML = data.hero.primaryLinks
          .map(
            (link) => `
            <a class="library-item" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
              <span class="library-art" style="color: ${escapeHtml(link.art.color)}; background: radial-gradient(circle at 30% 25%, ${escapeHtml(link.art.tint)}, #13161b);">${getIcon(link.art.icon)}</span>
              <span class="library-meta">
                <span class="library-name">${escapeHtml(link.label)}</span>
                <span class="library-sub">${escapeHtml(link.sub)}</span>
              </span>
              <span class="library-arrow" aria-hidden="true">↗</span>
            </a>`
          )
          .join('');
      }
    }
  }

  function renderPillarsTracklist(data) {
    const container = document.getElementById('pillars-tracklist');
    if (!container || !Array.isArray(data.pillars)) return;

    playerState.queue = data.pillars.map((pillar) => ({
      title: pillar.nowPlayingTitle || pillar.title,
      sub: pillar.nowPlayingSub || pillar.description,
      url: pillar.link?.url || '#pillars',
      art: pillar.art || { color: '#34d399', tint: 'rgba(29, 185, 84, 0.16)', icon: 'apps' }
    }));

    container.innerHTML = data.pillars
      .map((pillar, idx) => {
        const isExternal = pillar.link?.url?.startsWith('http');
        const linkAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
        const linkGlyph = isExternal ? '↗' : '↓';
        const linkHtml = pillar.link
          ? `<a class="track-ext-link" href="${escapeHtml(pillar.link.url)}"${linkAttrs} aria-label="${escapeHtml(pillar.link.label)} を開く">${linkGlyph}</a>`
          : '<span></span>';

        return `
          <div class="track-row${idx === 0 ? ' is-active' : ''}" role="listitem" tabindex="0" data-queue-index="${idx}">
            <div class="track-index-cell">
              <span class="track-num">${escapeHtml(pillar.number)}</span>
              <span class="track-hover-play" aria-hidden="true">${PLAY_SVG}</span>
              <span class="track-active-eq eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>
            </div>
            <div class="track-art" style="color: ${escapeHtml(pillar.art.color)}; background: radial-gradient(circle at 30% 25%, ${escapeHtml(pillar.art.tint)}, #13161b);" aria-hidden="true">
              ${getIcon(pillar.art.icon)}
            </div>
            <div class="track-main">
              <div class="track-title-line">
                <h3 class="track-title">${escapeHtml(pillar.title)}</h3>
                <span class="track-cat-pill">${escapeHtml(pillar.category)}</span>
              </div>
              <p class="track-desc">${escapeHtml(pillar.description)}</p>
            </div>
            <span class="track-metric">${escapeHtml(pillar.metric)}</span>
            ${linkHtml}
          </div>`;
      })
      .join('');

    container.addEventListener('click', (event) => {
      if (event.target.closest('a.track-ext-link')) return;
      const row = event.target.closest('.track-row');
      if (!row) return;
      const idx = Number(row.getAttribute('data-queue-index'));
      if (idx === playerState.currentIndex && playerState.isPlaying) {
        setPlaying(false);
      } else {
        selectQueueTrack(idx, true);
      }
    });

    container.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const row = event.target.closest('.track-row');
      if (!row || event.target.closest('a')) return;
      event.preventDefault();
      const idx = Number(row.getAttribute('data-queue-index'));
      selectQueueTrack(idx, true);
    });

    updateNowPlayingUI();
  }

  function renderAiTeam(data) {
    const org = data.aiOrganization;
    if (!org) return;

    const ownerNameEl = document.getElementById('owner-name');
    const ownerFocusEl = document.getElementById('owner-focus');
    const ownerCadenceEl = document.getElementById('owner-cadence');
    if (ownerNameEl) ownerNameEl.textContent = org.owner.name;
    if (ownerFocusEl) ownerFocusEl.textContent = org.owner.focus;
    if (ownerCadenceEl) {
      ownerCadenceEl.innerHTML = `<span class="live-dot" aria-hidden="true"></span><span>${escapeHtml(org.owner.cadence)}</span>`;
    }

    const workflowEl = document.getElementById('workflow-strip');
    if (workflowEl && Array.isArray(org.workflow)) {
      workflowEl.innerHTML = org.workflow
        .map(
          (w) => `
          <div class="flow-step">
            <span class="flow-step-num">STEP ${escapeHtml(w.step)}</span>
            <h4 class="flow-step-title">${escapeHtml(w.title)}</h4>
            <p class="flow-step-detail">${escapeHtml(w.detail)}</p>
          </div>`
        )
        .join('');
    }

    const filterBar = document.getElementById('unit-filters');
    const agentsGrid = document.getElementById('agents-grid');
    if (!filterBar || !agentsGrid || !Array.isArray(org.units)) return;

    const flatAgents = org.units.flatMap((unit) =>
      unit.agents.map((agent) => ({
        ...agent,
        unitId: unit.id,
        unitName: unit.shortName || unit.name,
        accent: unit.accent,
        tint: unit.tint
      }))
    );

    let activeUnit = 'all';

    function drawFilters() {
      const filters = [
        { id: 'all', label: 'すべて', count: flatAgents.length },
        ...org.units.map((u) => ({ id: u.id, label: u.shortName || u.name, count: u.agents.length }))
      ];

      filterBar.innerHTML = filters
        .map(
          (f) => `
          <button type="button" class="filter-pill${activeUnit === f.id ? ' is-active' : ''}" data-unit="${escapeHtml(f.id)}" aria-pressed="${activeUnit === f.id}">
            <span>${escapeHtml(f.label)}</span>
            <span class="filter-count">${f.count}</span>
          </button>`
        )
        .join('');
    }

    function drawAgents() {
      const visible =
        activeUnit === 'all'
          ? flatAgents
          : flatAgents.filter((agent) => agent.unitId === activeUnit);

      agentsGrid.innerHTML = visible
        .map(
          (agent) => `
          <article class="agent-card" tabindex="0" data-agent-name="${escapeHtml(agent.name)}" data-agent-role="${escapeHtml(agent.role)}" data-agent-color="${escapeHtml(agent.accent)}" data-agent-tint="${escapeHtml(agent.tint)}" data-agent-icon="${escapeHtml(agent.icon)}">
            <div class="agent-card-top">
              <div class="agent-avatar" style="color: ${escapeHtml(agent.accent)}; background: radial-gradient(circle at 30% 25%, ${escapeHtml(agent.tint)}, #0c0e11);" aria-hidden="true">
                ${getIcon(agent.icon)}
              </div>
              <span class="agent-status${agent.mode === '24H' ? ' is-24h' : ''}">
                <span class="live-dot" aria-hidden="true"></span>
                <span>${escapeHtml(agent.mode)}</span>
              </span>
            </div>
            <div>
              <h3 class="agent-name">${escapeHtml(agent.name)}</h3>
              <p class="agent-unit-label">${escapeHtml(agent.unitName)} · ${escapeHtml(agent.location)}</p>
            </div>
            <p class="agent-role">${escapeHtml(agent.role)}</p>
          </article>`
        )
        .join('');
    }

    filterBar.addEventListener('click', (event) => {
      const btn = event.target.closest('button[data-unit]');
      if (!btn) return;
      activeUnit = btn.getAttribute('data-unit') || 'all';
      drawFilters();
      drawAgents();
    });

    agentsGrid.addEventListener('click', (event) => {
      const card = event.target.closest('.agent-card');
      if (!card) return;
      const name = card.getAttribute('data-agent-name');
      const role = card.getAttribute('data-agent-role');
      const color = card.getAttribute('data-agent-color');
      const tint = card.getAttribute('data-agent-tint');
      const icon = card.getAttribute('data-agent-icon');

      const artEl = document.getElementById('np-art');
      const titleEl = document.getElementById('np-title');
      const subEl = document.getElementById('np-sub');
      const openBtn = document.getElementById('np-open-btn');
      if (artEl && color) {
        artEl.style.color = color;
        artEl.style.background = `radial-gradient(circle at 30% 25%, ${tint || 'rgba(52,211,153,0.16)'}, #13161b)`;
        artEl.innerHTML = getIcon(icon);
      }
      if (titleEl && name) titleEl.textContent = `AI Agent: ${name}`;
      if (subEl && role) subEl.textContent = role;
      if (openBtn) {
        openBtn.setAttribute('href', '#ai-team');
        openBtn.removeAttribute('target');
        openBtn.removeAttribute('rel');
        openBtn.textContent = 'AI体制 ↓';
      }
    });

    drawFilters();
    drawAgents();
  }

  function renderAppsShelf(data) {
    const apps = data.apps;
    const filterBar = document.getElementById('app-filters');
    const appsGrid = document.getElementById('apps-grid');
    const countNote = document.getElementById('apps-count-note');
    if (!apps || !filterBar || !appsGrid) return;

    let activeCategory = 'all';

    function filterItems(catId) {
      if (catId === 'all') return apps.items;
      if (catId === 'us') return apps.items.filter((a) => a.us);
      if (catId === 'life-health') return apps.items.filter((a) => a.group === 'health' || a.group === 'life');
      if (catId === 'work-creative') return apps.items.filter((a) => a.group === 'work' || a.group === 'creative');
      return apps.items.filter((a) => a.group === catId);
    }

    function drawFilters() {
      filterBar.innerHTML = apps.categories
        .map((cat) => {
          const count = filterItems(cat.id).length;
          return `
            <button type="button" class="filter-pill${activeCategory === cat.id ? ' is-active' : ''}" data-cat="${escapeHtml(cat.id)}" aria-pressed="${activeCategory === cat.id}">
              <span>${escapeHtml(cat.label)}</span>
              <span class="filter-count">${count}</span>
            </button>`;
        })
        .join('');
    }

    function drawApps() {
      const visible = filterItems(activeCategory);
      appsGrid.innerHTML = visible
        .map((app) => {
          const glow = app.glow || 'rgba(52, 211, 153, 0.2)';
          return `
            <a class="album-card" href="https://apps.apple.com/jp/app/${escapeHtml(app.id)}" target="_blank" rel="noopener noreferrer">
              <div class="album-cover">
                <div class="album-cover-glow" style="background: radial-gradient(circle at 50% 54%, ${escapeHtml(glow)} 0%, transparent 72%);" aria-hidden="true"></div>
                <div class="album-cover-top">
                  <span class="album-index">#${escapeHtml(app.index)}</span>
                  ${app.us ? '<span class="album-us-pill">US</span>' : ''}
                </div>
                <div class="album-icon-stage">
                  <img class="app-icon-img" src="${escapeHtml(app.icon)}" alt="${escapeHtml(app.name)} アプリアイコン" width="128" height="128" decoding="async">
                </div>
                <span class="cover-action-btn" aria-hidden="true">↗</span>
              </div>
              <div class="album-info">
                <h3 class="album-title">${escapeHtml(app.name)}</h3>
                <div class="album-meta-row">
                  <span class="album-tag">${escapeHtml(app.tag)}</span>
                  ${app.us ? '<span class="album-us-inline">US展開</span>' : ''}
                </div>
              </div>
            </a>`;
        })
        .join('');

      if (countNote) {
        const usCount = apps.items.filter((a) => a.us).length;
        countNote.textContent = `表示中: ${visible.length} / 全 ${apps.items.length} アプリ（USストア展開 ${usCount}本）`;
      }
    }

    filterBar.addEventListener('click', (event) => {
      const btn = event.target.closest('button[data-cat]');
      if (!btn) return;
      activeCategory = btn.getAttribute('data-cat') || 'all';
      drawFilters();
      drawApps();
    });

    drawFilters();
    drawApps();
  }

  function renderAboutAndPick(data) {
    const ecoGrid = document.getElementById('ecosystem-grid');
    if (ecoGrid && Array.isArray(data.ecosystem)) {
      ecoGrid.innerHTML = data.ecosystem
        .map((site) => {
          const isExternal = site.url.startsWith('http');
          const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
          return `
            <a class="eco-mini${site.current ? ' is-current' : ''}" href="${escapeHtml(site.url)}"${attrs}>
              <span class="eco-mini-domain">${escapeHtml(site.domain)}${isExternal ? ' ↗' : ''}</span>
              <span class="eco-mini-role">${escapeHtml(site.role)}</span>
            </a>`;
        })
        .join('');
    }

    const periodEl = document.getElementById('now-period');
    if (periodEl && data.now?.period) {
      periodEl.innerHTML = `<span class="pick-mini-avatar" aria-hidden="true">じ</span><span>ARTIST PICK · ${escapeHtml(data.now.period)}</span>`;
    }

    const nowList = document.getElementById('now-list');
    if (nowList && Array.isArray(data.now?.items)) {
      nowList.innerHTML = data.now.items
        .map(
          (item) => `
          <li class="now-item">
            <span class="now-tag">${escapeHtml(item.tag)}</span>
            <h3 class="now-item-title">${escapeHtml(item.title)}</h3>
            <p class="now-item-detail">${escapeHtml(item.detail)}</p>
          </li>`
        )
        .join('');
    }

    const linksStack = document.getElementById('links-stack');
    if (linksStack && Array.isArray(data.links)) {
      linksStack.innerHTML = data.links
        .map(
          (item) => `
          <a class="pick-link-row" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
            <span>
              <span class="pick-link-title">${escapeHtml(item.label)}</span>
              <span class="pick-link-sub">${escapeHtml(item.sub)}</span>
            </span>
            <span class="pick-link-arrow" aria-hidden="true">↗</span>
          </a>`
        )
        .join('');
    }
  }

  async function init() {
    initPlayerControls();
    initScrollSpy();

    try {
      const res = await fetch('./data.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      renderHeroAndSidebar(data);
      renderPillarsTracklist(data);
      renderInfrastructure(data);
      renderAiTeam(data);
      renderAppsShelf(data);
      renderAboutAndPick(data);
    } catch (err) {
      console.warn('data.json load failed; using static fallback markup.', err);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
