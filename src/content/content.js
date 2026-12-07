/**
 * Blackboard Screen Share Dark Mode: content script.
 */

(function () {
  'use strict';

  // Default state
  let state = {
    enabled: false,
    mode: 'smart', // 'smart' | 'invert' | 'monochrome'
    brightness: 95,
    contrast: 95,
    showQuickButton: true,
  };

  let toastTimeout = null;

  const WORDS = {
    ar: {
      enabled: 'تم تفعيل الوضع الداكن',
      disabled: 'تم إيقاف الوضع الداكن',
      turnOn: 'تفعيل الوضع الداكن للعرض',
      turnOff: 'إيقاف الوضع الداكن للعرض',
    },
    en: {
      enabled: 'Dark mode on',
      disabled: 'Dark mode off',
      turnOn: 'Turn on dark mode for the shared content',
      turnOff: 'Turn off dark mode for the shared content',
    },
    hi: {
      enabled: 'डार्क मोड चालू',
      disabled: 'डार्क मोड बंद',
      turnOn: 'शेयर की गई सामग्री के लिए डार्क मोड चालू करें',
      turnOff: 'शेयर की गई सामग्री के लिए डार्क मोड बंद करें',
    },
    bn: {
      enabled: 'ডার্ক মোড চালু',
      disabled: 'ডার্ক মোড বন্ধ',
      turnOn: 'শেয়ার করা কনটেন্টের জন্য ডার্ক মোড চালু করুন',
      turnOff: 'শেয়ার করা কনটেন্টের জন্য ডার্ক মোড বন্ধ করুন',
    },
    ur: {
      enabled: 'ڈارک موڈ چالو',
      disabled: 'ڈارک موڈ بند',
      turnOn: 'شیئر کیے گئے مواد کے لیے ڈارک موڈ چالو کریں',
      turnOff: 'شیئر کیے گئے مواد کے لیے ڈارک موڈ بند کریں',
    },
    es: {
      enabled: 'Modo oscuro activado',
      disabled: 'Modo oscuro desactivado',
      turnOn: 'Activar el modo oscuro en el contenido compartido',
      turnOff: 'Desactivar el modo oscuro en el contenido compartido',
    },
    pt: {
      enabled: 'Modo escuro ativado',
      disabled: 'Modo escuro desativado',
      turnOn: 'Ativar o modo escuro no conteúdo compartilhado',
      turnOff: 'Desativar o modo escuro no conteúdo compartilhado',
    },
    fr: {
      enabled: 'Mode sombre activé',
      disabled: 'Mode sombre désactivé',
      turnOn: 'Activer le mode sombre sur le contenu partagé',
      turnOff: 'Désactiver le mode sombre sur le contenu partagé',
    },
    de: {
      enabled: 'Dunkelmodus an',
      disabled: 'Dunkelmodus aus',
      turnOn: 'Dunkelmodus für geteilte Inhalte einschalten',
      turnOff: 'Dunkelmodus für geteilte Inhalte ausschalten',
    },
    it: {
      enabled: 'Modalità scura attiva',
      disabled: 'Modalità scura disattivata',
      turnOn: 'Attiva la modalità scura sul contenuto condiviso',
      turnOff: 'Disattiva la modalità scura sul contenuto condiviso',
    },
    tr: {
      enabled: 'Karanlık mod açık',
      disabled: 'Karanlık mod kapalı',
      turnOn: 'Paylaşılan içerik için karanlık modu aç',
      turnOff: 'Paylaşılan içerik için karanlık modu kapat',
    },
    id: {
      enabled: 'Mode gelap aktif',
      disabled: 'Mode gelap nonaktif',
      turnOn: 'Aktifkan mode gelap untuk konten yang dibagikan',
      turnOff: 'Matikan mode gelap untuk konten yang dibagikan',
    },
    fil: {
      enabled: 'Naka-on ang dark mode',
      disabled: 'Naka-off ang dark mode',
      turnOn: 'I-on ang dark mode sa ibinahaging content',
      turnOff: 'I-off ang dark mode sa ibinahaging content',
    },
    ru: {
      enabled: 'Тёмный режим включён',
      disabled: 'Тёмный режим выключен',
      turnOn: 'Включить тёмный режим для показа',
      turnOff: 'Выключить тёмный режим для показа',
    },
    zh: {
      enabled: '深色模式已开启',
      disabled: '深色模式已关闭',
      turnOn: '为共享内容开启深色模式',
      turnOff: '为共享内容关闭深色模式',
    },
    ja: {
      enabled: 'ダークモード オン',
      disabled: 'ダークモード オフ',
      turnOn: '共有コンテンツのダークモードをオンにする',
      turnOff: '共有コンテンツのダークモードをオフにする',
    },
    ko: {
      enabled: '다크 모드 켜짐',
      disabled: '다크 모드 꺼짐',
      turnOn: '공유 콘텐츠에 다크 모드 켜기',
      turnOff: '공유 콘텐츠에 다크 모드 끄기',
    },
    fa: {
      enabled: 'حالت تیره روشن شد',
      disabled: 'حالت تیره خاموش شد',
      turnOn: 'روشن کردن حالت تیره برای محتوای اشتراکی',
      turnOff: 'خاموش کردن حالت تیره برای محتوای اشتراکی',
    },
  };
  // the language picked in the popup, otherwise the browser's
  let language = Object.keys(WORDS).find((l) => (navigator.language || '').startsWith(l)) || 'en';

  // Selectors targeting instructor's screen share, presentation slides, and whiteboards
  const SCREEN_SHARE_SELECTORS = [
    'canvas[data-appshare-surface="remote-canvas"]',
    'canvas[id*="ZOOM_SDK_SHARE_CANVAS"]',
    '[data-testid="resizable-content"] canvas',
    '[data-testid="resizable-content__inner"] canvas',
    '[data-testid="resizable-content__inner"] video',
    '[data-testid="resizable-content__inner"] video-player-container video',
    'canvas.whiteboard-canvas',
    'canvas[class*="whiteboard"]',
    '#pspdfkit-whiteboard-wrap canvas',
    '.whiteboard-wrapper canvas',
    // Recordings: the lecture plays as one video
    '.recording-player video.vjs-tech',
    '#playback-video-playback-video video',
    // PSPDFKit (Presentation Slides & Whiteboard)
    'iframe[title="PSPDFKit"]',
    '.PSPDFKit-Container iframe',
    '#pspdfkit-whiteboard-wrap iframe',
    '.whiteboard-wrapper iframe',
    '#pspdfkit-whiteboard-wrap',
    '.whiteboard-wrapper',
    'section.PSPDFKit-Page',
    'section[class*="PSPDFKit-Page"]',
    '[data-page-index]',
    '.content-container.is-pspdfkit',
    'div[data-testid="viewport"]',
  ];

  // Calculate CSS filter string
  function getFilterString(mode, brightness, contrast) {
    const b = brightness ?? 95;
    const c = contrast ?? 95;

    switch (mode) {
      case 'invert':
        return `invert(1) brightness(${b}%) contrast(${c}%)`;
      case 'monochrome':
        return `invert(1) grayscale(1) brightness(${b}%) contrast(${c}%)`;
      case 'smart':
      default:
        return `invert(1) hue-rotate(180deg) brightness(${b}%) contrast(${c}%)`;
    }
  }

  // Check if screen share OR file share presentation is currently active
  function isScreenShareActive() {
    for (const sel of SCREEN_SHARE_SELECTORS) {
      const el = document.querySelector(sel);
      if (el && (el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0)) {
        return true;
      }
    }
    const resizable = document.querySelector('[data-testid="resizable-content"]');
    const pspdfkit = document.querySelector(
      'iframe[title="PSPDFKit"], #pspdfkit-whiteboard-wrap, .whiteboard-wrapper, section.PSPDFKit-Page, [data-page-index]',
    );
    return !!(resizable || pspdfkit);
  }

  // Manage PSPDFKit presentation & whiteboard iframes (Deep injection into iframe document)
  function applyToPSPDFKitIframes(filterStr) {
    const iframes = document.querySelectorAll(
      'iframe[title="PSPDFKit"], .PSPDFKit-Container iframe, #pspdfkit-whiteboard-wrap iframe, .whiteboard-wrapper iframe, .pdf-viewer iframe, div[class*="PSPDFKit"] iframe',
    );

    iframes.forEach((iframe) => {
      // 1. NEVER filter the outer iframe itself - keeps zoom tools, notes, and toolbars in normal colors!
      iframe.style.removeProperty('filter');

      try {
        const doc = iframe.contentDocument || iframe.contentWindow?.document;
        if (!doc) return;

        let styleTag = doc.getElementById('bb-dm-iframe-style');

        if (state.enabled && filterStr) {
          if (!styleTag) {
            styleTag = doc.createElement('style');
            styleTag.id = 'bb-dm-iframe-style';
            (doc.head || doc.documentElement).appendChild(styleTag);
          }

          const buildFrameCss = (filter) => `
            /* 1. Invert ONLY the presentation slide or whiteboard page */
            section.PSPDFKit-Page,
            section[class*="PSPDFKit-Page"],
            div[class*="PSPDFKit-Page"],
            [data-page-index] {
              filter: ${filter} !important;
              transition: filter 0.25s cubic-bezier(0.4, 0, 0.2, 1) !important;
            }

            /* 2. Dark background for surrounding container (no blinding white borders) */
            div[class*="PSPDFKit-Scroll"],
            div[class*="PSPDFKit-Viewport"],
            div[data-testid="viewport"],
            .PSPDFKit-Scroll,
            .PSPDFKit-Viewport {
              background-color: #121212 !important;
            }

            /* 3. STRICT PROTECTION: Zoom controls, note tools, annotations panel, toolbars */
            .PSPDFKit-Toolbar,
            div[class*="PSPDFKit-Toolbar"],
            div[class*="PSPDFKit-Header"],
            div[class*="PSPDFKit-Sidebar"],
            div[class*="PSPDFKit-Floating-Controls"],
            div[class*="PSPDFKit-Annotation"],
            [class*="PSPDFKit-Note"],
            [role="toolbar"],
            button {
              filter: none !important;
            }
          `;
          const cssContent = buildFrameCss(filterStr);

          if (styleTag.textContent !== cssContent) {
            styleTag.textContent = cssContent;
          }

          // Direct filter on current slide page elements for instant response
          const pages = doc.querySelectorAll(
            'section.PSPDFKit-Page, section[class*="PSPDFKit-Page"], [data-page-index]',
          );
          pages.forEach((p) => {
            if (p.style.filter !== filterStr) {
              p.style.setProperty('filter', filterStr, 'important');
            }
          });

          // Attach observer to this specific document so transitions & new documents never revert
          if (!doc._bbObserverAttached) {
            doc._bbObserverAttached = true;
            const iframeObserver = new MutationObserver(() => {
              if (state.enabled) {
                const currentFilter = getFilterString(state.mode, state.brightness, state.contrast);
                let currentStyle = doc.getElementById('bb-dm-iframe-style');
                if (!currentStyle) {
                  currentStyle = doc.createElement('style');
                  currentStyle.id = 'bb-dm-iframe-style';
                  (doc.head || doc.documentElement).appendChild(currentStyle);
                }
                const latestCss = buildFrameCss(currentFilter);
                if (currentStyle.textContent !== latestCss) {
                  currentStyle.textContent = latestCss;
                }
                const currentPages = doc.querySelectorAll(
                  'section.PSPDFKit-Page, section[class*="PSPDFKit-Page"], [data-page-index]',
                );
                currentPages.forEach((p) => {
                  if (p.style.filter !== currentFilter) {
                    p.style.setProperty('filter', currentFilter, 'important');
                  }
                });
              }
            });
            iframeObserver.observe(doc.body || doc.documentElement, {
              childList: true,
              subtree: true,
            });
          }
        } else {
          // Dark mode disabled: clean up
          if (styleTag) {
            styleTag.remove();
          }
          const pages = doc.querySelectorAll(
            'section.PSPDFKit-Page, section[class*="PSPDFKit-Page"], [data-page-index]',
          );
          pages.forEach((p) => {
            p.style.removeProperty('filter');
          });
        }
      } catch (e) {
        // Cross-origin restriction fallback
      }
    });
  }

  // Direct filter application for slide-level and screen share rendering
  function applyDirectFilter(filterStr) {
    // 1. AppShare canvas/video (Live screen share) & Direct Whiteboards
    const appshareElements = document.querySelectorAll(`
      canvas[data-appshare-surface="remote-canvas"],
      canvas[id*="ZOOM_SDK_SHARE_CANVAS"],
      [data-testid="resizable-content"] canvas,
      [data-testid="resizable-content__inner"] canvas,
      [data-testid="resizable-content__inner"] > canvas,
      [data-testid="resizable-content__inner"] > video,
      [data-testid="resizable-content__inner"] video-player-container video,
      canvas.whiteboard-canvas,
      canvas[class*="whiteboard"],
      #pspdfkit-whiteboard-wrap canvas,
      .whiteboard-wrapper canvas,
      .recording-player video.vjs-tech,
      #playback-video-playback-video video
    `);
    appshareElements.forEach((el) => {
      if (el.style.filter !== filterStr) {
        el.style.setProperty('filter', filterStr, 'important');
      }
    });

    // 2. FileShare Slides & Whiteboard (if rendered directly in current document)
    const pages = document.querySelectorAll(
      'section.PSPDFKit-Page, section[class*="PSPDFKit-Page"], [data-page-index], .whiteboard-canvas',
    );
    pages.forEach((el) => {
      if (el.style.filter !== filterStr) {
        el.style.setProperty('filter', filterStr, 'important');
      }
    });

    // 3. PSPDFKit Presentation & Whiteboard Iframes (Deep injection into iframe document)
    applyToPSPDFKitIframes(filterStr);
  }

  function removeDirectFilter() {
    const elements = document.querySelectorAll(`
      canvas[data-appshare-surface="remote-canvas"],
      canvas[id*="ZOOM_SDK_SHARE_CANVAS"],
      [data-testid="resizable-content"] canvas,
      [data-testid="resizable-content__inner"] canvas,
      [data-testid="resizable-content__inner"] > canvas,
      [data-testid="resizable-content__inner"] > video,
      canvas.whiteboard-canvas,
      canvas[class*="whiteboard"],
      #pspdfkit-whiteboard-wrap canvas,
      .whiteboard-wrapper canvas,
      .recording-player video.vjs-tech,
      #playback-video-playback-video video,
      iframe[title="PSPDFKit"],
      .PSPDFKit-Container iframe,
      #pspdfkit-whiteboard-wrap iframe,
      .whiteboard-wrapper iframe,
      .pdf-viewer iframe,
      div[class*="PSPDFKit"] iframe,
      section.PSPDFKit-Page,
      section[class*="PSPDFKit-Page"],
      [data-page-index],
      .whiteboard-canvas
    `);
    elements.forEach((el) => {
      el.style.removeProperty('filter');
    });

    // Clean up iframes
    applyToPSPDFKitIframes('');
  }

  // Apply or remove dark mode filter
  function applyDarkMode() {
    const root = document.documentElement;

    if (state.enabled) {
      root.setAttribute('data-bb-dm-active', 'true');
      const filterStr = getFilterString(state.mode, state.brightness, state.contrast);
      root.style.setProperty('--bb-dm-filter', filterStr);
      applyDirectFilter(filterStr);
      startWatchdog();
    } else {
      root.removeAttribute('data-bb-dm-active');
      removeDirectFilter();
    }

    updateQuickButtonState();
  }

  // Update button visual state
  function updateQuickButtonState() {
    const btn = document.getElementById('bb-dm-quick-toggle');
    if (!btn) return;

    if (!state.showQuickButton) {
      btn.style.display = 'none';
      return;
    }

    btn.style.display = 'inline-flex';

    // Rewriting the icon is a DOM change that the page observer sees, so only do it on a real change
    const shown = `${state.enabled ? 'on' : 'off'}-${language}`;
    if (btn.dataset.state === shown) return;
    btn.dataset.state = shown;

    if (state.enabled) {
      btn.classList.add('active');
      btn.setAttribute('title', `${WORDS[language].turnOff} (Alt+Shift+D)`);
      btn.setAttribute('aria-label', WORDS[language].turnOff);
      btn.innerHTML = `
        <svg viewBox="0 0 24 24">
          <!-- Sun Icon for switching to light -->
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3" stroke="currentColor" stroke-width="2" stroke-linecap="round"></line>
          <line x1="12" y1="21" x2="12" y2="23" stroke="currentColor" stroke-width="2" stroke-linecap="round"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="currentColor" stroke-width="2" stroke-linecap="round"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="currentColor" stroke-width="2" stroke-linecap="round"></line>
          <line x1="1" y1="12" x2="3" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"></line>
          <line x1="21" y1="12" x2="23" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="currentColor" stroke-width="2" stroke-linecap="round"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="currentColor" stroke-width="2" stroke-linecap="round"></line>
        </svg>
      `;
    } else {
      btn.classList.remove('active');
      btn.setAttribute('title', `${WORDS[language].turnOn} (Alt+Shift+D)`);
      btn.setAttribute('aria-label', WORDS[language].turnOn);
      btn.innerHTML = `
        <svg viewBox="0 0 24 24">
          <!-- Moon Icon for switching to dark -->
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
      `;
    }
  }

  // Show unobtrusive notification toast
  function showToast(message) {
    // every frame hears the shortcut; one message is enough
    if (window !== window.top) return;
    let toast = document.getElementById('bb-dm-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'bb-dm-toast';
      toast.className = 'bb-dm-toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.dir = ['ar', 'ur', 'fa'].includes(language) ? 'rtl' : 'ltr';
    toast.classList.toggle('is-on', state.enabled);
    toast.classList.add('show');

    if (toastTimeout) {
      clearTimeout(toastTimeout);
    }

    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 1800);
  }

  // Safe storage wrappers that never crash, even if extension is reloaded or in restricted iframe
  function hasStorage() {
    try {
      return typeof chrome !== 'undefined' && Boolean(chrome && chrome.storage && chrome.storage.local);
    } catch (_) {
      return false;
    }
  }

  function safeSetStorage(data, callback) {
    if (hasStorage()) {
      try {
        chrome.storage.local.set(data, () => {
          if (callback) callback();
        });
        return;
      } catch (err) {
        // Fallback to localStorage
      }
    }
    try {
      for (const [k, v] of Object.entries(data)) {
        localStorage.setItem(`bb_dm_${k}`, JSON.stringify(v));
      }
    } catch (_) {}
    if (callback) callback();
  }

  function safeGetStorage(keys, callback) {
    if (hasStorage()) {
      try {
        chrome.storage.local.get(keys, (res) => {
          callback(res || {});
        });
        return;
      } catch (err) {
        // Fallback to localStorage
      }
    }
    loadFromLocalStorage(keys, callback);
  }

  function loadFromLocalStorage(keys, callback) {
    const result = {};
    try {
      const keyList = Array.isArray(keys) ? keys : Object.keys(keys);
      for (const k of keyList) {
        const val = localStorage.getItem(`bb_dm_${k}`);
        if (val !== null) {
          try {
            result[k] = JSON.parse(val);
          } catch (_) {
            result[k] = val;
          }
        }
      }
    } catch (_) {}
    callback(result);
  }

  // Toggle dark mode function
  function toggleDarkMode() {
    state.enabled = !state.enabled;

    // Apply dark mode immediately to DOM without waiting for storage callback
    applyDarkMode();

    showToast(WORDS[language][state.enabled ? 'enabled' : 'disabled']);

    // Persist asynchronously via safe storage
    safeSetStorage({ enabled: state.enabled });
  }

  // Helper to verify if element is genuinely visible on screen (not inside display: none parent)
  function isElementVisible(el) {
    if (!el) return false;
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') {
      return false;
    }
    if (el.closest('[style*="display: none"], [style*="display:none"], .ng-hide')) {
      return false;
    }
    return el.offsetWidth > 0 && el.offsetHeight > 0;
  }

  // Draggable support for floating toggle button
  let isDragging = false;
  let hasDragged = false;
  let dragStartX, dragStartY, initialLeft, initialTop;

  function makeDraggable(el) {
    if (el._bbDraggableInit) return;
    el._bbDraggableInit = true;

    el.addEventListener('pointerdown', (e) => {
      if (!el.classList.contains('bb-dm-floating-btn')) return;
      isDragging = true;
      hasDragged = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      const rect = el.getBoundingClientRect();
      initialLeft = rect.left;
      initialTop = rect.top;
      try {
        el.setPointerCapture(e.pointerId);
      } catch (_) {}
    });

    el.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        hasDragged = true;
      }
      if (hasDragged) {
        el.style.left = `${Math.max(10, Math.min(window.innerWidth - 50, initialLeft + dx))}px`;
        el.style.top = `${Math.max(10, Math.min(window.innerHeight - 50, initialTop + dy))}px`;
        el.style.right = 'auto';
        el.style.bottom = 'auto';
      }
    });

    el.addEventListener('pointerup', (e) => {
      if (!isDragging) return;
      isDragging = false;
      try {
        el.releasePointerCapture(e.pointerId);
      } catch (_) {}
    });

    el.addEventListener(
      'click',
      (e) => {
        if (hasDragged) {
          e.stopPropagation();
          e.preventDefault();
          hasDragged = false;
        }
      },
      true,
    );
  }

  // Inject or position the quick toggle button in Collaborate UI
  function injectQuickButton() {
    if (!state.showQuickButton) return;

    // Only inject button in top-level window
    if (window !== window.top) return;

    const controlsContainer = document.querySelector('.content-controls');
    const inSession = controlsContainer && isElementVisible(controlsContainer);
    const collaborate = /(^|\.)bbcollab\.com$/.test(location.hostname);
    if (!collaborate || (!inSession && !isScreenShareActive())) {
      document.getElementById('bb-dm-quick-toggle')?.remove();
      return;
    }

    let btn = document.getElementById('bb-dm-quick-toggle');

    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'bb-dm-quick-toggle';
      btn.type = 'button';
      btn.className = 'bb-dm-quick-btn';
      btn.addEventListener('click', (e) => {
        if (!hasDragged) {
          e.stopPropagation();
          toggleDarkMode();
        }
      });
      makeDraggable(btn);
    }

    // ONLY insert into controlsContainer if it is ACTUALLY visible on screen
    if (inSession) {
      if (btn.parentElement !== controlsContainer) {
        btn.classList.remove('bb-dm-floating-btn');
        btn.style.left = '';
        btn.style.top = '';
        btn.style.right = '';
        btn.style.bottom = '';
        controlsContainer.appendChild(btn);
        updateQuickButtonState();
      }
    } else {
      // When content-controls is hidden/display:none (e.g. during presentation files, whiteboard),
      // attach directly to document.body with fixed positioning so it is 100% ALWAYS VISIBLE!
      if (btn.parentElement !== document.body) {
        btn.classList.add('bb-dm-floating-btn');
        document.body.appendChild(btn);
        updateQuickButtonState();
      }
    }
  }

  // Continuous watchdog to smoothly handle dynamic sharing transitions:
  // (Screen Share <-> Presentation Files <-> Whiteboard <-> Re-sharing)
  let watchdogTimer = null;
  function startWatchdog() {
    if (watchdogTimer) return;
    watchdogTimer = setInterval(() => {
      if (state.enabled) {
        const filterStr = getFilterString(state.mode, state.brightness, state.contrast);
        applyDirectFilter(filterStr);
      }
      injectQuickButton();
    }, 500);
  }

  // Load saved settings with safe fallback
  function loadSettings() {
    safeGetStorage(['enabled', 'mode', 'brightness', 'contrast', 'showQuickButton', 'uiLang'], (res) => {
      if (WORDS[res?.uiLang]) language = res.uiLang;
      if (res && res.enabled !== undefined) state.enabled = res.enabled;
      if (res && res.mode !== undefined) state.mode = res.mode;
      if (res && res.brightness !== undefined) state.brightness = res.brightness;
      if (res && res.contrast !== undefined) state.contrast = res.contrast;
      if (res && res.showQuickButton !== undefined) state.showQuickButton = res.showQuickButton;

      applyDarkMode();
      injectQuickButton();
      startWatchdog();
    });
  }

  // Synchronize state across all frames when storage changes
  try {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.onChanged) {
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area === 'local') {
          if (WORDS[changes.uiLang?.newValue]) language = changes.uiLang.newValue;
          if (changes.enabled !== undefined) state.enabled = changes.enabled.newValue;
          if (changes.mode !== undefined) state.mode = changes.mode.newValue;
          if (changes.brightness !== undefined) state.brightness = changes.brightness.newValue;
          if (changes.contrast !== undefined) state.contrast = changes.contrast.newValue;
          if (changes.showQuickButton !== undefined) state.showQuickButton = changes.showQuickButton.newValue;
          applyDarkMode();
        }
      });
    }
  } catch (_) {}

  // Listen for messages from popup or background worker
  try {
    if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.onMessage) {
      chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
        if (request.action === 'toggleDarkMode') {
          toggleDarkMode();
          sendResponse({ success: true, enabled: state.enabled });
        } else if (request.action === 'updateSettings') {
          Object.assign(state, request.settings);
          applyDarkMode();
          injectQuickButton();
          sendResponse({ success: true });
        } else if (request.action === 'getStatus') {
          const reply = () =>
            sendResponse({
              isSharing: isScreenShareActive(),
              enabled: state.enabled,
              mode: state.mode,
              brightness: state.brightness,
              contrast: state.contrast,
              showQuickButton: state.showQuickButton,
            });
          if (isScreenShareActive()) reply();
          else if (window === window.top)
            setTimeout(reply, 300); // give a frame that shows something the chance to answer first
          else return false;
        }
        return true;
      });
    }
  } catch (_) {}

  // Direct keyboard shortcut listener (Alt + Shift + D)
  window.addEventListener('keydown', (e) => {
    if (e.altKey && e.shiftKey && (e.key === 'D' || e.key === 'd' || e.code === 'KeyD')) {
      e.preventDefault();
      toggleDarkMode();
    }
  });

  // Initialize and observe dynamic DOM changes
  loadSettings();

  // Watch for slide changes, page navigation, and presentations
  let debounceTimer = null;
  const observer = new MutationObserver(() => {
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      injectQuickButton();
      applyDarkMode();
    }, 80);
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
})();
