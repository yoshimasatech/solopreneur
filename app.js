(() => {
  'use strict';

  const THEME_KEY = 'solopreneur-theme';

  function escapeHtml(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function initThemeToggle() {
    const root = document.documentElement;
    const button = document.getElementById('theme-toggle');
    if (!button) return;

    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') {
      root.setAttribute('data-theme', saved);
    }

    const media = window.matchMedia('(prefers-color-scheme: dark)');

    function currentEffectiveTheme() {
      const explicit = root.getAttribute('data-theme');
      if (explicit === 'dark' || explicit === 'light') return explicit;
      return media.matches ? 'dark' : 'light';
    }

    function updateLabel() {
      const theme = currentEffectiveTheme();
      const next = theme === 'dark' ? 'ライト' : 'ダーク';
      const labelEl = button.querySelector('[data-theme-label]');
      if (labelEl) labelEl.textContent = next;
      button.setAttribute('aria-label', `${next}モードに切り替え`);
    }

    updateLabel();

    button.addEventListener('click', () => {
      const next = currentEffectiveTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      window.localStorage.setItem(THEME_KEY, next);
      updateLabel();
    });

    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', updateLabel);
    }
  }

  function renderHero(data) {
    const updatedEl = document.getElementById('updated-at');
    if (updatedEl && data.meta?.updatedAt) {
      updatedEl.textContent = `${data.meta.updatedAt} 現在`;
    }

    const headlineEl = document.getElementById('hero-headline');
    if (headlineEl && data.hero?.headline) {
      headlineEl.textContent = data.hero.headline;
    }

    const subtitleEl = document.getElementById('hero-subtitle');
    if (subtitleEl && data.hero?.subtitle) {
      subtitleEl.textContent = data.hero.subtitle;
    }

    const actionsEl = document.getElementById('hero-actions');
    if (actionsEl && Array.isArray(data.hero?.primaryLinks)) {
      actionsEl.innerHTML = data.hero.primaryLinks
        .map(
          (item) => `
          <a class="action-card${item.accent ? ' is-accent' : ''}" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
            <span class="action-card-top">
              <span>${escapeHtml(item.label)}</span>
              <span class="arrow-icon" aria-hidden="true">↗</span>
            </span>
            <span class="action-card-sub">${escapeHtml(item.sub)}</span>
          </a>`
        )
        .join('');
    }

    const metricsEl = document.getElementById('metrics-strip');
    if (metricsEl && Array.isArray(data.hero?.metrics)) {
      metricsEl.innerHTML = data.hero.metrics
        .map(
          (m) => `
          <div class="metric-cell">
            <div class="metric-value-row">
              <span class="metric-value">${escapeHtml(m.value)}</span>
              <span class="metric-unit">${escapeHtml(m.unit)}</span>
            </div>
            <div class="metric-label">${escapeHtml(m.label)}</div>
            <div class="metric-detail">${escapeHtml(m.detail)}</div>
          </div>`
        )
        .join('');
    }

    const ecoEl = document.getElementById('ecosystem-strip');
    if (ecoEl && Array.isArray(data.ecosystem)) {
      ecoEl.innerHTML = data.ecosystem
        .map((site) => {
          const isExternal = site.url.startsWith('http');
          const targetAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
          return `
            <a class="eco-card${site.current ? ' is-current' : ''}" href="${escapeHtml(site.url)}"${targetAttr}>
              <div class="eco-top">
                <span class="eco-domain">${escapeHtml(site.domain)}</span>
                <span class="eco-role">${escapeHtml(site.role)}</span>
              </div>
              <p class="eco-desc">${escapeHtml(site.description)}</p>
            </a>`;
        })
        .join('');
    }
  }

  function renderAiOrganization(data) {
    const org = data.aiOrganization;
    if (!org) return;

    const ownerNameEl = document.getElementById('owner-name');
    const ownerFocusEl = document.getElementById('owner-focus');
    const ownerCadenceEl = document.getElementById('owner-cadence');
    if (ownerNameEl) ownerNameEl.textContent = org.owner.name;
    if (ownerFocusEl) ownerFocusEl.textContent = org.owner.focus;
    if (ownerCadenceEl) ownerCadenceEl.textContent = org.owner.cadence;

    const workflowEl = document.getElementById('workflow-strip');
    if (workflowEl && Array.isArray(org.workflow)) {
      workflowEl.innerHTML = org.workflow
        .map(
          (w) => `
          <div class="workflow-step">
            <div class="workflow-num">STEP ${escapeHtml(w.step)}</div>
            <h4 class="workflow-title">${escapeHtml(w.title)}</h4>
            <p class="workflow-detail">${escapeHtml(w.detail)}</p>
          </div>`
        )
        .join('');
    }

    const filterBar = document.getElementById('unit-filters');
    const unitsGrid = document.getElementById('units-grid');
    if (!filterBar || !unitsGrid || !Array.isArray(org.units)) return;

    const totalAgents = org.units.reduce((sum, u) => sum + u.agents.length, 0);
    let activeUnit = 'all';

    function drawFilters() {
      const buttons = [
        { id: 'all', label: 'すべて', count: totalAgents },
        ...org.units.map((u) => ({ id: u.id, label: u.name, count: u.agents.length }))
      ];

      filterBar.innerHTML = buttons
        .map(
          (b) => `
          <button type="button" class="filter-btn${activeUnit === b.id ? ' is-active' : ''}" data-unit="${escapeHtml(b.id)}" aria-pressed="${activeUnit === b.id}">
            <span>${escapeHtml(b.label)}</span>
            <span class="filter-count">${b.count}</span>
          </button>`
        )
        .join('');
    }

    function drawUnits() {
      const visible =
        activeUnit === 'all' ? org.units : org.units.filter((u) => u.id === activeUnit);

      unitsGrid.classList.toggle('is-single', visible.length === 1);
      unitsGrid.innerHTML = visible
        .map(
          (unit) => `
          <article class="unit-card">
            <div class="unit-head">
              <div>
                <span class="unit-code">${escapeHtml(unit.code)}</span>
                <h3 class="unit-name">${escapeHtml(unit.name)}</h3>
              </div>
              <span class="unit-count">${unit.agents.length}体</span>
            </div>
            <p class="unit-summary">${escapeHtml(unit.summary)}</p>
            <ul class="agent-list">
              ${unit.agents
                .map(
                  (agent) => `
                  <li class="agent-item">
                    <div>
                      <p class="agent-name">${escapeHtml(agent.name)}</p>
                      <p class="agent-role">${escapeHtml(agent.role)}</p>
                    </div>
                    <span class="agent-mode${agent.mode.includes('24h') ? ' is-24h' : ''}">${escapeHtml(agent.mode)}</span>
                  </li>`
                )
                .join('')}
            </ul>
          </article>`
        )
        .join('');
    }

    filterBar.addEventListener('click', (event) => {
      const btn = event.target.closest('button[data-unit]');
      if (!btn) return;
      activeUnit = btn.getAttribute('data-unit') || 'all';
      drawFilters();
      drawUnits();
    });

    drawFilters();
    drawUnits();
  }

  function renderPillars(data) {
    const grid = document.getElementById('pillars-grid');
    if (!grid || !Array.isArray(data.pillars)) return;

    grid.innerHTML = data.pillars
      .map((pillar) => {
        let linkHtml = '';
        if (pillar.link) {
          const isExternal = pillar.link.url.startsWith('http');
          const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
          const icon = isExternal ? '↗' : '↓';
          linkHtml = `<a class="pillar-link" href="${escapeHtml(pillar.link.url)}"${attrs}>${escapeHtml(pillar.link.label)} <span aria-hidden="true">${icon}</span></a>`;
        }

        return `
          <article class="pillar-card">
            <div>
              <div class="pillar-top">
                <span class="pillar-num">${escapeHtml(pillar.number)}</span>
                <span class="pillar-cat">${escapeHtml(pillar.category)}</span>
              </div>
              <h3 class="pillar-title">${escapeHtml(pillar.title)}</h3>
              <p class="pillar-desc">${escapeHtml(pillar.description)}</p>
            </div>
            <div class="pillar-footer">
              <div class="tag-row">
                ${pillar.highlights.map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join('')}
              </div>
              ${linkHtml}
            </div>
          </article>`;
      })
      .join('');
  }

  function renderApps(data) {
    const apps = data.apps;
    const filterBar = document.getElementById('app-filters');
    const appsGrid = document.getElementById('apps-grid');
    const countNote = document.getElementById('apps-count-note');
    if (!apps || !filterBar || !appsGrid) return;

    let activeCategory = 'all';

    function filterItems(catId) {
      if (catId === 'all') return apps.items;
      if (catId === 'us') return apps.items.filter((a) => a.us);
      return apps.items.filter((a) => a.group === catId);
    }

    function drawFilters() {
      filterBar.innerHTML = apps.categories
        .map((cat) => {
          const count = filterItems(cat.id).length;
          return `
            <button type="button" class="filter-btn${activeCategory === cat.id ? ' is-active' : ''}" data-cat="${escapeHtml(cat.id)}" aria-pressed="${activeCategory === cat.id}">
              <span>${escapeHtml(cat.label)}</span>
              <span class="filter-count">${count}</span>
            </button>`;
        })
        .join('');
    }

    function drawApps() {
      const visible = filterItems(activeCategory);
      appsGrid.innerHTML = visible
        .map(
          (app) => `
          <a class="app-card" href="https://apps.apple.com/jp/app/${escapeHtml(app.id)}" target="_blank" rel="noopener noreferrer">
            <div class="app-card-top">
              <span class="app-index">#${escapeHtml(app.index)}</span>
              <span class="app-badges">
                ${app.us ? '<span class="us-badge">US展開</span>' : ''}
                <span class="arrow-icon" aria-hidden="true">↗</span>
              </span>
            </div>
            <h3 class="app-name">${escapeHtml(app.name)}</h3>
            <div class="app-card-bottom">
              <span class="app-tag">${escapeHtml(app.tag)}</span>
            </div>
          </a>`
        )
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

  function renderNowAndLinks(data) {
    const periodEl = document.getElementById('now-period');
    const nowList = document.getElementById('now-list');
    if (periodEl && data.now?.period) {
      periodEl.textContent = `NOW — ${data.now.period}`;
    }

    if (nowList && Array.isArray(data.now?.items)) {
      nowList.innerHTML = data.now.items
        .map(
          (item) => `
          <li class="now-item">
            <span class="now-tag">${escapeHtml(item.tag)}</span>
            <h3 class="now-title">${escapeHtml(item.title)}</h3>
            <p class="now-detail">${escapeHtml(item.detail)}</p>
          </li>`
        )
        .join('');
    }

    const linksStack = document.getElementById('links-stack');
    if (linksStack && Array.isArray(data.links)) {
      linksStack.innerHTML = data.links
        .map(
          (item) => `
          <a class="link-row" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
            <span>
              <span class="link-row-title">${escapeHtml(item.label)}</span>
              <span class="link-row-sub">${escapeHtml(item.sub)}</span>
            </span>
            <span class="arrow-icon" aria-hidden="true">↗</span>
          </a>`
        )
        .join('');
    }
  }

  async function init() {
    initThemeToggle();
    try {
      const res = await fetch('./data.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      renderHero(data);
      renderAiOrganization(data);
      renderPillars(data);
      renderApps(data);
      renderNowAndLinks(data);
    } catch (err) {
      // Static fallback markup in index.html remains visible.
      console.warn('data.json load failed; using static fallback markup.', err);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
