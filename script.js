(() => {
  'use strict';

  /**
   * Централизованный конфиг ссылок Kairo v1.2.
   * Замените windows / android / rustore на прямые URL релизов в одном месте.
   */
  const KAIRO_LINKS = {
    web: 'https://kairusyp.github.io/kairo-app/',
    privacy: 'https://kairusyp.github.io/kairo-app/privacy.html',
    windows: 'https://github.com/Kairusyp/Kairo/releases/download/v1.2/Kairo-Setup-1.2.exe',
    android: 'https://github.com/Kairusyp/Kairo/releases/download/v1.2/Kairo1.2.apk',
    // Прямая ссылка на страницу Kairo в RuStore
    rustore: 'https://www.rustore.ru/catalog/app/com.glassplanner.app',
    telegram: 'https://t.me/kairo_planner',
    email: 'mailto:kairo.sup@mail.ru'
  };

  /**
   * Новые реальные скриншоты Kairo v1.2 из папки screenshots/
   * (Windows — горизонтальные 1920x1078, Android — вертикальные ~628x1280)
   */
  const SCREENSHOTS = [
    {
      id: 'win-calendar',
      platform: 'windows',
      platformLabel: 'Windows',
      src: 'screenshots/Kairo_bYtkEAP3P7.jpg',
      width: 1920,
      height: 1078,
      title: 'Календарь и цели недели',
      subtitle: 'Месяц, повторы, масштаб 100% и вкладка «Отсчёт»',
      caption: 'Windows — Календарь «Месяц», цели на неделю, масштаб сетки и новогодняя тема'
    },
    {
      id: 'win-focus',
      platform: 'windows',
      platformLabel: 'Windows',
      src: 'screenshots/Kairo_Ep5CTjHOsd.jpg',
      width: 1920,
      height: 1078,
      title: 'Фокус со свечой и Искры ✦',
      subtitle: 'Тающая свеча «Мёд и корица», циклы, звуки и поверх окон',
      caption: 'Windows — Таймер фокуса со свечой, Искры фокуса (✦) и гибкие циклы'
    },
    {
      id: 'win-candles',
      platform: 'windows',
      platformLabel: 'Windows',
      src: 'screenshots/Kairo_aiuXNg7R9N.jpg',
      width: 1920,
      height: 1078,
      title: 'Коллекция из 18 свечей',
      subtitle: 'Экономика Искр ✦, новогодние и секретные свечи',
      caption: 'Windows — Коллекция из 18 свечей, Искры фокуса (✦) и зимняя лимитированная серия'
    },
    {
      id: 'and-month',
      platform: 'android',
      platformLabel: 'Android',
      src: 'screenshots/photo_2026-12-02_00-28-35.jpg',
      width: 628,
      height: 1280,
      title: 'Календарь — Месяц',
      subtitle: 'Цели недели и «Отсчёт»',
      caption: 'Android — Месячная сетка календаря, цели на неделю и вкладка «Отсчёт»'
    },
    {
      id: 'and-week',
      platform: 'android',
      platformLabel: 'Android',
      src: 'screenshots/photo_2026-12-02_00-28-35%20(2).jpg',
      width: 634,
      height: 1280,
      title: 'Неделя и масштаб',
      subtitle: 'Сетка 24ч и зум жестом',
      caption: 'Android — Режим «Неделя» с масштабированием сетки и карточками задач'
    },
    {
      id: 'and-habits',
      platform: 'android',
      platformLabel: 'Android',
      src: 'screenshots/photo_2026-12-02_00-28-35%20(3).jpg',
      width: 627,
      height: 1280,
      title: 'Привычки и серии',
      subtitle: 'Прогресс за неделю',
      caption: 'Android — Трекер привычек с сериями, статистикой и новогодним Liquid Glass'
    },
    {
      id: 'and-focus',
      platform: 'android',
      platformLabel: 'Android',
      src: 'screenshots/photo_2026-12-02_00-28-36.jpg',
      width: 628,
      height: 1280,
      title: 'Фокус со свечой',
      subtitle: 'Искры ✦ и ранг «Светоч»',
      caption: 'Android — Таймер фокуса со свечой, Искры фокуса (✦) и расчёт завершения'
    },
    {
      id: 'and-candles',
      platform: 'android',
      platformLabel: 'Android',
      src: 'screenshots/photo_2026-12-02_00-28-36%20(2).jpg',
      width: 628,
      height: 1280,
      title: 'Магазин свечей',
      subtitle: 'Покупка за Искры ✦',
      caption: 'Android — Коллекция и открытие свечей за Искры фокуса (✦)'
    }
  ];

  const THEME_STORAGE_KEY = 'kairo-landing-theme';
  const FESTIVE_STORAGE_KEY = 'kairo-landing-festive';
  const VALID_THEMES = new Set(['classic', 'ice', 'amber', 'emerald', 'lavender']);

  /* ------------------------------------------------------------------------
     0. Yandex.Metrika Goal Tracking (Counter: 114859043)
     ------------------------------------------------------------------------ */
  function trackGoal(name) {
    try {
      if (typeof window.ym === 'function') window.ym(114859043, 'reachGoal', name);
    } catch (e) {}
  }
  window.trackGoal = trackGoal;

  function setupGoalTracking() {
    document.addEventListener('click', (e) => {
      const link = e.target && e.target.closest ? e.target.closest('a, button') : null;
      if (!link) return;

      const explicitGoal = link.getAttribute('data-goal');
      if (explicitGoal) {
        trackGoal(explicitGoal);
        return;
      }

      const href = (link.getAttribute('href') || '').toLowerCase();
      if (!href || href.startsWith('#')) return;

      if (href.endsWith('.exe')) {
        trackGoal('download_windows');
      } else if (href.endsWith('.apk') || href.includes('rustore.ru')) {
        trackGoal('download_android');
      } else if (href.includes('t.me/') || href.includes('telegram.me/') || href.includes('telegram.org/')) {
        trackGoal('open_telegram');
      } else if (href.includes('kairusyp.github.io/kairo-app') && !href.includes('privacy.html')) {
        trackGoal('open_web');
      }
    });
  }

  /* ------------------------------------------------------------------------
     1. Toast helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     2. Bind centralized links (no preventDefault on Windows/Android)
     ------------------------------------------------------------------------ */
  function bindLinks() {
    document.querySelectorAll('[data-link]').forEach((el) => {
      const key = el.getAttribute('data-link');
      const url = KAIRO_LINKS[key];

      if (key === 'rustore') {
        if (url) {
          el.setAttribute('href', url);
          el.setAttribute('target', '_blank');
          el.setAttribute('rel', 'noopener noreferrer');
          el.classList.remove('is-soon');
          el.removeAttribute('aria-disabled');
        }
        return;
      }

      if (url) {
        el.setAttribute('href', url);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. OS detection for Smart Hero CTA & Platform highlight
     ------------------------------------------------------------------------ */
  function detectOS() {
    const ua = navigator.userAgent || '';
    const platform = navigator.platform || '';

    if (/Android/i.test(ua)) return 'android';
    if (/iPhone|iPad|iPod/i.test(ua) || (platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
    if (/Win/i.test(ua) || /Win/i.test(platform)) return 'windows';
    if (/Mac/i.test(ua) || /Mac/i.test(platform)) return 'macos';
    return 'web';
  }

  function setupSmartCTA() {
    const os = detectOS();
    const cta = document.getElementById('smart-cta');
    const ctaLabel = document.getElementById('smart-cta-label');
    const ctaIcon = document.getElementById('smart-cta-icon');
    const heroRuStoreBtn = document.getElementById('hero-rustore-btn');
    if (!cta || !ctaLabel) return;

    const map = {
      windows: {
        label: 'Скачать для Windows (.exe)',
        href: KAIRO_LINKS.windows,
        card: 'windows',
        goal: 'download_windows',
        external: false
      },
      android: {
        label: 'Скачать в RuStore',
        href: KAIRO_LINKS.rustore,
        card: 'android',
        goal: 'download_android',
        external: true
      },
      ios: {
        label: 'Открыть веб-версию (iOS)',
        href: KAIRO_LINKS.web,
        card: 'web',
        goal: 'open_web',
        external: true
      },
      macos: {
        label: 'Открыть веб-версию (macOS)',
        href: KAIRO_LINKS.web,
        card: 'web',
        goal: 'open_web',
        external: true
      },
      web: {
        label: 'Открыть веб-версию',
        href: KAIRO_LINKS.web,
        card: 'web',
        goal: 'open_web',
        external: true
      }
    };

    const config = map[os] || map.web;
    ctaLabel.textContent = config.label;
    cta.setAttribute('data-goal', config.goal);

    if (os === 'android') {
      if (heroRuStoreBtn) heroRuStoreBtn.hidden = true;
      cta.classList.add('btn-glass--rustore-primary');
      if (ctaIcon) {
        ctaIcon.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>';
      }
    } else if (heroRuStoreBtn) {
      heroRuStoreBtn.hidden = false;
    }

    if (config.href) {
      cta.setAttribute('href', config.href);
      if (config.external) {
        cta.setAttribute('target', '_blank');
        cta.setAttribute('rel', 'noopener noreferrer');
      } else {
        cta.removeAttribute('target');
        cta.removeAttribute('rel');
      }
    } else {
      cta.setAttribute('href', '#download');
      cta.removeAttribute('target');
      cta.removeAttribute('rel');
    }

    const activeCard = document.querySelector(`[data-platform-card="${config.card}"]`);
    if (activeCard) {
      activeCard.classList.add('is-recommended');
    }
  }

  /* ------------------------------------------------------------------------
     4. Accent Theme Switcher (5 dots)
     ------------------------------------------------------------------------ */
  function setupThemeSwitcher() {
    const buttons = Array.from(document.querySelectorAll('[data-theme-set]'));
    if (!buttons.length) return;

    function applyTheme(theme, persist = true) {
      if (!VALID_THEMES.has(theme)) return;
      document.documentElement.setAttribute('data-theme', theme);

      buttons.forEach((btn) => {
        const isCurrent = btn.getAttribute('data-theme-set') === theme;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-pressed', String(isCurrent));
      });

      if (persist) {
        try {
          localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch (_) {
          // ignore storage errors
        }
      }
    }

    let saved = 'classic';
    try {
      const fromStorage = localStorage.getItem(THEME_STORAGE_KEY);
      if (fromStorage && VALID_THEMES.has(fromStorage)) {
        saved = fromStorage;
      }
    } catch (_) {
      // ignore
    }
    applyTheme(saved, false);

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTheme = btn.getAttribute('data-theme-set');
        applyTheme(nextTheme, true);
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Festive New Year Mode (Garland + 60 FPS Canvas Snowfall)
     ------------------------------------------------------------------------ */
  function createSnowController() {
    const canvas = document.getElementById('snow-canvas');
    if (!canvas) {
      return { start() {}, stop() {} };
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return { start() {}, stop() {} };
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let flakes = [];
    let rafId = null;
    let running = false;
    let lastTime = 0;

    // Pre-rendered soft snowflake sprite (zero shadowBlur cost per frame)
    const sprite = document.createElement('canvas');
    sprite.width = 24;
    sprite.height = 24;
    const sCtx = sprite.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(12, 12, 1, 12, 12, 11);
      grad.addColorStop(0, 'rgba(240, 249, 255, 0.96)');
      grad.addColorStop(0.42, 'rgba(186, 230, 253, 0.55)');
      grad.addColorStop(1, 'rgba(186, 230, 253, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 24, 24);
    }

    function createFlake(randomY) {
      const farLayer = Math.random() < 0.58;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -12,
        size: farLayer ? 2.6 + Math.random() * 2.4 : 4.6 + Math.random() * 4.0,
        vy: farLayer ? 14 + Math.random() * 14 : 24 + Math.random() * 20,
        vx: (Math.random() - 0.5) * 10,
        phase: Math.random() * Math.PI * 2,
        swayFreq: 0.45 + Math.random() * 0.65,
        swayAmp: farLayer ? 8 + Math.random() * 10 : 14 + Math.random() * 16,
        alpha: farLayer ? 0.24 + Math.random() * 0.26 : 0.40 + Math.random() * 0.34
      };
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 760 ? 28 : 48;
      if (flakes.length === 0) {
        for (let i = 0; i < targetCount; i += 1) {
          flakes.push(createFlake(true));
        }
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) flakes.push(createFlake(true));
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    }

    function tick(now) {
      if (!running) return;
      rafId = requestAnimationFrame(tick);

      if (document.visibilityState === 'hidden') {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.phase += f.swayFreq * dt;
        f.y += f.vy * dt;
        f.x += (f.vx + Math.sin(f.phase) * f.swayAmp * 0.5) * dt;

        if (f.y > height + 14) {
          f.y = -12;
          f.x = Math.random() * width;
        }
        if (f.x < -14) f.x = width + 12;
        if (f.x > width + 14) f.x = -12;

        ctx.globalAlpha = f.alpha;
        ctx.drawImage(sprite, f.x - f.size * 0.5, f.y - f.size * 0.5, f.size, f.size);
      }
      ctx.globalAlpha = 1;
    }

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (running) resize();
      }, 150);
    }, { passive: true });

    return {
      start() {
        if (prefersReduced || running) return;
        running = true;
        resize();
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      },
      stop() {
        running = false;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        ctx.clearRect(0, 0, width, height);
      }
    };
  }

  function setupFestiveMode() {
    const toggleBtn = document.getElementById('festive-toggle');
    const snow = createSnowController();

    function applyFestive(enabled, persist = true) {
      const value = enabled ? 'on' : 'off';
      document.documentElement.setAttribute('data-festive', value);

      if (toggleBtn) {
        toggleBtn.classList.toggle('is-active', enabled);
        toggleBtn.setAttribute('aria-pressed', String(enabled));
        toggleBtn.title = enabled ? 'Новогодний режим: включён' : 'Новогодний режим: выключен';
      }

      if (enabled) {
        snow.start();
      } else {
        snow.stop();
      }

      if (persist) {
        try {
          localStorage.setItem(FESTIVE_STORAGE_KEY, value);
        } catch (_) {
          // ignore
        }
      }
    }

    let isEnabled = true; // По умолчанию новогодний режим включён
    try {
      const saved = localStorage.getItem(FESTIVE_STORAGE_KEY);
      if (saved === 'off') isEnabled = false;
      if (saved === 'on') isEnabled = true;
    } catch (_) {
      // ignore
    }

    applyFestive(isEnabled, false);

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-festive') !== 'on';
        applyFestive(next, true);
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. Hero Parallax on Hover (GPU transform, rAF throttled, desktop only)
     ------------------------------------------------------------------------ */
  function setupHeroParallax() {
    const stage = document.getElementById('hero-stage');
    if (!stage) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !finePointer) return;

    const cards = Array.from(stage.querySelectorAll('[data-parallax]'));
    if (!cards.length) return;

    let rafId = null;
    let targetX = 0;
    let targetY = 0;

    function render() {
      rafId = null;
      cards.forEach((card) => {
        const depth = Number(card.getAttribute('data-parallax')) || 10;
        const x = (targetX * depth).toFixed(2);
        const y = (targetY * depth).toFixed(2);
        card.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
    }

    stage.addEventListener('pointermove', (e) => {
      const rect = stage.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (!rafId) rafId = requestAnimationFrame(render);
    });

    stage.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = requestAnimationFrame(render);
    });
  }

  /* ------------------------------------------------------------------------
     7. Grouped Windows + Android Gallery & Fullscreen Glass Lightbox
     ------------------------------------------------------------------------ */
  function setupGalleryAndLightbox() {
    const winGrid = document.getElementById('shots-windows');
    const andGrid = document.getElementById('shots-android');
    const filterTabs = Array.from(document.querySelectorAll('[data-gallery-filter]'));
    const groups = Array.from(document.querySelectorAll('[data-gallery-group]'));

    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const lbCaption = document.getElementById('lightbox-caption');
    const lbPlatform = document.getElementById('lightbox-platform');
    const lbCounter = document.getElementById('lightbox-counter');
    const lbPrev = document.getElementById('lightbox-prev');
    const lbNext = document.getElementById('lightbox-next');

    let lightboxIndex = 0;

    const zoomIconSvg =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/>' +
      '<line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>';

    function createShotCard(item, index) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `shot-card shot-card--${item.platform} glass-frame`;
      btn.setAttribute('aria-label', `Открыть скриншот «${item.title}» (${item.platformLabel}) на весь экран`);

      const headerBar =
        item.platform === 'windows'
          ? '<span class="mockup-bar" aria-hidden="true"><i></i><i></i><i></i></span>'
          : '<span class="phone-notch" aria-hidden="true"></span>';

      btn.innerHTML =
        headerBar +
        `<div class="shot-media">` +
        `<img src="${item.src}" width="${item.width}" height="${item.height}" alt="${item.caption}" loading="lazy" decoding="async">` +
        `<span class="shot-zoom-badge" aria-hidden="true">${zoomIconSvg}</span>` +
        `</div>` +
        `<div class="shot-meta">` +
        `<span class="shot-title">${item.title}</span>` +
        `<span class="shot-sub">${item.subtitle}</span>` +
        `</div>`;

      btn.addEventListener('click', () => openLightbox(index));
      return btn;
    }

    if (winGrid && andGrid) {
      winGrid.innerHTML = '';
      andGrid.innerHTML = '';
      SCREENSHOTS.forEach((item, index) => {
        const card = createShotCard(item, index);
        if (item.platform === 'windows') {
          winGrid.appendChild(card);
        } else {
          andGrid.appendChild(card);
        }
      });
    }

    // Platform filter tabs (All / Windows / Android)
    filterTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const filter = tab.getAttribute('data-gallery-filter');
        filterTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });

        groups.forEach((group) => {
          const groupPlatform = group.getAttribute('data-gallery-group');
          group.hidden = filter !== 'all' && groupPlatform !== filter;
        });
      });
    });

    function openLightbox(index) {
      if (!lightbox || !lbImg || !lbCaption) return;
      lightboxIndex = (index + SCREENSHOTS.length) % SCREENSHOTS.length;
      const item = SCREENSHOTS[lightboxIndex];
      lbImg.src = item.src;
      lbImg.alt = item.caption;
      lbCaption.textContent = item.caption;
      if (lbPlatform) lbPlatform.textContent = item.platformLabel;
      if (lbCounter) lbCounter.textContent = `${lightboxIndex + 1} / ${SCREENSHOTS.length}`;
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      if (!lightbox || lightbox.hidden) return;
      lightbox.hidden = true;
      document.body.style.overflow = '';
    }

    // Hero mockups open Lightbox directly to matching screenshot
    document.querySelectorAll('[data-lightbox-id]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const id = trigger.getAttribute('data-lightbox-id');
        const idx = SCREENSHOTS.findIndex((s) => s.id === id);
        openLightbox(idx >= 0 ? idx : 0);
      });
    });

    if (lbPrev) lbPrev.addEventListener('click', () => openLightbox(lightboxIndex - 1));
    if (lbNext) lbNext.addEventListener('click', () => openLightbox(lightboxIndex + 1));

    document.querySelectorAll('[data-lightbox-close]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox || lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightbox(lightboxIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(lightboxIndex + 1);
    });
  }

  /* ------------------------------------------------------------------------
     8. Compact Install Guide Tabs
     ------------------------------------------------------------------------ */
  function setupInstallGuide() {
    const tabs = Array.from(document.querySelectorAll('[data-install-tab]'));
    const panels = Array.from(document.querySelectorAll('[data-install-panel]'));
    if (!tabs.length || !panels.length) return;

    function selectTab(key) {
      tabs.forEach((tab) => {
        const isActive = tab.getAttribute('data-install-tab') === key;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
      });
      panels.forEach((panel) => {
        panel.hidden = panel.getAttribute('data-install-panel') !== key;
      });
    }

    const os = detectOS();
    if (os === 'windows') {
      selectTab('windows');
    } else if (os === 'ios' || os === 'macos') {
      selectTab('web');
    } else {
      selectTab('android');
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        selectTab(tab.getAttribute('data-install-tab'));
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. Lightweight Scroll Reveal
     ------------------------------------------------------------------------ */
  function setupScrollReveal() {
    const items = Array.from(document.querySelectorAll('.reveal'));
    if (!items.length) return;

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((el) => el.classList.add('is-visible'));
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
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* Init */
  bindLinks();
  setupGoalTracking();
  setupSmartCTA();
  setupThemeSwitcher();
  setupFestiveMode();
  setupHeroParallax();
  setupGalleryAndLightbox();
  setupInstallGuide();
  setupScrollReveal();
})();
