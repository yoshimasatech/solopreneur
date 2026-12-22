(() => {
  'use strict';

  const PLAY_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.6-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/></svg>';
  const PAUSE_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';

  const ICONS = {
    apps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    ai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>',
    studio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4"/><path d="M9 9v.01M9 12v.01M9 15v.01"/></svg>',
    growth: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>',
    rnd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6.5L5.2 18a2 2 0 0 0 1.7 3h10.2a2 2 0 0 0 1.7-3L14 9.5V3"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    trend: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8"/><path d="M16 7h5v5"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="14" height="14" rx="2"/><path d="M17 10l4-2.5v9L17 14"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-8 8H5l-2 2V12a8 8 0 1 1 18 0z"/></svg>',
    server: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><circle cx="7" cy="7" r="1" fill="currentColor"/><circle cx="7" cy="17" r="1" fill="currentColor"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 3 8 12 13 21 8 12 3"/><path d="M3 13l9 5 9-5M3 17.5l9 5 9-5"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/></svg>',
    timer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 1.5M9.5 3h5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9.5 12l2 2 3.5-3.5"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>',
    shiba: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9l2-5 3.5 3h3L17 4l2 5v4a7 7 0 0 1-14 0z"/><circle cx="9.5" cy="12.5" r="0.8" fill="currentColor"/><circle cx="14.5" cy="12.5" r="0.8" fill="currentColor"/><path d="M11 15.2h2"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>',
    film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-2.5h6L17 8h3a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 20H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 8z"/><circle cx="12" cy="13.5" r="3.2"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s6.5-5.6 6.5-11A6.5 6.5 0 1 0 5.5 10c0 5.4 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.2"/></svg>',
    sword: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7.5-4.8-9-9.5A5.2 5.2 0 0 1 12 6.8a5.2 5.2 0 0 1 9 3.7C19.5 15.2 12 20 12 20z"/></svg>',
    crown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18h18l-1.5-10-4.5 4-3-6-3 6-4.5-4z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
    note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h6M9 16h4"/></svg>'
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

  function buildCoverPatternSvg(indexStr, accent) {
    const num = parseInt(indexStr, 10) || 1;
    const variant = num % 4;
    if (variant === 1) {
      return `<svg class="album-cover-pattern" viewBox="0 0 200 200" preserveAspectRatio="none" aria-hidden="true"><circle cx="170" cy="30" r="88" fill="${accent}"/><circle cx="20" cy="180" r="70" fill="#000000"/></svg>`;
    }
    if (variant === 2) {
      return `<svg class="album-cover-pattern" viewBox="0 0 200 200" preserveAspectRatio="none" aria-hidden="true"><path d="M-20 160 L160 -20 L220 -20 L-20 220 Z" fill="${accent}"/><circle cx="175" cy="175" r="56" fill="#000000"/></svg>`;
    }
    if (variant === 3) {
      return `<svg class="album-cover-pattern" viewBox="0 0 200 200" preserveAspectRatio="none" aria-hidden="true"><rect x="112" y="-12" width="110" height="110" rx="28" fill="${accent}"/><circle cx="34" cy="166" r="64" fill="#000000"/></svg>`;
    }
    return `<svg class="album-cover-pattern" viewBox="0 0 200 200" preserveAspectRatio="none" aria-hidden="true"><circle cx="30" cy="30" r="78" fill="${accent}"/><path d="M80 210 L210 80 L210 210 Z" fill="#000000"/></svg>`;
  }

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
      artEl.style.background = `linear-gradient(135deg, ${track.art.from}, ${track.art.to})`;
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

    // Sync active highlight in 5-pillar tracklist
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

  function initScrollSpy() {
    const navItems = Array.from(document.querySelectorAll('[data-nav-target]'));
    if (!navItems.length) return;

    const sectionIds = ['top', 'pillars', 'ai-team', 'apps', 'now'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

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
        { rootMargin: '-18% 0px -62% 0px', threshold: [0.05, 0.25, 0.5] }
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
              <span class="library-art" style="background: linear-gradient(135deg, ${escapeHtml(link.art.from)}, ${escapeHtml(link.art.to)});">${escapeHtml(link.art.glyph)}</span>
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
      art: pillar.art || { from: '#1DB954', to: '#0A4D24', icon: 'apps' }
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
            <div class="track-art" style="background: linear-gradient(135deg, ${escapeHtml(pillar.art.from)}, ${escapeHtml(pillar.art.to)});" aria-hidden="true">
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
        unitName: unit.name,
        palette: unit.palette
      }))
    );

    let activeUnit = 'all';

    function drawFilters() {
      const filters = [
        { id: 'all', label: 'すべて', count: flatAgents.length },
        ...org.units.map((u) => ({ id: u.id, label: u.name, count: u.agents.length }))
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
          <article class="agent-card" tabindex="0" data-agent-name="${escapeHtml(agent.name)}" data-agent-role="${escapeHtml(agent.role)}" data-agent-from="${escapeHtml(agent.palette.from)}" data-agent-to="${escapeHtml(agent.palette.to)}" data-agent-icon="${escapeHtml(agent.icon)}">
            <div class="agent-card-top">
              <div class="agent-avatar" style="background: linear-gradient(135deg, ${escapeHtml(agent.palette.from)}, ${escapeHtml(agent.palette.to)});" aria-hidden="true">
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
      const from = card.getAttribute('data-agent-from');
      const to = card.getAttribute('data-agent-to');
      const icon = card.getAttribute('data-agent-icon');

      const artEl = document.getElementById('np-art');
      const titleEl = document.getElementById('np-title');
      const subEl = document.getElementById('np-sub');
      const openBtn = document.getElementById('np-open-btn');
      if (artEl && from && to) {
        artEl.style.background = `linear-gradient(135deg, ${from}, ${to})`;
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
          const art = app.art || { from: '#1DB954', to: '#064E3B', accent: '#86EFAC', label: 'APP', glyph: 'spark' };
          return `
            <a class="album-card" href="https://apps.apple.com/jp/app/${escapeHtml(app.id)}" target="_blank" rel="noopener noreferrer">
              <div class="album-cover" style="background: linear-gradient(145deg, ${escapeHtml(art.from)}, ${escapeHtml(art.to)});">
                ${buildCoverPatternSvg(app.index, art.accent)}
                <div class="album-cover-top">
                  <span class="album-index">#${escapeHtml(app.index)}</span>
                  ${app.us ? '<span class="album-us-pill">US</span>' : ''}
                </div>
                <div class="album-cover-center">
                  <span class="album-glyph-ring" aria-hidden="true">${getIcon(art.glyph)}</span>
                </div>
                <span class="album-cover-label">${escapeHtml(art.label)}</span>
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
