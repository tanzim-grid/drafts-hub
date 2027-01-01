/* Drafts Hub board extras for direct board links: DoT cards, + Add more slots, DoT self-rating, Approved bar, 7-day tabs, undo, cloud sync.
   Version 5689957aaa built 2027-01-01 08:27Z from the hub source. No secrets in this file: the cloud client config
   is read from the board page itself at runtime. If this file fails to load or throws, the board works exactly as before. */
(function () {
  try {
    if (window.__hubExtLoaded) return;
    var p = location.pathname;
    var id = /^\/draft-posts\//.test(p) ? 'hugeicons' : /^\/siam-drafts-app\//.test(p) ? 'siam' : /^\/noman-drafts\//.test(p) ? 'noman' : /^\/masum-linkedin-drafts\//.test(p) ? 'linkedin' : null;
    if (!id) return;
    try { if (window.top !== window && /^\/drafts-hub(\/|$)/.test(window.top.location.pathname)) return; } catch (eTop) {}   // inside the hub: the hub applies the same extras itself
    try { if (window.top !== window && /hub-snap/.test(location.hash)) return; } catch (eSnap) {}   // hidden snapshot frame used by the Approved bar: stay out of it
    window.__hubExtLoaded = id; window.__hubExtVersion = '5689957aaa';
    window.__HUB_EXT_BOARD__ = id;
    window.__HUB_EXT_CSS__ = ".hub-drag-layer{ position:fixed;inset:0;z-index:40; cursor:grabbing; background:transparent; } .hub-drag-ghost{ position:fixed;z-index:50;pointer-events:none; width:min(320px,70vw); max-height:140px;overflow:hidden; padding:10px 12px; border-radius:12px; background:#1a1d24ee; color:#f0f2f6; border:1px solid rgba(255,255,255,.14); box-shadow:0 16px 40px #00000066; font:600 12.5px/1.4 Inter,ui-sans-serif,system-ui,sans-serif; opacity:.96; } .hub-drag-ghost small{display:block;color:#8e98aa;font-weight:560;margin-bottom:4px} .hub-edge{ position:fixed;top:0;bottom:0;width:60px;z-index:45; pointer-events:none;opacity:0;transition:opacity .18s ease; display:flex;align-items:center;justify-content:center; } .hub-edge.is-armed{opacity:1} .hub-edge-left{left:0;background:linear-gradient(to right, color-mix(in srgb, var(--hub-focus) 38%, transparent), transparent)} .hub-edge-right{right:0;background:linear-gradient(to left, color-mix(in srgb, var(--hub-focus) 38%, transparent), transparent)} .hub-edge-arrow{ width:32px;height:32px;border-radius:999px; display:flex;align-items:center;justify-content:center; background:color-mix(in srgb, var(--hub-focus) 88%, #111); color:#082026;font:700 22px/1 Inter,ui-sans-serif,system-ui,sans-serif; box-shadow:0 6px 18px #00000055; } .hub-toast{ position:fixed;left:50%;bottom:24px;transform:translateX(-50%); z-index:60;display:none;align-items:center;gap:10px; max-width:min(520px,calc(100vw - 24px)); padding:10px 12px 10px 14px;border-radius:12px; background:#1a1d24f2;color:#f0f2f6; border:1px solid rgba(255,255,255,.12); box-shadow:0 12px 32px #00000066; font:600 13px/1.35 Inter,ui-sans-serif,system-ui,sans-serif; } .hub-toast.is-on{display:flex} .hub-toast button{ appearance:none;border:0;background:var(--hub-focus);color:#082026; font:700 12px/1 Inter,ui-sans-serif,system-ui,sans-serif; padding:6px 10px;border-radius:8px;cursor:pointer;white-space:nowrap; } body.hub-dragging{cursor:grabbing} body.hub-dragging .hub-dock{z-index:46} body.hub-dragging .hub-frame{pointer-events:none} .hub-move-popover{ position:fixed; z-index:80; min-width:180px; max-width:min(260px,calc(100vw - 16px)); padding:4px; border-radius:10px; background:var(--hub-sel-bg,#1a1d24f5); color:var(--hub-sel-color,#f0f2f6); border:1px solid var(--hub-pill-border-color,rgba(255,255,255,.14)); box-shadow:0 16px 36px #00000059, var(--hub-pill-shadow,none); font:600 13px/1.3 Inter,ui-sans-serif,system-ui,sans-serif; } .hub-move-popover[hidden]{display:none !important} .hub-move-popover button{ display:block;width:100%;text-align:left; appearance:none;border:0;background:transparent; color:inherit;font:inherit;padding:8px 10px;border-radius:7px;cursor:pointer; } .hub-move-popover button:hover:not(:disabled), .hub-move-popover button:focus-visible:not(:disabled){background:var(--hub-tab-hover-bg,rgba(255,255,255,.1));outline:none} .hub-move-popover button:disabled{opacity:.42;cursor:default}";
  } catch (e0) { return; }
  try {
(function () {
    var EXT = (typeof window.__HUB_EXT_BOARD__ === 'string') ? window.__HUB_EXT_BOARD__ : null;   // set only by board-ext.js on a direct board link; null in the hub
    var STORAGE_KEY = 'drafts-hub-tab';
    var SPACER_ID = 'drafts-hub-spacer';
    var CONFIG = {
      hugeicons: 'https://tanzim-grid.github.io/draft-posts/',
      siam: 'https://tanzim-grid.github.io/siam-drafts-app/',
      noman: '',
      linkedin: ''
    };
    var TABS = [
      { id: 'hugeicons', label: 'Hugeicons', short: 'Hugeicons' },
      { id: 'siam', label: 'Masum Parvej', short: 'Masum Parvej' },
      { id: 'noman', label: 'Noman', short: 'Noman' },
      { id: 'linkedin', label: 'Masum LinkedIn', short: 'LinkedIn' }
    ];
    var DEFAULT_TAB = 'hugeicons';
    var frames = {};
    var loaded = {};
    var failed = {};
    var active = null;
    var watchers = {};
    var layoutRaf = 0;
    var tablist = document.querySelector('.hub-tabs');
    var framesEl = document.getElementById('hub-frames');
    var openBtn = document.getElementById('hub-open');
    var dockEl = document.getElementById('hub-dock');

    function dhakaToday() {
      return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(new Date());
    }
    function isUrl(value) {
      return typeof value === 'string' && /^https:\/\/tanzim-grid\.github\.io\//.test(value);
    }
    function tabIds() { return TABS.map(function (t) { return t.id; }); }
    function validId(id) { return tabIds().indexOf(id) !== -1; }

    function readHash() {
      var h = (location.hash || '').replace(/^#/, '').trim();
      return validId(h) ? h : null;
    }
    function readSaved() {
      try {
        var s = localStorage.getItem(STORAGE_KEY);
        return validId(s) ? s : null;
      } catch (e) { return null; }
    }
    function save(id) {
      try { localStorage.setItem(STORAGE_KEY, id); } catch (e) {}
    }

    function linkedinUrl() {
      var dated = 'https://tanzim-grid.github.io/masum-linkedin-drafts/' + dhakaToday() + '.html';
      return dated;
    }

    function resolveInitialUrls() {
      if (!isUrl(CONFIG.linkedin)) CONFIG.linkedin = linkedinUrl();
      var todayLi = linkedinUrl();
      if (CONFIG.linkedin !== todayLi) {
        CONFIG._linkedinFallback = CONFIG.linkedin;
        CONFIG.linkedin = todayLi;
      }
    }

    function setOpenHref(id) {
      var url = CONFIG[id];
      var meta = TABS.filter(function (t) { return t.id === id; })[0] || {};
      if (isUrl(url)) {
        openBtn.href = url;
        openBtn.setAttribute('aria-label', 'Open ' + (meta.label || 'this board') + ' in a new tab');
        openBtn.setAttribute('title', 'Open ' + (meta.label || 'this board') + ' in a new tab');
      } else {
        openBtn.href = '#';
      }
    }

    function showFallback(id, message) {
      var panel = document.getElementById('fallback-' + id);
      if (!panel) return;
      var link = panel.querySelector('a');
      if (link && isUrl(CONFIG[id])) link.href = CONFIG[id];
      if (message) {
        var p = panel.querySelector('p');
        if (p) p.textContent = message;
      }
      panel.classList.add('is-visible');
    }

    function hideFallback(id) {
      var panel = document.getElementById('fallback-' + id);
      if (panel) panel.classList.remove('is-visible');
    }

    function iframeDoc(iframe) {
      try { return iframe && iframe.contentDocument; } catch (e) { return null; }
    }
    function iframeWin(iframe) {
      try { return iframe && iframe.contentWindow; } catch (e) { return null; }
    }

    function isLightColor(c) {
      if (!c || c === 'transparent') return false;
      var s = String(c).match(/color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/i);
      if (s) return (0.2126 * +s[1] + 0.7152 * +s[2] + 0.0722 * +s[3]) > 0.6;
      var m = String(c).match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
      if (!m) return false;
      var r = +m[1], g = +m[2], b = +m[3];
      if (r <= 1 && g <= 1 && b <= 1) return (0.2126 * r + 0.7152 * g + 0.0722 * b) > 0.6;
      return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.6;
    }

    var COMPACT_CSS = (
      '.hg-day-tabs{' +
        'margin:10px 0 0 0 !important;' +
        'padding:3px !important;' +
        'border-radius:12px !important;' +
        'width:max-content;' +
        'max-width:100%;' +
      '}' +
      '.hg-day-tabs .hg-day-tab{' +
        'min-height:27px !important;' +
        'padding:0 11px !important;' +
        'font-size:11px !important;' +
        'border-radius:8px !important;' +
      '}' +
      '.hg-subtitle + .hg-day-tabs + .hg-toolbar-primary,' +
      '.hg-title + .hg-day-tabs + .hg-toolbar-primary{margin-top:14px !important;}' +
      '@media (max-width:430px){' +
        '.hg-day-tabs{padding:2px !important;border-radius:10px !important;}' +
        '.hg-day-tabs .hg-day-tab{min-height:26px !important;padding:0 9px !important;font-size:10.5px !important;}' +
      '}'
    );

    function injectCompactStyles(doc) {
      if (!doc) return;
      var el = doc.getElementById('drafts-hub-daytabs');
      if (!el) {
        el = doc.createElement('style');
        el.id = 'drafts-hub-daytabs';
        (doc.head || doc.documentElement).appendChild(el);
      }
      if (el.textContent !== COMPACT_CSS) el.textContent = COMPACT_CSS;
    }

    function relocateDayTabs(doc) {
      if (!doc) return false;
      var days = Array.prototype.slice.call(doc.querySelectorAll('.hg-day-tabs'));
      if (!days.length) return false;
      var navHost = doc.getElementById('hg-nav-dates');
      if (navHost) {                                   // sidebar Dates section owns the day tabs: never pull them back under the subtitle
        for (var h = 0; h < days.length; h++) if (days[h].parentNode !== navHost) navHost.appendChild(days[h]);
        injectCompactStyles(doc);
        return true;
      }
      var sub = doc.querySelector('.hg-subtitle') || doc.querySelector('.hg-title');
      if (!sub || !sub.parentNode) return false;
      var keep = null;
      for (var i = 0; i < days.length; i++) {
        if (days[i].previousElementSibling === sub) { keep = days[i]; break; }
      }
      if (!keep) keep = days[days.length - 1];
      for (var j = 0; j < days.length; j++) {
        if (days[j] !== keep) days[j].remove();
      }
      if (keep.previousElementSibling !== sub) {
        var keepPick = keep.nextElementSibling;
        sub.parentNode.insertBefore(keep, sub.nextSibling);
        if (keepPick && keepPick.classList.contains('hub-daypick')) keep.parentNode.insertBefore(keepPick, keep.nextSibling);   // the date picker travels with its tabs
      }
      injectCompactStyles(doc);
      return true;
    }

    function originalPadTop(doc, app) {
      var el = doc.getElementById(SPACER_ID);
      if (el && el.getAttribute('data-pad-top')) return el.getAttribute('data-pad-top');
      return getComputedStyle(app).paddingTop;
    }

    function ensureTopSpace(doc, extra) {
      if (!doc) return;
      var app = doc.querySelector('.hg-app');
      if (!app) return;
      var orig = originalPadTop(doc, app);
      var css = '.hg-app{padding-top: calc(' + orig + ' + ' + Math.ceil(extra) + 'px) !important;}';
      var el = doc.getElementById(SPACER_ID);
      if (!el) {
        el = doc.createElement('style');
        el.id = SPACER_ID;
        el.setAttribute('data-pad-top', orig);
        (doc.head || doc.documentElement).appendChild(el);
      }
      if (!el.getAttribute('data-pad-top')) el.setAttribute('data-pad-top', orig);
      if (el.textContent !== css) el.textContent = css;
    }

    function applyTheme(doc) {
      var tabs = doc && doc.querySelector('.hg-day-tabs');
      var tab = doc && doc.querySelector('.hg-day-tab');
      var sel = doc && (doc.querySelector('.hg-day-tab[aria-current="page"]') || tab);
      if (!tabs || !tab) return;
      var ts = getComputedStyle(tabs);
      var us = getComputedStyle(tab);
      var cs = getComputedStyle(sel);
      function set(k, v) { if (v) dockEl.style.setProperty(k, v); }
      // Colors and chrome only — keep the top board tabs at the original day-tab size,
      // not the compact 85% size used under the title.
      set('--hub-pill-bg', ts.backgroundColor);
      set('--hub-pill-border-color', ts.borderColor);
      set('--hub-pill-shadow', ts.boxShadow);
      set('--hub-tab-color', us.color);
      set('--hub-sel-bg', cs.backgroundColor);
      set('--hub-sel-color', cs.color);
      set('--hub-sel-shadow', cs.boxShadow);
      var light = isLightColor(ts.backgroundColor) || isLightColor(cs.backgroundColor);
      set('--hub-tab-hover-bg', light ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.11)');
      set('--hub-tab-hover-color', cs.color);
      var app = doc.querySelector('.hg-app');
      if (app) {
        var focus = getComputedStyle(app).getPropertyValue('--focus').trim();
        if (focus) set('--hub-focus', focus);
      }
    }

    function fallbackDock() {
      dockEl.classList.remove('is-wrapped');
      var pad = window.innerWidth <= 640 ? 16 : 32;
      var top = window.innerWidth <= 640 ? 22 : 28;
      dockEl.style.top = top + 'px';
      dockEl.style.left = pad + 'px';
      dockEl.style.width = Math.max(0, window.innerWidth - pad * 2) + 'px';
      dockEl.style.height = '';
      dockEl.style.visibility = 'visible';
    }

    function layoutDock() {
      var iframe = frames[active];
      var doc = iframeDoc(iframe);
      if (!iframe || !doc) {
        fallbackDock();
        return;
      }
      relocateDayTabs(doc);
      var app = doc.querySelector('.hg-app');
      if (!app) {
        fallbackDock();
        return;
      }
      applyTheme(doc);
      var ir = iframe.getBoundingClientRect();
      var appR = app.getBoundingClientRect();
      var orig = parseFloat(originalPadTop(doc, app)) || 28;
      var padL = parseFloat(getComputedStyle(app).paddingLeft) || 16;
      var padR = parseFloat(getComputedStyle(app).paddingRight) || 16;
      dockEl.classList.remove('is-wrapped');
      var rowH = Math.max(36, tablist.offsetHeight || 42);
      dockEl.style.setProperty('--hub-row-h', rowH + 'px');
      var gap = 12;
      ensureTopSpace(doc, 0);   // top tab bar removed (Dec 27): no reserved space

      var top = ir.top + appR.top + orig;
      var left = ir.left + appR.left + padL;
      var width = Math.max(0, appR.width - padL - padR);
      if (top + rowH < ir.top + 4 || top > window.innerHeight - 8) {
        dockEl.style.visibility = 'hidden';
        return;
      }
      dockEl.style.visibility = 'visible';
      dockEl.style.visibility = 'visible';
      var openSide = doc.querySelector('#hg-nav-sidebar.is-open, #hub-nav-sidebar.is-open');
      if (openSide) {                                  // sidebar open: keep the tab pill to the right of the sidebar, or hide it if there is no room
        var sr = openSide.getBoundingClientRect();
        var sideMin = ir.left + sr.right + 12;
        if (sr.width > 0 && sr.right > 0 && left < sideMin) {
          if (window.innerWidth - sideMin < 230) {
            dockEl.style.visibility = 'hidden';
            dockEl.setAttribute('data-hub-side-hidden', '1');
            return;
          }
          width = Math.max(0, width - (sideMin - left)); left = sideMin;
        }
      }
      dockEl.removeAttribute('data-hub-side-hidden');
      var logoBtn = doc.querySelector('.hg-logo-btn, .hub-navlogo');
      if (logoBtn) {                                   // keep the hub tab pill clear of the sidebar logo button (top-left)
        var lg = logoBtn.getBoundingClientRect();
        if (lg.width > 0) {
          var minLeft = ir.left + lg.right + 12;
          if (left < minLeft) { width = Math.max(0, width - (minLeft - left)); left = minLeft; }
        }
      }
      dockEl.style.top = top + 'px';
      dockEl.style.left = left + 'px';
      dockEl.style.width = width + 'px';
      dockEl.style.height = rowH + 'px';
    }

    function scheduleLayout() {
      if (EXT) return;
      if (layoutRaf) return;
      layoutRaf = requestAnimationFrame(function () {
        layoutRaf = 0;
        try { layoutDock(); } catch (e) {}
      });
    }

    function detachWatchers(id) {
      var w = watchers[id];
      if (!w) return;
      try { w.win.removeEventListener('scroll', w.onChange, true); } catch (e) {}
      try { w.win.removeEventListener('resize', w.onChange); } catch (e) {}
      try { if (w.mo) w.mo.disconnect(); } catch (e) {}
      try { if (w.ro) w.ro.disconnect(); } catch (e) {}
      if (w.poll) clearInterval(w.poll);
      delete watchers[id];
    }

    function attachWatchers(id) {
      if (EXT) return;
      var iframe = frames[id];
      var win = iframeWin(iframe);
      var doc = iframeDoc(iframe);
      if (!win || !doc || !doc.documentElement) return;
      detachWatchers(id);
      var onChange = function () { if (active === id) scheduleLayout(); };
      win.addEventListener('scroll', onChange, true);
      win.addEventListener('resize', onChange);
      var mo = new MutationObserver(onChange);
      mo.observe(doc.documentElement, { attributes: true, childList: true, subtree: true, attributeFilter: ['class', 'style'] });
      var ro = null;
      if (typeof ResizeObserver !== 'undefined' && doc.documentElement) {
        ro = new ResizeObserver(onChange);
        ro.observe(doc.documentElement);
        var day = doc.querySelector('.hg-day-tabs');
        if (day) ro.observe(day);
      }
      var n = 0;
      var poll = setInterval(function () {
        onChange();
        if (++n >= 40) clearInterval(poll);
      }, 200);
      watchers[id] = { onChange: onChange, win: win, mo: mo, ro: ro, poll: poll };
    }

    function build() {
      TABS.forEach(function (tab) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'hub-tab';
        btn.id = 'tab-' + tab.id;
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-controls', 'frame-' + tab.id);
        btn.setAttribute('aria-selected', 'false');
        btn.setAttribute('tabindex', '-1');
        var full = document.createElement('span');
        full.className = 'full';
        full.textContent = tab.label;
        var short = document.createElement('span');
        short.className = 'short';
        short.textContent = tab.short || tab.label;
        btn.appendChild(full);
        btn.appendChild(short);
        btn.addEventListener('click', function () { activate(tab.id, true); });
        tablist.appendChild(btn);

        var iframe = document.createElement('iframe');
        iframe.className = 'hub-frame';
        iframe.id = 'frame-' + tab.id;
        iframe.setAttribute('title', tab.label + ' drafts');
        iframe.setAttribute('referrerpolicy', 'no-referrer');
        iframe.setAttribute('allow', 'clipboard-write; web-share');
        iframe.setAttribute('role', 'tabpanel');
        iframe.setAttribute('aria-labelledby', 'tab-' + tab.id);
        iframe.addEventListener('error', function () {
          failed[tab.id] = true;
          showFallback(tab.id, 'This board could not be shown here. Open it in a new tab.');
        });
        iframe.addEventListener('load', function () {
          refreshBoard(tab.id);
          if (active === tab.id) {
            attachWatchers(tab.id);
            scheduleLayout();
          }
        });
        framesEl.appendChild(iframe);
        frames[tab.id] = iframe;

        var panel = document.createElement('div');
        panel.className = 'hub-fallback';
        panel.id = 'fallback-' + tab.id;
        panel.innerHTML = '<p>This board could not be shown here. Open it in a new tab.</p><a href="#" target="_blank" rel="noopener noreferrer">Open board</a>';
        framesEl.appendChild(panel);
      });

      tablist.addEventListener('keydown', function (e) {
        var ids = tabIds();
        var i = ids.indexOf(active);
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault(); activate(ids[(i + 1) % ids.length], true);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault(); activate(ids[(i - 1 + ids.length) % ids.length], true);
        } else if (e.key === 'Home') {
          e.preventDefault(); activate(ids[0], true);
        } else if (e.key === 'End') {
          e.preventDefault(); activate(ids[ids.length - 1], true);
        }
      });
    }

    function loadFrame(id) {
      if (EXT) return;
      var iframe = frames[id];
      var url = CONFIG[id];
      if (id === 'linkedin' && !loaded[id] && !CONFIG._liChecked && isUrl(CONFIG._linkedinFallback)) return;   // wait for the dated-page check (confirmLinkedin loads it)
      if (!iframe || loaded[id] || !isUrl(url)) {
        if (!isUrl(url)) showFallback(id, 'This board is not available yet.');
        if (loaded[id]) {
          attachWatchers(id);
          scheduleLayout();
          refreshBoard(id);
        }
        return;
      }
      hideFallback(id);
      iframe.src = url;
      loaded[id] = true;
    }

    function activate(id, persist, opts) {
      if (EXT) return;
      if (!validId(id)) id = DEFAULT_TAB;
      opts = opts || {};
      active = id;
      if (persist) {
        save(id);
        if (location.hash !== '#' + id) {
          try { history.replaceState(null, '', '#' + id); } catch (e) { location.hash = id; }
        }
      }
      TABS.forEach(function (tab) {
        var on = tab.id === id;
        var btn = document.getElementById('tab-' + tab.id);
        var iframe = frames[tab.id];
        btn.setAttribute('aria-selected', on ? 'true' : 'false');
        btn.setAttribute('tabindex', on ? '0' : '-1');
        if (on) btn.focus({ preventScroll: true });
        iframe.classList.toggle('is-active', on);
        var panel = document.getElementById('fallback-' + tab.id);
        if (panel && !failed[tab.id]) panel.classList.toggle('is-visible', false);
      });
      setOpenHref(id);
      if (!opts.deferLoad) loadFrame(id);
      if (failed[id]) showFallback(id);
      scheduleLayout();
      refreshBoard(id);
    }

    async function refreshNoman() {
      var fallback = CONFIG.noman;
      if (loaded.noman) return;
      var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 3500);
      try {
        var res = await fetch('https://api.github.com/repos/tanzim-grid/noman-drafts/commits?per_page=8', {
          headers: { 'Accept': 'application/vnd.github+json' },
          signal: ctrl ? ctrl.signal : undefined
        });
        if (!res.ok) throw new Error('commits');
        var commits = await res.json();
        for (var i = 0; i < commits.length; i++) {
          var d = await fetch('https://api.github.com/repos/tanzim-grid/noman-drafts/commits/' + commits[i].sha, {
            headers: { 'Accept': 'application/vnd.github+json' },
            signal: ctrl ? ctrl.signal : undefined
          });
          if (!d.ok) continue;
          var body = await d.json();
          var added = (body.files || []).filter(function (f) {
            return f.status === 'added' && /^[a-f0-9]{16,}\.html$/.test(f.filename || '');
          });
          if (added.length) {
            var url = 'https://tanzim-grid.github.io/noman-drafts/' + added[0].filename;
            if (isUrl(url)) CONFIG.noman = url;
            break;
          }
        }
      } catch (e) {
        CONFIG.noman = fallback;
      } finally {
        clearTimeout(timer);
      }
      if (active === 'noman' && !loaded.noman) {
        setOpenHref('noman');
        loadFrame('noman');
      }
    }

    async function confirmLinkedin() {
      var today = linkedinUrl();
      var fallback = CONFIG._linkedinFallback;
      if (CONFIG.linkedin === today) {
        try {
          var r = await fetch(today, { method: 'HEAD' });
          if (!r.ok && isUrl(fallback)) CONFIG.linkedin = fallback;
        } catch (e) {
          if (isUrl(fallback)) CONFIG.linkedin = fallback;
        }
      }
      CONFIG._liChecked = true;
      if (active === 'linkedin' && !loaded.linkedin) {
        setOpenHref('linkedin');
        loadFrame('linkedin');
      }
    }


    var MOVES_KEY = 'drafts-hub-moves';

    var MINE_KEY = 'drafts-hub-mine';
    var MINE_CSS = (
      '.hub-add-tile{' +
        'appearance:none;-webkit-appearance:none;' +
        'display:flex;align-items:center;justify-content:center;' +
        'width:100%;min-height:180px;height:100%;align-self:stretch;' +
        'margin:0;padding:16px;border-radius:18px;' +
        'border:1.5px dashed rgba(128,128,128,.32);' +
        'border-color:color-mix(in srgb,currentColor 22%,transparent);' +
        'background:transparent;color:inherit;opacity:.52;' +
        'cursor:pointer;box-sizing:border-box;' +
        'transition:opacity .15s ease,border-color .15s ease,background-color .15s ease' +
      '}' +
      '.hub-add-tile:hover,.hub-add-tile:focus-visible{' +
        'opacity:.92;' +
        'background:rgba(128,128,128,.05);' +
        'background:color-mix(in srgb,currentColor 4%,transparent);' +
        'border-color:color-mix(in srgb,currentColor 42%,transparent);' +
        'outline:none' +
      '}' +
      '.hub-add-tile-plus{display:inline-flex;align-items:center;justify-content:center;pointer-events:none}' +
      '.hg-card.hub-mine-card{display:flex;flex-direction:column}' +
      '.hg-card.hub-mine-card .hub-mine-del{' +
        'appearance:none;-webkit-appearance:none;border:0;background:transparent;color:inherit;' +
        'opacity:.58;cursor:pointer;font:600 13px/1 inherit;' +
        'width:24px;height:24px;padding:0;border-radius:7px;' +
        'display:inline-flex;align-items:center;justify-content:center' +
      '}' +
      '.hg-card.hub-mine-card .hub-mine-del:hover,.hg-card.hub-mine-card .hub-mine-del:focus-visible{' +
        'opacity:1;background:rgba(128,128,128,.12);background:color-mix(in srgb,currentColor 10%,transparent);outline:none' +
      '}' +
      '.hg-card.hub-mine-card .hub-mine-textarea{' +
        'display:block;width:100%;min-height:96px;flex:1 1 auto;resize:vertical;' +
        'border:0;outline:none;background:transparent;color:inherit;' +
        'font:inherit;line-height:inherit;letter-spacing:inherit;' +
        'padding:0;margin:0;box-sizing:border-box' +
      '}' +
      '.hg-card.hub-mine-card .hub-mine-textarea::placeholder{color:currentColor;opacity:.4}'
    );

    function injectMineStyles(doc) {
      if (!doc) return;
      var el = doc.getElementById('drafts-hub-mine-style');
      if (!el) {
        el = doc.createElement('style');
        el.id = 'drafts-hub-mine-style';
        (doc.head || doc.documentElement).appendChild(el);
      }
      if (el.textContent !== MINE_CSS) el.textContent = MINE_CSS;
    }

    function readMineStore() {
      try {
        var v = JSON.parse(localStorage.getItem(MINE_KEY) || 'null');
        if (v && typeof v === 'object' && v.slots && typeof v.slots === 'object') return v;
      } catch (e) {}
      return { version: 1, slots: {} };
    }

    function writeMineStore(store, quiet) {
      try { localStorage.setItem(MINE_KEY, JSON.stringify(store)); } catch (e) {}
      if (!quiet && typeof syncMarkDirty === 'function') syncMarkDirty();
    }

    function mineDayKey(doc) {
      if (!doc) return dhakaToday();
      var isoRe = /(\d{4}-\d{2}-\d{2})/;
      function pick(val) {
        var m = val && isoRe.exec(String(val));
        return m ? m[1] : '';
      }
      var app = doc.querySelector('.hg-app');
      var got = pick(app && (app.getAttribute('data-date') || app.getAttribute('data-day')));
      if (got) return got;
      var activeTab = doc.querySelector('.hg-day-tabs .hg-day-tab[aria-current="page"], .hg-day-tabs .hg-day-tab[aria-selected="true"], .hg-day-tabs .hg-day-tab.is-active');
      got = pick(activeTab && (activeTab.getAttribute('data-date') || activeTab.getAttribute('data-day') || activeTab.getAttribute('href')));
      if (got) return got;
      var sub = doc.querySelector('.hg-subtitle');
      got = pick(sub && sub.textContent);
      if (got) return got;
      try {
        got = pick((doc.defaultView && doc.defaultView.location && doc.defaultView.location.href) || doc.URL);
        if (got) return got;
      } catch (e) {}
      return dhakaToday();
    }

    function mineSlotKey(slotEl, slotIdx) {
      if (!slotEl) return String(slotIdx + 1);
      var ds = slotEl.getAttribute('data-slot') || slotEl.getAttribute('data-slot-id');
      if (ds && String(ds).trim()) return String(ds).trim();
      var num = slotEl.querySelector('.hg-slot-num');
      if (num && String(num.textContent || '').trim()) return String(num.textContent || '').trim();
      var firstCard = slotEl.querySelector('.hg-card[data-card-id]:not(.hub-mine-card)');
      if (firstCard) {
        var cid = firstCard.getAttribute('data-card-id') || '';
        var prefix = cid.split('-')[0];
        if (prefix) return prefix;
      }
      return String(slotIdx + 1);
    }

    function mineBucketKey(boardId, dayKey, slotKey) {
      return boardId + '::' + dayKey + '::' + slotKey;
    }

    var scrollGuard = 0, scrollSnap = null;
    function snapshotScroll(doc) {
      var out = [];
      if (!doc) return out;
      var w = doc.defaultView;
      var se = doc.scrollingElement || doc.documentElement;
      if (se) out.push({ el: se, x: se.scrollLeft, y: se.scrollTop });
      if (w) out.push({ win: w, x: w.pageXOffset || 0, y: w.pageYOffset || 0 });
      var nodes = doc.querySelectorAll('.hg-forlater, .hg-forlater-list, .hg-app, .hub-uslots, .hr-body, .hr-list, .hg-card-grid');
      for (var i = 0; i < nodes.length; i++) {
        if (nodes[i].scrollTop || nodes[i].scrollLeft) out.push({ el: nodes[i], x: nodes[i].scrollLeft, y: nodes[i].scrollTop });
      }
      return out;
    }
    function restoreScroll(snap) {
      if (!snap) return;
      for (var i = 0; i < snap.length; i++) {
        var s = snap[i];
        try {
          if (s.win) s.win.scrollTo(s.x, s.y);
          else { s.el.scrollLeft = s.x; s.el.scrollTop = s.y; }
        } catch (e) {}
      }
    }
    function withPreservedScroll(doc, fn) {
      var first = scrollGuard === 0;
      if (first) {
        scrollSnap = snapshotScroll(doc).concat(snapshotScroll(document));
      } else if (doc) {
        scrollSnap = (scrollSnap || []).concat(snapshotScroll(doc));
      }
      scrollGuard++;
      try { return fn(); }
      finally {
        scrollGuard--;
        if (scrollGuard === 0) { restoreScroll(scrollSnap); scrollSnap = null; }
      }
    }
    function autoResizeTextarea(ta) {
      if (!ta) return;
      var fk = ta.value.length + '|' + ta.clientWidth + '|' + ta.value.slice(-24);
      if (ta._hubFit === fk && ta.style.height) return;
      ta._hubFit = fk;
      var needed = Math.max(96, ta.scrollHeight);
      var cur = ta.offsetHeight;
      if (ta.style.height && cur >= needed - 1 && cur <= needed + 1) return;
      if (cur && needed > cur + 1) { ta.style.height = needed + 'px'; return; }
      var doc = ta.ownerDocument, se = doc && (doc.scrollingElement || doc.documentElement);
      var x = se ? se.scrollLeft : 0, y = se ? se.scrollTop : 0;
      ta.style.height = 'auto';
      ta.style.height = Math.max(96, ta.scrollHeight) + 'px';
      if (se) { se.scrollLeft = x; se.scrollTop = y; }
    }

    function copyTextToClipboard(doc, text) {
      text = String(text || '');
      function fallback() {
        try {
          var tmp = doc.createElement('textarea');
          tmp.value = text;
          tmp.setAttribute('readonly', '');
          tmp.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0';
          (doc.body || doc.documentElement).appendChild(tmp);
          tmp.select();
          doc.execCommand('copy');
          tmp.remove();
        } catch (e) {}
      }
      try {
        var nav = (doc.defaultView && doc.defaultView.navigator) || navigator;
        if (nav && nav.clipboard && nav.clipboard.writeText) {
          nav.clipboard.writeText(text).catch(fallback);
          return;
        }
      } catch (e) {}
      fallback();
    }

    /* ---- DoT cards (formerly "Mine"): stored in drafts-hub-mine (key unchanged), synced in hub-slots doc.mine ---- */
    function cloneJ(v) { try { return v == null ? v : JSON.parse(JSON.stringify(v)); } catch (e) { return null; } }
    function mineFind(store, bucketKey, cardId) {
      var arr = store.slots[bucketKey];
      if (!Array.isArray(arr)) return null;
      for (var i = 0; i < arr.length; i++) if (arr[i] && arr[i].id === cardId) return arr[i];
      return null;
    }
    function normSelf(v, why) {
      var s = 0, w = '';
      if (typeof v === 'number' || typeof v === 'string') s = Number(v) | 0;
      else if (v && typeof v === 'object') { s = Number(v.s != null ? v.s : (v.stars != null ? v.stars : v.rating)) | 0; w = v.why != null ? v.why : (v.note || ''); }
      if (why != null && why !== '') w = why;
      s = s >= 1 && s <= 5 ? s : 0;
      w = clipStr(w, 600);
      if (!s && !w) return null;
      var o = { s: s, why: w };
      if (v && typeof v === 'object' && Number(v.at)) o.at = Number(v.at);
      return o;
    }
    function patchMine(bucketKey, cardId, fn, opts) {
      opts = opts || {};
      var store = readMineStore(), it = mineFind(store, bucketKey, cardId);
      if (!it || (it.deleted && !opts.allowDeleted)) return false;
      if (!it.flags || typeof it.flags !== 'object') it.flags = {};
      var before = cloneJ(it);
      fn(it);
      Object.keys(it.flags).forEach(function (k) { if (!it.flags[k]) delete it.flags[k]; });
      if (it.self) { it.self = normSelf(it.self); if (!it.self) delete it.self; }
      it.updatedAt = Date.now();
      writeMineStore(store);
      var bp = bucketKey.split('::');
      logMineDiff(bp[0], bp[1], cardId, before, it);
      if (!opts.noHist) histRecord({ kind: 'mine', b: bp[0], d: bp[1], sk: bp[2], bucket: bucketKey, tid: cardId, before: before, after: cloneJ(it), label: opts.label || '' });
      return true;
    }
    function logMineDiff(b, d, id, p, a) {
      try {
        var ev = function (k, v) { var e = { b: b, d: d, s: id, r: 'DoT', k: k }; if (v != null) e.v = v; logEvent(e); };
        if ((a.text || '') !== (p.text || '')) ev('mine_edited', String(a.text || '').slice(0, 200));
        if (!!a.deleted !== !!p.deleted) ev(a.deleted ? 'mine_deleted' : 'mine_restored');
        var fa = a.flags || {}, fp = p.flags || {};
        Object.keys(LOG_FLAGS).forEach(function (x) { if (!!fa[x] === !!fp[x]) return; var nm = LOG_FLAGS[x][fa[x] ? 0 : 1]; if (nm) ev(nm); });
        var sa = a.self || {}, sp = p.self || {};
        if ((sa.s | 0) !== (sp.s | 0)) ev('self_rated', sa.s | 0);
        if ((sa.why || '') !== (sp.why || '')) ev('self_note', String(sa.why || '').slice(0, 200));
      } catch (x) {}
    }
    function updateMineCardText(bucketKey, cardId, text) {
      patchMine(bucketKey, cardId, function (it) { it.text = text; }, { label: 'edit' });
    }
    function deleteMineCard(boardId, bucketKey, cardId) {
      patchMine(bucketKey, cardId, function (it) { it.deleted = true; }, { label: 'delete' });
      applyMoves(boardId);
    }
    function mineSetFlag(boardId, bucketKey, cardId, flag, val) {
      patchMine(bucketKey, cardId, function (it) { if (val) it.flags[flag] = 1; else delete it.flags[flag]; }, { label: flag });
      applyMoves(boardId);
    }
    function mineSlotNum(slotKey) { return /^u-/.test(slotKey) ? String(slotNumber(slotKey.slice(2))) : String(slotKey); }
    function mineCid(bucketKey, item) {
      var sk = String(bucketKey).split('::')[2] || '0';
      return mineSlotNum(sk) + '-M' + String(item.id).replace(/^mine-/, '').replace(/[^A-Za-z0-9]/g, '');
    }
    function slotPostOf(slotEl) {
      var h = slotEl && slotEl.querySelector('.hg-slot-heading');
      if (!h) return '';
      var t = typeof h.value === 'string' ? h.value : (h.textContent || '');
      return String(t).replace(/^Slot\s*\d+\s*\u00b7\s*/i, '').trim();
    }
    function writeLaterEntry(doc, boardId, uid, entry, on) {
      var w = doc.defaultView, k = boardLaterKey(boardId);
      var items = readLater(doc, boardId), prev = items[uid], now = Date.now();
      if (on) {
        var next = Object.assign({ uid: uid }, entry, { savedAt: Math.max(now, (Number(prev && prev.removedAt) || 0) + 1) });
        if (prev && prev.removedAt) next.removedAt = prev.removedAt;
        if (prev) Object.keys(prev).forEach(function (p) { if (!(p in next)) next[p] = prev[p]; });
        items[uid] = next;
      } else if (prev) {
        items[uid] = Object.assign({}, prev, { removedAt: Math.max(now, (Number(prev.savedAt) || 0) + 1) });
      } else return false;
      try { w.localStorage.setItem(k, JSON.stringify({ version: 1, items: items })); } catch (e) {}
      pokeLater(doc, boardId);
      laterEnsure(doc, boardId, uid, items[uid], !!on);
      return true;
    }
    /* The board's own For later script keeps a copy in memory and can write it back a few ms after we saved (a cloud merge that started earlier),
       which silently drops the card we just saved/removed. Re-assert our change unless somebody made a newer one. */
    var laterWant = {}, laterWatchTimer = 0;
    function laterEnsure(doc, boardId, uid, entry, on) {
      laterWant[boardId + '|' + uid] = { doc: doc, b: boardId, uid: uid, entry: entry, on: on, until: Date.now() + 10 * 60 * 1000 };
      laterCheckAll();
      [120, 380, 900, 1800].forEach(function (g) { setTimeout(laterCheckAll, g); });
      if (!laterWatchTimer) laterWatchTimer = setInterval(laterCheckAll, 1500);
    }
    function laterCheckAll() {
      var now = Date.now(), any = false;
      Object.keys(laterWant).forEach(function (k) {
        var w = laterWant[k];
        if (now > w.until) { delete laterWant[k]; return; }
        any = true;
        try {
          var d = w.doc, win = d && d.defaultView; if (!win || !win.localStorage) { delete laterWant[k]; return; }
          var ours = Math.max(Number(w.entry.savedAt) || 0, Number(w.entry.removedAt) || 0);
          var cur = readLater(d, w.b), e = cur[w.uid];
          var isOn = !!e && (Number(e.savedAt) || 0) > (Number(e.removedAt) || 0);
          var theirs = e ? Math.max(Number(e.savedAt) || 0, Number(e.removedAt) || 0) : 0;
          if (theirs > ours) { delete laterWant[k]; return; }       // somebody (you, in the For later drawer) changed it after us: stop
          if (isOn !== w.on) {
            cur[w.uid] = w.entry;
            win.localStorage.setItem(boardLaterKey(w.b), JSON.stringify({ version: 1, items: cur }));
            pokeLater(d, w.b);
          }
        } catch (e2) {}
      });
      if (!any && laterWatchTimer) { clearInterval(laterWatchTimer); laterWatchTimer = 0; }
    }
    function mineSetLater(doc, boardId, bucketKey, slotEl, item, on) {
      var bp = bucketKey.split('::'), day = bp[1], cid = mineCid(bucketKey, item);
      writeLaterEntry(doc, boardId, day + ':' + cid, {
        cardId: cid, boardDate: day, slot: mineSlotNum(bp[2]), label: 'DoT', post: slotPostOf(slotEl), type: 'DoT card',
        text: item.text || '', approved: !!(item.flags && item.flags.a)
      }, on);
      patchMine(bucketKey, item.id, function (it) { if (on) it.flags.l = 1; else delete it.flags.l; }, { label: 'later' });
      applyMoves(boardId);
    }
    function boardQuoteUrl(doc, boardId, slotKey, slot) {
      if (boardId === 'linkedin') return '';
      var re = /^https:\/\/(x|twitter)\.com\/[A-Za-z0-9_]{1,15}\/status\/\d+\/?$/;
      if (slot) { var l = String(slot.link || '').trim(); return re.test(l) ? l : ''; }
      try {
        var u = doc.defaultView.eval('(function(n){try{var c=(typeof CONTEXT!=="undefined"&&CONTEXT)?CONTEXT[n]:null;return c&&c.xUrl?String(c.xUrl):"";}catch(e){return "";}})(' + JSON.stringify(String(slotKey)) + ')');
        return re.test(u) ? u : '';
      } catch (e) { return ''; }
    }
    function quotedText(t, url, on) { return on && url ? String(t || '').replace(/\s+$/, '') + '\n\n' + url : String(t || ''); }
    function xPostHref(text) { return 'https://x.com/intent/post?text=' + encodeURIComponent(text || ''); }
    function fbBag(doc, b, day) {
      try {
        var pre = NAT_PRE[b] || FB_PRE[b];
        if (!pre || !doc || !doc.defaultView) return {};
        return JSON.parse(doc.defaultView.localStorage.getItem(pre + 'feedback-' + day) || '{}') || {};
      } catch (e) { return {}; }
    }
    function itemQuote(doc, b, it) {
      var url = '', on = false, slotKey = it && (it.slot || String(it.cid || '').split('-')[0]);
      if (doc) url = boardQuoteUrl(doc, b, slotKey, null) || '';
      if (it && it.kind === 'mine') {
        var m = it.bucket ? mineFind(readMineStore(), it.bucket, it.mid) : null;
        on = !!(m && m.flags && m.flags.q);
      } else if (it && it.kind === 'uslot') {
        var sls = (readSlotsStore().slots[b + '::' + it.day] || []).filter(function (x) { return x && x.id === it.sid && !x.deleted; })[0];
        on = !!(sls && sls.flags && sls.flags[it.key] && sls.flags[it.key].q);
      } else if (it && doc) {
        var bag = fbBag(doc, b, it.day);
        on = !!(bag[it.cid] && bag[it.cid].quote);
        if (it.open) {
          var card = null;
          try { card = doc.querySelector('.hg-card[data-card-id="' + it.cid + '"]:not(.hub-dot-card)'); } catch (e) {}
          var qb = card && card.querySelector('.hg-quote-toggle');
          if (qb) on = qb.getAttribute('aria-checked') === 'true';
        }
      }
      return { on: !!(on && url), url: url };
    }

    function addMineCard(boardId, slotEl, slotIdx) {
      var doc = iframeDoc(frames[boardId]);
      if (!doc) return;
      var dayKey = mineDayKey(doc);
      var slotKey = mineSlotKey(slotEl, slotIdx);
      var bucketKey = mineBucketKey(boardId, dayKey, slotKey);
      var item = {
        id: 'mine-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6),
        text: '', flags: {},
        createdAt: Date.now(),
        updatedAt: Date.now()
      };
      var store = readMineStore();
      if (!Array.isArray(store.slots[bucketKey])) store.slots[bucketKey] = [];
      store.slots[bucketKey].push(item);
      writeMineStore(store);
      logEvent({ b: boardId, d: dayKey, s: item.id, r: 'DoT', k: 'mine_added' });
      histRecord({ kind: 'mine', b: boardId, d: dayKey, sk: slotKey, bucket: bucketKey, tid: item.id, before: Object.assign(cloneJ(item), { deleted: true }), after: cloneJ(item), label: 'add' });
      applyMoves(boardId);
      var card = doc.querySelector('.hub-mine-card[data-hub-mine-id="' + item.id + '"]');
      var ta = card && card.querySelector('.hub-mine-textarea');
      if (ta) {
        try { ta.focus(); } catch (e) {}
        setTimeout(function () { try { ta.focus(); } catch (e2) {} }, 0);
      }
    }
    function mineSig(item, saved, quoteUrl) {
      var f = item.flags || {}, s = item.self || {};
      return ['M', f.a ? 1 : 0, f.g ? 1 : 0, f.n ? 1 : 0, f.h ? 1 : 0, f.c ? 1 : 0, f.o ? 1 : 0, f.q ? 1 : 0, saved ? 1 : 0, s.s | 0, quoteUrl ? 1 : 0].join('');
    }
    function buildMineCardEl(doc, boardId, bucketKey, item, slotEl) {
      var bp = bucketKey.split('::'), day = bp[1];
      var cid = mineCid(bucketKey, item);
      var saved = laterIsOn(doc, boardId, day + ':' + cid);
      var qurl = boardQuoteUrl(doc, boardId, bp[2], null);
      function cur() { return mineFind(readMineStore(), bucketKey, item.id) || item; }
      var art = buildDotCard(doc, boardId, {
        kind: 'mine', label: 'DoT', text: item.text || '', f: item.flags || {}, curFlags: function () { return cur().flags || {}; }, saved: saved, quoteUrl: qurl,
        cls: 'hg-card hg-card--draft hub-mine-card hub-dot-card', taCls: 'hg-card-text hub-mine-textarea', placeholder: 'Write a draft\u2026',
        onFlag: function (flag, val) { mineSetFlag(boardId, bucketKey, item.id, flag, val); },
        onLater: function (on) { mineSetLater(doc, boardId, bucketKey, slotEl, cur(), on); },
        onText: function (val) { updateMineCardText(bucketKey, item.id, val); },
        onTouch: function (flag) { var c = cur(); if (!(c.flags && c.flags[flag])) patchMine(bucketKey, item.id, function (it) { it.flags[flag] = 1; }, { noHist: true }); },
        onApproveLater: function (on) {
          if (!laterIsOn(doc, boardId, day + ':' + cid)) return;
          var its = readLater(doc, boardId), it = its[day + ':' + cid];
          if (it) { it.approved = on; it.approvedTs = Date.now(); try { doc.defaultView.localStorage.setItem(boardLaterKey(boardId), JSON.stringify({ version: 1, items: its })); } catch (x) {} pokeLater(doc, boardId); }
        },
        onDelete: function () { deleteMineCard(boardId, bucketKey, item.id); },
        self: function () { return cur().self || null; },
        onSelf: function (s, why) {
          patchMine(bucketKey, item.id, function (it) {
            var o = it.self || { s: 0, why: '' };
            if (s != null) o.s = s; if (why != null) o.why = why; o.at = Date.now();
            it.self = o;
          }, { label: s != null ? 'self' : 'self-why' });
          if (s != null) applyMoves(boardId);
        }
      });
      art.setAttribute('data-hub-mine-id', item.id);
      art.setAttribute('data-hub-mine-bucket', bucketKey);
      art.setAttribute('data-hub-dot-cid', cid);
      art.setAttribute('data-hub-sig', mineSig(item, saved, qurl));
      return art;
    }
    function selfStarsText(s) { return s ? s + '/5' : 'not rated'; }
    function buildSelfCtl(doc, selfArg, onSelf, extraCls) {
      var getSelf = typeof selfArg === 'function' ? selfArg : function () { return selfArg; };
      var self = getSelf() || {};
      var wrap = mkEl(doc, 'div', 'hub-self' + (extraCls ? ' ' + extraCls : ''));
      wrap.title = 'DoT self-rating: how good DoT thinks this is. Separate from your stars.';
      ['pointerdown', 'mousedown', 'touchstart', 'click', 'dblclick', 'keydown'].forEach(function (t) { wrap.addEventListener(t, function (e) { e.stopPropagation(); }); });
      wrap.appendChild(mkEl(doc, 'span', 'hub-self-label', 'DoT self-rating'));
      var row = mkEl(doc, 'span', 'hub-self-stars');
      row.setAttribute('role', 'radiogroup'); row.setAttribute('aria-label', 'DoT self-rating');
      var cur = self.s | 0;                                   // what the stars show right now (set at once on click, then confirmed by the store)
      function paint(v) {
        cur = v | 0;
        var st = row.querySelectorAll('.hub-self-star');
        for (var i = 0; i < st.length; i++) {
          st[i].classList.toggle('is-on', cur >= i + 1);
          st[i].setAttribute('aria-checked', cur === i + 1 ? 'true' : 'false');
        }
      }
      for (var n = 1; n <= 5; n++) (function (n) {
        var b = mkEl(doc, 'button', 'hub-self-star' + ((self.s | 0) >= n ? ' is-on' : ''), '\u2605');
        b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', (self.s | 0) === n ? 'true' : 'false');
        b.setAttribute('aria-label', 'DoT self-rating ' + n + ' of 5'); b.title = 'DoT self-rating ' + n + '/5';
        var lastAt = 0;
        function pick(e) {
          if (e) { e.preventDefault(); e.stopPropagation(); }
          var now = Date.now(); if (now - lastAt < 350) return; lastAt = now;   // click + pointerup both land on one tap
          var next = ((getSelf() || {}).s | 0) === n || cur === n ? 0 : n;
          paint(next);                                         // filled stars show immediately
          onSelf(next, null);
        }
        b.addEventListener('click', pick);
        b.addEventListener('pointerup', function (e) { if (e.pointerType === 'touch' || e.pointerType === 'pen') pick(e); });   // touch: do not depend on a synthesized click
        row.appendChild(b);
      })(n);
      wrap.appendChild(row);
      var why = guardInput(mkEl(doc, 'input', 'hub-self-why'));
      why.type = 'text'; why.placeholder = 'DoT: why this score?'; why.setAttribute('aria-label', 'DoT self-rating reason'); why.value = self.why || '';
      why.setAttribute('autocomplete', 'off'); why.setAttribute('autocapitalize', 'off'); why.setAttribute('spellcheck', 'false');
      var sentWhy = why.value;
      function sendWhy() { if (why.value === sentWhy) return; sentWhy = why.value; onSelf(null, why.value); }
      why.addEventListener('input', sendWhy);
      why.addEventListener('change', sendWhy);
      why.addEventListener('blur', sendWhy);
      why.addEventListener('keyup', sendWhy);
      wrap.__paint = paint;
      wrap.appendChild(why);
      return wrap;
    }
    function syncSelfCtl(wrap, self) {
      if (!wrap) return;
      self = self || {};
      if (wrap.__paint) wrap.__paint(self.s | 0);
      else {
        var st = wrap.querySelectorAll('.hub-self-star');
        for (var i = 0; i < st.length; i++) {
          var on = (self.s | 0) >= i + 1;
          if (st[i].classList.contains('is-on') !== on) st[i].classList.toggle('is-on', on);
        }
      }
      var w = wrap.querySelector('.hub-self-why');
      if (w && w.ownerDocument.activeElement !== w && w.value !== (self.why || '')) w.value = self.why || '';
    }

    /* ---------- DoT undo/redo: one history for DoT cards + DoT slots, synced in hub-slots doc.hist ----------
       The boards' own Undo buttons (toolbar + per-slot) are shared: whichever action is newer (board vs DoT) is undone. */
    var HIST_KEY = 'drafts-hub-hist', HIST_KEEP = 30 * 86400000, HIST_CAP = 600;
    var NAT_PRE = { hugeicons: 'hugeicons-', noman: 'board-', linkedin: 'masum-li-', siam: 'siam:masum:shared-v1:board-' };
    var histMem = { lastUndoHub: {} };
    function readHist() {
      try { var v = JSON.parse(localStorage.getItem(HIST_KEY) || 'null'); if (v && Array.isArray(v.items)) return v.items; } catch (e) {}
      return [];
    }
    function writeHist(arr, quiet) {
      try { localStorage.setItem(HIST_KEY, JSON.stringify({ version: 1, items: arr })); } catch (e) {}
      if (!quiet) syncMarkDirty();
    }
    function pruneHist(arr) {
      var cut = Date.now() - HIST_KEEP;
      arr = arr.filter(function (e) { return e && typeof e.id === 'string' && (Number(e.ts) || 0) >= cut; });
      arr.sort(function (a, b) { return ((a.ts || 0) - (b.ts || 0)) || (a.id < b.id ? -1 : 1); });
      return arr.length > HIST_CAP ? arr.slice(arr.length - HIST_CAP) : arr;
    }
    function mergeHist(a, b) {
      var m = {};
      (a || []).concat(b || []).forEach(function (x) { if (x && typeof x.id === 'string') m[x.id] = m[x.id] ? pickItem(m[x.id], x) : x; });
      return pruneHist(Object.keys(m).map(function (k) { return m[k]; }));
    }
    function histMeaningful(p, a) {
      if (!p || !a) return true;
      var strip = function (x) {
        var c = cloneJ(x) || {}; delete c.updatedAt;
        var fl = c.flags || {};
        if (c.flags && typeof c.flags === 'object') Object.keys(fl).forEach(function (k) {
          if (fl[k] && typeof fl[k] === 'object') { delete fl[k].c; delete fl[k].o; if (!Object.keys(fl[k]).length) delete fl[k]; }
          else if (k === 'c' || k === 'o') delete fl[k];
        });
        return stableStr(c);
      };
      return strip(p) !== strip(a);
    }
    function histRecord(e) {
      try {
        if (!histMeaningful(e.before, e.after)) return;
        var now = Date.now(), arr = readHist();
        // typing (and the reason boxes) coalesce into one undo step per target
        if (/^(edit|self-why|why|head)$/.test(e.label || '')) {
          for (var i = arr.length - 1; i >= 0 && i >= arr.length - 30; i--) {
            var x = arr[i];
            if (x.tid === e.tid && x.kind === e.kind && x.label === e.label && !x.undoneAt && !x.dropped && now - (x.ts || 0) < 6000) {
              x.after = e.after; x.ts = now; x.updatedAt = now; writeHist(arr); return;
            }
          }
        }
        arr.forEach(function (x) {        // a new action clears the redo stack of the same slot
          if (x.b === e.b && x.d === e.d && x.sk === e.sk && x.undoneAt && !x.dropped) { x.dropped = 1; x.updatedAt = now; }
        });
        e.id = 'h' + now.toString(36) + Math.random().toString(36).slice(2, 6);
        e.ts = now; e.createdAt = now; e.updatedAt = now; e.undoneAt = 0;
        arr.push(e);
        writeHist(pruneHist(arr));
        histMem.lastUndoHub[e.b + '|' + e.d] = false;
        setTimeout(function () { syncUndoButtons(e.b); }, 0);
      } catch (x) {}
    }
    function histPick(b, d, sk, mode) {
      var best = null;
      readHist().forEach(function (e) {
        if (e.dropped || e.b !== b || e.d !== d || (sk != null && String(e.sk) !== String(sk))) return;
        if (mode === 'undo' && !e.undoneAt && (!best || e.ts > best.ts)) best = e;
        if (mode === 'redo' && e.undoneAt && (!best || e.undoneAt > best.undoneAt)) best = e;
      });
      return best;
    }
    function histApply(entry, mode) {
      var arr = readHist(), e = null, now = Date.now();
      for (var i = 0; i < arr.length; i++) if (arr[i].id === entry.id) e = arr[i];
      if (!e) return false;
      var state = cloneJ(mode === 'undo' ? e.before : e.after);
      if (!state) return false;
      state.updatedAt = now;
      if (e.kind === 'happr' && e.b !== 'hugeicons') {
        e.undoneAt = mode === 'undo' ? now : 0; e.updatedAt = now;
        writeHist(arr);
        histMem.lastUndoHub[e.b + '|' + e.d] = mode === 'undo';
        logEvent({ b: e.b, d: e.d, s: e.tid, r: 'native', k: mode === 'undo' ? 'undo' : 'redo', v: e.label || '' });
        setNativeApproved(e.b, e.d, String(e.tid).split(':')[1] || e.tid, !!state.on);
        syncUndoButtons(e.b);
        return true;
      }
      if (e.kind === 'happr') {
        apprPut('hugeicons', e.d, e.tid.split(':')[1] || e.tid, { on: !!state.on });
        try {
          var dw = iframeWin(frames.hugeicons), uid = e.tid, store = JSON.parse((dw && dw.localStorage.getItem('hugeicons-card-approvals')) || '{}') || {};
          if (state.on) store[uid] = true; else delete store[uid];
          if (dw) { dw.localStorage.setItem('hugeicons-card-approvals', JSON.stringify(store)); dw.dispatchEvent(new dw.Event('hg-approval')); }
        } catch (e0) {}
        e.undoneAt = mode === 'undo' ? now : 0; e.updatedAt = now;
        writeHist(arr);
        histMem.lastUndoHub[e.b + '|' + e.d] = mode === 'undo';
        logEvent({ b: e.b, d: e.d, s: e.tid, r: 'native', k: mode === 'undo' ? 'undo' : 'redo', v: e.label || '' });
        if (loaded[e.b]) { try { applyApproved(e.b); } catch (x) {} }
        syncUndoButtons(e.b);
        return true;
      }
      if (e.kind === 'mine') {
        var ms = readMineStore(), list = Array.isArray(ms.slots[e.bucket]) ? ms.slots[e.bucket] : (ms.slots[e.bucket] = []), found = false;
        for (var j = 0; j < list.length; j++) if (list[j] && list[j].id === e.tid) { list[j] = state; found = true; }
        if (!found) list.push(state);
        writeMineStore(ms);
      } else {
        var ss = readSlotsStore(), sl = Array.isArray(ss.slots[e.bucket]) ? ss.slots[e.bucket] : (ss.slots[e.bucket] = []), f2 = false;
        for (var k = 0; k < sl.length; k++) if (sl[k] && sl[k].id === e.tid) { sl[k] = state; f2 = true; }
        if (!f2) sl.push(state);
        writeSlotsStore(ss);
      }
      e.undoneAt = mode === 'undo' ? now : 0; e.updatedAt = now;
      writeHist(arr);
      histMem.lastUndoHub[e.b + '|' + e.d] = mode === 'undo';
      logEvent({ b: e.b, d: e.d, s: e.tid, r: e.kind === 'mine' ? 'DoT' : null, k: mode === 'undo' ? 'undo' : 'redo', v: e.label || '' });
      if (loaded[e.b]) { try { applyMoves(e.b); } catch (x) {} }
      syncUndoButtons(e.b);
      return true;
    }
    function nativeHistTs(b, d, sk, which) {
      try {
        var w = iframeWin(frames[b]); if (!w) return 0;
        var h = JSON.parse(w.localStorage.getItem(NAT_PRE[b] + 'history-' + d) || '{}') || {}, best = 0;
        Object.keys(h).forEach(function (k) {
          if (sk != null && String(k) !== String(sk)) return;
          var st = h[k] && h[k][which || 'u'];
          if (Array.isArray(st) && st.length) best = Math.max(best, Number(st[st.length - 1].ts) || 1);
        });
        return best;
      } catch (e) { return 0; }
    }
    function undoBtnKind(btn) {
      if (!btn || btn.closest('.hub-uslot-hist')) return null;
      var txt = String(btn.textContent || '').trim().toLowerCase(), title = String(btn.getAttribute('title') || '').toLowerCase();
      var isUndo = txt === 'undo' || /^undo\b/.test(title), isRedo = txt === 'redo' || /^redo\b/.test(title);
      if (!isUndo && !isRedo) return null;
      var slot = btn.closest('.hg-slot');
      if (slot && slot.classList.contains('hub-user-slot')) return null;
      if (slot && !btn.classList.contains('hg-history-button')) return null;
      return { mode: isUndo ? 'undo' : 'redo', sk: slot ? (slot.getAttribute('data-slot-id') || null) : null, global: !slot };
    }
    function onBoardUndoClick(boardId, e) {
      var t = e.target, btn = t && t.closest ? t.closest('button') : null;
      var kind = undoBtnKind(btn);
      if (!kind) return;
      var doc = btn.ownerDocument, d = mineDayKey(doc);
      var mine = histPick(boardId, d, kind.sk, kind.mode);
      if (!mine) { setTimeout(function () { try { applyApproved(boardId); } catch (eA) {} }, 350); return; }
      var useHub;
      if (kind.mode === 'undo') useHub = (mine.ts || 0) >= nativeHistTs(boardId, d, kind.sk, 'u');
      else useHub = !nativeHistTs(boardId, d, kind.sk, 'r') || histMem.lastUndoHub[boardId + '|' + d] !== false;
      if (!useHub) { setTimeout(function () { try { applyApproved(boardId); } catch (eA) {} }, 350); return; }
      e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      histApply(mine, kind.mode);
    }
    function syncUndoButtons(boardId) {
      var doc = iframeDoc(frames[boardId]);
      if (!doc || !doc.body) return;
      var d = mineDayKey(doc);
      var btns = doc.querySelectorAll('.hg-app button');
      for (var i = 0; i < btns.length; i++) {
        var kind = undoBtnKind(btns[i]);
        if (!kind) continue;
        var have = !!histPick(boardId, d, kind.sk, kind.mode);
        if (have && btns[i].disabled) { btns[i].disabled = false; btns[i].setAttribute('data-hub-undo-on', '1'); }
        else if (!have && btns[i].getAttribute('data-hub-undo-on') === '1') {
          btns[i].removeAttribute('data-hub-undo-on');
          if (!nativeHistTs(boardId, d, kind.sk, kind.mode === 'undo' ? 'u' : 'r')) btns[i].disabled = true;
        }
      }
      var us = doc.querySelectorAll('.hub-user-slot');
      for (var k = 0; k < us.length; k++) {
        var sk = us[k].getAttribute('data-slot-id');
        var ub = us[k].querySelector('.hub-uslot-undo'), rb = us[k].querySelector('.hub-uslot-redo');
        var cu = !histPick(boardId, d, sk, 'undo'), cr = !histPick(boardId, d, sk, 'redo');
        if (ub && ub.disabled !== cu) ub.disabled = cu;
        if (rb && rb.disabled !== cr) rb.disabled = cr;
      }
    }
    function buildUslotHist(doc, boardId, sk) {
      var wrap = mkEl(doc, 'div', 'hg-slot-history hub-uslot-hist');
      [['undo', 'Undo', 'Undo the last change in this slot'], ['redo', 'Redo', 'Redo']].forEach(function (x) {
        var b = mkEl(doc, 'button', 'hg-history-button hub-uslot-' + x[0]);
        b.type = 'button'; b.title = x[2]; b.disabled = true;
        b.appendChild(iconEl(doc, 'reload', 14));
        if (x[0] === 'redo') b.lastChild.style.transform = 'scaleX(-1)';
        b.appendChild(doc.createTextNode(' ' + x[1]));
        b.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
        b.addEventListener('click', function (e) {
          e.preventDefault(); e.stopPropagation();
          var dd = mineDayKey(doc), en = histPick(boardId, dd, sk, x[0]);
          if (en) histApply(en, x[0]);
        });
        wrap.appendChild(b);
      });
      return wrap;
    }
    /* Collapse guard: a slot (or row) must stay open while it still shows a DoT card. */
    function guardDotCollapse(doc) {
      var cards = doc.querySelectorAll('.hub-dot-card:not(.hub-dot-hidden)');
      for (var i = 0; i < cards.length; i++) {
        var c = cards[i];
        if (c.hasAttribute('data-row-collapsed')) c.removeAttribute('data-row-collapsed');
        if (c.hasAttribute('data-hg-row-collapsed')) c.removeAttribute('data-hg-row-collapsed');
        var p = c.parentElement;
        for (var up = 0; p && up < 4 && !p.classList.contains('hg-app'); up++, p = p.parentElement) {
          if (p.hasAttribute('data-row-collapsed')) p.removeAttribute('data-row-collapsed');
          if (p.hasAttribute('data-hg-row-collapsed')) p.removeAttribute('data-hg-row-collapsed');
          if (p.classList.contains('hg-slot')) break;
        }
      }
    }

    function applyMine(id) {
      var doc = iframeDoc(frames[id]);
      if (!doc || !doc.body) return;
      injectMineStyles(doc);
      var dayKey = mineDayKey(doc);
      var store = readMineStore();
      var slots = doc.querySelectorAll('.hg-slot');
      var sampleGlobal = doc.querySelector('.hg-card:not(.hub-mine-card):not(.hub-uslot-card):not([data-hub-moved]):not(.hg-card--nw)') ||
        doc.querySelector('.hg-card:not(.hub-mine-card):not(.hub-uslot-card):not([data-hub-moved])');
      for (var i = 0; i < slots.length; i++) {
        (function (slotEl, slotIdx) {
          var firstCardInSlot = slotEl.querySelector('.hg-card');
          var grid = slotEl.querySelector('.hg-card-grid') || (firstCardInSlot && firstCardInSlot.parentElement);
          if (!grid) {                       // the board unmounted the whole grid (every native card parked): keep DoT cards in a hub grid
            grid = slotEl.querySelector(':scope > .hub-dot-grid');
            if (!grid) { grid = doc.createElement('div'); grid.className = 'hg-card-grid hub-dot-grid'; slotEl.appendChild(grid); }
          }
          var slotKey = mineSlotKey(slotEl, slotIdx);
          var bucketKey = mineBucketKey(id, dayKey, slotKey);
          var saved = Array.isArray(store.slots[bucketKey]) ? store.slots[bucketKey].filter(function (x) { return x && !x.deleted; }) : [];
          var validIds = {};
          for (var s = 0; s < saved.length; s++) if (saved[s] && saved[s].id) validIds[saved[s].id] = true;
          var existingMine = grid.querySelectorAll('.hub-mine-card');
          for (var e = 0; e < existingMine.length; e++) {
            var eid = existingMine[e].getAttribute('data-hub-mine-id');
            var ebucket = existingMine[e].getAttribute('data-hub-mine-bucket');
            if (!validIds[eid] || ebucket !== bucketKey) existingMine[e].remove();
          }
          var addTiles = grid.querySelectorAll('.hub-add-tile');
          for (var a = 1; a < addTiles.length; a++) addTiles[a].remove();
          var addBtn = addTiles[0];
          if (!addBtn) {
            addBtn = doc.createElement('button');
            addBtn.type = 'button';
            addBtn.className = 'hub-add-tile';
            addBtn.title = 'Add a DoT card';
            addBtn.setAttribute('aria-label', 'Add a DoT card');
            var plus = doc.createElement('span');
            plus.className = 'hub-add-tile-plus';
            plus.setAttribute('aria-hidden', 'true');
            plus.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
            addBtn.appendChild(plus);
            addBtn.addEventListener('pointerdown', function (ev) { ev.stopPropagation(); });
            addBtn.addEventListener('click', function (ev) {
              ev.preventDefault();
              ev.stopPropagation();
              addMineCard(id, slotEl, slotIdx);
            });
            grid.appendChild(addBtn);
          }
          var sample = grid.querySelector('.hg-card:not(.hub-mine-card):not(.hub-uslot-card):not([data-hub-moved]):not(.hg-card--nw)') ||
            grid.querySelector('.hg-card:not(.hub-mine-card):not(.hub-uslot-card):not([data-hub-moved])') ||
            sampleGlobal;
          var sampleHeight = 0;
          var sampleRadius = '';
          var gridIsFlex = false;
          var sampleFlex = '';
          var sampleWidth = '';
          var sampleMinWidth = '';
          if (sample) {
            var cs = getComputedStyle(sample);
            sampleHeight = Math.round(sample.getBoundingClientRect().height);
            sampleRadius = cs.borderRadius;
            gridIsFlex = getComputedStyle(grid).display.indexOf('flex') !== -1;
            sampleFlex = cs.flex;
            sampleWidth = cs.width;
            sampleMinWidth = cs.minWidth;
          }
          if (sampleRadius && sampleRadius !== '0px') addBtn.style.borderRadius = sampleRadius;
          var tileH = sampleHeight > 40 ? Math.min(sampleHeight, 360) + 'px' : '';
          if (tileH && addBtn.style.minHeight !== tileH) addBtn.style.minHeight = tileH;
          if (gridIsFlex && sampleWidth && sampleWidth !== 'auto') {
            addBtn.style.flex = sampleFlex;
            addBtn.style.width = sampleWidth;
            addBtn.style.minWidth = sampleMinWidth;
          }
          var order = [];
          for (var m = 0; m < saved.length; m++) {
            var item = saved[m];
            if (!item || !item.id) continue;
            var node = grid.querySelector('.hub-mine-card[data-hub-mine-id="' + item.id + '"]');
            var wantSig = mineSig(item, laterIsOn(doc, id, dayKey + ':' + mineCid(bucketKey, item)), boardQuoteUrl(doc, id, slotKey, null));
            var aeEd = doc.activeElement; aeEd = aeEd && node && node.contains(aeEd) && /^(TEXTAREA|INPUT)$/.test(aeEd.tagName) ? aeEd : null;   // only a field being typed in blocks a rebuild — a button that was just clicked keeps focus and must not
            if (node && node.getAttribute('data-hub-sig') !== wantSig && !aeEd) {
              var fresh = buildMineCardEl(doc, id, bucketKey, item, slotEl);
              grid.replaceChild(fresh, node); node = fresh;
            } else if (!node) {
              node = buildMineCardEl(doc, id, bucketKey, item, slotEl);
              grid.insertBefore(node, addBtn);
            } else {
              var ta = node.querySelector('.hub-mine-textarea');
              if (ta && doc.activeElement !== ta && ta.value !== (item.text || '')) {
                ta.value = item.text || '';
              }
              syncSelfCtl(node.querySelector('.hub-self'), item.self);
            }
            order.push(node);
            if (node.style.minHeight) node.style.minHeight = '';
            if (gridIsFlex && sampleWidth && sampleWidth !== 'auto') {
              if (node.style.flex !== sampleFlex) node.style.flex = sampleFlex;
              if (node.style.width !== sampleWidth) node.style.width = sampleWidth;
              if (node.style.minWidth !== sampleMinWidth) node.style.minWidth = sampleMinWidth;
            }
            var taNode = node.querySelector('.hub-mine-textarea');
            if (taNode) autoResizeTextarea(taNode);
          }
          if (grid.lastElementChild !== addBtn) grid.appendChild(addBtn);
          for (var oi = order.length - 1; oi >= 0; oi--) {       // stable order: move a card only when it is out of place
            var nextWant = oi + 1 < order.length ? order[oi + 1] : addBtn;
            if (order[oi].nextElementSibling !== nextWant) grid.insertBefore(order[oi], nextWant);
          }
          if (slotIsRated(slotEl)) { if (slotEl.getAttribute('data-hub-slot-rated') !== 'true') slotEl.setAttribute('data-hub-slot-rated', 'true'); }
          else if (slotEl.hasAttribute('data-hub-slot-rated')) slotEl.removeAttribute('data-hub-slot-rated');
        })(slots[i], i);
      }
      guardDotCollapse(doc);
    }

    /* ---- User slots ("Add more slots"): hub-only. localStorage cache + cloud sync (row 'hub-slots') ---- */
    var SLOTS_KEY = 'drafts-hub-slots';
    var HUBSYNC_ROW = 'hub-slots';
    var SLOT_CSS = (
      '.hub-uslots{display:block;margin:30px 0 22px;color:inherit}' +
      '.hub-uslots-list:empty{display:none}' +
      '.hub-uslots-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:6px}' +
      '.hub-add-slot{' +
        'appearance:none;-webkit-appearance:none;flex:1 1 220px;display:flex;align-items:center;justify-content:center;gap:10px;' +
        'min-height:72px;margin:0;padding:14px 18px;border-radius:18px;box-sizing:border-box;' +
        'border:1.5px dashed rgba(128,128,128,.32);border-color:color-mix(in srgb,currentColor 22%,transparent);' +
        'background:transparent;color:inherit;opacity:.52;cursor:pointer;font:600 14px/1.3 inherit;' +
        'transition:opacity .15s ease,border-color .15s ease,background-color .15s ease' +
      '}' +
      '.hub-add-slot:hover,.hub-add-slot:focus-visible{opacity:.92;background:rgba(128,128,128,.05);' +
        'background:color-mix(in srgb,currentColor 4%,transparent);border-color:color-mix(in srgb,currentColor 42%,transparent);outline:none}' +
      '.hub-import{display:none;margin-top:12px;padding:14px;border-radius:18px;box-sizing:border-box;' +
        'border:1.5px dashed rgba(128,128,128,.32);border-color:color-mix(in srgb,currentColor 22%,transparent)}' +
      '.hub-import.is-open{display:block}' +
      '.hub-import-hint{font-size:12px;line-height:1.5;opacity:.7;margin:0 0 8px}' +
      '.hub-import textarea{display:block;width:100%;min-height:120px;resize:vertical;box-sizing:border-box;padding:10px;border-radius:12px;' +
        'border:1px solid rgba(128,128,128,.3);border-color:color-mix(in srgb,currentColor 25%,transparent);background:transparent;color:inherit;' +
        'font:12.5px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace;outline:none}' +
      '.hub-import-row{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:10px}' +
      '.hub-import-msg{font-size:12.5px;opacity:.85}' +
      '.hub-uslot-btn{appearance:none;-webkit-appearance:none;border:1px solid rgba(128,128,128,.3);border-color:color-mix(in srgb,currentColor 25%,transparent);' +
        'background:transparent;color:inherit;border-radius:9px;padding:6px 11px;font:600 12.5px/1 inherit;cursor:pointer;opacity:.8}' +
      '.hub-uslot-btn:hover,.hub-uslot-btn:focus-visible{opacity:1;background:rgba(128,128,128,.12);background:color-mix(in srgb,currentColor 10%,transparent);outline:none}' +
      '.hub-uslot-btn.is-danger{border-color:#F87171;color:#F87171;opacity:1}' +
      '.hub-user-slot{margin-bottom:34px}' +
      '.hub-user-slot .hg-slot-controls{display:flex;align-items:flex-start;gap:12px;flex-wrap:wrap}' +
      '.hub-user-slot .hub-uslot-name,.hub-user-slot .hub-uslot-ctx,.hub-user-slot .hub-uslot-link,.hub-user-slot .hub-uslot-note{' +
        'font:inherit;color:inherit;background:transparent;box-sizing:border-box;outline:none;margin:0;' +
        'border:1px dashed rgba(128,128,128,.3);border-color:color-mix(in srgb,currentColor 22%,transparent);border-radius:9px;padding:5px 9px}' +
      '.hub-user-slot .hub-uslot-name{flex:1 1 220px;min-width:140px;width:100%;max-width:520px}' +
      '.hub-user-slot .hg-slot-title-group{flex:1 1 260px;min-width:0}' +
      '.hub-user-slot .hub-uslot-name:focus,.hub-user-slot .hub-uslot-ctx:focus,.hub-user-slot .hub-uslot-link:focus,.hub-user-slot .hub-uslot-note:focus{border-style:solid;border-color:color-mix(in srgb,currentColor 45%,transparent)}' +
      '.hub-user-slot ::placeholder{color:currentColor;opacity:.4}' +
      '.hub-user-slot .hub-uslot-meta{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:10px 0 0}' +
      '.hub-user-slot .hub-uslot-ctx{flex:2 1 260px;min-width:160px;font-size:12.5px}' +
      '.hub-user-slot .hub-uslot-link{flex:1 1 200px;min-width:140px;font-size:12.5px}' +
      '.hub-user-slot .hub-uslot-note{display:block;width:100%;max-width:420px;margin:8px 0 0;font-size:12.5px}' +
      '.hub-user-slot .hub-uslot-why{flex:1 1 100%;max-width:520px;font:inherit;font-size:12.5px;color:inherit;background:transparent;box-sizing:border-box;outline:none;margin:2px 0 0;border:1px dashed rgba(128,128,128,.3);border-color:color-mix(in srgb,currentColor 22%,transparent);border-radius:9px;padding:5px 9px}' +
      '.hub-user-slot .hub-uslot-why:focus{border-style:solid;border-color:color-mix(in srgb,currentColor 45%,transparent)}' +
      '.hub-user-slot .hub-uslot-open{font-size:12.5px;font-weight:600;text-decoration:none;color:inherit;opacity:.8}' +
      '.hub-user-slot .hub-uslot-open[hidden]{display:none}' +
      '.hg-card.hub-uslot-card{display:flex;flex-direction:column}' +
      '.hg-card.hub-uslot-card .hub-uslot-textarea{display:block;width:100%;min-height:96px;flex:1 1 auto;resize:vertical;border:0;outline:none;' +
        'background:transparent;color:inherit;font:inherit;line-height:inherit;letter-spacing:inherit;padding:0;margin:0;box-sizing:border-box}' +
      '.hg-card.hub-uslot-card .hub-uslot-textarea::placeholder{color:currentColor;opacity:.4}' +
      '.hg-card.hub-uslot-card.hg-card--nw{flex-direction:row}' +
      '.hg-card.hub-uslot-card .hub-uslot-chip{cursor:pointer}' +
      '.hub-user-slot .hub-uslot-save{flex:0 0 auto;white-space:nowrap}' +
      '.hub-user-slot .hub-uslot-saved-open{margin-left:4px;font:inherit;font-weight:600;color:inherit;text-decoration:none;opacity:.85}' +
      '.hub-user-slot .hub-uslot-saved-open:hover,.hub-user-slot .hub-uslot-saved-open:focus-visible{opacity:1;text-decoration:underline;outline:none}' +
      '.hub-user-slot.is-saved .hg-slot-heading{display:inline-flex;align-items:center;gap:8px;max-width:100%}' +
      '.hub-user-slot .hub-uslot-gpt{flex:0 0 auto;width:24px;height:24px;display:block;color:currentColor;overflow:visible}' +
      /* DoT cards: same card as native, plus the DoT self-rating strip */
      '.hg-card.hub-dot-card .hg-card-footer{flex-wrap:wrap;row-gap:8px}' +
      '.hg-card.hub-dot-card .hub-dot-del{font-size:12px;padding-left:10px;padding-right:10px;opacity:.8}' +
      '.hg-card.hub-dot-card .hub-dot-del:hover{opacity:1}' +
      '.hg-card.hub-dot-card .hg-copy-button .hub-copy-lbl{pointer-events:none}' +
      '.hg-card.hub-dot-card.hub-dot-hidden{min-height:0;justify-content:center;align-items:center;opacity:.72;border-style:dashed}' +
      '.hub-dot-ghost{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;min-height:120px;font-size:12.5px;opacity:.85}' +
      '.hg-card.hub-dot-card.hub-dot-nw{flex-direction:row;align-items:center;gap:10px;min-height:0;padding-top:10px;padding-bottom:10px;opacity:.78}' +
      '.hg-card.hub-dot-card.hub-dot-nw .hg-nw-preview{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.8}' +
      '.hg-card.hub-dot-card.hub-dot-nw .hg-nw-label{font-size:11.5px;font-weight:600;opacity:.75}' +
      '.hub-dot-grid{margin-top:12px}' +
      '.hub-self{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;margin-top:10px;padding:6px 9px;border:1px dashed rgba(139,92,246,.5);border-radius:10px;font-size:11.5px;line-height:1.3;color:inherit;background:rgba(139,92,246,.04)}' +
      '.hub-self-label{font-weight:600;color:#8b5cf6;letter-spacing:.01em;white-space:nowrap}' +
      '.hub-self-stars{display:inline-flex;gap:0;flex:0 0 auto}' +
      '.hub-self-star{appearance:none;-webkit-appearance:none;border:0;background:transparent;padding:3px 2px;margin:0;min-width:22px;min-height:24px;font-size:17px;line-height:1;cursor:pointer;color:rgba(128,128,128,.45);box-shadow:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent;position:relative;z-index:1}' +
      '@media (pointer:coarse){.hub-self-star{min-width:34px;min-height:36px;font-size:20px}}' +
      '.hub-self-star.is-on{color:#8b5cf6}' +
      '.hub-self-star:hover,.hub-self-star:focus-visible{color:#a78bfa;outline:none}' +
      '.hub-self-why{flex:1 1 140px;min-width:100px;font:inherit;font-size:11.5px;color:inherit;background:transparent;border:0;border-bottom:1px dashed rgba(139,92,246,.4);border-radius:0;outline:none;padding:2px 0;box-shadow:none}' +
      '.hub-self-why::placeholder{color:currentColor;opacity:.45}' +
      '.hub-self.hub-self-slot{margin-top:6px;max-width:300px}' +
      '.hub-user-slot .hub-uslot-hist{display:flex;justify-content:flex-end;gap:0;margin-bottom:6px}' +
      '.hub-user-slot .hub-uslot-hist .hg-history-button{display:inline-flex;align-items:center;gap:4px}' +
      '.hub-user-slot .hub-uslot-hist .hg-history-button:disabled{opacity:.45;cursor:default}'
    );
    MINE_CSS += SLOT_CSS;

    /* ---------- Approved bar (under For later, every board): all approved cards of that board, all days ----------
       Native approvals: the board's own cloud rows (noman, linkedin), Siam's gateway, Hugeicons' approval store
       (mirrored through doc.appr so it shows in a fresh browser). DoT approvals: hub store. Card text snapshots: doc.appr. */
    var APPR_KEY = 'drafts-hub-appr', APPR_OPEN_KEY = 'drafts-hub-appr-open';
    var FB_PRE = { noman: 'board-', linkedin: 'masum-li-', siam: 'siam:masum:shared-v1:board-' };
    var ROW_PRE = { noman: 'noman:', linkedin: 'masum-linkedin:' };
    var apprNat = {};                     // boardId -> { at, keys: {day:cid -> true}, busy }
    var GEM_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="display:block"><path d="M17 9.5L12 3L7 9.5L12 21L17 9.5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M17.5 4L22 9.5H17M17.5 4L17 9.5M17.5 4L12 3L6.5 4M17 9.5H7M6.5 4L2 9.5H7M6.5 4L7 9.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 9.5L12 21L2 9.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    function readAppr() {
      try { var v = JSON.parse(localStorage.getItem(APPR_KEY) || 'null'); if (v && Array.isArray(v.items)) return v.items; } catch (e) {}
      return [];
    }
    function writeAppr(arr, quiet) {
      try { localStorage.setItem(APPR_KEY, JSON.stringify({ version: 1, items: arr })); } catch (e) {}
      if (!quiet) syncMarkDirty();
    }
    function mergeAppr(a, b) { return mergeItems(a, b); }
    function apprPut(b, day, cid, patch) {
      var arr = readAppr(), id = b + '|' + day + '|' + cid, it = null, now = Date.now();
      for (var i = 0; i < arr.length; i++) if (arr[i].id === id) it = arr[i];
      if (!it) { it = { id: id, b: b, day: day, cid: cid, createdAt: now }; arr.push(it); }
      var changed = false;
      Object.keys(patch).forEach(function (k) { if (patch[k] !== undefined && patch[k] !== '' && it[k] !== patch[k]) { it[k] = patch[k]; changed = true; } });
      if ('on' in patch && it.on !== patch.on) { it.on = patch.on; changed = true; }
      if (changed) { it.updatedAt = now; writeAppr(arr); }
      return it;
    }
    function apprIndex() { var m = {}; readAppr().forEach(function (x) { m[x.id] = x; }); return m; }
    function cidLabel(cid) { var p = String(cid).split('-')[1] || ''; return p === 'D' ? 'Draft' : p; }
    function natFbLocal(doc, b, day) {
      try {
        var w = doc.defaultView;
        if (b === 'hugeicons') return JSON.parse(w.localStorage.getItem('hugeicons-card-approvals') || '{}') || {};
        var v = JSON.parse(w.localStorage.getItem(FB_PRE[b] + 'feedback-' + day) || '{}') || {}, out = {};
        Object.keys(v).forEach(function (k) { if (v[k] && v[k].approved) out[day + ':' + k] = true; });
        return out;
      } catch (e) { return {}; }
    }
    function snapNativeCard(doc, b, day, cid) {
      var card = null;
      try { card = doc.querySelector('.hg-card[data-card-id="' + cid + '"]:not(.hub-dot-card)'); } catch (e) {}
      if (!card) return null;
      var tx = card.querySelector('.hg-card-text, .hg-nw-preview');
      var slot = card.closest('.hg-slot');
      var typeEl = slot && slot.querySelector('.hg-slot-meta > span, .hg-slot-type, .hg-type');
      return { text: tx ? String(tx.textContent || '').trim() : '', label: cidLabel(cid), slot: String(cid).split('-')[0], post: slotPostOf(slot), type: typeEl ? String(typeEl.textContent || '').split('\u00b7')[0].trim() : '' };
    }
    // keep snapshots/mirror current for the day that is open in this board
    function apprReconcileOpenDay(b) {
      var doc = iframeDoc(frames[b]); if (!doc || !doc.body) return;
      var day = mineDayKey(doc), loc = natFbLocal(doc, b, day), idx = apprIndex(), now = Date.now();
      if (b === 'hugeicons') {
        var store = loc, dirty = false;
        Object.keys(idx).forEach(function (id) {                 // cloud mirror -> this browser (fresh browsers get approvals)
          var x = idx[id]; if (x.b !== 'hugeicons' || typeof x.on !== 'boolean') return;
          var uid = x.day + ':' + x.cid;
          if (x.on && !store[uid] && !(x.offLocal && x.offLocal >= x.updatedAt)) { store[uid] = true; dirty = true; }
          if (!x.on && store[uid]) { delete store[uid]; dirty = true; }
        });
        Object.keys(store).forEach(function (uid) {               // approvals made before the mirror existed
          var p = uid.split(':'), id = 'hugeicons|' + p[0] + '|' + p[1];
          if (!idx[id] || typeof idx[id].on !== 'boolean') apprPut('hugeicons', p[0], p[1], { on: true });
        });
        if (dirty) {
          try { doc.defaultView.localStorage.setItem('hugeicons-card-approvals', JSON.stringify(store)); doc.defaultView.dispatchEvent(new doc.defaultView.Event('hg-approval')); } catch (e) {}
        }
        loc = store;
      }
      Object.keys(loc).forEach(function (uid) {
        var p = uid.split(':'); if (p[0] !== day) return;
        var id = b + '|' + p[0] + '|' + p[1], x = idx[id];
        if (x && x.text && now - (x.snapAt || 0) < 60000) return;
        var sn = snapNativeCard(doc, b, p[0], p[1]);
        if (sn && sn.text && (!x || x.text !== sn.text || x.post !== sn.post)) apprPut(b, p[0], p[1], { text: sn.text, label: sn.label, slot: sn.slot, post: sn.post, type: sn.type, snapAt: now });
      });
    }
    function apprRefreshNative(b, force) {
      var st = apprNat[b] || (apprNat[b] = { at: 0, keys: null, busy: false });
      if (st.busy || (!force && st.keys && Date.now() - st.at < 90000)) return;
      if (b === 'hugeicons') { st.keys = {}; st.at = Date.now(); return; }
      st.busy = true;
      var done = function (keys) { st.busy = false; if (keys) { st.keys = keys; st.at = Date.now(); } if (loaded[b]) { try { applyApproved(b); } catch (e) {} } };
      if (b === 'siam') {
        var w = iframeWin(frames[b]);
        if (!w || !w.BoardSync || !w.BoardSync.listDays) { st.busy = false; return; }
        w.BoardSync.listDays().then(function (days) {
          days = (days || []).slice(-30);
          return Promise.all(days.map(function (d) { return Promise.resolve(w.BoardSync.readFeedback(d)).then(function (fb) { return [d, fb]; }, function () { return [d, null]; }); }));
        }).then(function (pairs) {
          var keys = {};
          pairs.forEach(function (p) {
            var fb = p[1]; if (fb && typeof fb === 'string') { try { fb = JSON.parse(fb); } catch (e) { fb = null; } }
            if (fb && fb.feedback && typeof fb.feedback === 'object') fb = fb.feedback;
            if (!fb || typeof fb !== 'object') return;
            Object.keys(fb).forEach(function (k) { if (/^\d+-(D|V\d+)$/.test(k) && fb[k] && fb[k].approved) keys[p[0] + ':' + k] = true; });
          });
          done(keys);
        }, function () { done(null); });
        return;
      }
      if (!ensureCreds()) { st.busy = false; return; }
      sbReq('board_state?day=like.' + encodeURIComponent(ROW_PRE[b] + '20*') + '&select=day,state', null, 12000).then(function (rows) {
        var keys = {};
        (rows || []).forEach(function (row) {
          var day = String(row.day || '').slice(ROW_PRE[b].length);
          var fb = fbJ(fbVals(row.state)[FB_PRE[b] + 'feedback-' + day]);
          if (!fb || typeof fb !== 'object') return;
          Object.keys(fb).forEach(function (k) { if (/^\d+-(D|V\d+)$/.test(k) && fb[k] && fb[k].approved) keys[day + ':' + k] = true; });
        });
        done(keys);
      }, function () { done(null); });
    }
    function apprCollect(b) {
      var doc = iframeDoc(frames[b]), day = doc ? mineDayKey(doc) : '', idx = apprIndex(), out = [], seen = {};
      var nat = {}, laterAll = doc ? readLater(doc, b) : {};
      if (b === 'hugeicons') {
        Object.keys(idx).forEach(function (id) { var x = idx[id]; if (x.b === 'hugeicons' && x.on) nat[x.day + ':' + x.cid] = true; });
        if (doc) { var loc = natFbLocal(doc, b, day); Object.keys(loc).forEach(function (u) { nat[u] = true; }); }
      } else {
        var st = apprNat[b]; if (st && st.keys) Object.keys(st.keys).forEach(function (u) { if (u.split(':')[0] !== day && !apprIsGone(b, u)) nat[u] = true; });
        if (doc) { var lc = natFbLocal(doc, b, day); Object.keys(lc).forEach(function (u) { nat[u] = true; }); }
      }
      Object.keys(nat).forEach(function (uid) {
        var p = uid.split(':'), x = idx[b + '|' + p[0] + '|' + p[1]] || {};
        seen[uid] = true;
        var lt = laterAll[uid] || {};
        out.push({ kind: 'native', b: b, day: p[0], cid: p[1], label: x.label || lt.label || cidLabel(p[1]), slot: x.slot || lt.slot || p[1].split('-')[0], post: x.post || lt.post || '', type: x.type || lt.type || '', text: x.text || lt.text || '', open: p[0] === day });
      });
      var ms = readMineStore().slots, ss = readSlotsStore().slots;
      Object.keys(ms).forEach(function (bk) {
        var pr = bk.split('::'); if (pr[0] !== b) return;
        if (/^u-/.test(pr[2] || '') && !(ss[b + '::' + pr[1]] || []).some(function (x) { return x && x.id === pr[2].slice(2) && !x.deleted; })) return;
        (ms[bk] || []).forEach(function (it) {
          if (!it || it.deleted || !(it.flags && it.flags.a)) return;
          out.push({ kind: 'mine', b: b, day: pr[1], bucket: bk, mid: it.id, cid: mineCid(bk, it), label: 'DoT', slot: mineSlotNum(pr[2]), post: '', type: 'DoT card', text: it.text || '', open: pr[1] === day });
        });
      });
      Object.keys(ss).forEach(function (bk) {
        var pr = bk.split('::'); if (pr[0] !== b) return;
        (ss[bk] || []).forEach(function (sl) {
          if (!sl || sl.deleted) return;
          var keys = ['D'].concat((sl.variants || []).map(function (v, i) { return String(i + 1); }));
          keys.forEach(function (k) {
            if (!(sl.flags && sl.flags[k] && sl.flags[k].a)) return;
            out.push({ kind: 'uslot', b: b, day: pr[1], sid: sl.id, key: k, cid: cardIdOf(sl, k), label: k === 'D' ? 'Draft' : 'V' + k, slot: String(slotNumber(sl.id)), post: sl.name || '', type: sl.context || 'DoT slot', text: k === 'D' ? (sl.draft || '') : (sl.variants[(k | 0) - 1] || ''), open: pr[1] === day });
          });
        });
      });
      out.forEach(function (it) { var q = itemQuote(doc, b, it); it.quote = q.on; it.quoteUrl = q.url; });
      out.sort(function (a, c) { return (c.day < a.day ? -1 : c.day > a.day ? 1 : 0) || String(a.slot).localeCompare(String(c.slot), undefined, { numeric: true }) || String(a.cid).localeCompare(String(c.cid)); });
      return out;
    }
    function apprUnapprove(b, it) {
      var doc = iframeDoc(frames[b]);
      if (it.kind === 'mine') { mineSetFlag(b, it.bucket, it.mid, 'a', false); return; }
      if (it.kind === 'uslot') { setFlag(b, it.day, it.sid, it.key, 'a', false); applyMoves(b); return; }
      if (it.open && doc) {
        var btn = null;
        try { btn = doc.querySelector('.hg-card[data-card-id="' + it.cid + '"]:not(.hub-dot-card) .hg-approve-button'); } catch (e) {}
        if (btn) {
          var wasOn = b === 'hugeicons' ? !!natFbLocal(doc, b, it.day)[it.day + ':' + it.cid] : (btn.getAttribute('aria-pressed') === 'true');
          btn.click();
          setTimeout(function () {
            if (b === 'hugeicons') {
              var nowOn = !!natFbLocal(doc, b, it.day)[it.day + ':' + it.cid];
              if (nowOn !== wasOn) histRecord({ kind: 'happr', b: b, d: it.day, sk: String(it.cid).split('-')[0], tid: it.day + ':' + it.cid, before: { on: wasOn }, after: { on: nowOn }, label: nowOn ? 'approved' : 'unapproved' });
            }
            apprRefreshNative(b, true); applyApproved(b);
          }, 400);
          return;
        }
      }
      if (b === 'hugeicons') {                    // other-day: the approval store is local (mirrored in doc.appr)
        histRecord({ kind: 'happr', b: b, d: it.day, sk: String(it.cid).split('-')[0], tid: it.day + ':' + it.cid, before: { on: true }, after: { on: false }, label: 'unapproved' });
        apprPut('hugeicons', it.day, it.cid, { on: false });
        try {
          var w2 = doc && doc.defaultView, uid = it.day + ':' + it.cid, store = JSON.parse((w2 && w2.localStorage.getItem('hugeicons-card-approvals')) || '{}') || {};
          if (store[uid]) { delete store[uid]; w2.localStorage.setItem('hugeicons-card-approvals', JSON.stringify(store)); w2.dispatchEvent(new w2.Event('hg-approval')); }
        } catch (e) {}
        logEvent({ b: b, d: it.day, s: it.cid, k: 'unapproved', r: 'native' });
        applyApproved(b);
        return;
      }
      // another day: never navigate the board (that reloads it and shows the login gate). Do it in a hidden frame with the board's own button.
      histRecord({ kind: 'happr', b: b, d: it.day, sk: String(it.cid).split('-')[0], tid: it.day + ':' + it.cid, before: { on: true }, after: { on: false }, label: 'unapproved' });
      logEvent({ b: b, d: it.day, s: it.cid, k: 'unapproved', r: 'native' });
      setNativeApproved(b, it.day, it.cid, false);
    }
    /* Approve / un-approve a native card of ANY day without leaving the page: the open day uses the card's own button; another day is
       loaded in a hidden same-origin frame, the board's own approve button is pressed there (so its own save + cloud sync run), then the frame goes away. */
    var apprGone = {}, apprJobs = [], apprJobBusy = false;
    function apprIsGone(b, uid) { var t = apprGone[b + '|' + uid]; return !!t && Date.now() - t < 120000; }
    /* Direct approval write (siam / noman / linkedin): the card's `approved` flag is changed in the board's own store
       (Siam: its BoardSync outbox; Noman + LinkedIn: the board_state row, compare-and-swap) WITHOUT loading that day's page.
       The old hidden-frame route silently failed for days with no published page (Noman: everything before the day index),
       for hidden cards (no approve button is rendered) and on slow loads; the card was then rolled back = "it returns". */
    function apprFlagsLeft(e) {
      return Object.keys(e).some(function (k) { return k === 'note' ? String(e.note || '').trim() !== '' : !!e[k]; });
    }
    function apprBagSet(bag, cid, on) {
      var n = {}; Object.keys(bag || {}).forEach(function (k) { n[k] = bag[k]; });
      var e = {}; Object.keys(n[cid] || {}).forEach(function (k) { e[k] = n[cid][k]; });
      if (on) { e.approved = true; if (e.note === undefined) e.note = ''; n[cid] = e; }
      else { delete e.approved; if (apprFlagsLeft(e)) n[cid] = e; else delete n[cid]; }
      return n;
    }
    function apprSiamSet(day, cid, on) {
      var w = iframeWin(frames.siam);
      if (!w || !w.BoardSync || !w.BoardSync.readFeedback || !w.BoardSync.storage) return Promise.resolve(false);
      return Promise.resolve(w.BoardSync.readFeedback(day)).then(function (fb) {
        if (typeof fb === 'string') { try { fb = JSON.parse(fb); } catch (e) { fb = null; } }
        if (fb && fb.feedback && typeof fb.feedback === 'object') fb = fb.feedback;
        if (!fb || typeof fb !== 'object') fb = {};
        if (!!(fb[cid] && fb[cid].approved) === !!on) return true;
        w.BoardSync.storage.setItem('board-feedback-' + day, JSON.stringify(apprBagSet(fb, cid, !!on)));
        try { w.BoardSync.flush(); } catch (e) {}
        try { w.dispatchEvent(new w.Event('masum:remote')); } catch (e) {}
        var t0 = Date.now(), okey = 'siam:masum:shared-v1:outbox-v1';
        return new Promise(function (resolve) {
          (function wait() {
            var q = []; try { q = JSON.parse(w.localStorage.getItem(okey) || '[]') || []; } catch (e) {}
            if (!q.some(function (x) { return x && x.day === day && x.kind === 'feedback' && x.item === cid; })) { resolve(true); return; }
            if (Date.now() - t0 > 20000) { resolve(true); return; }      // stays in the board's durable outbox and syncs when it can
            setTimeout(wait, 400);
          })();
        });
      }).then(function (ok) { return ok; }, function () { return false; });
    }
    function apprCloudSet(b, day, cid, on, n) {
      n = n || 0;
      if (!ensureCreds()) return Promise.resolve(false);
      var row = ROW_PRE[b] + day, key = FB_PRE[b] + 'feedback-' + day;
      return sbReq('board_state?day=eq.' + encodeURIComponent(row) + '&select=state,updated_at', null, 12000).then(function (rows) {
        var r = rows && rows[0]; if (!r || !r.state || typeof r.state !== 'object') return false;
        var st = r.state, slot = (st.values && typeof st.values === 'object') ? 'values' : (st.state && typeof st.state === 'object' ? 'state' : 'values');
        var map = st[slot] || {}, raw = map[key], fb = fbJ(raw);
        if (!fb || typeof fb !== 'object') fb = {};
        if (!!(fb[cid] && fb[cid].approved) === !!on) return true;
        var ns = {}; Object.keys(st).forEach(function (k) { ns[k] = st[k]; });
        ns[slot] = {}; Object.keys(map).forEach(function (k) { ns[slot][k] = map[k]; });
        var nb = apprBagSet(fb, cid, !!on);
        ns[slot][key] = typeof raw === 'object' && raw ? nb : JSON.stringify(nb);
        var ts = new Date(Math.max(Date.now(), (Date.parse(r.updated_at) || 0) + 1)).toISOString();
        ns.savedAt = ts;
        return sbReq('board_state?day=eq.' + encodeURIComponent(row) + '&updated_at=eq.' + encodeURIComponent(r.updated_at),
          { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: JSON.stringify({ state: ns, updated_at: ts }) }, 12000).then(function (res) {
            if (res && res.length) return true;
            if (n < 3) return apprCloudSet(b, day, cid, on, n + 1);       // someone else wrote the row meanwhile: re-read and retry
            return false;
          });
      }).then(function (ok) {
        if (!ok) return false;
        try {                                                             // this browser's cached copy of that day must not push the old flag back
          var lk = FB_PRE[b] + 'feedback-' + day, lv = JSON.parse(localStorage.getItem(lk) || 'null');
          if (lv && typeof lv === 'object' && !!(lv[cid] && lv[cid].approved) !== !!on) localStorage.setItem(lk, JSON.stringify(apprBagSet(lv, cid, !!on)));
        } catch (e) {}
        try { var w = iframeWin(frames[b]); if (w && w.BoardSync && w.BoardSync.pull) w.BoardSync.pull(); } catch (e) {}
        return true;
      }, function () { return false; });
    }
    function setNativeApproved(b, day, cid, on) {
      var key = b + '|' + day + ':' + cid, doc = iframeDoc(frames[b]);
      if (doc && mineDayKey(doc) === day) {
        var btn = null;
        try { btn = doc.querySelector('.hg-card[data-card-id="' + cid + '"]:not(.hub-dot-card) .hg-approve-button'); } catch (e) {}
        if (btn) {
          if ((btn.getAttribute('aria-pressed') === 'true') !== on) btn.click();
          setTimeout(function () { try { apprRefreshNative(b, true); applyApproved(b); } catch (e) {} }, 400);
          return;
        }
        if (b === 'hugeicons') { showToast('That card is hidden on the board \u2014 show hidden cards to change its approval.'); return; }
      }
      if (on) delete apprGone[key]; else apprGone[key] = Date.now();
      apprPut(b, day, cid, { on: !!on });
      if (apprNat[b] && apprNat[b].keys) { if (on) apprNat[b].keys[day + ':' + cid] = true; else delete apprNat[b].keys[day + ':' + cid]; }
      applyApproved(b);
      if (b !== 'hugeicons') {
        (b === 'siam' ? apprSiamSet(day, cid, !!on) : apprCloudSet(b, day, cid, !!on)).then(function (ok) {
          if (!ok) {
            delete apprGone[key];
            try { apprPut(b, day, cid, { on: !on }); } catch (e) {}
            showToast('Could not ' + (on ? 'approve' : 'unapprove') + ' that card \u2014 check the connection and try again.');
          }
          if (loaded[b]) { try { apprRefreshNative(b, true); applyApproved(b); } catch (e) {} }
        });
        return;
      }
      apprJobs.push({ b: b, day: day, cid: cid, on: !!on, tries: 0 });
      apprJobNext();
    }
    function apprJobNext() {
      if (apprJobBusy || apprFill.busy) { if (apprJobs.length) setTimeout(apprJobNext, 1200); return; }
      var job = apprJobs.shift(); if (!job) return;
      var doc = iframeDoc(frames[job.b]); if (!doc || !doc.body) { apprJobs.unshift(job); setTimeout(apprJobNext, 1500); return; }
      apprJobBusy = true;
      apprDayHref(job.b, doc, job.day).then(function (href) {
        var url = null;
        try { if (href && href !== '#') { url = new URL(href, doc.baseURI); url.hash = 'hub-snap'; } } catch (e) {}
        if (!url) { apprJobFail(job, 'that day\u2019s page is no longer published'); return; }
        var ifr = document.createElement('iframe'), t0 = Date.now(), timer = 0, done = false, clicked = 0;
        ifr.setAttribute('allow', 'clipboard-write; web-share');
        ifr.setAttribute('aria-hidden', 'true'); ifr.tabIndex = -1; ifr.title = 'hub-approve';
        ifr.style.cssText = 'position:fixed;left:-12000px;top:0;width:1100px;height:900px;border:0;opacity:0;pointer-events:none';
        function end(ok, why) {
          if (done) return; done = true; clearInterval(timer);
          try { ifr.parentNode && ifr.parentNode.removeChild(ifr); } catch (e) {}
          apprJobBusy = false;
          if (!ok) apprJobFail(job, why); else { setTimeout(function () { try { apprRefreshNative(job.b, true); applyApproved(job.b); } catch (e) {} }, 800); }
          setTimeout(apprJobNext, 600);
        }
        timer = setInterval(function () {
          try {
            if (typeof ssoOn !== 'undefined' && ssoOn) ssoDriveWin(ifr.contentWindow);
            var d = ifr.contentDocument, c = d && d.querySelector('.hg-card[data-card-id="' + job.cid + '"]:not(.hub-dot-card)'), b2 = c && c.querySelector('.hg-approve-button');
            if (!clicked && b2 && Date.now() - t0 > 2500) {
              if ((b2.getAttribute('aria-pressed') === 'true') !== job.on) b2.click();
              clicked = Date.now();
            }
            if (clicked && Date.now() - clicked > 3500) {             // give the board time to save + push to the cloud
              try { var w3 = ifr.contentWindow; if (w3.BoardSync && w3.BoardSync.flush) w3.BoardSync.flush(); } catch (e) {}
              if (Date.now() - clicked > 5000) { end(true); return; }
            }
          } catch (e) {}
          if (Date.now() - t0 > 40000) end(false, 'the board did not load in time');
        }, 700);
        ifr.src = url.href; document.body.appendChild(ifr);
      }, function () { apprJobFail(job, 'could not find that day'); });
    }
    function apprJobFail(job, why) {
      apprJobBusy = false;
      if (job.tries < 1) { job.tries++; apprJobs.push(job); setTimeout(apprJobNext, 2500); return; }
      delete apprGone[job.b + '|' + job.day + ':' + job.cid];
      try { apprPut(job.b, job.day, job.cid, { on: !job.on }); } catch (e) {}
      showToast('Could not ' + (job.on ? 'approve' : 'unapprove') + ' that card (' + why + ').');
      if (loaded[job.b]) { try { apprRefreshNative(job.b, true); applyApproved(job.b); } catch (e) {} }
    }
    function apprItemEl(doc, b, it) {
      var art = mkEl(doc, 'article', 'hg-forlater-item hub-appr-item');
      art.setAttribute('data-hub-appr-key', it.b + '|' + it.day + '|' + it.cid);
      art.setAttribute('data-expanded', 'false');
      var slotTxt = (it.kind === 'native' ? 'Slot ' + it.slot + ' \u00b7 ' : (it.kind === 'uslot' ? 'DoT slot ' + it.slot + ' \u00b7 ' : 'Slot ' + it.slot + ' \u00b7 ')) + it.label;
      var tg = mkEl(doc, 'button', 'saved-card-toggle');
      tg.type = 'button'; tg.setAttribute('aria-expanded', 'false');
      tg.appendChild(mkEl(doc, 'span', 'saved-label', slotTxt + ' \u00b7 ' + (it.open ? 'today' : dayShort(it.day))));
      tg.appendChild(mkEl(doc, 'span', 'saved-disclosure', '\u25be')); tg.lastChild.setAttribute('aria-hidden', 'true');
      tg.appendChild(mkEl(doc, 'span', 'saved-preview', it.text || (it.post ? it.post : apprMissing(it))));
      art.appendChild(tg);
      var xbtn = mkEl(doc, 'button', 'hg-forlater-remove hub-appr-x');
      xbtn.type = 'button'; xbtn.textContent = '\u00d7';
      xbtn.title = 'Unapprove \u2014 also removes the approved mark from the card';
      xbtn.setAttribute('aria-label', 'Unapprove and remove from Approved');
      xbtn.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
      xbtn.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); apprUnapprove(b, it); });
      art.appendChild(xbtn);
      var det = mkEl(doc, 'div', 'saved-details'); det.hidden = true;
      var meta = mkEl(doc, 'div', 'hg-forlater-meta');
      meta.appendChild(mkEl(doc, 'span', 'hg-forlater-tag', slotTxt));
      meta.appendChild(mkEl(doc, 'span', null, it.day + (it.type ? ' \u00b7 ' + it.type : '')));
      det.appendChild(meta);
      if (it.post) det.appendChild(mkEl(doc, 'div', 'hg-forlater-topic', it.post));
      det.appendChild(mkEl(doc, 'div', 'hg-forlater-text', it.text || apprMissing(it)));
      var acts = mkEl(doc, 'div', 'hg-forlater-actions');
      var un = mkEl(doc, 'button', 'hg-button hg-approve-button hg-approve-gem hub-appr-gem');
      un.type = 'button'; un.setAttribute('aria-pressed', 'true'); un.title = 'Approved \u00b7 click to unapprove'; un.setAttribute('aria-label', 'Unapprove');
      un.innerHTML = '<i class="hg-ico" aria-hidden="true">' + GEM_ICON + '</i>';
      un.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); apprUnapprove(b, it); });
      acts.appendChild(un);
      if (it.text) {
        var cp = mkEl(doc, 'button', 'hg-button hg-copy-button', 'Copy'); cp.type = 'button';
        cp.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); copyTextToClipboard(doc, it.text); cp.textContent = 'Copied'; setTimeout(function () { cp.textContent = 'Copy'; }, 1400); });
        acts.appendChild(cp);
        var q = itemQuote(doc, b, it), body = quotedText(it.text, q.url, q.on);
        var pl = mkEl(doc, 'a', 'hg-post-link', b === 'linkedin' ? 'Post on LinkedIn' : (q.on ? 'Quote on X' : 'Post on X'));
        pl.target = '_blank'; pl.rel = 'noopener noreferrer';
        pl.href = b === 'linkedin' ? uslotPostHref(b, it.text) : xPostHref(body);
        if (q.on && q.url) pl.title = 'Quoting ' + q.url.replace(/^https:\/\//, '');
        acts.appendChild(pl);
      }
      det.appendChild(acts);
      art.appendChild(det);
      tg.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        var open = det.hidden; det.hidden = !open;
        tg.setAttribute('aria-expanded', open ? 'true' : 'false'); art.setAttribute('data-expanded', open ? 'true' : 'false');
      });
      [art, tg, un, xbtn].forEach(function (x) { x.addEventListener('pointerdown', function (e) { e.stopPropagation(); }); });
      return art;
    }
    /* Other-day approved cards: the card text lives only in that day's page, so load it once in a hidden frame and keep a snapshot in doc.appr (synced). */
    var apprFill = { q: [], busy: false, tried: {}, none: {} };
    function apprQueueBackfill(b, items) {
      var added = false;
      items.forEach(function (it) {
        if (it.kind !== 'native' || it.text || it.open) return;
        var k = it.b + '|' + it.day;
        if (apprFill.tried[k] && Date.now() - apprFill.tried[k] < 600000) return;
        if (apprFill.q.indexOf(k) < 0) { apprFill.q.push(k); added = true; }
      });
      if (added && !apprFill.busy) setTimeout(apprFillNext, 1500);
    }
    function apprFillNext() {
      if (apprFill.busy) return;
      var k = apprFill.q.shift(); if (!k) return;
      var p = k.split('|'), b = p[0], day = p[1], doc = iframeDoc(frames[b]);
      apprFill.tried[k] = Date.now();
      if (!doc || !doc.body) { setTimeout(apprFillNext, 50); return; }
      apprFill.busy = true;
      apprDayHref(b, doc, day).then(function (href) {
        var url = null;
        try { if (href && href !== '#') { url = new URL(href, doc.baseURI); url.hash = 'hub-snap'; } } catch (e2) {}
        if (!url) { apprFill.none[b + '|' + day] = true; apprFill.busy = false; setTimeout(apprFillNext, 50); finishRefresh(b); return; }
        apprFillRun(b, day, url.href);
      }, function () { apprFill.busy = false; setTimeout(apprFillNext, 50); });
    }
    function finishRefresh(b) {
      if (!loaded[b]) return;
      try { var dd = iframeDoc(frames[b]), ll = dd && dd.querySelector('.hub-appr-list'); if (ll) ll.removeAttribute('data-sig'); applyApproved(b); } catch (e) {}
    }
    function apprDayHref(b, doc, day) {
      var tabHref = '';
      try {
        var tabs = doc.querySelectorAll('.hg-day-tabs .hg-day-tab');
        for (var i = 0; i < tabs.length; i++) if (String(tabs[i].getAttribute('data-hub-day') || '') === day) tabHref = tabs[i].getAttribute('href') || '';
      } catch (e) {}
      if (tabHref && tabHref !== '#') return Promise.resolve(tabHref);
      var w = doc.defaultView;
      if (b === 'siam') { try { var u = new w.URL(w.location.href); u.searchParams.set('date', day); return Promise.resolve(u.pathname + u.search); } catch (e2) {} return Promise.resolve(''); }
      if (b === 'noman') return dayIdxLoad().then(function (map) { return (map && map.noman && map.noman[day]) || ''; });
      if (b === 'hugeicons') return Promise.resolve(day === dhakaToday() ? './' : './' + day + '.html');
      return Promise.resolve('./' + day + '.html');
    }
    function apprFillRun(b, day, href) {
      var ifr = document.createElement('iframe'), t0 = Date.now(), timer = 0, finished = false;
      ifr.setAttribute('allow', 'clipboard-write; web-share');
      ifr.setAttribute('aria-hidden', 'true'); ifr.tabIndex = -1; ifr.title = 'hub-snapshot';
      ifr.style.cssText = 'position:fixed;left:-12000px;top:0;width:1100px;height:900px;border:0;opacity:0;pointer-events:none';
      function finish(ok) {
        if (finished) return; finished = true; clearInterval(timer);
        try { ifr.parentNode && ifr.parentNode.removeChild(ifr); } catch (e) {}
        apprFill.busy = false;
        if (loaded[b]) { try { var dd = iframeDoc(frames[b]), ll = dd && dd.querySelector('.hub-appr-list'); if (ll) ll.removeAttribute('data-sig'); applyApproved(b); } catch (e) {} }
        setTimeout(apprFillNext, 800);
      }
      timer = setInterval(function () {
        try {
          if (typeof ssoOn !== 'undefined' && ssoOn) ssoDriveWin(ifr.contentWindow);
          var d = ifr.contentDocument, n = d ? d.querySelectorAll('.hg-card[data-card-id] .hg-card-text, .hg-card[data-card-id] .hg-nw-preview').length : 0;
          if (n && Date.now() - t0 > 2500) {
            apprCollect(b).forEach(function (it) {
              if (it.kind !== 'native' || it.day !== day || it.text) return;
              var sn = snapNativeCard(d, b, day, it.cid);
              if (sn && sn.text) apprPut(b, day, it.cid, { text: sn.text, label: sn.label, slot: sn.slot, post: sn.post, type: sn.type, snapAt: Date.now() });
            });
            finish(true); return;
          }
        } catch (e) {}
        if (Date.now() - t0 > 30000) finish(false);
      }, 900);
      ifr.src = href;
      document.body.appendChild(ifr);
    }
    /* ---------- Calendar inside For later: collapsed by default, remembered per browser, count of scheduled posts on the bar ---------- */
    var CAL_KEY = 'drafts-hub-cal-open';
    function calWanted(b) { try { var v = JSON.parse(localStorage.getItem(CAL_KEY) || '{}') || {}; return v[b] === true; } catch (e) { return false; } }
    function calSave(b, on) { try { var v = JSON.parse(localStorage.getItem(CAL_KEY) || '{}') || {}; v[b] = !!on; localStorage.setItem(CAL_KEY, JSON.stringify(v)); } catch (e) {} }
    function calCount(doc, b) {
      var its = readLater(doc, b), n = 0;
      Object.keys(its).forEach(function (u) {
        var it = its[u];
        if (it && (Number(it.savedAt) || 0) > (Number(it.removedAt) || 0) && /^\d{4}-\d{2}-\d{2}$/.test(String(it.planDay || ''))) n++;
      });
      return n;
    }
    function calBadge(doc, host, after, n) {
      var bd = host.querySelector('.hub-cal-count'), t = '(' + n + ')';
      if (!bd) {
        bd = mkEl(doc, 'span', 'hub-cal-count', t);
        if (after && after.parentNode === host) host.insertBefore(bd, after.nextSibling); else host.appendChild(bd);
      }
      if (bd.textContent !== t) bd.textContent = t;
      var ti = n + ' scheduled';
      if (bd.title !== ti) bd.title = ti;
      return bd;
    }
    function applyCalendar(b) {
      var doc = iframeDoc(frames[b]); if (!doc || !doc.body) return;
      var fl = null, all = doc.querySelectorAll('section.hg-forlater');
      for (var i = 0; i < all.length; i++) if (!all[i].classList.contains('hub-approved')) { fl = all[i]; break; }
      if (!fl) return;
      var n = calCount(doc, b), nat = fl.querySelector('.plan-cal-toggle');
      if (!doc.__hubCalWired) {                         // remember what the user does on the board's own calendar toggle
        doc.__hubCalWired = true;
        doc.addEventListener('click', function (e) {
          var t = e.target && e.target.closest ? e.target.closest('.plan-cal-toggle') : null;
          if (!t || doc.__hubCalAuto) return;
          setTimeout(function () { calSave(b, t.getAttribute('aria-expanded') === 'true' || (t.parentNode && t.parentNode.getAttribute('data-cal-open') === 'true')); }, 30);
        }, true);
      }
      if (nat) {                                        // Hugeicons + LinkedIn already have a calendar toggle: add the number, keep their collapse
        calBadge(doc, nat, nat.querySelector('.plan-cal-title'), n);
        if (!doc.__hubCalInit) {
          doc.__hubCalInit = true;
          var isOpen = nat.getAttribute('aria-expanded') === 'true';
          if (calWanted(b) !== isOpen) { doc.__hubCalAuto = true; try { nat.click(); } catch (e) {} setTimeout(function () { doc.__hubCalAuto = false; }, 80); }
        }
        return;
      }
      var cal = fl.querySelector('.plan-cal');          // Siam + Noman: calendar is always drawn; add a collapse bar
      if (!cal) return;
      var open = calWanted(b);
      if (doc.body.getAttribute('data-hub-cal') !== (open ? 'open' : 'closed')) doc.body.setAttribute('data-hub-cal', open ? 'open' : 'closed');
      var tg = null, kids = cal.children;
      for (var k = 0; k < kids.length; k++) if (kids[k].classList && kids[k].classList.contains('hub-cal-toggle')) tg = kids[k];
      if (!tg) {
        tg = mkEl(doc, 'button', 'hub-cal-toggle');
        tg.type = 'button'; tg.title = 'Show or hide the planning calendar';
        var chev = mkEl(doc, 'span', 'hub-cal-chev', '\u25b8'); chev.setAttribute('aria-hidden', 'true');
        tg.appendChild(chev);
        tg.appendChild(mkEl(doc, 'span', 'hub-cal-title', 'Calendar'));
        tg.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
        tg.addEventListener('click', function (e) {
          e.preventDefault(); e.stopPropagation();
          var now = !calWanted(b); calSave(b, now);
          doc.body.setAttribute('data-hub-cal', now ? 'open' : 'closed');
          tg.setAttribute('aria-expanded', now ? 'true' : 'false');
        });
        var inbox = cal.querySelector(':scope > .plan-inbox');
        if (inbox) cal.insertBefore(tg, inbox.nextSibling); else cal.insertBefore(tg, cal.firstChild);
      }
      if (tg.getAttribute('aria-expanded') !== (open ? 'true' : 'false')) tg.setAttribute('aria-expanded', open ? 'true' : 'false');
      calBadge(doc, tg, tg.querySelector('.hub-cal-title'), n);
    }
    var CAL_CSS = '.hub-cal-toggle{display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;margin:8px 0 6px;padding:8px 12px;border:1px solid rgba(128,128,128,.35);border-radius:10px;background:transparent;color:inherit;font:inherit;font-size:13px;font-weight:600;text-align:left;cursor:pointer}' +
      '.hub-cal-toggle:hover,.hub-cal-toggle:focus-visible{background:rgba(128,128,128,.1);outline:none}' +
      '.hub-cal-toggle .hub-cal-chev{display:inline-block;transition:transform .18s ease}' +
      '.hub-cal-toggle[aria-expanded="true"] .hub-cal-chev{transform:rotate(90deg)}' +
      '.hub-cal-count{font-weight:500;opacity:.75;margin-left:2px;white-space:nowrap}' +
      '.plan-cal-toggle .hub-cal-count{margin-left:6px}' +
      '.plan-cal-toggle .plan-cal-count{display:none!important}' +
      'body[data-hub-cal="closed"] .plan-cal > .plan-nav,body[data-hub-cal="closed"] .plan-cal > .plan-scroll,body[data-hub-cal="closed"] .plan-cal > .plan-hold{display:none!important}';
    function apprMissing(it) {
      if (it.open) return 'Hidden on the board \u2014 show hidden cards to load its text';
      var k = it.b + '|' + it.day;
      if (apprFill.none[k]) return 'Card text unavailable \u2014 that day\u2019s page is no longer published';
      return (apprFill.tried[k] && !apprFill.busy && apprFill.q.indexOf(k) < 0) ? 'Text not loaded \u2014 open ' + dayShort(it.day) + ' once' : 'Loading card text\u2026';
    }
    function dayShort(d) { var p = String(d).split('-'); var MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']; return p.length === 3 ? (+p[2]) + ' ' + MO[+p[1] - 1] : String(d); }
    function apprOpenState(b) { try { var v = JSON.parse(localStorage.getItem(APPR_OPEN_KEY) || '{}') || {}; return v[b] !== false; } catch (e) { return true; } }
    function apprSetOpen(b, on) { try { var v = JSON.parse(localStorage.getItem(APPR_OPEN_KEY) || '{}') || {}; v[b] = !!on; localStorage.setItem(APPR_OPEN_KEY, JSON.stringify(v)); } catch (e) {} }
    function applyApproved(b) {
      var doc = iframeDoc(frames[b]); if (!doc || !doc.body) return;
      var fl = null, all = doc.querySelectorAll('section.hg-forlater:not(.hub-approved)');
      for (var i = 0; i < all.length; i++) if (!all[i].closest('.hub-approved')) { fl = all[i]; break; }
      if (!fl) return;
      var sec = doc.querySelector('section.hub-approved');
      clearTimeout(doc.__hubPbT); doc.__hubPbT = setTimeout(function () { try { withPreservedScroll(doc, function () { applyPlanBox(b); }); } catch (e) {} }, 30);
      var items = apprCollect(b);
      doc.__hubApprKeys = items.map(function (x) { return x.day + ':' + x.cid; });
      var pbSch = pbScheduled(doc, b);
      items = items.filter(function (x) { return !pbSch[x.day + ':' + x.cid]; });
      var sig = items.map(function (x) { return x.b + x.day + x.cid + (x.text ? x.text.length : 0) + (x.post || '').length + (x.open ? 1 : 0) + (x.quote ? 'Q' : ''); }).join(',');
      var open = true;
      if (!sec) {
        sec = mkEl(doc, 'section', 'hg-forlater hub-approved');
        sec.setAttribute('aria-label', 'Approved');
        var tgl = mkEl(doc, 'button', 'hg-forlater-toggle hub-appr-toggle');
        tgl.type = 'button'; tgl.title = 'Every approved card on this board, all days';
        var srcT = fl.querySelector('.hg-forlater-toggle');
        var chev = srcT && srcT.querySelector('svg');
        if (chev) tgl.appendChild(chev.cloneNode(true)); else tgl.appendChild(mkEl(doc, 'span', 'hub-appr-chev', '\u203a'));
        var gi = mkEl(doc, 'i', 'hg-ico hub-appr-gemicon'); gi.setAttribute('aria-hidden', 'true'); gi.innerHTML = PB_TICK;
        tgl.appendChild(gi);
        tgl.appendChild(mkEl(doc, 'span', null, 'Approved'));
        tgl.appendChild(mkEl(doc, 'span', 'hg-forlater-count', '(0)'));
        tgl.appendChild(mkEl(doc, 'span', 'hub-pb-hint', 'Drag here or onto Calendar'));
        tgl.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
        tgl.addEventListener('click', function (e) {
          e.preventDefault(); e.stopPropagation();
          paintOpen(true);
        });
        sec.appendChild(tgl);
        var list = mkEl(doc, 'div', 'hub-appr-list');
        sec.appendChild(list);
      }
      function paintOpen(on) {
        sec.setAttribute('data-open', on ? 'true' : 'false');
        var t = sec.querySelector('.hub-appr-toggle'); if (t) t.setAttribute('aria-expanded', on ? 'true' : 'false');
        var l = sec.querySelector('.hub-appr-list'); if (l) l.hidden = !on;
      }
      var pbG = pbGrid(fl);
      if (pbG) { if (sec.parentNode !== pbG) pbG.insertBefore(sec, pbG.firstChild); }
      else if (!fl.contains(sec) && fl.nextElementSibling !== sec) fl.parentNode.insertBefore(sec, fl.nextSibling);
      if (sec.getAttribute('data-open') !== (open ? 'true' : 'false')) paintOpen(open);
      var cnt = sec.querySelector('.hg-forlater-count'), ct = '(' + items.length + ')';
      if (cnt && cnt.textContent !== ct) cnt.textContent = ct;
      var listEl = sec.querySelector('.hub-appr-list');
      if (listEl.getAttribute('data-sig') === sig) return;
      listEl.setAttribute('data-sig', sig);
      var expanded = {};
      listEl.querySelectorAll('.hub-appr-item[data-expanded="true"]').forEach(function (x) { expanded[x.getAttribute('data-hub-appr-key')] = 1; });
      listEl.textContent = '';
      if (!items.length) { listEl.appendChild(mkEl(doc, 'p', 'hub-appr-empty', 'No approved cards yet. Approve a card (gem) or drag one here.')); return; }
      apprQueueBackfill(b, items);
      items.forEach(function (it) {
        var el = apprItemEl(doc, b, it);
        if (expanded[el.getAttribute('data-hub-appr-key')]) el.querySelector('.saved-card-toggle').click();
        listEl.appendChild(el);
      });
    }
    var APPR_CSS = '.hub-approved{margin-top:10px}' +
      '.hub-approved .hub-appr-gemicon{display:inline-flex;align-items:center;color:#22d3ee}' +
      '.hub-approved[data-open="true"] > .hg-forlater-toggle > svg:first-child{transform:rotate(90deg)}' +
      '.hub-approved > .hg-forlater-toggle > svg:first-child{transition:transform .18s ease}' +
      '.hub-approved .hub-appr-list{display:flex!important;flex-direction:row!important;flex-wrap:wrap!important;align-items:flex-start!important;gap:10px!important;padding:6px 12px 12px!important;box-sizing:border-box}' +
      '.hub-approved .hub-appr-list[hidden]{display:none!important}' +
      '.hub-approved .hub-appr-item{position:relative}' +
      '.hub-approved .hub-appr-x{position:absolute;top:4px;right:6px;width:24px;height:24px;z-index:5;display:inline-flex;align-items:center;justify-content:center;padding:0;margin:0;border-radius:7px;background:transparent;border:1px solid rgba(128,128,128,.45);color:inherit;font-size:17px;line-height:1;cursor:pointer;opacity:.9;box-shadow:none}' +
      '.hub-approved .hub-appr-x:hover,.hub-approved .hub-appr-x:focus-visible{background:rgba(229,115,127,.2);border-color:#e5737f;color:#e5737f;opacity:1;outline:none}' +
      '.hub-approved .hub-appr-empty{margin:4px 2px;font-size:12.5px;opacity:.65}' +
      '.hub-approved .hub-appr-gem[aria-pressed="true"]{color:#22d3ee}';
    /* capture native approve clicks so the list and snapshots follow at once */
    function onNativeApproveClick(b, e) {
      var t = e.target, btn = t && t.closest ? t.closest('.hg-approve-button') : null;
      if (!btn || btn.closest('.hub-dot-card, .hub-approved')) return;
      var card = btn.closest('.hg-card[data-card-id], .hg-forlater-item[data-forlater-uid]');
      if (!card) return;
      var doc = btn.ownerDocument, day = mineDayKey(doc), cid = card.getAttribute('data-card-id'), dd = day;
      if (!cid) { var uid = card.getAttribute('data-forlater-uid') || ''; dd = uid.split(':')[0]; cid = uid.split(':')[1]; }
      if (!cid || !/^\d+-(D|V\d+)$/.test(cid)) return;
      var snap = dd === day ? snapNativeCard(doc, b, dd, cid) : null;
      setTimeout(function () {
        var on = !!natFbLocal(doc, b, dd)[dd + ':' + cid];
        var patch = snap && snap.text ? { text: snap.text, label: snap.label, slot: snap.slot, post: snap.post, type: snap.type, snapAt: Date.now() } : {};
        if (b === 'hugeicons') patch.on = on;
        apprPut(b, dd, cid, patch);
        if (apprNat[b] && apprNat[b].keys) { if (on) apprNat[b].keys[dd + ':' + cid] = true; else delete apprNat[b].keys[dd + ':' + cid]; }
        applyApproved(b);
      }, 250);
    }

    /* ---------- 7 day tabs (the boards' own tab bar caps itself at 3) ---------- */
    var DAYIDX_ROW = 'hub-day-index', dayIdx = { map: null, at: 0, busy: false, pend: {} };
    function dayIdxLoad() {
      if (dayIdx.busy || (dayIdx.map && Date.now() - dayIdx.at < 300000) || !ensureCreds()) return Promise.resolve(dayIdx.map);
      dayIdx.busy = true;
      return sbReq('board_state?day=eq.' + DAYIDX_ROW + '&select=state,updated_at', null, 8000).then(function (rows) {
        var st = rows && rows[0] && rows[0].state; dayIdx.map = (st && st.map) || {}; dayIdx.row = rows && rows[0] || null; dayIdx.at = Date.now(); dayIdx.busy = false; return dayIdx.map;
      }, function () { dayIdx.busy = false; return dayIdx.map; });
    }
    function dayIdxLearn(b, entries) {
      var m = (dayIdx.map && dayIdx.map[b]) || {}, add = {};
      Object.keys(entries).forEach(function (d) { if (/^\d{4}-\d{2}-\d{2}$/.test(d) && /^\.\/[\w-]+\.html$/.test(entries[d]) && m[d] !== entries[d]) add[d] = entries[d]; });
      if (!Object.keys(add).length || !ensureCreds()) return;
      var tries = 0;
      (function once() {
        tries++;
        sbReq('board_state?day=eq.' + DAYIDX_ROW + '&select=state,updated_at', null, 8000).then(function (rows) {
          var row = rows && rows[0], map = (row && row.state && row.state.map) || {};
          var bm = map[b] || (map[b] = {}), changed = false;
          Object.keys(add).forEach(function (d) { if (bm[d] !== add[d]) { bm[d] = add[d]; changed = true; } });
          dayIdx.map = map; dayIdx.at = Date.now();
          if (!changed) return;
          var stamp = new Date(Math.max(Date.now(), (row ? Date.parse(row.updated_at) || 0 : 0) + 1)).toISOString();
          var body = JSON.stringify({ day: DAYIDX_ROW, state: { version: 1, map: map, savedAt: stamp }, updated_at: stamp });
          return (row ? sbReq('board_state?day=eq.' + DAYIDX_ROW + '&updated_at=eq.' + encodeURIComponent(row.updated_at), { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: body })
            : sbReq('board_state?on_conflict=day', { method: 'POST', headers: { Prefer: 'resolution=ignore-duplicates,return=representation' }, body: body })).then(function (res) {
            if (!(res && res.length) && tries < 4) once();
          });
        }).catch(function () {});
      })();
    }
    function dhakaDaysBack(n, today) {
      var out = [], start = new Date((today || dhakaToday()) + 'T12:00:00+06:00');
      for (var i = 0; i < n; i++) out.push(new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(new Date(start.getTime() - i * 86400000)));
      return out;
    }
    function headOk(w, url) {
      return w.fetch(url, { method: 'HEAD', cache: 'no-store' }).then(function (r) { return r.ok; }, function () { return false; });
    }
    function navDates(doc, today) {                // the board's own (3) tabs: date -> href
      var out = {}, w = doc.defaultView, cands = dhakaDaysBack(14, today);
      var as = doc.querySelectorAll('.hg-day-tabs:not([data-hub-days]) .hg-day-tab');
      for (var i = 0; i < as.length; i++) {
        var txt = String(as[i].textContent || '').trim(), href = as[i].getAttribute('href') || '';
        for (var j = 0; j < cands.length; j++) if (w.HgDayTabs && w.HgDayTabs.label(cands[j], today) === txt) { out[cands[j]] = href; break; }
      }
      return out;
    }
    function computeDays(b, doc) {
      var w = doc.defaultView, today = dhakaToday(), active = mineDayKey(doc), own = navDates(doc, today);
      if (b === 'siam') {
        if (!w.BoardSync || !w.BoardSync.listDays) return Promise.resolve(null);
        return w.BoardSync.listDays().then(function (days) {
          return { dates: days || [], active: active, hrefFor: function (d) { var u = new w.URL(w.location.href); u.searchParams.set('date', d); return u.pathname + u.search; } };
        }, function () { return null; });
      }
      if (b === 'noman') {
        var here = String(w.location.pathname || '').split('/').pop();
        var learn = {}; Object.keys(own).forEach(function (d) { if (/^\.\/[\w-]+\.html$/.test(own[d])) learn[d] = own[d]; });
        if (/^[\w-]+\.html$/.test(here) && active) learn[active] = './' + here;
        return dayIdxLoad().then(function (map) {
          var m = Object.assign({}, (map && map.noman) || {}, learn);
          dayIdxLearn('noman', learn);
          var ds = Object.keys(m).filter(function (d) { return d <= today && d >= dhakaDaysBack(14, today)[13]; }).sort().slice(-7);
          return Promise.all(ds.map(function (d) { return d === active ? Promise.resolve(d) : headOk(w, m[d]).then(function (ok) { return ok ? d : null; }); })).then(function (ok) {
            return { dates: ok.filter(Boolean), active: active, hrefFor: function (d) { return m[d] || '#'; } };
          });
        });
      }
      var cands = dhakaDaysBack(14, today);
      return Promise.all(cands.map(function (d) { return own[d] ? Promise.resolve(d) : headOk(w, './' + d + '.html').then(function (ok) { return ok ? d : null; }); })).then(function (found) {
        found = found.filter(Boolean); if (active && found.indexOf(active) < 0) found.push(active); found.sort();
        var latest = found[found.length - 1];
        return { dates: found, active: active, hrefFor: function (d) {
          if (own[d]) return own[d];
          if (b === 'hugeicons') return d === today ? './' : './' + d + '.html';
          return './' + d + '.html';
        } };
      });
    }
    function applyDayTabs(b) {
      var doc = iframeDoc(frames[b]); if (!doc || !doc.body) return;
      var w = doc.defaultView;
      if (!w.HgDayTabs) return;
      var nav = doc.querySelector('.hg-day-tabs');
      if (!nav) return;
      var st = doc._hubDays;
      if (!st) {
        st = doc._hubDays = { busy: true, res: null };
        setTimeout(function () {                  // let the board finish its own (3-tab) mount first
          computeDays(b, doc).then(function (r) { st.busy = false; st.res = r; applyDayTabs(b); }, function () { st.busy = false; });
        }, 1200);
        return;
      }
      if (!st.res) return;
      var today = dhakaToday(), tabs = w.HgDayTabs.pick(st.res.dates, today, 7);
      if (tabs.length < 2) return;
      var sig = tabs.join(',') + '|' + st.res.active;
      var cur = doc.querySelector('.hg-day-tabs');
      if (cur && cur.getAttribute('data-hub-days') === sig) { try { if (!doc.querySelector('.hub-daypick')) applyDayPicker(b); } catch (eDp0) {} return; }
      var nn = doc.createElement('nav');
      nn.className = 'hg-day-tabs'; nn.setAttribute('aria-label', 'Board dates'); nn.setAttribute('data-hub-days', sig);
      tabs.forEach(function (d) {
        var a = doc.createElement('a');
        a.className = 'hg-day-tab'; a.href = st.res.hrefFor(d); a.textContent = w.HgDayTabs.label(d, today);
        a.setAttribute('data-hub-day', d);
        if (d === st.res.active) a.setAttribute('aria-current', 'page');
        nn.appendChild(a);
      });
      cur.parentNode.replaceChild(nn, cur);
      try { applyDayPicker(b); } catch (eDp) {}
    }

    /* ---------- Shared planning box (Approved | For later | Calendar), all-hidden slot collapse, date picker (Dec 5) ---------- */
    var PB_KEY = 'drafts-hub-pb-collapsed';
    var PB_TICK = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="display:block"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M8 12.4l2.7 2.7L16.2 9.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var PB_BOOK = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="display:block"><path d="M6.5 3.5h11a1 1 0 0 1 1 1V21l-6.5-4.2L5.5 21V4.5a1 1 0 0 1 1-1z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
    var PB_CAL = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="display:block"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
    var PB_UPDN = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="display:block"><path d="M7 9.5l5-5 5 5M7 14.5l5 5 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    function pbStop(e) { e.stopPropagation(); }
    function pbCollapsed(b) { try { return !!(JSON.parse(localStorage.getItem(PB_KEY) || '{}') || {})[b]; } catch (e) { return false; } }
    function pbSetCollapsed(b, on) { try { var v = JSON.parse(localStorage.getItem(PB_KEY) || '{}') || {}; v[b] = !!on; localStorage.setItem(PB_KEY, JSON.stringify(v)); } catch (e) {} }
    function pbFl(doc) { var all = doc.querySelectorAll('section.hg-forlater:not(.hub-approved)'); for (var i = 0; i < all.length; i++) if (!all[i].closest('.hub-approved')) return all[i]; return null; }
    function pbGrid(fl) {
      if (!fl || !fl.classList.contains('hub-pb')) return null;
      var ib = fl.querySelector('.plan-inbox[data-plan-day=""]');
      return ib ? ib.parentNode : fl.querySelector('.plan-cal');
    }
    function pbScheduled(doc, b) {
      var its = readLater(doc, b), m = {};
      Object.keys(its).forEach(function (u) { var it = its[u]; if (it && (Number(it.savedAt) || 0) > (Number(it.removedAt) || 0) && /^\d{4}-\d{2}-\d{2}$/.test(String(it.planDay || ''))) m[u] = 1; });
      return m;
    }
    function pbTheme(doc) {
      var app = doc.querySelector('.hg-app'), light = !!(app && app.classList.contains('hg-light'));
      if (!app) { try { light = isLightColor(getComputedStyle(doc.body).backgroundColor); } catch (e) {} }
      var v = light ? 'light' : 'dark';
      if (doc.documentElement.getAttribute('data-hub-theme') !== v) doc.documentElement.setAttribute('data-hub-theme', v);
    }
    function pbSub(doc, kind, icon, title, hint) {
      var h = mkEl(doc, 'div', 'hub-pb-sub hub-pb-own hub-pb-sub-' + kind);
      var ic = mkEl(doc, 'i', 'hub-pb-ico'); ic.innerHTML = icon; h.appendChild(ic);
      h.appendChild(mkEl(doc, 'span', 'hub-pb-subtitle', title));
      h.appendChild(mkEl(doc, 'span', 'hub-pb-n', '(0)'));
      h.appendChild(mkEl(doc, 'span', 'hub-pb-hint', hint));
      return h;
    }
    function pbSetText(el, t) { if (el && el.textContent !== t) el.textContent = t; }
    function pbCardInfo(b, art) {
      if (art.classList.contains('hub-appr-item')) {
        var k = (art.getAttribute('data-hub-appr-key') || '').split('|'), it = null;
        apprCollect(b).forEach(function (x) { if (x.day === k[1] && String(x.cid) === k[2]) it = x; });
        return it ? { kind: 'appr', it: it, day: it.day, cid: String(it.cid) } : null;
      }
      var uid = art.getAttribute('data-forlater-uid') || '', mid = art.getAttribute('data-hub-move-id');
      if (mid || /^hub:/.test(uid)) return { kind: 'move', mid: mid || uid.slice(4) };
      var p = uid.indexOf(':'); if (p < 0) return null;
      return { kind: 'later', uid: uid, day: uid.slice(0, p), cid: uid.slice(p + 1) };
    }
    function pbApprove(b, day, cid, on) {
      var ms = readMineStore().slots, found = null;
      Object.keys(ms).forEach(function (bk) { var pr = bk.split('::'); if (pr[0] !== b || pr[1] !== day) return; (ms[bk] || []).forEach(function (x) { if (x && !x.deleted && mineCid(bk, x) === cid) found = { bk: bk, id: x.id }; }); });
      if (found) { mineSetFlag(b, found.bk, found.id, 'a', on); return; }
      var us = null;
      (readSlotsStore().slots[b + '::' + day] || []).forEach(function (sl) {
        if (!sl || sl.deleted) return;
        ['D'].concat((sl.variants || []).map(function (v, i) { return String(i + 1); })).forEach(function (k) { if (cardIdOf(sl, k) === cid) us = { sid: sl.id, key: k }; });
      });
      if (us) { setFlag(b, day, us.sid, us.key, 'a', on); applyMoves(b); return; }
      var doc = iframeDoc(frames[b]), nb = null;
      if (b === 'hugeicons' && doc && mineDayKey(doc) === day) {   // Hugeicons' approve button does not expose aria-pressed: compare with the Approved list
        try { nb = doc.querySelector('.hg-card[data-card-id="' + cid + '"]:not(.hub-dot-card) .hg-approve-button'); } catch (e) {}
        if (nb) {
          if (((doc.__hubApprKeys || []).indexOf(day + ':' + cid) >= 0) !== !!on) nb.click();
          setTimeout(function () { try { apprRefreshNative(b, true); applyApproved(b); } catch (e) {} }, 400);
          return;
        }
      }
      setNativeApproved(b, day, cid, on);
    }
    /* dest: 'appr' | 'later' | 'YYYY-MM-DD' */
    function pbMoveTo(b, art, dest) {
      var doc = art.ownerDocument, info = pbCardInfo(b, art), now = Date.now();
      if (!info) return;
      if (info.kind === 'move') {
        if (dest === 'appr') { showToast('A card moved in from another board is approved on its own board.'); return; }
        setMovePlanDay(info.mid, dest === 'later' ? '' : dest); return;
      }
      var appr = (doc.__hubApprKeys || []).indexOf(info.day + ':' + info.cid) >= 0;
      if (info.kind === 'appr') {
        var it = info.it, base = { cardId: info.cid, boardDate: info.day, slot: String(it.slot || ''), label: it.label || '', post: it.post || '', type: it.type || '', text: it.text || '' };
        if (dest === 'appr') return;
        var uidA = info.day + ':' + info.cid, prevA = readLater(doc, b)[uidA], inLater = prevA && (Number(prevA.savedAt) || 0) > (Number(prevA.removedAt) || 0);
        if (dest === 'later') base.approved = false;
        if (!(dest === 'later' && inLater && !String(prevA.planDay || ''))) writeLaterEntry(doc, b, uidA, Object.assign(base, { planDay: dest === 'later' ? '' : dest, plannedAt: now }), true);
        if (dest === 'later') setTimeout(function () { if (it.kind === 'native') pbApprove(b, info.day, info.cid, false); else apprUnapprove(b, it); }, 350);
      } else {
        var cur = readLater(doc, b)[info.uid] || {};
        var ent = { cardId: cur.cardId || info.cid, boardDate: cur.boardDate || info.day, planDay: (dest === 'appr' || dest === 'later') ? '' : dest, plannedAt: now };
        if (dest === 'later' && appr) ent.approved = false;
        writeLaterEntry(doc, b, info.uid, ent, true);
        if (dest === 'appr' && !appr) pbApprove(b, info.day, info.cid, true);
        if (dest === 'later' && appr) pbApprove(b, info.day, info.cid, false);
      }
      [450, 1500].forEach(function (t) { setTimeout(function () { try { applyApproved(b); applyPlanBox(b); } catch (x) {} }, t); });
    }
    function pbMenu(b, art, btn) {
      var doc = art.ownerDocument, old = doc.querySelector('.hub-pb-menu');
      if (old) { old.remove(); if (old.__for === art) return; }
      var m = mkEl(doc, 'div', 'hub-pb-menu hub-pb-own'); m.__for = art; m.setAttribute('role', 'menu');
      var info = pbCardInfo(b, art);
      function opt(label, dest) {
        var o = mkEl(doc, 'button', 'hub-pb-opt', label); o.type = 'button'; o.setAttribute('role', 'menuitem');
        o.addEventListener('pointerdown', pbStop);
        o.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); m.remove(); pbMoveTo(b, art, dest); });
        m.appendChild(o);
      }
      if (!info || info.kind !== 'appr') opt('Move to Approved', 'appr');
      opt('Move to For later', 'later');
      opt('Schedule for today', dhakaToday());
      var lab = mkEl(doc, 'label', 'hub-pb-date', 'Schedule on ');
      var inp = doc.createElement('input'); inp.type = 'date';
      inp.addEventListener('pointerdown', pbStop); inp.addEventListener('keydown', pbStop);
      inp.addEventListener('change', function () { if (/^\d{4}-\d{2}-\d{2}$/.test(inp.value)) { m.remove(); pbMoveTo(b, art, inp.value); } });
      lab.appendChild(inp); m.appendChild(lab);
      doc.body.appendChild(m);
      var r = btn.getBoundingClientRect(), w = doc.defaultView;
      m.style.top = (r.bottom + w.scrollY + 4) + 'px';
      m.style.left = Math.max(8, Math.min(r.right + w.scrollX - m.offsetWidth, w.scrollX + w.innerWidth - m.offsetWidth - 8)) + 'px';
      setTimeout(function () {
        doc.addEventListener('pointerdown', function h(ev) { if (!m.contains(ev.target) && ev.target !== btn) { m.remove(); doc.removeEventListener('pointerdown', h, true); } }, true);
      }, 0);
    }
    function pbDragAppr(b, art, e) {
      var doc = art.ownerDocument, sx = e.clientX, sy = e.clientY, live = false, ghost = null, over = null;
      e.preventDefault();
      function hov(x, y) {
        var el = null; try { el = doc.elementFromPoint(x, y); } catch (er) {}
        var d = el && el.closest ? el.closest('[data-plan-day]') : null;
        if (over && over !== d) over.classList.remove('plan-over', 'is-hub-drop');
        over = d; if (d) d.classList.add('plan-over', 'is-hub-drop');
      }
      function mv(ev) {
        if (!live) {
          if (Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 6) return;
          live = true; ghost = art.cloneNode(true); ghost.classList.add('hub-pb-ghost', 'hub-pb-own');
          ghost.style.cssText = 'position:fixed;pointer-events:none;z-index:99999;opacity:.92;width:' + art.offsetWidth + 'px';
          doc.body.appendChild(ghost); art.classList.add('hub-pb-dragging');
        }
        ghost.style.left = (ev.clientX - 24) + 'px'; ghost.style.top = (ev.clientY - 12) + 'px';
        hov(ev.clientX, ev.clientY); ev.preventDefault();
      }
      function up() {
        doc.removeEventListener('pointermove', mv, true); doc.removeEventListener('pointerup', up, true); doc.removeEventListener('pointercancel', up, true);
        if (ghost) ghost.remove(); art.classList.remove('hub-pb-dragging');
        var d = over ? over.getAttribute('data-plan-day') : null;
        if (over) over.classList.remove('plan-over', 'is-hub-drop');
        if (live && d !== null) pbMoveTo(b, art, d === '' ? 'later' : d);
      }
      doc.addEventListener('pointermove', mv, true); doc.addEventListener('pointerup', up, true); doc.addEventListener('pointercancel', up, true);
    }
    function applyPlanBox(b) {
      var doc = iframeDoc(frames[b]); if (!doc || !doc.body) return;
      pbTheme(doc);
      var fl = pbFl(doc); if (!fl) return;
      if (!fl.classList.contains('hub-pb')) fl.classList.add('hub-pb');
      if (fl.getAttribute('data-open') !== 'true') {      // the box is always open: idempotent open(true) where the board offers it, else one toggle click
        var fw = doc.defaultView;
        if (fw && fw.__hgForLater && typeof fw.__hgForLater.open === 'function') { try { fw.__hgForLater.open(true); } catch (e) {} }
        else if (!doc.__hubPbOpening) {
          doc.__hubPbOpening = true;
          var tg0 = fl.querySelector(':scope > .hg-forlater-toggle'); try { if (tg0) tg0.click(); } catch (e) {}
          setTimeout(function () { doc.__hubPbOpening = false; }, 1500);
        }
      }
      var col = pbCollapsed(b);
      if (fl.getAttribute('data-hub-pb-collapsed') !== String(col)) fl.setAttribute('data-hub-pb-collapsed', String(col));
      var sec = doc.querySelector('section.hub-approved');
      var cal = pbGrid(fl);
      fl.querySelectorAll('.hub-pb-grid').forEach(function (g) { if (g !== cal) g.classList.remove('hub-pb-grid'); });
      if (cal && !cal.classList.contains('hub-pb-grid')) cal.classList.add('hub-pb-grid');
      if (sec && cal && sec.parentNode !== cal) cal.insertBefore(sec, cal.firstChild);
      if (sec && sec.style.getPropertyValue('background-image') !== 'none') {   // board glass themes paint .hg-forlater with #root rules
        ['background-color:transparent', 'background-image:none', 'backdrop-filter:none', '-webkit-backdrop-filter:none', 'box-shadow:none'].forEach(function (d) { var kv = d.split(':'); sec.style.setProperty(kv[0], kv[1], 'important'); });
      }
      var head = fl.querySelector(':scope > .hub-pb-head');
      if (!head) {
        head = mkEl(doc, 'div', 'hub-pb-head hub-pb-own');
        ['appr', 'later', 'cal'].forEach(function (k, i) { if (i) head.appendChild(mkEl(doc, 'span', 'hub-pb-sep', '|')); head.appendChild(mkEl(doc, 'span', 'hub-pb-sum hub-pb-sum-' + k)); });
        var cb = mkEl(doc, 'button', 'hub-pb-collapse'); cb.type = 'button';
        cb.addEventListener('pointerdown', pbStop);
        cb.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); pbSetCollapsed(b, !pbCollapsed(b)); applyPlanBox(b); });
        head.appendChild(cb);
        // The boards close For later on any outside press (a drawer). This box stays open, so tell their "is editing" check
        // (".hg-forlater textarea") that it must not close; without it every click elsewhere collapses the box and shifts the page.
        var keep = doc.createElement('textarea'); keep.className = 'hub-pb-keep'; keep.hidden = true; keep.tabIndex = -1;
        keep.setAttribute('aria-hidden', 'true'); keep.disabled = true;
        head.appendChild(keep);
        fl.insertBefore(head, fl.firstChild);
      }
      var inbox = cal && cal.querySelector(':scope > .plan-inbox');
      var ak = {}; (doc.__hubApprKeys || []).forEach(function (u) { ak[u] = 1; });
      var arts = fl.querySelectorAll('.hg-forlater-item');
      for (var i = 0; i < arts.length; i++) {
        var art = arts[i];
        if (art.classList.contains('hub-pb-ghost')) continue;
        var isA = art.classList.contains('hub-appr-item');
        if (!isA) {
          var dup = !!(inbox && art.parentNode === inbox && ak[art.getAttribute('data-forlater-uid') || '']);
          if (art.hasAttribute('data-hub-pb-dup') !== dup) { if (dup) art.setAttribute('data-hub-pb-dup', ''); else art.removeAttribute('data-hub-pb-dup'); }
          var isAp = !!ak[art.getAttribute('data-forlater-uid') || ''];
          if (art.hasAttribute('data-hub-pb-appr') !== isAp) { if (isAp) art.setAttribute('data-hub-pb-appr', ''); else art.removeAttribute('data-hub-pb-appr'); }
        } else if (!art.querySelector(':scope > .hub-pb-grip')) {
          var gp = mkEl(doc, 'span', 'hub-pb-grip hub-pb-own'); gp.title = 'Drag onto For later or a calendar day';
          gp.addEventListener('pointerdown', (function (a) { return function (e) { e.stopPropagation(); pbDragAppr(b, a, e); }; })(art));
          art.insertBefore(gp, art.firstChild);
        }
        if (!art.querySelector(':scope > .hub-pb-mv')) {
          var mvb = mkEl(doc, 'button', 'hub-pb-mv hub-pb-own', '\u21c4'); mvb.type = 'button';
          mvb.title = 'Move to Approved, For later or a date'; mvb.setAttribute('aria-label', 'Move this card');
          mvb.addEventListener('pointerdown', pbStop);
          mvb.addEventListener('click', (function (a, bt) { return function (e) { e.preventDefault(); e.stopPropagation(); pbMenu(b, a, bt); }; })(art, mvb));
          var x = art.querySelector(':scope > .hg-forlater-remove');
          if (x) art.insertBefore(mvb, x); else art.appendChild(mvb);
        }
      }
      if (sec && !sec.getAttribute('data-hub-appr-drop')) sec.setAttribute('data-hub-appr-drop', '1');
      if (!doc.__hubPbDnD) {                      // drop on Approved (from a slot, For later, or calendar) must approve, not land in For later
        doc.__hubPbDnD = true;
        var st = null;
        function pbOverApproved(doc, ev) {
          var ap = doc.querySelector('.hub-pb section.hub-approved'); if (!ap) return null;
          var hit = null;
          try { hit = doc.elementFromPoint(ev.clientX, ev.clientY); } catch (err) {}
          if (hit && hit.closest && hit.closest('section.hub-approved')) return ap;
          var r = ap.getBoundingClientRect();
          if (!(ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom)) return null;
          var dayEl = hit && hit.closest ? hit.closest('[data-plan-day]') : null;
          if (dayEl && String(dayEl.getAttribute('data-plan-day') || '') && !ap.contains(dayEl) && !ap.contains(hit)) return null;
          return ap;
        }
        doc.addEventListener('pointerdown', function (e) {
          var t = e.target; if (!t || !t.closest) { st = null; return; }
          if (t.closest('a, input, textarea, select, .hub-pb-mv, .hg-forlater-remove, .hub-appr-x')) { st = null; return; }
          var later = t.closest('.hub-pb .hg-forlater-item:not(.hub-appr-item)');
          var slot = t.closest('.hg-card[data-card-id], .hg-card.hub-mine-card');
          if (later && !t.closest('button:not(.saved-grip)')) st = { kind: 'later', a: later, x: e.clientX, y: e.clientY };
          else if (slot && !slot.closest('.hub-pb') && (t.closest('.hg-grip') || t.closest('.saved-grip'))) st = { kind: 'slot', a: slot, x: e.clientX, y: e.clientY };
          else st = null;
        }, true);
        doc.addEventListener('pointermove', function (e) {
          if (!st) return;
          var ap = doc.querySelector('.hub-pb section.hub-approved');
          var over = pbOverApproved(doc, e);
          if (ap) ap.classList.toggle('is-hub-drop', !!over);
        }, true);
        doc.addEventListener('pointerup', function (e) {
          var s = st; st = null;
          var ap = doc.querySelector('.hub-pb section.hub-approved');
          if (ap) ap.classList.remove('is-hub-drop', 'plan-over');
          if (!s) return;
          if (Math.abs(e.clientX - s.x) + Math.abs(e.clientY - s.y) < 12) return;
          if (!pbOverApproved(doc, e)) return;
          doc.__hubPbLastDrop = 'appr';
          if (s.kind === 'later') setTimeout(function () { pbMoveTo(b, s.a, 'appr'); }, 60);
          else if (s.kind === 'slot') {
            var cid = s.a.getAttribute('data-card-id');
            var day = mineDayKey(doc);
            if (cid && day) setTimeout(function () { pbApprove(b, day, cid, true); try { applyApproved(b); applyPlanBox(b); } catch (x) {} }, 80);
          }
        }, true);
      }
      var nA = sec ? sec.querySelectorAll('.hub-appr-item').length : 0;
      var nL = inbox ? inbox.querySelectorAll(':scope > .hg-forlater-item:not([data-hub-pb-dup])').length : 0;
      var nC = calCount(doc, b);
      try { activeMoves().forEach(function (mm) { if (mm.to === b && /^\d{4}-\d{2}-\d{2}$/.test(String(mm.planDay || ''))) nC++; }); } catch (e) {}
      pbSetText(head.querySelector('.hub-pb-sum-appr'), 'Approved (' + nA + ')');
      pbSetText(head.querySelector('.hub-pb-sum-later'), 'For later (' + nL + ')');
      pbSetText(head.querySelector('.hub-pb-sum-cal'), 'Calendar (' + nC + ')');
      pbSetText(head.querySelector('.hub-pb-collapse'), col ? 'Expand box' : 'Collapse box');
      var lnV = '"(' + nL + ')"';
      if (fl.style.getPropertyValue('--hub-pb-ln') !== lnV) fl.style.setProperty('--hub-pb-ln', lnV);
      var hct = cal && cal.querySelector(':scope > .hub-cal-toggle');
      if (hct && !hct.querySelector('.hub-pb-calhint')) hct.appendChild(mkEl(doc, 'span', 'hub-pb-calhint hub-pb-own', 'Expand to schedule Approved & For later cards by date'));
    }
    /* ---- a slot whose cards are ALL hidden collapses into one row with "Unhide all" ---- */
    function slotIsRated(s) {
      if (!s) return false;
      if (s.querySelector('.hg-rated')) return true;
      var btns = s.querySelectorAll('button');
      for (var i = 0; i < btns.length; i++) if (/^\s*Reopen\s*$/.test(btns[i].textContent || '')) return true;
      return false;
    }
    function nativeHiddenCount(s) {
      var n = 0, btns = s.querySelectorAll('button');
      for (var i = 0; i < btns.length; i++) {
        var m = /^\s*(?:Show|Hide) hidden\s*\((\d+)\)\s*$/.exec(btns[i].textContent || '');
        if (m) { n = +m[1]; break; }
      }
      return n;
    }
    function cardIsHidden(c) {
      if (!c) return false;
      if (c.classList.contains('is-hidden') || c.classList.contains('hub-dot-hidden')) return true;
      var vis = c.style && c.style.visibility;
      if (vis === 'hidden') return true;
      try { if (getComputedStyle(c).visibility === 'hidden') return true; } catch (e) {}
      return false;
    }
    /* ---- Dec 31: fixed, unfiltered default view on every board ---- */
    function fixedPatchApp(src) {
      var E = '(?:/\\* @__PURE__ \\*/\\s*)?React\\.createElement';
      var sort = 'ROWS.slice().sort(function (__a, __b) { var x = parseInt(__a.Slot, 10), y = parseInt(__b.Slot, 10); if (isNaN(x) || isNaN(y)) return isNaN(x) ? (isNaN(y) ? 0 : 1) : -1; return x - y; })';
      src = src.replace(/const renderSlotList\s*=\s*\(seoView\)\s*=>\s*ROWS(?:\.slice\(\)(?:\.sort\([\s\S]*?\))?)?\.filter\(\(r\)\s*=>\s*seoView\s*\?\s*isSeoSlot\(r\.Slot\s*\|\|\s*""\)\s*:[^\n]*?\)\.map\(\(r\)\s*=>\s*\{/, function () {
        return 'const renderSlotList = (seoView) => ' + sort + '.filter((r) => seoView ? isSeoSlot(r.Slot || "") : (type === "All" || r.Type === type)).map((r) => {';
      });
      src = src.replace(/(^|[^\w.])ROWS\.filter\(\(r\)\s*=>\s*type\s*===\s*"All"/g, function (m, pre) {
        return pre + sort + '.filter((r) => type === "All"';
      });
      src = src.replace(/const ipMoved\s*=\s*!seoView\s*&&\s*IP_MOVED\.has\(r\.Slot\s*\|\|\s*""\)/g, 'const ipMoved = false');
      if (/\bconst toggleDone\b/.test(src) && src.indexOf('hub-rated-header') < 0) {
        src = src.replace(/(React\.createElement\(\s*"div",\s*\{\s*className:\s*"hg-slot-header"\s*)\}/, function (m, start) {
          return start + ', "data-rated-collapse": isDone ? "hub-rated-header" : undefined, title: isDone ? "Click to expand this slot\'s drafts" : undefined, style: isDone ? { cursor: "pointer" } : undefined, onClick: function (e) { if (!isDone) return; var t = e.target; if (!t || !e.currentTarget.contains(t)) return; if (t.closest && t.closest("button, a, input, textarea, select, [role=radio], [role=button], [data-ctx-wrap]")) return; toggleDone(slot); } }';
        });
      }

      // Context previews and Copy image select the same current image.
      src = src.replace(/React\.createElement\(\s*XPostCard,\s*\{\s*post:\s*cx\.post\s*,/g, function () {
        return 'React.createElement(XPostCard, { post: (function (__c) { var __p = __c.post; var __gallery = Array.isArray(__c.imgs) && __c.imgs.length > 0; if (!__c.img && !__gallery) return __p; return Object.assign({}, __p || {}, { photo: __c.img ? String(__c.img) : "" }); })(cx),';
      });
      if (src.indexOf('hub-context-fallback-image') < 0) {
        src = src.replace(/cx\.img\s*&&\s*(?:\/\* @__PURE__ \*\/\s*)?React\.createElement\("button",\s*\{\s*type:\s*"button",\s*className:\s*"hg-button hg-copy-image",\s*style:\s*\{\s*marginTop:\s*8,\s*marginRight:\s*8\s*\}/g, function (m) {
          return '!hasPost && cx.img && !(Array.isArray(cx.imgs) && cx.imgs.some(function (__m) { return __m && __m.src === cx.img; })) ? React.createElement("img", { className: "xc-photo", "data-hub-image": "hub-context-fallback-image", src: cx.img, alt: cx.imgName || "Preview", loading: "lazy" }) : null, ' + m;
        });
      }
      src = src.replace(/if\s*\(\s*fb\[c\.id\]\?\.needsWork(?:\s*&&\s*!ghost)?\s*\)\s*return/g, 'if (false) return');
      src = src.replace(/if\s*\(\s*ghost\s*\|\|\s*slotFullyParked\s*&&\s*!revealSlotHidden\s*\)\s*return null;/g, 'if (ghost) return null;');
      src = src.replace(/\bslotFullyParked\s*&&\s*!revealSlotHidden\s*\?/g, 'false ?');
      var undo = /\bconst unhideSlot\b/.test(src) ? 'unhideSlot(slot)' : /\bconst unhideAllInSlot\b/.test(src) ? 'unhideAllInSlot(slot)' : '';
      if (undo) {
        var re = new RegExp('(' + E + '\\("div",\\s*null,\\s*r\\.Feedback\\s*&&)', 'g');
        if (src.indexOf('data-native-removed') < 0) {
          var removed = '(cardsFor(r).length > 0 && cardsFor(r).every(function (__c) { return hidden.includes(__c.id); })) && React.createElement("div", { className: "hg-slot-removed", "data-native-removed": "1" }, React.createElement("span", null, "All cards removed"), React.createElement("button", { type: "button", className: "hg-button", onClick: function () { ' + undo + '; } }, "Undo")), ';
          src = src.replace(re, function (m) { return removed + m; });
        }
      }
      // Keep the Needs work control reversible now that such cards remain full-size.
      src = src.replace(/("aria-label":\s*"Needs work: collapse card",\s*)onClick:\s*\(\)\s*=>\s*mark\(c\.id,\s*"needsWork",\s*true,\s*"needs work "\s*\+\s*c\.label\)/g,
        '$1 "data-needs-work": !!(fb[c.id] && fb[c.id].needsWork) ? "true" : "false", onClick: () => mark(c.id, "needsWork", !(fb[c.id] && fb[c.id].needsWork), "needs work " + c.label)');
      if (/const renderSlotList\s*=/.test(src)) {
        src = src.replace(/,\s*renderSlotList\(false\)/g, ',(boardView !== "seo" ? renderSlotList(false) : null)');
        src = src.replace(/(,\s*)renderSlotList\(true\)/g, '$1(boardView === "seo" ? renderSlotList(true) : null)');
      }
      // Rating collapses the slot in place. Reopening keeps the existing rating.
      src = src.replace(new RegExp(E + '\\("div",\\s*null,\\s*r\\.Feedback', 'g'), function (m, offset, whole) {
        var before = whole.slice(Math.max(0, offset - 100), offset);
        if (/!\s*isDone\s*&&\s*(?:\/\* hub-rated-collapse \*\/\s*)?$/.test(before)) return m;
        return '!isDone && /* hub-rated-collapse */ ' + m;
      });
      return src;
    }

    function fixedPatchPreviews(src) {
      var E = '(?:/\\* @__PURE__ \\*/\\s*)?React\\.createElement';
      src = src.replace(/const ipSavedF\s*=\s*useMemo\(\(\)\s*=>\s*hgReadIpFilters\(\),\s*\[\]\);/, 'const ipSavedF = useMemo(() => ({ buckets: [], q: "", dateF: "all" }), []);');
      src = src.replace(/v\.filters\s*=\s*\{\s*buckets:\s*bucketF,\s*dateF,\s*q\s*\}/, 'v.filters = { buckets: [], dateF: "all", q: "" }');
      src = src.replace(/const shown\s*=\s*alive\.filter\(\(it\)\s*=>\s*\{\s*if\s*\(searching\)\s*\{([\s\S]*?)\}\s*return\s*\(bucketF\.length\s*===\s*0[^\n]*?\n\s*\}\);/, function (m, body) {
        return 'const shown = alive.filter((it) => {\n if (bucketF.length > 0 && bucketF.indexOf(ipBucket(it)) < 0) return false;\n if (dateF !== "all" && it.date !== dateF) return false;\n if (!searching) return true;\n' + body + '\n});';
      });
      src = src.replace(new RegExp('searching\\s*&&\\s*filtersActive\\s*&&\\s*' + E + '\\("span",\\s*\\{\\s*className:\\s*"hg-ip-search-hint"[\\s\\S]*?\\}\\s*,\\s*"[^"]*"\\s*\\)'), 'null');
      if (src.indexOf('"data-ip-bucket": "all"') < 0) {
        var all = 'React.createElement("button", { type: "button", className: "hg-ip-fpill" + (bucketF.length === 0 ? " hg-ip-fpill-on" : ""), "aria-pressed": bucketF.length === 0 ? "true" : "false", "data-ip-bucket": "all", onClick: function () { setBucketF([]); setDateF("all"); setQ(""); }, title: "Show all previews" }, React.createElement("span", { className: "hg-ip-fbox", "aria-hidden": "true" }, bucketF.length === 0 && React.createElement("svg", { width: "11", height: "11", viewBox: "0 0 24 24", fill: "none" }, React.createElement("path", { d: "M5 12.5L10 17.5L19 7", stroke: "currentColor", strokeWidth: "3.2", strokeLinecap: "round", strokeLinejoin: "round" }))), React.createElement("span", { className: "hg-ip-flabel" }, "All"), React.createElement("span", { className: "hg-ip-fcount", "aria-hidden": "true" }, "· " + alive.length)), ';
        src = src.replace(/("aria-label":\s*"Filter previews by kind"\s*\}\s*,\s*)IP_BUCKETS\.map/, function (m, pre) { return pre + all + 'IP_BUCKETS.map'; });
      }
      return src;
    }

    function fixedExtract(src, name) {
      var re = new RegExp('(?:^|\\n)function ' + name + '\\(');
      var m = re.exec(src);
      if (!m) return null;
      var start = m.index + (m[0].charAt(0) === '\n' ? 1 : 0);
      var end = src.indexOf('\n}', start);
      if (end < 0) return null;
      return src.slice(start, end + 2);
    }

    /* ---- Jan 1: shared, content-versioned image URLs for display, copy and download ---- */
    function hubImageInstall(w, seed) {
      var doc = w && w.document;
      if (!doc || !w.location) return null;
      var existing = w.__hubImages;
      if (existing && existing.doc === doc) {
        if (seed) existing.seed(seed);
        existing.refresh(false);
        return existing;
      }
      var repos = ['draft-posts', 'siam-drafts-app', 'noman-drafts', 'masum-linkedin-drafts'];
      var own = String(w.location.pathname || '').split('/')[1];
      if (repos.indexOf(own) < 0) return null;
      var embedded = doc.getElementById('hub-image-data');
      var data = {};
      try { if (embedded) data = JSON.parse(embedded.textContent || '{}') || {}; } catch (e) {}
      var maps = {};
      function copyMap(src) {
        var out = Object.create(null);
        if (src) Object.keys(src).forEach(function (k) { out[k] = src[k]; });
        return out;
      }
      Object.keys(data.boards || {}).forEach(function (r) { maps[r] = copyMap(data.boards[r]); });
      if (!maps[own]) maps[own] = Object.create(null);
      var nativeFetch = w.fetch.bind(w);
      var lastRefresh = 0, pending = null, ready = null;
      var ext = /\.(?:png|jpe?g|webp|gif|svg|avif|bmp)$/i;

      function url(value) {
        if (typeof value !== 'string' || !value || /^(?:data:|blob:|javascript:|#)/i.test(value)) return value;
        if (!/\.(?:png|jpe?g|webp|gif|svg|avif|bmp)(?:[?#]|$)/i.test(value)) return value;
        try {
          var u = new w.URL(value, doc.baseURI || w.location.href);
          if (u.origin !== w.location.origin && u.hostname !== 'tanzim-grid.github.io') return value;
          var parts = u.pathname.split('/');
          var repo = parts[1];
          if (repos.indexOf(repo) < 0) return value;
          var path = decodeURIComponent(parts.slice(2).join('/'));
          var map = maps[repo];
          var hash = map && map[path];
          if (!hash) return value;
          if (u.searchParams.get('v') === hash) return value;
          u.searchParams.set('v', hash);
          return u.href;
        } catch (e) { return value; }
      }
      function srcset(value) {
        if (typeof value !== 'string' || /^\s*data:/i.test(value)) return value;
        return value.split(/,(?=\s|$)|,(?=https?:\/\/|\/|\.?\/|[^\s,]+\.(?:png|jpe?g|webp))/i).map(function (part) {
          var m = /^(\s*)(\S+)([\s\S]*)$/.exec(part);
          return m ? m[1] + url(m[2]) + m[3] : part;
        }).join(',');
      }

      var imageDesc = w.HTMLImageElement && Object.getOwnPropertyDescriptor(w.HTMLImageElement.prototype, 'src');
      var anchorDesc = w.HTMLAnchorElement && Object.getOwnPropertyDescriptor(w.HTMLAnchorElement.prototype, 'href');
      function setDescriptor(proto, prop, fn) {
        if (!proto) return;
        var d = Object.getOwnPropertyDescriptor(proto, prop);
        if (!d || !d.set || !d.configurable) return;
        Object.defineProperty(proto, prop, {
          configurable: true, enumerable: d.enumerable, get: d.get,
          set: function (v) { d.set.call(this, typeof v === 'string' ? fn(v) : v); }
        });
      }
      setDescriptor(w.HTMLImageElement && w.HTMLImageElement.prototype, 'src', url);
      setDescriptor(w.HTMLImageElement && w.HTMLImageElement.prototype, 'srcset', srcset);
      setDescriptor(w.HTMLAnchorElement && w.HTMLAnchorElement.prototype, 'href', url);

      var nativeSet = w.Element.prototype.setAttribute;
      w.Element.prototype.setAttribute = function (name, value) {
        var tag = this.tagName;
        if ((tag === 'IMG' || tag === 'A' || tag === 'SOURCE') && typeof value === 'string') {
          var n = String(name).toLowerCase();
          if ((tag === 'IMG' && n === 'src') || (tag === 'A' && n === 'href')) value = url(value);
          else if ((tag === 'IMG' || tag === 'SOURCE') && n === 'srcset') value = srcset(value);
        }
        return nativeSet.call(this, name, value);
      };

      function scanNode(el) {
        if (!el || el.nodeType !== 1) return;
        var attr = el.tagName === 'IMG' ? 'src' : el.tagName === 'A' ? 'href' : '';
        if (attr && el.hasAttribute(attr)) {
          var old = el.getAttribute(attr), next = url(old);
          if (old !== next) nativeSet.call(el, attr, next);
        }
        if ((el.tagName === 'IMG' || el.tagName === 'SOURCE') && el.hasAttribute('srcset')) {
          var os = el.getAttribute('srcset'), ns = srcset(os);
          if (os !== ns) nativeSet.call(el, 'srcset', ns);
        }
      }
      function scan(root) {
        root = root || doc;
        if (root.nodeType === 1) scanNode(root);
        if (root.querySelectorAll) Array.prototype.forEach.call(root.querySelectorAll('img, source[srcset], a[href]'), scanNode);
      }

      function wrapReact() {
        var R = w.React;
        if (!R || !R.createElement || R.createElement.__hubImages) return;
        var orig = R.createElement;
        function wrapped(type, props) {
          var args = Array.prototype.slice.call(arguments);
          if (props && (type === 'img' || type === 'a' || type === 'source')) {
            var changed = null;
            var attr = type === 'a' ? 'href' : type === 'img' ? 'src' : '';
            if (attr && typeof props[attr] === 'string') {
              var next = url(props[attr]);
              if (next !== props[attr]) { changed = Object.assign({}, props); changed[attr] = next; }
            }
            if (typeof props.srcset === 'string' || typeof props.srcSet === 'string') {
              var key = typeof props.srcSet === 'string' ? 'srcSet' : 'srcset';
              var ns = srcset(props[key]);
              if (ns !== props[key]) { changed = changed || Object.assign({}, props); changed[key] = ns; }
            }
            if (changed) args[1] = changed;
          }
          return orig.apply(this, args);
        }
        wrapped.__hubImages = true;
        try { R.createElement = wrapped; } catch (e) {}
      }
      wrapReact();

      function isImageRequest(value) {
        try {
          var u = new w.URL(value, doc.baseURI || w.location.href);
          if (!ext.test(u.pathname)) return false;
          return (u.origin === w.location.origin || u.hostname === 'tanzim-grid.github.io') && repos.indexOf(u.pathname.split('/')[1]) >= 0;
        } catch (e) { return false; }
      }
      w.fetch = function (input, init) {
        var request = w.Request && input instanceof w.Request;
        var value = request ? input.url : typeof input === 'string' ? input : (w.URL && input instanceof w.URL ? input.href : '');
        var method = String((init && init.method) || (request && input.method) || 'GET').toUpperCase();
        if (!value || method !== 'GET' || !isImageRequest(value)) return nativeFetch(input, init);
        var run = function () {
          var next = url(value);
          if (next === value) {
            try {
              var resolved = new w.URL(value, doc.baseURI || w.location.href);
              var repo = resolved.pathname.split('/')[1];
              var p = decodeURIComponent(resolved.pathname.split('/').slice(2).join('/'));
              if (!(maps[repo] && maps[repo][p])) return nativeFetch(input, init);
            } catch (e) { return nativeFetch(input, init); }
          }
          var opts = Object.assign({}, init || {});
          if (!opts.cache || opts.cache === 'force-cache') opts.cache = 'default';
          return nativeFetch(request ? new w.Request(next, input) : next, opts);
        };
        refresh(false);
        return pending ? pending.then(run, run) : run();
      };
      var nativeOpen = w.open;
      if (nativeOpen) w.open = function (value) {
        var args = Array.prototype.slice.call(arguments);
        if (typeof value === 'string') args[0] = url(value);
        return nativeOpen.apply(w, args);
      };

      function clearCaches() {
        try {
          w.eval('(function(){if(typeof IMG_CACHE!=="undefined"){Object.keys(IMG_CACHE).forEach(function(k){delete IMG_CACHE[k];});}if(typeof IMG_READY!=="undefined"){Object.keys(IMG_READY).forEach(function(k){delete IMG_READY[k];});}})()');
        } catch (e) {}
      }
      function merge(incoming, replace) {
        if (!incoming) return;
        var changed = false;
        Object.keys(incoming).forEach(function (repo) {
          if (repos.indexOf(repo) < 0 || !incoming[repo]) return;
          var before = maps[repo] || Object.create(null);
          var after = replace ? copyMap(incoming[repo]) : copyMap(before);
          if (!replace) Object.keys(incoming[repo]).forEach(function (k) { after[k] = incoming[repo][k]; });
          var keys = Object.keys(before).concat(Object.keys(after));
          if (keys.some(function (k) { return before[k] !== after[k]; })) changed = true;
          maps[repo] = after;
        });
        if (changed) { clearCaches(); scan(doc); }
      }

      function refresh(force) {
        if (pending) return pending;
        var now = Date.now();
        if (!force && lastRefresh && now - lastRefresh < 30000) return ready;
        lastRefresh = now;
        var list = [];
        list.push(own);
        var controller = w.AbortController ? new w.AbortController() : null;
        var timer = controller ? w.setTimeout(function () { controller.abort(); }, 4000) : 0;
        pending = Promise.all(list.map(function (repo) {
          var options = { cache: 'no-store', signal: controller ? controller.signal : undefined };
          // Hugeicons updates its own manifest even when only images are published.
          if (repo === 'draft-posts') {
            var address = w.location.origin + '/' + repo + '/image-versions.json?check=' + now;
            return nativeFetch(address, options).then(function (r) {
              if (!r.ok) return null;
              return r.json();
            }).then(function (j) {
              if (j && j.version === 1 && j.images) {
                var update = {}; update[repo] = j.images; merge(update, true);
                return;
              }
              if (embedded) return;
              return nativeFetch('https://tanzim-grid.github.io/drafts-hub/image-versions.json?check=' + now, options).then(function (r) {
                return r.ok ? r.json() : null;
              }).then(function (central) {
                if (central && central.version === 1 && central.boards && central.boards[repo]) {
                  var fallback = {}; fallback[repo] = central.boards[repo]; merge(fallback, true);
                }
              });
            }).catch(function () {});
          }
          var ownManifest = !!data.sidecar;
          var address2 = ownManifest ? w.location.origin + '/' + repo + '/image-versions.json?check=' + now : 'https://tanzim-grid.github.io/drafts-hub/image-versions.json?check=' + now;
          return nativeFetch(address2, options).then(function (r) {
            if (!r.ok) return null;
            return r.json();
          }).then(function (j) {
            if (ownManifest && j && j.version === 1 && j.images) {
              var ownUpdate = {}; ownUpdate[repo] = j.images; merge(ownUpdate, true);
            } else if (j && j.version === 1 && j.boards) {
              var update = {}; update[repo] = j.boards[repo] || {}; merge(update, true);
            }
          }).catch(function () {});
        })).then(function () {
          if (timer) w.clearTimeout(timer);
          pending = null;
        });
        ready = pending;
        return pending;
      }

      var api = {
        doc: doc, url: url,
        seed: function (s) {
          if (!s) return;
          // A hub snapshot fills gaps only; the board and its published manifest take precedence.
          Object.keys(s).forEach(function (repo) {
            if (repos.indexOf(repo) < 0) return;
            if (!maps[repo]) maps[repo] = Object.create(null);
            Object.keys(s[repo] || {}).forEach(function (k) {
              if (!maps[repo][k]) maps[repo][k] = s[repo][k];
            });
          });
          wrapReact();
        },
        refresh: function (force) { wrapReact(); return refresh(force); },
        scan: scan
      };
      w.__hubImages = api;
      if (seed) api.seed(seed);

      var observer = new w.MutationObserver(function (records) {
        for (var i = 0; i < records.length; i++) {
          var r = records[i];
          if (r.type === 'attributes') scanNode(r.target);
          else for (var j = 0; j < r.addedNodes.length; j++) {
            var n = r.addedNodes[j];
            if (n.nodeType === 1) scan(n);
          }
        }
      });
      observer.observe(doc.documentElement || doc, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'srcset', 'href'] });
      doc.addEventListener('DOMContentLoaded', function () { wrapReact(); scan(doc); });
      w.addEventListener('focus', function () { refresh(false); });
      doc.addEventListener('visibilitychange', function () { if (!doc.hidden) refresh(false); });
      // Older boards may already have cached unversioned image bytes before the hub loads.
      if (!embedded) clearCaches();
      refresh(true);
      scan(doc);
      return api;
    }

    function fixedUpgrade(doc) {
      if (doc.__hubFixedUpgrade) return;
      var w = doc.defaultView, root = doc.getElementById('root');
      if (!w || !root || !root.querySelector('.hg-app') || !w.React || !w.ReactDOM) return;
      var scripts = Array.prototype.slice.call(doc.querySelectorAll('script'));
      var sc = scripts.filter(function (s) { return !s.src && /(?:^|\n)function App\(\)/.test(s.textContent || ''); })[0];
      doc.__hubFixedUpgrade = true;
      if (!sc) return;
      var src = sc.textContent;
      if (src.indexOf('/* hub-image-rating-v2 */') >= 0) { root.setAttribute('data-fixed-view', 'built'); return; }
      try {
        var app = fixedExtract(src, 'App'), ip = fixedExtract(src, 'IconPreviews');
        if (!app) return;
        var pa = fixedPatchApp(app), pi = ip ? fixedPatchPreviews(ip) : null;
        if (pa === app && pi === ip) return;
        var key = Object.keys(root).filter(function (k) { return k.indexOf('__reactContainer$') === 0; })[0];
        var fiber = key && root[key];
        if (!fiber || !fiber.stateNode) return;
        var code = '(function () {\n' + pa + '\n' + (pi || '') + '\nreturn App;\n})()';
        // Compile before changing the mounted board, so a syntax error leaves the original intact.
        new w.Function(code);
        var replaced = w.eval(code);
        var current = fiber.stateNode.current || fiber;
        var af = current.child;
        while (af && !(typeof af.type === 'function' && af.type.name === 'App')) af = af.child;
        if (!af) return;
        var trigger = null, mode = '';
        for (var h = af.memoizedState, n = 0; h && n < 300; h = h.next, n++) {
          if (!h.queue || typeof h.queue.dispatch !== 'function') continue;
          var hv = h.memoizedState;
          if (Array.isArray(hv)) { trigger = h; mode = 'array'; break; }
          if (!trigger && typeof hv === 'boolean') { trigger = h; mode = 'boolean'; }
        }
        if (!trigger) throw new Error('Board update hook unavailable');
        [af, af.alternate].forEach(function (f) { if (f) { f.type = replaced; f.elementType = replaced; } });
        var original = trigger.memoizedState;
        var run = function (fn) { if (w.ReactDOM.flushSync) w.ReactDOM.flushSync(fn); else fn(); };
        if (mode === 'array') {
          run(function () { trigger.queue.dispatch(function (v) { return Array.isArray(v) ? v.slice() : v; }); });
        } else {
          run(function () { trigger.queue.dispatch(!original); });
          run(function () { trigger.queue.dispatch(original); });
        }
        root.setAttribute('data-fixed-view', 'runtime');
      } catch (err) {
        try { console.warn('Fixed board view:', err && err.message); } catch (e) {}
      }
    }

    var FIXED_CSS = [
      '#root .hg-app .hg-slot:has(> .hg-slot-header[data-rated-collapse]) > .hub-dot-grid,#root .hg-app .hg-slot:has(> .hg-slot-header[data-rated-collapse]) .hub-dot-card,#root .hg-app .hg-slot:has(> .hg-slot-header[data-rated-collapse]) .hub-add-tile{display:none!important}',
      '#root .hg-app .hg-slot .hg-card:is([data-hg-later],[data-later],[data-hub-moved]):not(:has(.hg-card-editor)) :is(.hg-card-text,.hg-card-footer){display:block!important}',
      '#root .hg-app .hg-slot .hg-card:is([data-hg-later],[data-later],[data-hub-moved]) .hg-card-footer{display:flex!important}',
      '#root .hg-app .hg-slot .hg-card:is([data-hg-later],[data-later],[data-hub-moved]) .hg-card-editor{display:block!important}',
      '#root .hg-app .hg-slot .hg-card:is([data-hg-later],[data-later],[data-hub-moved]){opacity:1!important}',
      '#root .hg-app .hg-slot[data-all-removed] [data-hidden-row-strip],#root .hg-app .hg-slot[data-all-removed] .hg-card-grid > .hg-hidden-row,#root .hg-app .hg-slot[data-all-removed] .hg-grid-hidden-row{display:none!important}',
      '#root .hg-app .hg-slot[data-all-removed] > .hg-hidden-row,#root .hg-app .hg-slot[data-all-removed] .hg-card-grid .hg-card:has(> .hg-hidden-placeholder){display:none!important}',
      '#root .hg-app .hg-slot[data-all-removed] .hg-card-grid + .hg-hidden-row,#root .hg-app .hg-slot[data-all-removed] .hidden-row:not(.hub-hs-strip){display:none!important}',
      '.hg-slot-removed,.hub-hs-strip{display:flex!important;align-items:center;justify-content:flex-start;gap:10px;margin:10px 0;padding:10px 12px;border:1px dashed rgba(128,128,128,.5);border-radius:12px;font-size:13px;color:inherit}',
      '#root .hg-app .hg-slot[data-all-removed] .hub-fixed-oldrow{display:none!important}',
      '#root .hg-app [data-native-removed][hidden]{display:none!important}',
      '.hub-card-states{display:flex;flex-wrap:wrap;gap:5px;margin:5px 0 7px;color:inherit}',
      '.hub-card-state{display:inline-flex;align-items:center;border:1px solid currentColor;border-radius:999px;padding:1px 8px;font-size:11px;font-weight:600;line-height:18px}',
      '#root .hg-app .hg-ip-bar{position:relative;z-index:5;pointer-events:auto!important}',
      '#root .hg-app .hg-ip-bar :is(button,input,select){pointer-events:auto!important}',
      '#root .hg-app .hg-ip-fpills{flex-wrap:wrap}'
    ].join('\n');

    function fixedSetControl(doc, el, value) {
      if (!el) return;
      var w = doc.defaultView;
      var proto = el.tagName === 'SELECT' ? w.HTMLSelectElement.prototype : w.HTMLInputElement.prototype;
      Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, value);
      el.dispatchEvent(new w.Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
    }

    function applyFixedView(b) {
      var doc = iframeDoc(frames[b]); if (!doc || !doc.body) return;
      try {
        if (doc.getElementById('root') && (doc.querySelector('.hg-app') || doc.getElementById('hub-image-data'))) {
          hubImageInstall(doc.defaultView, typeof window !== 'undefined' ? window.__hubImageSeed : null);
        }
      } catch (eImages) { try { console.warn('Board image versions:', eImages && eImages.message); } catch (e) {} }
      fixedUpgrade(doc);
      if (!doc.querySelector('.hg-app')) return;
      var st = doc.getElementById('drafts-hub-fixed-view');
      if (!st) {
        st = doc.createElement('style'); st.id = 'drafts-hub-fixed-view'; st.textContent = FIXED_CSS;
        (doc.head || doc.documentElement).appendChild(st);
      }
      var w = doc.defaultView;
      var slots = Array.prototype.slice.call(doc.querySelectorAll('.hg-slot'));
      slots.forEach(function (s) {
        var native = s.querySelector('[data-native-removed]');
        var cards = Array.prototype.filter.call(s.querySelectorAll('.hg-card'), function (c) { return c.closest('.hg-slot') === s && !c.closest('.hub-hs-strip'); });
        var active = cards.filter(function (c) { return !c.classList.contains('is-hidden') && !c.classList.contains('hub-dot-hidden') && c.style.visibility !== 'hidden'; });
        var removedCount = nativeHiddenCount(s);
        var allRemoved = active.length === 0 && (!!native || removedCount > 0 || cards.length > 0);
        var strip = s.querySelector('.hub-hs-strip');

        // Additional DoT cards keep their own controls; don't claim every card is removed if one remains.
        if (native) {
          var hideNative = active.length > 0;
          if (native.hidden !== hideNative) native.hidden = hideNative;
        }
        if (allRemoved && !native) {
          if (!strip) {
            strip = mkEl(doc, 'div', 'hub-hs-strip hub-pb-own');
            strip.appendChild(mkEl(doc, 'span', 'hub-hs-text', 'All cards removed'));
            var bt = mkEl(doc, 'button', 'hg-button hub-hs-unhide', 'Undo'); bt.type = 'button';
            bt.addEventListener('pointerdown', pbStop);
            bt.addEventListener('click', function (e) {
              e.preventDefault(); e.stopPropagation();
              var list = [], nb = s.querySelector('[data-hidden-row-strip] button, .hg-hidden-row button');
              if (nb) list.push(nb);
              else s.querySelectorAll('.hg-card').forEach(function (cd) {
                if (!cardIsHidden(cd) && !cd.querySelector(':scope > .hg-hidden-placeholder')) return;
                var u = cd.querySelector('.hub-dot-unhide') || Array.prototype.filter.call(cd.querySelectorAll('button'), function (x) { return /unhide/i.test((x.getAttribute('aria-label') || '') + ' ' + (x.title || '') + ' ' + x.textContent); })[0];
                if (u) list.push(u);
              });
              if (!list.length) {
                var reveal = Array.prototype.filter.call(s.querySelectorAll('button'), function (x) { return /^\s*Show hidden\s*\(/.test(x.textContent || ''); })[0];
                if (reveal) {
                  reveal.click();
                  setTimeout(function () {
                    s.querySelectorAll('.hg-card').forEach(function (cd, k) {
                      var u = Array.prototype.filter.call(cd.querySelectorAll('button'), function (x) { return /^unhide$/i.test((x.title || '').trim()); })[0];
                      if (u) setTimeout(function () { u.click(); }, k * 100);
                    });
                  }, 100);
                }
              }
              list.forEach(function (u, k) { setTimeout(function () { try { u.click(); } catch (x) {} }, k * 160); });
              setTimeout(function () { applyFixedView(b); }, list.length * 160 + 400);
            });
            strip.appendChild(bt);
            var grid = s.querySelector('.hg-card-grid');
            var header = s.querySelector('.hg-slot-header');
            if (grid && grid.parentNode) grid.parentNode.insertBefore(strip, grid);
            else if (header && header.parentNode) header.parentNode.insertBefore(strip, header.nextSibling);
            else s.appendChild(strip);
          }
        } else if (strip) strip.remove();

        if (allRemoved !== s.hasAttribute('data-all-removed')) {
          if (allRemoved) s.setAttribute('data-all-removed', 'true'); else s.removeAttribute('data-all-removed');
        }
        if (s.hasAttribute('data-hub-allhidden')) s.removeAttribute('data-hub-allhidden');

        // LinkedIn renders its own old empty-slot row before the grid.
        if (native) s.querySelectorAll('.hg-hidden-row').forEach(function (row) {
          if (!row.classList.contains('hub-fixed-oldrow')) row.classList.add('hub-fixed-oldrow');
        });

        cards.forEach(function (c) {
          if (c.querySelector(':scope > .hg-hidden-placeholder')) return;
          var states = [];
          var approved = !!c.querySelector('.hg-approve-button[aria-pressed="true"]') || c.getAttribute('data-finish') === 'blue';
          if (approved) states.push('Approved');
          if (c.hasAttribute('data-hg-later') || c.hasAttribute('data-later') || c.querySelector('.hg-later-button[aria-pressed="true"]')) states.push('For later');
          if (c.querySelector('.hg-gem-button[aria-pressed="true"]:not(.hg-approve-button):not(.hg-edit-button)')) states.push('Posted');
          if (c.querySelector('.hg-nw-button[data-needs-work="true"], .hg-nw-button[aria-pressed="true"]') || c.classList.contains('hg-card--nw')) states.push('Needs work');

          var existing = Array.prototype.filter.call(c.querySelectorAll('.hg-card-status'), function (x) { return !x.closest('.hub-card-states'); }).map(function (x) { return (x.textContent || '').trim(); });
          states = states.filter(function (v) {
            return !existing.some(function (x) { return x === v || x.indexOf(v + ' ') === 0; });
          });
          var box = c.querySelector(':scope > .hub-card-states');
          var sig = states.join('|');
          if (!sig) { if (box) box.remove(); return; }
          if (!box) {
            box = mkEl(doc, 'div', 'hub-card-states hub-pb-own');
            var head = c.querySelector(':scope > .hg-card-head');
            if (head) head.parentNode.insertBefore(box, head.nextSibling); else c.insertBefore(box, c.firstChild);
          }
          if (box.getAttribute('data-states') !== sig) {
            box.setAttribute('data-states', sig);
            box.textContent = '';
            states.forEach(function (v) { box.appendChild(mkEl(doc, 'span', 'hub-card-state', v)); });
          }
        });
      });

      // Fallback ordering for older builds. Normal builds already render slots in numeric order.
      var groups = [];
      slots.forEach(function (s) {
        if (s.classList.contains('hub-user-slot') || !/^\d+$/.test(s.getAttribute('data-slot-id') || '')) return;
        var node = s, p = s.parentElement;
        if (p && p.children.length && p.firstElementChild === s && p.parentElement && p.querySelectorAll(':scope > .hg-slot').length === 1 &&
            !p.id && !p.className) { node = p; p = p.parentElement; }
        if (!p) return;
        var g = groups.filter(function (x) { return x.p === p; })[0];
        if (!g) { g = { p: p, list: [] }; groups.push(g); }
        g.list.push({ node: node, n: parseInt(s.getAttribute('data-slot-id'), 10) });
      });
      groups.forEach(function (g) {
        if (g.list.length < 2) return;
        var current = Array.prototype.filter.call(g.p.children, function (ch) { return g.list.some(function (x) { return x.node === ch; }); });
        var sorted = g.list.slice().sort(function (x, y) { return x.n - y.n; });
        if (current.every(function (ch, i) { return ch === sorted[i].node; })) return;
        var markers = current.map(function (ch) { var m = doc.createComment('slot'); ch.parentNode.insertBefore(m, ch); return m; });
        markers.forEach(function (m, i) { g.p.insertBefore(sorted[i].node, m); m.remove(); });
      });

      // A single clearing control beside the main board's type and search filters.
      doc.querySelectorAll('.hg-toolbar-primary').forEach(function (bar) {
        var sel = bar.querySelector('select.hg-select, select');
        var search = bar.querySelector('input.hg-search, input[type="search"], input[placeholder*="Search"], input[placeholder*="search"]');
        if (!sel && !search) return;
        if (sel && !Array.prototype.some.call(sel.options, function (o) { return o.value === 'All'; })) sel = null;
        if (!sel) return;
        var btn = bar.querySelector('.hub-clear-filters');
        if (!btn) {
          btn = mkEl(doc, 'button', 'hg-button hub-clear-filters hub-pb-own', 'All');
          btn.type = 'button'; btn.title = 'Show all slots';
          btn.addEventListener('pointerdown', pbStop);
          btn.addEventListener('click', function () {
            fixedSetControl(doc, sel, 'All');
            if (search) fixedSetControl(doc, search, '');
            setTimeout(function () { applyFixedView(b); }, 0);
          });
          sel.parentNode.insertBefore(btn, sel);
        }
        var all = sel.value === 'All' && (!search || !search.value.trim());
        var pressed = all ? 'true' : 'false';
        if (btn.getAttribute('aria-pressed') !== pressed) {
          btn.setAttribute('aria-pressed', pressed);
          btn.style.fontWeight = all ? '700' : '';
          btn.style.borderColor = all ? 'currentColor' : '';
        }
      });

      if (!doc.__hubFixedObserver) {
        var timer = 0;
        var schedule = function () {
          if (timer) return;
          timer = setTimeout(function () { timer = 0; try { if (iframeDoc(frames[b]) === doc) applyFixedView(b); } catch (e) {} }, 80);
        };
        var mo = new w.MutationObserver(function (records) {
          for (var i = 0; i < records.length; i++) {
            var r = records[i], t = r.target;
            if (t && t.closest && t.closest('.hub-card-states, .hub-hs-strip')) continue;
            if (r.type === 'attributes') { schedule(); return; }
            var changed = Array.prototype.concat.call(Array.prototype.slice.call(r.addedNodes), Array.prototype.slice.call(r.removedNodes));
            if (changed.some(function (n) { return n.nodeType === 1 && !(n.matches && n.matches('.hub-card-states,.hub-hs-strip,.hub-clear-filters')); })) { schedule(); return; }
          }
        });
        mo.observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-pressed', 'data-hg-later', 'data-later', 'data-hub-moved', 'data-finish', 'data-needs-work'] });
        doc.addEventListener('input', schedule, true);
        doc.addEventListener('change', schedule, true);
        doc.__hubFixedObserver = mo;
      }
    }

    function applyHiddenSlots(b) { applyFixedView(b); }
    /* ---- date picker replacing the day tabs (the tabs stay in the DOM, hidden, and are what a pick clicks) ---- */
    function dpLabel(d, today) {
      if (d === today) return 'Today';
      var y = new Date(Date.parse(today + 'T12:00:00Z') - 86400000).toISOString().slice(0, 10);
      if (d === y) return 'Yesterday';
      return new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });
    }
    function applyDayPicker(b) {
      var doc = iframeDoc(frames[b]); if (!doc || !doc.body) return;
      var nav = doc.querySelector('.hg-day-tabs[data-hub-days]'); if (!nav) return;
      var as = nav.querySelectorAll('a.hg-day-tab[data-hub-day]'); if (!as.length) return;
      var today = dhakaToday(), days = [], active = '';
      for (var i = 0; i < as.length; i++) { var d0 = as[i].getAttribute('data-hub-day'); days.push(d0); if (as[i].getAttribute('aria-current') === 'page') active = d0; }
      days.sort(); if (!active) active = days[days.length - 1];
      var navHost2 = doc.getElementById('hg-nav-dates');
      if (navHost2 && nav.parentNode !== navHost2) navHost2.appendChild(nav);
      var allDp = Array.prototype.slice.call(doc.querySelectorAll('.hub-daypick'));
      var dp = nav.nextElementSibling;
      if (!dp || !dp.classList.contains('hub-daypick')) dp = allDp.length ? allDp[0] : null;
      for (var q = 0; q < allDp.length; q++) if (allDp[q] !== dp) allDp[q].remove();   // only one date pill per board
      if (dp && nav.nextElementSibling !== dp && nav.parentNode) nav.parentNode.insertBefore(dp, nav.nextSibling);
      if (!dp) {
        dp = mkEl(doc, 'div', 'hub-daypick hub-pb-own'); dp.setAttribute('data-open', 'false');
        var pill = mkEl(doc, 'button', 'hub-dp-pill'); pill.type = 'button'; pill.setAttribute('aria-haspopup', 'listbox'); pill.setAttribute('aria-expanded', 'false');
        var ci = mkEl(doc, 'i', 'hub-dp-ico'); ci.innerHTML = PB_CAL; pill.appendChild(ci);
        pill.appendChild(mkEl(doc, 'span', 'hub-dp-cur'));
        var ch = mkEl(doc, 'i', 'hub-dp-chev'); ch.innerHTML = PB_UPDN; pill.appendChild(ch);
        var pop = mkEl(doc, 'div', 'hub-dp-pop');
        pop.appendChild(mkEl(doc, 'div', 'hub-dp-hint', 'Scroll or drag up for older'));
        var list = mkEl(doc, 'div', 'hub-dp-list'); list.setAttribute('role', 'listbox'); list.setAttribute('aria-label', 'Board dates');
        pop.appendChild(list); dp.appendChild(pill); dp.appendChild(pop);
        var closeT = 0;
        var setOpen = function (on) {
          clearTimeout(closeT);
          if ((dp.getAttribute('data-open') === 'true') === on) return;
          dp.setAttribute('data-open', on ? 'true' : 'false'); pill.setAttribute('aria-expanded', on ? 'true' : 'false');
          if (on) { var sel = list.querySelector('[aria-selected="true"]'); list.style.scrollBehavior = 'auto'; list.scrollTop = list.scrollHeight; if (sel && sel.offsetTop < list.scrollTop) list.scrollTop = sel.offsetTop - 4; list.style.scrollBehavior = ''; }
        };
        dp.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') setOpen(true); });
        dp.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { clearTimeout(closeT); closeT = setTimeout(function () { setOpen(false); }, 260); } });
        pill.addEventListener('pointerdown', pbStop);
        pill.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); setOpen(dp.getAttribute('data-open') !== 'true'); });
        doc.addEventListener('pointerdown', function (e) { if (!dp.contains(e.target)) setOpen(false); }, true);
        doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
        var drag = null, moved = false;                  // press and drag up = older (mouse/pen); touch scrolls natively
        list.addEventListener('pointerdown', function (e) {
          e.stopPropagation(); moved = false;
          if (e.pointerType === 'touch') return;
          drag = { y: e.clientY, top: list.scrollTop, id: e.pointerId };
        });
        list.addEventListener('pointermove', function (e) {
          if (!drag) return;
          var dy = e.clientY - drag.y;
          if (!moved && Math.abs(dy) > 4) { moved = true; try { list.setPointerCapture(drag.id); } catch (x) {} list.classList.add('is-drag'); }
          if (moved) { list.style.scrollBehavior = 'auto'; list.scrollTop = drag.top + dy; e.preventDefault(); }
        });
        var endDrag = function () { if (drag) { drag = null; list.classList.remove('is-drag'); list.style.scrollBehavior = ''; } };
        list.addEventListener('pointerup', endDrag); list.addEventListener('pointercancel', endDrag);
        list.addEventListener('click', function (e) {
          e.preventDefault(); e.stopPropagation();
          if (moved) { moved = false; return; }
          var it = e.target.closest && e.target.closest('.hub-dp-item'); if (!it) return;
          var d = it.getAttribute('data-day');
          setOpen(false);
          if (it.getAttribute('aria-selected') === 'true') return;
          var a = doc.querySelector('.hg-day-tabs a.hg-day-tab[data-hub-day="' + d + '"]');
          if (a) a.click();
        }, true);
        nav.parentNode.insertBefore(dp, nav.nextSibling);
      }
      var sig = days.join(',') + '|' + active + '|' + today;
      if (dp.getAttribute('data-sig') === sig) return;
      dp.setAttribute('data-sig', sig);
      pbSetText(dp.querySelector('.hub-dp-cur'), dpLabel(active, today));
      var l = dp.querySelector('.hub-dp-list'); l.textContent = '';
      days.forEach(function (d) {
        var b2 = mkEl(doc, 'button', 'hub-dp-item'); b2.type = 'button'; b2.setAttribute('role', 'option'); b2.setAttribute('data-day', d);
        b2.setAttribute('aria-selected', d === active ? 'true' : 'false');
        b2.appendChild(mkEl(doc, 'span', 'hub-dp-lbl', dpLabel(d, today)));
        if (d === today) b2.appendChild(mkEl(doc, 'span', 'hub-dp-now', 'NOW'));
        l.appendChild(b2);
      });
    }
    var PB_CSS =
      'section.hg-forlater.hub-pb{border:1px solid rgba(128,128,128,.32)!important;border-radius:16px!important;padding:0!important;margin-top:12px}' +
      '.hub-pb > .hg-forlater-toggle{display:none!important}' +
      '.hub-pb-head{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:12px 16px;font-size:13.5px;font-weight:650;line-height:1.3}' +
      '.hub-pb-sep{opacity:.3;font-weight:400}' +
      '.hub-pb-sum-appr{color:#16a34a}.hub-pb-sum-later{color:#d97706}' +
      'html[data-hub-theme="dark"] .hub-pb-sum-appr{color:#4ade80}html[data-hub-theme="dark"] .hub-pb-sum-later{color:#fbbf24}' +
      '.hub-pb-collapse{margin-left:auto;background:none;border:0;padding:2px 4px;color:inherit;opacity:.72;font:inherit;font-size:12.5px;font-weight:600;text-decoration:underline;text-underline-offset:3px;cursor:pointer}' +
      '.hub-pb-collapse:hover,.hub-pb-collapse:focus-visible{opacity:1;outline:none}' +
      '.hub-pb[data-hub-pb-collapsed="true"] > :not(.hub-pb-head){display:none!important}' +
      '.hub-pb > .hg-forlater-list{display:block!important;padding:0 14px 14px!important;margin:0!important}' +
      '.hub-pb .hub-pb-grid{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:28px;row-gap:12px}' +
      '.hub-pb .hub-pb-grid > *{grid-column:1 / -1}' +
      '.hub-pb .hub-pb-grid > section.hub-approved{grid-column:1;grid-row:1;position:relative}' +
      '.hub-pb .hub-pb-grid > .plan-inbox{grid-column:2;grid-row:1}' +
      '.hub-pb .hub-pb-grid > section.hub-approved::after{content:"";position:absolute;top:6px;bottom:6px;right:-15px;width:1px;background:rgba(128,128,128,.38)}' +
      'section.hg-forlater.hub-pb .hub-pb-grid > section.hg-forlater.hub-approved.hub-approved,section.hg-forlater.hub-pb .hub-pb-grid > .plan-inbox.plan-inbox,#root .hg-app section.hg-forlater.hub-pb .hub-pb-grid > section.hg-forlater.hub-approved,#root .hg-app section.hg-forlater.hub-pb .hub-pb-grid > .plan-inbox{margin:0!important;border:1.5px dashed rgba(128,128,128,.42)!important;border-radius:12px!important;padding:10px!important;min-height:120px;background:transparent!important;box-shadow:none!important;display:flex!important;flex-direction:column!important;gap:8px!important;align-items:stretch!important;align-content:stretch!important;height:auto!important;max-height:none!important;min-width:0!important;max-width:100%!important;overflow:visible!important;box-sizing:border-box!important}' +
      '.hub-pb .plan-inbox > .plan-caption{display:none!important}' +
      '.hub-pb .hub-pb-grid > .plan-inbox::before{content:"For later  " var(--hub-pb-ln, "(0)");order:-2;display:block!important;position:static!important;min-height:18px;padding:0 2px 0 25px!important;margin:0!important;border:0!important;background:url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 width=%2716%27 height=%2716%27 viewBox=%270 0 24 24%27 fill=%27none%27><path d=%27M6.5 3.5h11a1 1 0 0 1 1 1V21l-6.5-4.2L5.5 21V4.5a1 1 0 0 1 1-1z%27 stroke=%27%23d97706%27 stroke-width=%271.8%27 stroke-linejoin=%27round%27/></svg>") no-repeat 2px 50%/16px 16px!important;font-size:13.5px;font-weight:700;line-height:18px;white-space:pre;opacity:1!important;width:auto!important;height:auto!important;inset:auto!important;transform:none!important}' +
      '.hub-pb .hub-pb-grid > .plan-inbox::after{content:"Unscheduled \\00b7  drag onto Approved or Calendar";order:-1;display:block!important;position:static!important;margin:-4px 0 2px!important;padding:0 2px!important;border:0!important;background:none!important;font-size:11.5px;font-weight:500;opacity:.6!important;width:auto!important;height:auto!important;inset:auto!important;transform:none!important}' +
      '.hub-pb .hub-pb-grid > .plan-inbox > .hg-forlater-item[data-approved]{display:none!important}' +
      '.hub-pb .hub-approved > .hub-appr-toggle,.hub-pb-sub{display:flex!important;align-items:center;gap:7px;flex-wrap:wrap;width:100%;margin:0!important;padding:0 2px 2px!important;background:none!important;border:0!important;box-shadow:none!important;color:inherit;font:inherit;font-size:13.5px;font-weight:700;text-align:left;cursor:default}' +
      '.hub-pb .hub-appr-toggle > svg:first-child,.hub-pb .hub-appr-chev{display:none!important}' +
      '.hub-pb .hub-appr-gemicon{color:#16a34a!important}html[data-hub-theme="dark"] .hub-pb .hub-appr-gemicon{color:#4ade80!important}' +
      '.hub-pb-sub-later .hub-pb-ico{display:inline-flex;color:#d97706}html[data-hub-theme="dark"] .hub-pb-sub-later .hub-pb-ico{color:#fbbf24}' +
      '.hub-pb .hub-approved .hg-forlater-count,.hub-pb-n{font-weight:600;opacity:.75}' +
      '.hub-pb-hint{flex-basis:100%;font-size:11.5px;font-weight:500;opacity:.6}' +
      '.hub-pb .hub-approved .hub-appr-list{display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;gap:8px!important;padding:0!important;margin:0!important}' +
      '.hub-pb .hub-approved .plan-cal,.hub-pb .hub-appr-empty{font-size:12px!important}.hub-pb .hub-approved .plan-cal{display:none!important}' +
      '.hub-pb .plan-inbox > .hg-forlater-empty{font-size:12px;opacity:.65;margin:2px}' +
      '.hub-pb .hg-forlater-item[data-hub-pb-dup]{display:none!important}' +
      /* one compact card style for Approved, For later and calendar cards */
      '.hub-pb .hg-forlater-item{position:relative!important;box-sizing:border-box!important;width:100%!important;max-width:100%!important;min-width:0!important;height:auto!important;min-height:0!important;aspect-ratio:auto!important;margin:0!important;padding:15px 62px 9px 11px!important;border:1px solid rgba(128,128,128,.32)!important;border-radius:10px!important;box-shadow:none!important;display:block!important;font-size:12.5px!important;line-height:1.4!important;overflow:hidden!important;transform:none!important;float:none!important;inset:auto!important;left:auto!important;right:auto!important;z-index:auto!important;flex:0 0 auto!important}' +
      '.hub-pb .hg-forlater-item.hub-appr-item,.hub-pb .hg-forlater-item[data-approved],.hub-pb .hg-forlater-item[data-hub-pb-appr],#root .hg-app .hub-pb .hg-forlater-item.hub-appr-item,#root .hg-app .hub-pb .hg-forlater-item[data-approved],html body .hub-pb article.hg-forlater-item.hub-appr-item{border:1.5px solid #22c55e!important}' +
      '.hub-pb .hg-forlater-item > .saved-grip,.hub-pb .hub-pb-grip{position:absolute!important;top:5px!important;left:50%!important;right:auto!important;bottom:auto!important;transform:translateX(-50%)!important;display:block!important;width:34px!important;height:5px!important;min-width:0!important;min-height:0!important;padding:0!important;margin:0!important;border:0!important;border-radius:3px!important;background:rgba(128,128,128,.45)!important;box-shadow:none!important;cursor:grab;touch-action:none;font-size:0!important;opacity:1!important;z-index:2}' +
      '.hub-pb .hg-forlater-item > .saved-grip > *{display:none!important}' +
      '.hub-pb .hg-forlater-item:not(.hub-appr-item):not(:has(> .saved-grip))::before{content:"";position:absolute;top:5px;left:50%;transform:translateX(-50%);width:34px;height:5px;border-radius:3px;background:rgba(128,128,128,.45)}' +
      '.hub-pb .hg-forlater-item .saved-card-toggle{display:grid!important;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:3px 6px;width:100%!important;height:auto!important;min-height:0!important;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;text-align:left;color:inherit;cursor:pointer}' +
      '.hub-pb .hg-forlater-item .saved-label{grid-column:1;grid-row:1;display:block!important;font-weight:700!important;font-size:12.5px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;min-width:0}' +
      '.hub-pb .hg-forlater-item .saved-disclosure{grid-column:2;grid-row:1;display:inline-block!important;font-size:12px!important;opacity:.7;position:static!important}' +
      '.hub-pb .hg-forlater-item .saved-preview{grid-column:1 / -1;display:-webkit-box!important;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden!important;white-space:normal!important;font-size:12px!important;line-height:1.4!important;opacity:.78;max-height:none!important;position:static!important}' +
      '.hub-pb .hg-forlater-item[data-expanded="true"] .saved-preview{display:none!important}' +
      '.hub-pb .hg-forlater-item > .hg-forlater-remove,.hub-pb .hub-pb-mv{position:absolute!important;top:6px!important;right:6px!important;left:auto!important;bottom:auto!important;width:22px!important;height:22px!important;min-width:0!important;min-height:0!important;display:inline-flex!important;align-items:center;justify-content:center;padding:0!important;margin:0!important;border:1px solid rgba(128,128,128,.3)!important;border-radius:7px!important;background:transparent!important;color:inherit!important;font-size:13px!important;line-height:1!important;opacity:.75;cursor:pointer;z-index:3;box-shadow:none!important}' +
      '.hub-pb .hub-pb-mv{right:32px!important}' +
      '.hub-pb .hg-forlater-item > .hg-forlater-remove:hover,.hub-pb .hub-pb-mv:hover{opacity:1;background:rgba(128,128,128,.16)!important}' +
      '.hub-pb .plan-day .hg-forlater-item{padding:13px 52px 6px 8px!important;font-size:11.5px!important}' +
      '.hub-pb .plan-day .hg-forlater-item .saved-preview{-webkit-line-clamp:2}' +
      '.hub-pb .plan-day .hg-forlater-item > .hg-forlater-remove,.hub-pb .plan-day .hub-pb-mv{width:19px!important;height:19px!important;top:5px!important}.hub-pb .plan-day .hub-pb-mv{right:27px!important}' +
      '.hub-pb-dragging{opacity:.45}.hub-pb-ghost{box-shadow:0 12px 28px rgba(0,0,0,.28)!important;border:1.5px solid #22c55e!important;border-radius:10px;background:var(--hub-pb-pop,#1b2129);color:inherit;padding:15px 62px 9px 11px;font-size:12.5px}' +
      '.hub-pb-calhint,.hub-pb .plan-cal-toggle::after{font-weight:500;font-size:11.5px;opacity:.6;margin-left:6px}' +
      '.hub-pb .plan-cal-toggle::after{content:"Expand to schedule Approved & For later cards by date"}' +
      '.hub-pb .plan-cal-toggle,.hub-pb .hub-cal-toggle{flex-wrap:wrap}' +
      '.hub-pb-menu{position:absolute;z-index:100000;min-width:200px;display:flex;flex-direction:column;gap:2px;padding:6px;border-radius:12px;border:1px solid #39424f;background:#1b2129;color:#e8ebef;box-shadow:0 14px 36px rgba(0,0,0,.35);font-size:13px}' +
      'html[data-hub-theme="light"] .hub-pb-menu{background:#fff;color:#202124;border-color:#dcdfe4;box-shadow:0 14px 36px rgba(15,23,42,.16)}' +
      '.hub-pb-opt{background:none;border:0;border-radius:8px;padding:8px 10px;text-align:left;color:inherit;font:inherit;cursor:pointer}' +
      '.hub-pb-opt:hover,.hub-pb-opt:focus-visible{background:rgba(128,128,128,.16);outline:none}' +
      '.hub-pb-date{display:flex;align-items:center;gap:6px;padding:6px 10px;font-size:12.5px;opacity:.9}.hub-pb-date input{font:inherit;color:inherit;background:transparent;border:1px solid rgba(128,128,128,.4);border-radius:6px;padding:2px 4px;color-scheme:light dark}' +
      '@media (max-width:640px){.hub-pb .hub-pb-grid{grid-template-columns:minmax(0,1fr)}.hub-pb .hub-pb-grid > .plan-inbox{grid-column:1;grid-row:2}.hub-pb .hub-pb-grid > section.hub-approved::after{display:none}}' +
      /* all-hidden slot */
      '' +
      '.hub-hs-strip{display:flex!important;align-items:center;justify-content:space-between;gap:10px;margin:8px 0 4px;padding:9px 12px;border:1px dashed rgba(128,128,128,.45);border-radius:12px;font-size:12.5px;opacity:.9}' +
      '.hub-hs-strip .hub-hs-text{opacity:.8}.hub-hs-strip .hub-hs-unhide{min-height:28px;padding:0 12px;font-size:12px}' +
      /* date picker */
      '.hg-day-tabs[data-hub-days]{display:none!important}' +
      '.hub-daypick{position:relative;display:inline-block;margin:10px 0 4px;z-index:40}' +
      '.hub-dp-pill{display:inline-flex;align-items:center;gap:8px;min-height:32px;padding:0 12px;border-radius:999px;border:1px solid rgba(128,128,128,.38);background:rgba(128,128,128,.08);color:inherit;font:inherit;font-size:13px;font-weight:650;cursor:pointer}' +
      '.hub-dp-pill:hover,.hub-dp-pill:focus-visible{background:rgba(128,128,128,.16);outline:none}' +
      '.hub-dp-ico,.hub-dp-chev{display:inline-flex;opacity:.8}' +
      '.hub-dp-pop{position:absolute;left:0;top:calc(100% + 6px);min-width:190px;padding:6px;border-radius:14px;border:1px solid #39424f;background:#1b2129;color:#e8ebef;box-shadow:0 16px 40px rgba(0,0,0,.35);opacity:0;transform:translateY(-6px) scale(.98);transform-origin:top left;pointer-events:none;transition:opacity .16s ease,transform .18s ease}' +
      'html[data-hub-theme="light"] .hub-dp-pop{background:#fff;color:#202124;border-color:#dcdfe4;box-shadow:0 16px 40px rgba(15,23,42,.16)}' +
      '.hub-daypick[data-open="true"]{z-index:80}' +
      '.hub-daypick[data-open="true"] .hub-dp-pop{opacity:1;transform:none;pointer-events:auto;z-index:81}' +
      '#hg-nav-dates .hub-daypick{display:block;margin:0}' +
      '#hg-nav-dates .hub-dp-pill{width:100%;justify-content:flex-start;box-sizing:border-box}' +
      '#hg-nav-dates .hub-dp-chev{margin-left:auto}' +
      '#hg-nav-dates .hub-dp-pop{min-width:100%;box-sizing:border-box}' +
      '.hub-dp-hint{font-size:11px;opacity:.6;padding:2px 8px 6px}' +
      '.hub-dp-list{display:flex;flex-direction:column;gap:2px;max-height:110px;overflow-y:auto;overscroll-behavior:contain;scroll-behavior:smooth;scrollbar-width:thin;touch-action:pan-y;user-select:none;-webkit-user-select:none;cursor:grab}' +
      '.hub-dp-list.is-drag{cursor:grabbing}' +
      '.hub-dp-item{display:flex;align-items:center;justify-content:space-between;gap:10px;flex:0 0 34px;height:34px;padding:0 10px;border:0;border-radius:9px;background:none;color:inherit;font:inherit;font-size:13px;text-align:left;cursor:pointer}' +
      '.hub-dp-item:hover{background:rgba(128,128,128,.14)}' +
      '.hub-dp-item[aria-selected="true"]{background:rgba(34,197,94,.16);font-weight:700}' +
      /* Expanded For later / Approved cards stay in the list, full column width, no float or clip */
      '.hub-pb,.hub-pb .hub-pb-grid,.hub-pb .hub-pb-grid > section.hub-approved,.hub-pb .hub-pb-grid > .plan-inbox,.hub-pb .hub-appr-list,#root .hg-app .hub-pb,#root .hg-app .hub-pb .hub-pb-grid,#root .hg-app .hub-pb .hub-appr-list{min-width:0!important;max-width:100%!important;overflow:visible!important}' +
      '.hub-pb .plan-inbox,.hub-pb .hub-appr-list,#root .hg-app .hub-pb .plan-inbox,#root .hg-app .hub-pb .hub-appr-list{display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;align-items:stretch!important;width:100%!important;box-sizing:border-box!important}' +
      '#root .hg-app .hub-pb .hg-forlater-item,#root .hg-app .hub-pb .plan-inbox > .hg-forlater-item,#root .hg-app .hub-pb .hub-appr-list > .hg-forlater-item,#root .hg-app .hub-pb .hg-forlater-item[data-expanded=false],#root .hg-app .hub-pb .hg-forlater-item[data-expanded=true],#root .hg-app .hub-pb .plan-day .hg-forlater-item[data-expanded=true],#root .hg-app .hub-pb .plan-day .hg-forlater-item[data-expanded=false]{position:relative!important;float:none!important;inset:auto!important;left:auto!important;right:auto!important;top:auto!important;z-index:auto!important;flex:0 0 auto!important;width:100%!important;max-width:100%!important;min-width:0!important;height:auto!important;margin:0!important;transform:none!important;box-sizing:border-box!important}' +
      '#root .hg-app .hub-pb .hg-forlater-item[data-expanded=true],.hub-pb .hg-forlater-item[data-expanded="true"]{overflow:visible!important;padding:18px 16px 12px!important;cursor:default}' +
      '.hub-pb .hg-forlater-item[data-expanded="true"] .saved-details,#root .hg-app .hub-pb .hg-forlater-item[data-expanded=true] .saved-details{display:flex!important;flex-direction:column!important;position:static!important;width:100%!important;max-width:100%!important;min-width:0!important;overflow:visible!important;box-sizing:border-box!important;float:none!important}' +
      '.hub-pb .hg-forlater-item .hg-forlater-text,.hub-pb .hg-forlater-item .saved-details > *{max-width:100%!important;min-width:0!important;overflow-wrap:anywhere!important;word-break:break-word}' +
      '.hub-pb .hg-forlater-item .hg-forlater-actions,#root .hg-app .hub-pb .hg-forlater-item .hg-forlater-actions{display:flex!important;flex-wrap:wrap!important;max-width:100%!important;min-width:0!important;overflow:visible!important}' +
      '.hub-pb .hg-forlater-item .hg-forlater-actions .hg-button,.hub-pb .hg-forlater-item .hg-forlater-actions .hg-post-link,.hub-pb .hg-forlater-item .hg-forlater-actions button,.hub-pb .hg-forlater-item .hg-forlater-actions a{flex:0 1 auto!important;max-width:100%!important}' +
      '.hub-pb section.hub-approved.is-hub-drop,.hub-pb section.hub-approved.plan-over{outline:2px solid #22c55e;outline-offset:-2px}' +
      '.hub-dp-now{font-size:10px;font-weight:800;letter-spacing:.06em;padding:2px 6px;border-radius:6px;background:#22c55e;color:#06210f}';
    MINE_CSS += APPR_CSS;
    MINE_CSS += CAL_CSS;
    MINE_CSS += PB_CSS;

    /* ---------- local stores (cache). Items are never removed: deletes are tombstones {deleted:true,updatedAt} ---------- */
    function readSlotsStore() {
      try {
        var v = JSON.parse(localStorage.getItem(SLOTS_KEY) || 'null');
        if (v && typeof v === 'object' && v.slots && typeof v.slots === 'object') return v;
      } catch (e) {}
      return { version: 1, slots: {} };
    }
    function writeSlotsStore(s, quiet) {
      try { localStorage.setItem(SLOTS_KEY, JSON.stringify(s)); } catch (e) {}
      if (!quiet) syncMarkDirty();
    }
    function slotsBucket(boardId, day) { return boardId + '::' + day; }
    function newSlotId() { return 's-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6); }
    function clipStr(v, max) { return (v == null ? '' : String(v)).slice(0, max); }
    function isHttpUrl(u) { return /^https?:\/\/\S+$/i.test(String(u || '').trim()); }
    function normFlags(f) {
      var out = {};
      if (!f || typeof f !== 'object') return out;
      Object.keys(f).forEach(function (k) {
        if (!/^(D|\d{1,2})$/.test(k) || !f[k] || typeof f[k] !== 'object') return;
        var o = {};
        ['a', 'g', 'n', 'h', 'c', 'o', 'l', 'q'].forEach(function (x) { if (f[k][x]) o[x] = 1; });
        if (Object.keys(o).length) out[k] = o;
      });
      return out;
    }
    function normSlot(raw, prev) {
      if (!raw || typeof raw !== 'object') return null;
      var variants;
      if (Array.isArray(raw.variants)) variants = raw.variants.slice(0, 20).map(function (x) { return clipStr(x, 20000); });
      else if (prev && Array.isArray(prev.variants)) variants = prev.variants.slice();
      else variants = ['', '', ''];
      var id = (typeof raw.id === 'string' && /^[\w-]{1,60}$/.test(raw.id)) ? raw.id : (prev && prev.id) || newSlotId();
      var stars = Number(raw.stars != null ? raw.stars : (prev && prev.stars)) | 0;
      return {
        id: id,
        by: (raw.by === 'user' || raw.by === 'gpt' || raw.by === 'cmo') ? raw.by : ((prev && prev.by) || 'gpt'),
        name: clipStr(raw.name, 200),
        context: clipStr(raw.context, 2000),
        link: clipStr(raw.link, 2000),
        draft: clipStr(raw.draft, 20000),
        variants: variants,
        flags: normFlags(raw.flags != null ? raw.flags : (prev && prev.flags)),
        stars: stars >= 1 && stars <= 5 ? stars : 0,
        note: clipStr(raw.note != null ? raw.note : (prev && prev.note), 1000),
        why: clipStr(raw.why != null ? raw.why : (prev && prev.why), 1000),
        self: (function () {
          var sv = raw.self != null ? raw.self : (raw.self_rating != null ? raw.self_rating : (raw.selfRating != null ? raw.selfRating : (raw.selfStars != null ? raw.selfStars : undefined)));
          var sw = raw.self_why != null ? raw.self_why : (raw.selfWhy != null ? raw.selfWhy : null);
          if (sv === undefined && sw == null) return prev && prev.self ? prev.self : undefined;
          var o = normSelf(sv === undefined ? (prev && prev.self) : sv, sw);
          if (o) o.at = Date.now();
          return o || undefined;
        })(),
        saved: (function () {
          if (raw.saved === false) return false;
          if (raw.saved === true) return true;
          if (prev && prev.saved === false) return false;
          if (prev && prev.saved === true) return true;
          return !!clipStr(raw.name != null ? raw.name : (prev && prev.name), 200).trim();
        })(),
        createdAt: (prev && prev.createdAt) || Number(raw.createdAt) || Date.now(),
        updatedAt: Date.now()
      };
    }
    function rawSlotsOf(store, boardId, day) {
      var arr = store.slots[slotsBucket(boardId, day)];
      return Array.isArray(arr) ? arr.filter(function (s) { return s && typeof s.id === 'string'; }) : [];
    }
    function validSlotsOf(store, boardId, day) { return rawSlotsOf(store, boardId, day).filter(function (s) { return !s.deleted; }); }
    function slotNumber(slotId) {
      var h = 2166136261;
      for (var i = 0; i < slotId.length; i++) { h ^= slotId.charCodeAt(i); h = Math.imul(h, 16777619); }
      return 900000 + ((h >>> 0) % 99999);
    }
    function cardIdOf(slot, key) { return slotNumber(slot.id) + '-' + (key === 'D' ? 'D' : 'V' + key); }

    // Core import. items: array of slot objects; defaults: { board, day }.
    function importSlots(items, defaults) {
      defaults = defaults || {};
      var res = { added: 0, updated: 0, skipped: 0, boards: [] };
      if (!Array.isArray(items)) { res.error = 'Expected a JSON array of slots'; return res; }
      var store = readSlotsStore();
      var touched = {};
      items.forEach(function (raw) {
        if (!raw || typeof raw !== 'object') { res.skipped++; return; }
        var bd = raw.board != null ? raw.board : defaults.board;
        var boards = (bd === 'all' || bd === '*') ? tabIds() : (Array.isArray(bd) ? bd : [bd]);
        boards = boards.filter(function (b) { return typeof b === 'string' && validId(b); });
        var day = /^\d{4}-\d{2}-\d{2}$/.test(String(raw.day || '')) ? raw.day : (defaults.day || dhakaToday());
        var any = !!(raw.name || raw.context || raw.link || raw.draft || (Array.isArray(raw.variants) && raw.variants.length));
        if (!boards.length || !any) { res.skipped++; return; }
        boards.forEach(function (b) {
          var key = slotsBucket(b, day);
          var arr = Array.isArray(store.slots[key]) ? store.slots[key] : (store.slots[key] = []);
          var idx = -1;
          if (typeof raw.id === 'string') for (var i = 0; i < arr.length; i++) if (arr[i] && arr[i].id === raw.id) idx = i;
          var prev = idx >= 0 && !arr[idx].deleted ? arr[idx] : (idx >= 0 ? { id: arr[idx].id, createdAt: arr[idx].createdAt } : null);
          var slot = normSlot(raw, prev);
          if (idx >= 0) { arr[idx] = slot; res.updated++; } else { arr.push(slot); res.added++; logEvent({ b: b, d: day, s: slot.id, n: clipStr(slot.name, 60), k: 'slot_created', v: slot.by }); }
          touched[b] = true;
        });
      });
      writeSlotsStore(store);
      res.boards = Object.keys(touched);
      res.boards.forEach(function (b) { if (loaded[b]) { try { applyMoves(b); } catch (e) {} } });
      return res;
    }

    /* ---------- interaction log: every review click is kept with a time (own row, union merge, 30-day prune) ---------- */
    var LOG_KEY = 'drafts-hub-log', LOG_ROW = 'hub-feedback-log', LOG_KEEP = 30 * 86400000, LOG_CAP = 4000;
    var LOG_COAL = { note: 20000, header_note: 20000, edited: 90000, mine_edited: 60000, self_note: 20000 };
    var logSt = { rev: 0, okRev: -1, timer: 0, busy: false };
    function readLog() {
      try { var v = JSON.parse(localStorage.getItem(LOG_KEY) || 'null'); if (v && Array.isArray(v.events)) return v.events; } catch (e) {}
      return [];
    }
    function writeLog(arr) { try { localStorage.setItem(LOG_KEY, JSON.stringify({ version: 1, events: arr })); } catch (e) {} }
    function pruneLog(arr) {
      var cut = Date.now() - LOG_KEEP;
      arr = arr.filter(function (e) { return e && typeof e.id === 'string' && (Number(e.t) || 0) >= cut; });
      arr.sort(function (a, b) { return ((a.t || 0) - (b.t || 0)) || (a.id < b.id ? -1 : 1); });
      return arr.length > LOG_CAP ? arr.slice(arr.length - LOG_CAP) : arr;
    }
    function mergeLog(a, b) {
      var m = {};
      (a || []).concat(b || []).forEach(function (e) {
        if (!e || typeof e.id !== 'string') return;
        var p = m[e.id];
        if (!p || (Number(e.t) || 0) > (Number(p.t) || 0)) m[e.id] = e;
      });
      return pruneLog(Object.keys(m).map(function (k) { return m[k]; }));
    }
    function logEvent(e) {
      try {
        var now = Date.now(), arr = readLog(), found = false;
        e.t = now;
        if (e.v != null && typeof e.v === 'string') e.v = e.v.slice(0, 200);
        var ck = [e.b, e.d, e.s || '', e.r == null ? '' : e.r, e.k].join('|'), win = LOG_COAL[e.k];
        if (win) {
          for (var i = arr.length - 1; i >= 0 && i >= arr.length - 40; i--) {
            if (arr[i].ck === ck && now - arr[i].t < win) { arr[i].t = now; arr[i].v = e.v; arr[i].n = e.n; found = true; break; }
          }
        }
        if (!found) { e.id = 'e' + now.toString(36) + Math.random().toString(36).slice(2, 6); e.ck = ck; arr.push(e); }
        writeLog(pruneLog(arr));
        logSt.rev++;
        clearTimeout(logSt.timer);
        logSt.timer = setTimeout(flushLog, 2500);
      } catch (x) {}
    }
    var LOG_FLAGS = { a: ['approved', 'unapproved'], g: ['gem', 'gem_removed'], n: ['needs_work', 'needs_work_removed'], h: ['hidden', 'unhidden'], c: ['copied', null], o: ['opened_post', null], l: ['saved_for_later', 'removed_from_later'], q: ['quote_on', 'quote_off'] };
    function logSlotDiff(b, d, p, a) {
      try {
        var n = clipStr(a.name || p.name, 60);
        var ev = function (k, r, v) { var e = { b: b, d: d, s: a.id, n: n, k: k }; if (r != null) e.r = r; if (v != null) e.v = v; logEvent(e); };
        if ((a.stars | 0) !== (p.stars | 0)) ev('rated', null, a.stars | 0);
        if ((a.note || '') !== (p.note || '')) ev('header_note', null, clipStr(a.note, 200));
        if ((a.why || '') !== (p.why || '')) ev('note', null, clipStr(a.why, 200));
        var sa = a.self || {}, sp = p.self || {};
        if ((sa.s | 0) !== (sp.s | 0)) ev('self_rated', null, sa.s | 0);
        if ((sa.why || '') !== (sp.why || '')) ev('self_note', null, clipStr(sa.why, 200));
        if (a.saved && !p.saved) ev('slot_saved');
        if (a.name !== p.name || a.context !== p.context || a.link !== p.link) ev('edited', 'head');
        if (a.draft !== p.draft) ev('edited', 'D');
        var pv = p.variants || [], av = a.variants || [];
        if (av.length > pv.length) ev('variant_added', null, av.length);
        else if (av.length < pv.length) ev('variant_removed', null, av.length);
        for (var i = 0; i < Math.min(av.length, pv.length); i++) if (av[i] !== pv[i]) ev('edited', String(i + 1));
        if (av.length === pv.length) {
          var keys = {};
          Object.keys(a.flags || {}).concat(Object.keys(p.flags || {})).forEach(function (k) { keys[k] = 1; });
          Object.keys(keys).forEach(function (k) {
            var fa = (a.flags || {})[k] || {}, fp = (p.flags || {})[k] || {};
            Object.keys(LOG_FLAGS).forEach(function (x) {
              if (!!fa[x] === !!fp[x]) return;
              var nm = LOG_FLAGS[x][fa[x] ? 0 : 1];
              if (nm) ev(nm, k);
            });
          });
        }
      } catch (x) {}
    }
    function flushLog() {
      if (logSt.busy) { logSt.again = true; return Promise.resolve(); }
      if (!ensureCreds()) { clearTimeout(logSt.timer); logSt.timer = setTimeout(flushLog, 4000); return Promise.resolve(); }
      logSt.busy = true;
      var startRev = logSt.rev, tries = 0, enc = encodeURIComponent(LOG_ROW);
      function once() {
        tries++;
        return sbReq('board_state?day=eq.' + enc + '&select=day,state,updated_at').then(function (rows) {
          var row = rows && rows[0], remote = (row && row.state && Array.isArray(row.state.events)) ? row.state.events : [];
          var local = readLog(), merged = mergeLog(local, remote);
          if (stableStr(merged) !== stableStr(local)) writeLog(merged);
          if (stableStr(merged) === stableStr(mergeLog(remote, null))) return true;
          var stamp = new Date(Math.max(Date.now(), (row ? Date.parse(row.updated_at) || 0 : 0) + 1)).toISOString();
          var body = JSON.stringify({ day: LOG_ROW, state: { version: 1, events: merged, savedAt: stamp }, updated_at: stamp });
          var req = row
            ? sbReq('board_state?day=eq.' + enc + '&updated_at=eq.' + encodeURIComponent(row.updated_at), { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: body })
            : sbReq('board_state?on_conflict=day', { method: 'POST', headers: { Prefer: 'resolution=ignore-duplicates,return=representation' }, body: body });
          return req.then(function (res) {
            if (res && res.length) return true;
            if (tries < 5) return once();
            throw new Error('conflict');
          });
        });
      }
      return once().then(function () { logSt.okRev = startRev; }, function (e) {
        if (e && (e.status === 401 || e.status === 403)) hubSync.creds = null;
        clearTimeout(logSt.timer); logSt.timer = setTimeout(flushLog, 10000);
      }).then(function () {
        logSt.busy = false;
        if (logSt.rev !== startRev || logSt.again) { logSt.again = false; clearTimeout(logSt.timer); logSt.timer = setTimeout(flushLog, 400); }
      });
    }
    function patchSlot(boardId, day, slotId, fn, opts) {
      opts = opts || {};
      var store = readSlotsStore();
      var arr = rawSlotsOf(store, boardId, day);
      for (var i = 0; i < arr.length; i++) {
        if (arr[i].id === slotId && !arr[i].deleted) {
          var before = null;
          try { before = JSON.parse(JSON.stringify(arr[i])); } catch (e0) {}
          fn(arr[i]);
          if (arr[i].self) { arr[i].self = normSelf(arr[i].self); if (!arr[i].self) delete arr[i].self; }
          arr[i].updatedAt = Date.now();
          store.slots[slotsBucket(boardId, day)] = arr;
          writeSlotsStore(store);
          if (before) logSlotDiff(boardId, day, before, arr[i]);
          if (before && !opts.noHist) histRecord({ kind: 'slot', b: boardId, d: day, sk: 'u-' + slotId, bucket: slotsBucket(boardId, day), tid: slotId, before: before, after: cloneJ(arr[i]), label: opts.label || '' });
          return true;
        }
      }
      return false;
    }
    function removeSlot(boardId, day, slotId) {
      var store = readSlotsStore();
      var key = slotsBucket(boardId, day);
      var arr = rawSlotsOf(store, boardId, day);
      for (var i = 0; i < arr.length; i++) {
        if (arr[i].id === slotId) {
          if (!arr[i].deleted) {
            logEvent({ b: boardId, d: day, s: slotId, n: clipStr(arr[i].name, 60), k: 'slot_deleted' });
            histRecord({ kind: 'slot', b: boardId, d: day, sk: 'u-' + slotId, bucket: key, tid: slotId, before: cloneJ(arr[i]), after: { id: slotId, deleted: true, createdAt: arr[i].createdAt || Date.now(), updatedAt: Date.now() }, label: 'delete slot' });
          }
          arr[i] = { id: slotId, deleted: true, createdAt: arr[i].createdAt || Date.now(), updatedAt: Date.now(), name: '', context: '', link: '', draft: '', variants: [], flags: {}, stars: 0, note: '' };
        }
      }
      store.slots[key] = arr;
      writeSlotsStore(store);
      if (loaded[boardId]) applyMoves(boardId);
    }

    /* ---------- cloud sync: same board_state table + public client key the boards use (read from a loaded same-origin board, never copied) ---------- */
    var hubSync = { creds: null, busy: false, queued: false, rev: 0, timer: 0, retryMs: 0, lastOk: 0, lastErr: '', started: 0, forced: 0 };
    function stableStr(v) {
      if (Array.isArray(v)) return '[' + v.map(stableStr).join(',') + ']';
      if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map(function (k) { return JSON.stringify(k) + ':' + stableStr(v[k]); }).join(',') + '}';
      return JSON.stringify(v === undefined ? null : v);
    }
    function pickItem(l, r) {
      var lu = Number(l.updatedAt) || 0, ru = Number(r.updatedAt) || 0;
      if (lu !== ru) return lu > ru ? l : r;
      return stableStr(l) >= stableStr(r) ? l : r;
    }
    function mergeItems(a, b) {
      var m = {}, now = Date.now();
      (a || []).concat(b || []).forEach(function (x) {
        if (!x || typeof x.id !== 'string') return;
        m[x.id] = m[x.id] ? pickItem(m[x.id], x) : x;
      });
      return Object.keys(m).map(function (k) { return m[k]; }).filter(function (x) {
        return !(x.deleted && now - (Number(x.updatedAt) || 0) > 30 * 86400000);
      }).sort(function (p, q) { return ((Number(p.createdAt) || 0) - (Number(q.createdAt) || 0)) || (p.id < q.id ? -1 : 1); });
    }
    function mergeMaps(a, b) {
      var out = {};
      a = a || {}; b = b || {};
      Object.keys(a).concat(Object.keys(b)).forEach(function (k) {
        if (out[k]) return;
        var arr = mergeItems(a[k], b[k]);
        if (arr.length) out[k] = arr;
      });
      return out;
    }
    function movesDocList() {
      return readMoves().filter(function (m) { return m && typeof m.id === 'string'; }).map(function (m) { return Object.assign({}, m, { updatedAt: Math.max(Number(m.savedAt) || 0, Number(m.undoneAt) || 0) }); });
    }
    function mergeMoves(a, b) {
      var now = Date.now();
      return mergeItems(a, b).filter(function (m) { return !(m.undoneAt && now - Number(m.undoneAt) > 30 * 86400000); })
        .sort(function (p, q) { return ((Number(p.savedAt) || 0) - (Number(q.savedAt) || 0)) || (p.id < q.id ? -1 : 1); });
    }
    function localDoc() { return { slots: readSlotsStore().slots, mine: readMineStore().slots, moves: movesDocList(), hist: readHist(), appr: readAppr() }; }
    function mergeDocs(l, r) { return { slots: mergeMaps(l.slots, r && r.slots), mine: mergeMaps(l.mine, r && r.mine), moves: mergeMoves(l.moves, r && r.moves), hist: mergeHist(l.hist, r && r.hist), appr: mergeAppr(l.appr, r && r.appr) }; }
    function extCreds() {
      try {
        var ss = document.scripts, api = '', key = '';
        for (var i = 0; i < ss.length && !(api && key); i++) {
          var t = ss[i].textContent || '';
          if (!t || t.indexOf('supabase.co') < 0) continue;
          var mu = /https:\/\/([a-z0-9]{12,40})\.supabase\.co/.exec(t);
          var mk = /\b(sb_publishable_[A-Za-z0-9_\-]{16,}|eyJ[A-Za-z0-9_\-]{10,}\.[A-Za-z0-9_\-]{10,}\.[A-Za-z0-9_\-]{10,})/.exec(t);
          if (mu && mk) { api = 'https://' + mu[1] + '.supabase.co/rest/v1/'; key = mk[1]; }
        }
        return api && key ? { api: api, key: key } : null;
      } catch (e) { return null; }
    }
    function readCreds() {
      var ids = tabIds();
      for (var i = 0; i < ids.length; i++) {
        var w = iframeWin(frames[ids[i]]);
        if (!w) continue;
        try {
          var c = w.eval('(typeof SB_API!=="undefined"&&typeof SB_PUBLIC_KEY!=="undefined")?[SB_API,SB_PUBLIC_KEY]:null');
          if (c && typeof c[0] === 'string' && /^https?:\/\//.test(c[0]) && c[1]) return { api: c[0].replace(/\/?$/, '/'), key: String(c[1]) };
        } catch (e) {}
      }
      return EXT ? extCreds() : null;
    }
    function ensureCreds() {
      if (hubSync.creds) return hubSync.creds;
      hubSync.creds = readCreds();
      if (!hubSync.creds && Date.now() - hubSync.started > 1500 && Date.now() - hubSync.forced > 2500) {
        // No unlocked board exposes the client config yet: quietly load one more board in the background.
        var order = ['noman', 'linkedin', 'siam', 'hugeicons'];
        for (var i = 0; i < order.length; i++) {
          if (!loaded[order[i]]) { hubSync.forced = Date.now(); try { loadFrame(order[i]); } catch (e) {} break; }
        }
      }
      return hubSync.creds;
    }
    function sbReq(path, opts, timeout) {
      var c = hubSync.creds;
      var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var t = setTimeout(function () { if (ctrl) ctrl.abort(); }, timeout || 8000);
      var headers = { apikey: c.key, 'Content-Type': 'application/json' };
      if (opts && opts.headers) Object.keys(opts.headers).forEach(function (k) { headers[k] = opts.headers[k]; });
      return fetch(c.api + path, { method: (opts && opts.method) || 'GET', body: opts && opts.body, headers: headers, cache: 'no-store', signal: ctrl ? ctrl.signal : undefined })
        .then(function (res) {
          return res.text().then(function (txt) {
            if (!res.ok) { var e = new Error('HTTP ' + res.status); e.status = res.status; throw e; }
            return txt ? JSON.parse(txt) : null;
          });
        }).then(function (v) { clearTimeout(t); return v; }, function (e) { clearTimeout(t); throw e; });
    }
    function syncMarkDirty() {
      hubSync.rev++;
      clearTimeout(hubSync.timer);
      hubSync.timer = setTimeout(function () { syncNow('edit'); }, 600);
    }
    function applyDocLocal(doc) {
      var ss = readSlotsStore(); ss.slots = doc.slots; writeSlotsStore(ss, true);
      var ms = readMineStore(); ms.slots = doc.mine; writeMineStore(ms, true);
      writeMoves(doc.moves || [], true);
      writeHist(doc.hist || [], true);
      writeAppr(doc.appr || [], true);
      tabIds().forEach(function (b) { if (loaded[b]) { try { applyMoves(b); syncUndoButtons(b); } catch (e) {} } });
    }
    function syncNow(reason) {
      if (hubSync.busy) { hubSync.queued = true; return Promise.resolve(); }
      if (!ensureCreds()) { hubSync.lastErr = 'no-client-config'; scheduleRetry(true); return Promise.resolve(); }
      hubSync.busy = true;
      var startRev = hubSync.rev;
      var attempts = 0;
      function once() {
        attempts++;
        return sbReq('board_state?day=eq.' + encodeURIComponent(HUBSYNC_ROW) + '&select=day,state,updated_at').then(function (rows) {
          var row = rows && rows[0];
          var remote = (row && row.state && row.state.doc) || { slots: {}, mine: {}, moves: [], hist: [], appr: [] };
          var local = localDoc();
          var merged = mergeDocs(local, remote);
          if (stableStr(merged) !== stableStr(local)) applyDocLocal(merged);
          if (stableStr(merged) === stableStr(mergeDocs(remote, null))) return true;
          var stamp = new Date(Math.max(Date.now(), (row ? Date.parse(row.updated_at) || 0 : 0) + 1)).toISOString();
          var body = JSON.stringify({ day: HUBSYNC_ROW, state: { version: 1, doc: merged, savedAt: stamp }, updated_at: stamp });
          var req = row
            ? sbReq('board_state?day=eq.' + encodeURIComponent(HUBSYNC_ROW) + '&updated_at=eq.' + encodeURIComponent(row.updated_at), { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: body })
            : sbReq('board_state?on_conflict=day', { method: 'POST', headers: { Prefer: 'resolution=ignore-duplicates,return=representation' }, body: body });
          return req.then(function (res) {
            if (res && res.length) return true;
            if (attempts < 5) return once();          // another browser wrote in between: re-read and merge again
            throw new Error('conflict');
          });
        });
      }
      return once().then(function () {
        hubSync.lastOk = Date.now(); hubSync.lastErr = ''; hubSync.retryMs = 0;
      }, function (e) {
        hubSync.lastErr = String(e && e.message || e);
        if (e && (e.status === 401 || e.status === 403)) hubSync.creds = null;
        scheduleRetry();
      }).then(function () {
        hubSync.busy = false;
        if (hubSync.rev !== startRev || hubSync.queued) { hubSync.queued = false; clearTimeout(hubSync.timer); hubSync.timer = setTimeout(function () { syncNow('queued'); }, 300); }
      });
    }
    function scheduleRetry(flat) {
      hubSync.retryMs = flat ? 1000 : Math.min(30000, (hubSync.retryMs || 1500) * 2);   // flat: just waiting for a board to expose its client config
      clearTimeout(hubSync.retryTimer);
      hubSync.retryTimer = setTimeout(function () { syncNow('retry'); }, hubSync.retryMs);
    }
    function startSync() {
      hubSync.started = Date.now();
      syncNow('start');
      if (readLog().length) logSt.rev++;
      setInterval(function () { syncNow('poll'); if (logSt.rev !== logSt.okRev) flushLog(); }, 25000);
      document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') syncNow('visible'); });
      window.addEventListener('focus', function () { syncNow('focus'); });
      window.addEventListener('online', function () { syncNow('online'); });
      window.addEventListener('pagehide', function () { if (hubSync.rev) syncNow('hide'); if (logSt.rev !== logSt.okRev) flushLog(); });
    }

    /* ---------- DOM helpers ---------- */
    function fitUslotTa(ta) { autoResizeTextarea(ta); }
    function uslotPostHref(boardId, text) {
      return boardId === 'linkedin'
        ? 'https://www.linkedin.com/feed/?shareActive=true&text=' + encodeURIComponent(text || '')
        : 'https://x.com/intent/tweet?text=' + encodeURIComponent(text || '');
    }
    function mkEl(doc, tag, cls, text) {
      var el = doc.createElement(tag);
      if (cls) el.className = cls;
      if (text != null) el.textContent = text;
      return el;
    }
    function guardInput(el) {
      el.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
      el.addEventListener('keydown', function (e) { e.stopPropagation(); });
      return el;
    }
    var FALLBACK_SVG = {
      later: '<path d="M6 4h12v17l-6-4-6 4z"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4"/>', approve: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
      gem: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>', nw: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
      nwoff: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM4 4l16 16"/>', hide: '<path d="M6 6l12 12M18 6L6 18"/>', reload: '<path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4"/>'
    };
    var NATIVE_SVG_SEL = {
      later: '.hg-card[data-card-id]:not(.hub-uslot-card) .hg-later-button svg',
      edit: '.hg-card[data-card-id]:not(.hub-uslot-card) .hg-edit-button svg',
      approve: '.hg-card[data-card-id]:not(.hub-uslot-card) .hg-approve-button svg',
      gem: '.hg-card[data-card-id]:not(.hub-uslot-card) .hg-gem-button svg',
      nw: '.hg-card[data-card-id]:not(.hub-uslot-card):not(.hg-card--nw) .hg-nw-button svg',
      nwoff: '.hg-card--nw:not(.hub-uslot-card) .hg-nw-button svg',
      hide: '.hg-card[data-card-id]:not(.hub-uslot-card) .hg-hide-button:not(.hg-later-button):not(.hg-nw-button):not(.hg-edit-button) svg',
      star: '.hg-star svg'
    };
    function iconEl(doc, kind, size) {
      var src = null;
      try { src = doc.querySelector(NATIVE_SVG_SEL[kind]); } catch (e) {}
      if (src) return src.cloneNode(true);
      var ns = 'http://www.w3.org/2000/svg';
      var svg = doc.createElementNS(ns, 'svg');
      svg.setAttribute('width', String(size || 16)); svg.setAttribute('height', String(size || 16)); svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor'); svg.setAttribute('stroke-width', '1.8');
      svg.setAttribute('stroke-linecap', 'round'); svg.setAttribute('stroke-linejoin', 'round'); svg.setAttribute('aria-hidden', 'true');
      svg.innerHTML = FALLBACK_SVG[kind === 'star' ? 'gem' : kind] || '';
      return svg;
    }
    /* ---- For later: the board's own store (same key/shape its React For-later box and sync use) ---- */
    function boardLaterKey(boardId) { return { hugeicons: 'hugeicons-forlater', noman: 'board-forlater', linkedin: 'masum-li-forlater', siam: 'siam:masum:shared-v1:board-forlater' }[boardId] || 'board-forlater'; }
    function readLater(doc, boardId) {
      try {
        var v = JSON.parse(doc.defaultView.localStorage.getItem(boardLaterKey(boardId)) || 'null');
        if (v && typeof v === 'object' && v.items && typeof v.items === 'object') return v.items;
      } catch (e) {}
      return {};
    }
    function laterIsOn(doc, boardId, uid) { var it = readLater(doc, boardId)[uid]; return !!(it && (Number(it.savedAt) || 0) > (Number(it.removedAt) || 0)); }
    function pokeLater(doc, boardId) {
      try { var w = doc.defaultView; w.dispatchEvent(new w.StorageEvent('storage', { key: boardLaterKey(boardId) })); } catch (e) {}
    }
    function setLater(doc, boardId, day, slot, key, text, on) {
      var w = doc.defaultView, k = boardLaterKey(boardId), cid = cardIdOf(slot, key), uid = day + ':' + cid;
      var items = readLater(doc, boardId), prev = items[uid], now = Date.now();
      if (on) {
        var next = { uid: uid, cardId: cid, boardDate: day, slot: String(slotNumber(slot.id)), label: key === 'D' ? 'Draft' : 'V' + key,
          post: slot.name || '', type: slot.context || '', text: text, approved: !!(slot.flags[key] && slot.flags[key].a),
          savedAt: Math.max(now, (Number(prev && prev.removedAt) || 0) + 1) };
        if (prev && prev.removedAt) next.removedAt = prev.removedAt;
        if (prev) { Object.keys(prev).forEach(function (p) { if (!(p in next)) next[p] = prev[p]; }); }
        items[uid] = next;
      } else if (prev) {
        items[uid] = Object.assign({}, prev, { removedAt: Math.max(now, (Number(prev.savedAt) || 0) + 1) });
      } else return;
      try { w.localStorage.setItem(k, JSON.stringify({ version: 1, items: items })); } catch (e) {}
      patchSlot(boardId, day, slot.id, function (sl) {
        var f = sl.flags[key] || (sl.flags[key] = {});
        if (on) f.l = 1; else delete f.l;
        if (!Object.keys(f).length) delete sl.flags[key];
      });
      pokeLater(doc, boardId);
      laterEnsure(doc, boardId, uid, items[uid], !!on);
    }
    var STAR_TXT = { 1: "Don't show this type again", 2: 'Needs heavy improvement', 3: 'Needs improvement', 4: 'Good enough, can improve', 5: 'Good' };
    function cardSig(slot, key, saved) {
      var f = slot.flags[key] || {};
      return [key, f.a ? 1 : 0, f.g ? 1 : 0, f.n ? 1 : 0, f.h ? 1 : 0, f.c ? 1 : 0, f.o ? 1 : 0, f.q ? 1 : 0, saved ? 1 : 0].join('');
    }
    function setFlag(boardId, day, slotId, key, flag, val) {
      patchSlot(boardId, day, slotId, function (s) {
        var f = s.flags[key] || (s.flags[key] = {});
        if (val) f[flag] = 1; else delete f[flag];
        if (!Object.keys(f).length) delete s.flags[key];
      }, { label: flag });
      var d = iframeDoc(frames[boardId]);
      if (d) applySlots(boardId);
    }
    function btnEl(doc, cls, title, label, kind, size) {
      var b = mkEl(doc, 'button', cls);
      b.type = 'button'; b.title = title; b.setAttribute('aria-label', label); b.setAttribute('aria-pressed', 'false');
      b.appendChild(iconEl(doc, kind, size));
      b.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
      return b;
    }
    /* ---- one card builder for every DoT card (DoT cards in native slots and cards in DoT/user slots) ---- */
    function nativeIconWrap(doc, sel) {
      var svg = null;
      try { svg = doc.querySelector(sel); } catch (e) {}
      if (!svg) return null;
      var w = svg.parentElement;
      if (w && !/^(A|BUTTON)$/.test(w.tagName) && w.children.length === 1) return w.cloneNode(true);
      return svg.cloneNode(true);
    }
    function buildDotCard(doc, boardId, o) {
      var f = o.f || {}, label = o.label, saved = !!o.saved, isHuge = boardId === 'hugeicons';
      var art = mkEl(doc, 'div', o.cls);
      art.style.isolation = 'isolate';
      if (saved) { art.setAttribute('data-later', ''); art.setAttribute('data-hg-later', ''); }
      art.addEventListener('click', function (e) { e.stopPropagation(); });
      var ta = null;
      var curF = function () { var c = null; try { c = o.curFlags ? o.curFlags() : null; } catch (x) {} return c || f; };   // always the CURRENT flags, never the ones captured when the card was built
      var toggle = function (flag) { return function (e) { e.preventDefault(); e.stopPropagation(); o.onFlag(flag, !curF()[flag]); }; };
      var laterBtn = function () {
        var b = btnEl(doc, 'hg-hide-button hg-later-button', saved ? 'In For later \u00b7 tap to remove' : 'Save for later', 'Save for later', 'later');
        b.setAttribute('aria-pressed', saved ? 'true' : 'false');
        b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); o.onLater(!saved); });
        return b;
      };
      if (f.h) {                                   // hidden: native-style ghost with Unhide (kept out of the boards' row-collapse count)
        art.className = o.cls + ' is-hidden hub-dot-hidden';
        var gw = mkEl(doc, 'div', 'hub-dot-ghost');
        gw.appendChild(mkEl(doc, 'span', null, label + ' \u00b7 hidden'));
        var un = mkEl(doc, 'button', 'hg-button hub-dot-unhide');
        un.type = 'button'; un.appendChild(iconEl(doc, 'reload', 14)); un.appendChild(doc.createTextNode(' Unhide'));
        un.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
        un.addEventListener('click', toggle('h'));
        gw.appendChild(un); art.appendChild(gw);
        return art;
      }
      if (f.n) {                                   // needs work: one-line row, like native
        art.className = o.cls.replace(/\bhg-card--draft\b/, '') + ' hub-dot-nw';
        art.appendChild(mkEl(doc, 'span', 'hg-card-label', label));
        art.lastChild.style.margin = '0';
        art.appendChild(mkEl(doc, 'span', 'hg-nw-label', 'Needs work'));
        var pv = mkEl(doc, 'span', 'hg-nw-preview', o.text); pv.title = o.text; art.appendChild(pv);
        art.appendChild(laterBtn());
        var ex = btnEl(doc, 'hg-hide-button hg-nw-button', 'Expand (clear needs work)', 'Expand card', 'nwoff');
        ex.setAttribute('aria-pressed', 'true');
        ex.addEventListener('click', toggle('n'));
        art.appendChild(ex);
        return art;
      }
      if (boardId !== 'linkedin') {
        var grip = mkEl(doc, 'button', 'hg-grip');
        grip.type = 'button'; grip.title = 'Drag to For later or another board'; grip.setAttribute('aria-label', 'Drag ' + label + ' card');
        grip.appendChild(mkEl(doc, 'span', 'hg-grip-bar')); grip.firstChild.setAttribute('aria-hidden', 'true');
        grip.addEventListener('pointerdown', function (e) {
          if (e.button != null && e.button !== 0) return;
          e.preventDefault(); e.stopPropagation();
          var lab = art.querySelector('.hg-card-label');
          onCardPointerDown(boardId, { button: 0, target: lab, clientX: e.clientX, clientY: e.clientY, pointerId: e.pointerId });
        });
        art.appendChild(grip);
      }
      var head = mkEl(doc, 'div', 'hg-card-head');
      var idw = mkEl(doc, 'div', 'hg-card-id');
      var lab = mkEl(doc, 'span', 'hg-card-label', label);
      if (o.kind === 'mine') lab.title = 'DoT card';
      idw.appendChild(lab);
      var chip = function (txt, col, full) {
        var c = mkEl(doc, 'span', 'hg-card-status', txt);
        c.style.color = col; c.style.border = '1px solid ' + col + (full ? '' : '80'); idw.appendChild(c);
      };
      if (f.c) chip('Copied', '#4ADE80');
      if (f.o) chip(boardId === 'linkedin' ? 'Opened in LinkedIn' : 'Opened in X', '#60A5FA');
      if (f.g) chip('Posted \u2713', '#22D3EE', true);
      head.appendChild(idw);
      var ctl = mkEl(doc, 'div', 'hg-card-controls');
      ctl.appendChild(laterBtn());
      var ed = btnEl(doc, 'hg-hide-button hg-edit-button', 'Edit post text', 'Edit post text', 'edit');
      ed.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); if (ta) { try { ta.focus(); var n = ta.value.length; ta.setSelectionRange(n, n); } catch (x) {} } });
      var onApprove = function (e) { toggle('a')(e); if (o.onApproveLater) o.onApproveLater(!!curF().a); };
      var ap = null;
      if (isHuge) {                                // Hugeicons: approve is the gem in the footer (SketchIcon)
        ap = mkEl(doc, 'button', 'hg-button hg-approve-button hg-approve-gem');
        ap.type = 'button'; ap.title = f.a ? 'Approved \u00b7 click to unapprove' : 'Approve this draft';
        ap.setAttribute('aria-label', f.a ? 'Approved' : 'Approve this draft'); ap.setAttribute('aria-pressed', f.a ? 'true' : 'false');
        var gi = nativeIconWrap(doc, '.hg-card[data-card-id]:not(.hub-uslot-card) .hg-approve-gem svg');
        ap.appendChild(gi || iconEl(doc, 'gem', 16));
        ap.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
        ap.addEventListener('click', onApprove);
      } else {
        ap = btnEl(doc, 'hg-approve-button', f.a ? 'Approved (click to unmark)' : 'Approve this draft', 'Mark as approved', 'approve');
        ap.setAttribute('aria-pressed', f.a ? 'true' : 'false');
        ap.style.boxShadow = f.a ? '0 0 10px #4ADE80,0 0 22px #4ADE8099' : 'none';
        ap.style.animation = f.a ? 'approvePulse 2s ease-in-out infinite' : 'none';
        ap.style.opacity = f.a ? '1' : '0.6'; if (f.a) ap.style.color = '#4ADE80';
        ap.addEventListener('click', onApprove);
      }
      var gm = btnEl(doc, 'hg-gem-button', f.g ? 'Posted (click to unmark)' : 'I posted this', 'Mark as posted', 'gem');
      gm.setAttribute('aria-pressed', f.g ? 'true' : 'false');
      gm.style.boxShadow = f.g ? '0 0 10px #22D3EE,0 0 22px #8795ad99' : 'none';
      gm.style.animation = f.g ? 'gemPulse 2s ease-in-out infinite' : 'none';
      gm.style.opacity = f.g ? '1' : '0.6'; if (f.g) gm.style.color = '#22D3EE';
      gm.addEventListener('click', toggle('g'));
      var nw = btnEl(doc, 'hg-hide-button hg-nw-button', 'Needs improvement (not disliked) \u2014 collapse', 'Needs work: collapse card', 'nw');
      nw.addEventListener('click', toggle('n'));
      var hd = btnEl(doc, 'hg-hide-button', 'Hide', 'Hide', 'hide', 18);
      hd.removeAttribute('aria-pressed');
      hd.addEventListener('click', toggle('h'));
      if (isHuge) { ctl.appendChild(gm); ctl.appendChild(ed); }
      else { ctl.appendChild(ed); ctl.appendChild(ap); ctl.appendChild(gm); }
      ctl.appendChild(nw); ctl.appendChild(hd);
      head.appendChild(ctl);
      art.appendChild(head);
      if (saved) {
        var lc = mkEl(doc, 'div', 'hg-later-chip hub-uslot-chip', 'Saved in For later \u2191');
        lc.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); try { openForLater(boardId); } catch (x) {} });
        art.appendChild(lc);
      }
      ta = guardInput(mkEl(doc, 'textarea', o.taCls));
      ta.placeholder = o.placeholder || 'Write a draft\u2026';
      ta.value = o.text || '';
      art.appendChild(ta);
      art.addEventListener('click', function (e) {
        var t = e.target;
        if (t && t.closest && t.closest('button, a, textarea, input, .hub-move, .hub-self')) return;
        try { ta.focus(); } catch (err) {}
      });
      var footer = mkEl(doc, 'div', 'hg-card-footer');
      var qOn = !!(f.q && o.quoteUrl);
      if (o.quoteUrl) {
        var qb = mkEl(doc, 'button', 'hg-button hg-quote-toggle');
        qb.type = 'button'; qb.setAttribute('role', 'checkbox'); qb.setAttribute('aria-checked', qOn ? 'true' : 'false'); qb.setAttribute('aria-label', 'Quote this post');
        qb.title = qOn ? 'Quoting ' + o.quoteUrl.replace('https://', '') + ' \u00b7 click to post normally' : 'Quote this post';
        qb.appendChild(mkEl(doc, 'span', 'hg-quote-box', qOn ? '\u2713' : '')); qb.lastChild.setAttribute('aria-hidden', 'true');
        qb.appendChild(doc.createTextNode('Quote'));
        qb.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
        qb.addEventListener('click', toggle('q'));
        footer.appendChild(qb);
      }
      var postTxt = function () { return quotedText(ta.value, o.quoteUrl, qOn); };
      var post = mkEl(doc, 'a', 'hg-post-link');
      var pi = nativeIconWrap(doc, '.hg-card[data-card-id]:not(.hub-uslot-card) .hg-post-link svg');
      if (pi) post.appendChild(pi);
      post.appendChild(doc.createTextNode(boardId === 'linkedin' ? 'Post on LinkedIn' : (qOn ? 'Quote on X' : 'Post on X')));
      post.target = '_blank'; post.rel = 'noopener noreferrer'; post.href = uslotPostHref(boardId, postTxt());
      post.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
      var onOpen = function (e) { e.stopPropagation(); post.href = uslotPostHref(boardId, postTxt()); if (o.onTouch) setTimeout(function () { o.onTouch('o'); }, 0); };
      post.addEventListener('click', onOpen); post.addEventListener('auxclick', onOpen);
      footer.appendChild(post);
      var copy = mkEl(doc, 'button', 'hg-button hg-copy-button');
      copy.type = 'button';
      var ci = nativeIconWrap(doc, '.hg-card[data-card-id]:not(.hub-uslot-card) .hg-copy-button svg');
      var copyLbl = mkEl(doc, 'span', 'hub-copy-lbl', 'Copy');
      if (ci) copy.appendChild(ci);
      copy.appendChild(copyLbl);
      var ct = 0;
      copy.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
      copy.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        copyTextToClipboard(doc, postTxt());
        copyLbl.textContent = 'Copied';
        clearTimeout(ct);
        ct = setTimeout(function () { copyLbl.textContent = 'Copy'; }, 1400);
        if (!curF().c && o.onTouch) o.onTouch('c');
      });
      footer.appendChild(copy);
      if (isHuge) footer.appendChild(ap);
      if (o.onDelete) {
        var dv = mkEl(doc, 'button', 'hg-button hub-uslot-vdel hub-dot-del', o.deleteLabel || 'Delete');
        dv.type = 'button'; dv.title = o.deleteTitle || 'Delete this DoT card (Undo brings it back)'; dv.setAttribute('aria-label', dv.title);
        dv.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
        dv.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); o.onDelete(); });
        footer.appendChild(dv);
      }
      art.appendChild(footer);
      if (o.onSelf) art.appendChild(buildSelfCtl(doc, o.self, o.onSelf));
      ta.addEventListener('input', function () {
        var val = ta.value;
        o.onText(val);
        post.href = uslotPostHref(boardId, postTxt());
        autoResizeTextarea(ta);
      });
      return art;
    }
    function buildUslotCard(doc, boardId, day, slot, key, saved) {
      var cid = cardIdOf(slot, key), label = key === 'D' ? 'Draft' : 'V' + key;
      var sid = slot.id, text = key === 'D' ? slot.draft : (slot.variants[(key | 0) - 1] || '');
      var qurl = boardQuoteUrl(doc, boardId, null, slot);
      var art = buildDotCard(doc, boardId, {
        kind: 'uslot', label: label, text: text, f: slot.flags[key] || {}, curFlags: function () { var c = patchless(boardId, day, sid); return c && c.flags && c.flags[key] || {}; }, saved: saved, quoteUrl: qurl,
        cls: 'hg-card hub-uslot-card hub-dot-card' + (key === 'D' ? ' hg-card--draft' : ''), taCls: 'hg-card-text hub-uslot-textarea',
        placeholder: key === 'D' ? 'Write the draft\u2026' : 'Write a variant\u2026',
        onFlag: function (flag, val) { setFlag(boardId, day, sid, key, flag, val); },
        onLater: function (on) {
          var c = patchless(boardId, day, sid); if (!c) return;
          setLater(doc, boardId, day, c, key, key === 'D' ? c.draft : (c.variants[(key | 0) - 1] || ''), on);
          applySlots(boardId);
        },
        onText: function (val) { patchSlot(boardId, day, sid, function (s) { if (key === 'D') s.draft = val; else s.variants[(key | 0) - 1] = val; }, { label: 'edit' }); },
        onTouch: function (flag) { patchSlot(boardId, day, sid, function (s) { (s.flags[key] || (s.flags[key] = {}))[flag] = 1; }, { noHist: true }); setTimeout(function () { applySlots(boardId); }, 0); },
        onApproveLater: function (on) {
          if (!laterIsOn(doc, boardId, day + ':' + cid)) return;
          var its = readLater(doc, boardId), it = its[day + ':' + cid];
          if (it) { it.approved = on; it.approvedTs = Date.now(); try { doc.defaultView.localStorage.setItem(boardLaterKey(boardId), JSON.stringify({ version: 1, items: its })); } catch (x) {} pokeLater(doc, boardId); }
        },
        onDelete: key === 'D' ? null : function () {
          var idx = (key | 0) - 1;
          patchSlot(boardId, day, sid, function (s) {
            s.variants.splice(idx, 1);
            var nf = {};
            Object.keys(s.flags).forEach(function (k) {
              if (k === 'D') nf.D = s.flags.D; else { var n = k | 0; if (n < idx + 1) nf[k] = s.flags[k]; else if (n > idx + 1) nf[String(n - 1)] = s.flags[k]; }
            });
            s.flags = nf;
          }, { label: 'remove variant' });
          applySlots(boardId);
        },
        deleteLabel: 'Remove', deleteTitle: 'Delete variant (Undo brings it back)'
      });
      art.setAttribute('data-card-id', cid);
      art.setAttribute('data-hub-uslot-key', key);
      art.setAttribute('data-hub-sig', cardSig(slot, key, saved) + (qurl ? 'Q' : ''));
      return art;
    }
    function patchless(boardId, day, slotId) {
      var arr = validSlotsOf(readSlotsStore(), boardId, day);
      for (var i = 0; i < arr.length; i++) if (arr[i].id === slotId) return arr[i];
      return null;
    }

    function isSlotSaved(slot) {
      if (!slot || slot.deleted) return false;
      if (slot.saved === false) return false;
      return slot.saved === true || !!(String(slot.name || '').trim());
    }
    function nativeSlotBase(doc) {
      var natives = doc.querySelectorAll('.hg-slot:not(.hub-user-slot)');
      var max = 0, visible = 0, visMax = 0;
      for (var i = 0; i < natives.length; i++) {
        var el = natives[i], n = 0, vis = false;
        var b = el.querySelector('.hg-slot-num');
        if (b) {
          var t = String(b.textContent || '').replace(/[^\d]/g, '');
          n = t ? (parseInt(t, 10) || 0) : 0;
        }
        if (n > max) max = n;
        try { vis = el.getClientRects().length > 0; } catch (e) {}
        if (vis) { visible++; if (n > visMax) visMax = n; }
      }
      if (visMax > 0) return visMax;
      if (visible > 0) return visible;
      if (max > 0) return max;
      return natives.length;
    }
    function slotAccentOf(doc, boardId, num) {
      try {
        var w = iframeWin(frames[boardId]);
        var ac = w && w.eval('(function(n){try{if(typeof ACCENT==="undefined"||ACCENT==null)return null;var a=ACCENT[n];return a?String(a):null;}catch(e){return null;}})(' + (num | 0) + ')');
        if (ac) return ac;
      } catch (e) {}
      var natives = doc.querySelectorAll('.hg-slot:not(.hub-user-slot)');
      if (natives.length) {
        var el = natives[(Math.max(1, num) - 1) % natives.length];
        var a = el.style && el.style.getPropertyValue('--slot-accent');
        if (a && a.trim()) return a.trim();
        try {
          a = (el.ownerDocument.defaultView || window).getComputedStyle(el).getPropertyValue('--slot-accent');
          if (a && a.trim()) return a.trim();
        } catch (e2) {}
      }
      return '#8795ad';
    }
    function slotDateLabel(doc, day) {
      try {
        var w = doc.defaultView;
        var pair = w && w.eval('(typeof DATE==="string"&&typeof DATE_LABEL==="string")?[DATE,DATE_LABEL]:null');
        if (pair && pair[0] === day && /^[A-Za-z]{3} [A-Za-z]{3} \d{1,2}$/.test(String(pair[1]).trim())) return String(pair[1]).trim();
      } catch (e) {}
      if (!/^\d{4}-\d{2}-\d{2}$/.test(String(day || ''))) return '';
      var p = String(day).split('-');
      var dt = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2], 6, 0, 0));
      var wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][dt.getUTCDay()];
      var mo = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][dt.getUTCMonth()];
      return wd + ' ' + mo + ' ' + dt.getUTCDate();
    }
    function slotSubline(slot, day, doc) {
      var kind = String(slot.context || slot.note || '').trim();
      var date = slotDateLabel(doc, day);
      var bits = [];
      if (kind) bits.push(kind);
      bits.push('Drafted');
      if (date) bits.push(date);
      return bits.join(' \u00b7 ');
    }

    function buildUserSlot(doc, boardId, day, slot) {
      var sid = slot.id;
      var el = mkEl(doc, 'div', 'hg-slot hub-user-slot');
      el.setAttribute('data-slot-id', 'u-' + sid);
      el.setAttribute('data-hub-slot-id', sid);
      el.setAttribute('data-hub-slot-day', day);
      el.style.setProperty('--slot-accent', '#8795ad');
      el.appendChild(buildUslotHist(doc, boardId, 'u-' + sid));
      var header = mkEl(doc, 'div', 'hg-slot-header');
      var tg = mkEl(doc, 'div', 'hg-slot-title-group');
      header.appendChild(tg);
      var ctrls = mkEl(doc, 'div', 'hg-slot-controls');
      var starsCol = mkEl(doc, 'div', 'hub-uslot-starscol');
      starsCol.style.cssText = 'display:flex;flex-direction:column;align-items:flex-end';
      var sg = mkEl(doc, 'div', 'hg-star-group');
      sg.setAttribute('role', 'radiogroup'); sg.setAttribute('aria-label', 'Rate slot type');
      for (var s = 1; s <= 5; s++) (function (n) {
        var b = mkEl(doc, 'button', 'hg-star');
        b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false');
        b.setAttribute('aria-label', n + ' star' + (n > 1 ? 's' : '') + ': ' + STAR_TXT[n]); b.title = n + '/5 \u2014 ' + STAR_TXT[n];
        b.appendChild(iconEl(doc, 'star', 22));
        b.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
        b.addEventListener('click', function (e) {
          e.preventDefault(); e.stopPropagation();
          var cur = patchless(boardId, day, sid);
          patchSlot(boardId, day, sid, function (sl) { sl.stars = (cur && cur.stars === n) ? 0 : n; }, { label: 'stars' });
          applySlots(boardId);
        });
        sg.appendChild(b);
      })(s);
      starsCol.appendChild(sg);
      starsCol.appendChild(mkEl(doc, 'span', 'hg-star-hint', 'Rate this type'));
      starsCol.appendChild(buildSelfCtl(doc, function () { var c = patchless(boardId, day, sid); return c && c.self; }, function (s, why) {
        patchSlot(boardId, day, sid, function (sl) {
          var o = sl.self || { s: 0, why: '' };
          if (s != null) o.s = s; if (why != null) o.why = why; o.at = Date.now();
          sl.self = o;
        }, { label: s != null ? 'self' : 'self-why' });
        if (s != null) applySlots(boardId);
      }, 'hub-self-slot'));
      ctrls.appendChild(starsCol);
      var addVar = mkEl(doc, 'button', 'hub-uslot-btn hub-uslot-addvar', '+ Variant');
      addVar.type = 'button'; addVar.title = 'Add a variant card';
      addVar.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
      addVar.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        patchSlot(boardId, day, sid, function (sl) { sl.variants.push(''); });
        applySlots(boardId);
        var tas = el.querySelectorAll('.hub-uslot-card[data-hub-uslot-key]:not([data-hub-uslot-key="D"]) .hub-uslot-textarea');
        var last = tas[tas.length - 1];
        if (last) { try { last.focus(); } catch (err) {} }
      });
      ctrls.appendChild(addVar);
      var delWrap = mkEl(doc, 'span', 'hub-uslot-delwrap');
      var delTimer = 0;
      function showDel() {
        clearTimeout(delTimer);
        delWrap.textContent = '';
        var b = mkEl(doc, 'button', 'hub-uslot-btn hub-uslot-del', '\u2715');
        b.type = 'button'; b.title = 'Delete slot'; b.setAttribute('aria-label', 'Delete slot');
        b.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
        b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); showConfirm(); });
        delWrap.appendChild(b);
      }
      function showConfirm() {
        delWrap.textContent = '';
        delWrap.appendChild(mkEl(doc, 'span', 'hub-uslot-confirmtxt', 'Delete slot? '));
        var yes = mkEl(doc, 'button', 'hub-uslot-btn is-danger hub-uslot-confirm', 'Delete');
        yes.type = 'button';
        yes.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); removeSlot(boardId, day, sid); });
        var no = mkEl(doc, 'button', 'hub-uslot-btn hub-uslot-cancel', 'Cancel');
        no.type = 'button';
        no.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); showDel(); });
        [yes, no].forEach(function (b) { b.addEventListener('pointerdown', function (e) { e.stopPropagation(); }); });
        delWrap.appendChild(yes); delWrap.appendChild(no);
        delTimer = setTimeout(showDel, 6000);
      }
      showDel();
      ctrls.appendChild(delWrap);
      header.appendChild(ctrls);
      el.appendChild(header);
      var meta = mkEl(doc, 'div', 'hg-slot-meta hub-uslot-meta');
      el.appendChild(meta);
      var grid = mkEl(doc, 'div', 'hg-card-grid hub-uslot-grid');
      el.appendChild(grid);
      el._hubSync = function () {};
      return el;
    }
    function readFormValues(el) {
      var name = el.querySelector('.hub-uslot-name');
      var ctx = el.querySelector('.hub-uslot-ctx');
      var link = el.querySelector('.hub-uslot-link');
      var note = el.querySelector('.hub-uslot-note');
      return {
        name: name ? name.value : '',
        context: ctx ? ctx.value : '',
        link: link ? link.value : '',
        note: note ? note.value : ''
      };
    }
    function commitUserSlotHeader(boardId, day, sid, el, force) {
      if (!el || el.getAttribute('data-hub-head') === 'saved') return;
      var v = readFormValues(el);
      if (!String(v.name || '').trim()) return;
      patchSlot(boardId, day, sid, function (sl) {
        sl.name = v.name; sl.context = v.context; sl.link = v.link; sl.note = v.note; sl.saved = true;
      });
      applySlots(boardId);
    }
    function paintFormHeader(doc, boardId, day, slot, el, num) {
      var tg = el.querySelector('.hg-slot-title-group');
      var meta = el.querySelector('.hub-uslot-meta');
      tg.textContent = '';
      meta.textContent = '';
      tg.appendChild(mkEl(doc, 'span', 'hg-slot-num', String(num || 'New')));
      var name = guardInput(mkEl(doc, 'input', 'hg-slot-heading hub-uslot-name'));
      name.type = 'text'; name.placeholder = 'Slot name'; name.setAttribute('aria-label', 'Slot name'); name.value = slot.name || '';
      tg.appendChild(name);
      var save = mkEl(doc, 'button', 'hub-uslot-btn hub-uslot-save', 'Save \u2713');
      save.type = 'button'; save.title = 'Save this slot header';
      tg.appendChild(save);
      var note = guardInput(mkEl(doc, 'input', 'hub-uslot-note'));
      note.type = 'text'; note.placeholder = 'why? (optional)'; note.setAttribute('aria-label', 'Why (optional)'); note.value = slot.note || '';
      var ctx = guardInput(mkEl(doc, 'input', 'hub-uslot-ctx'));
      ctx.type = 'text'; ctx.placeholder = 'Context (what is this post about?)'; ctx.setAttribute('aria-label', 'Context'); ctx.value = slot.context || '';
      var link = guardInput(mkEl(doc, 'input', 'hub-uslot-link'));
      link.type = 'text'; link.placeholder = 'Link (https://\u2026)'; link.setAttribute('aria-label', 'Link'); link.value = slot.link || '';
      var open = mkEl(doc, 'a', 'hub-uslot-open', 'Open \u2197');
      open.target = '_blank'; open.rel = 'noopener noreferrer';
      var ok = isHttpUrl(link.value);
      open.hidden = !ok;
      if (ok) open.href = link.value.trim();
      meta.appendChild(note); meta.appendChild(ctx); meta.appendChild(link); meta.appendChild(open);
      function syncOpen() {
        var hrefOk = isHttpUrl(link.value);
        open.hidden = !hrefOk;
        if (hrefOk) open.href = link.value.trim();
      }
      name.addEventListener('input', function () { patchSlot(boardId, day, slot.id, function (sl) { sl.name = name.value; sl.saved = false; }, { label: 'head' }); });
      ctx.addEventListener('input', function () { patchSlot(boardId, day, slot.id, function (sl) { sl.context = ctx.value; }, { label: 'head' }); });
      link.addEventListener('input', function () { patchSlot(boardId, day, slot.id, function (sl) { sl.link = link.value; }, { label: 'head' }); syncOpen(); });
      note.addEventListener('input', function () { patchSlot(boardId, day, slot.id, function (sl) { sl.note = note.value; }, { label: 'head' }); });
      function onCommit(e) {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        commitUserSlotHeader(boardId, day, slot.id, el, true);
      }
      save.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
      save.addEventListener('click', onCommit);
      [name, ctx, link, note].forEach(function (inp) {
        inp.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') { e.preventDefault(); onCommit(e); }
        });
      });
      function inForm(t) { try { return !!(t && (tg.contains(t) || meta.contains(t))); } catch (err) { return false; } }
      function onFocusOut(e) { if (inForm(e.relatedTarget)) return; commitUserSlotHeader(boardId, day, slot.id, el); }
      tg.addEventListener('focusout', onFocusOut);
      meta.addEventListener('focusout', onFocusOut);
      el._hubSync = syncOpen;
    }

    function gptMark(doc) {
      var ns = 'http://www.w3.org/2000/svg';
      var svg = doc.createElementNS(ns, 'svg');
      svg.setAttribute('class', 'hub-uslot-gpt');
      svg.setAttribute('width', '24'); svg.setAttribute('height', '24');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '1.5'); svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', 'Added by gpt/user');
      svg.setAttribute('title', 'Added by gpt/user');
      var tip = doc.createElementNS(ns, 'title');
      tip.textContent = 'Added by gpt/user';
      svg.appendChild(tip);
      var paths = [
        'M11.7453 14.85L6.90436 12V7C6.90436 4.79086 8.72949 3 10.9809 3C12.3782 3 13.6113 3.6898 14.3458 4.74128',
        'M9.59961 19.1791C10.3266 20.2757 11.5866 21.0008 13.0192 21.0008C15.2707 21.0008 17.0958 19.21 17.0958 17.0008V12.0008L12.1612 9.0957',
        'M9.45166 13.5L9.45123 7.66938L13.8642 5.16938C15.814 4.06481 18.3072 4.72031 19.4329 6.63348C20.1593 7.86806 20.1388 9.32466 19.5089 10.4995',
        'M4.48963 13.4993C3.8595 14.6742 3.83887 16.131 4.56539 17.3657C5.6911 19.2789 8.18428 19.9344 10.1341 18.8298L14.5471 16.3298L14.643 10.7344',
        'M17.0959 17.6309C18.4415 17.5734 19.7295 16.8634 20.4529 15.634C21.5786 13.7209 20.9106 11.2745 18.9608 10.1699L14.5478 7.66992L9.48907 10.4255',
        'M6.90454 6.36938C5.55865 6.42662 4.27032 7.13672 3.54684 8.3663C2.42113 10.2795 3.08917 12.7258 5.03896 13.8304L9.45196 16.3304L14.5 13.5807'
      ];
      for (var i = 0; i < paths.length; i++) {
        var p = doc.createElementNS(ns, 'path');
        p.setAttribute('d', paths[i]);
        svg.appendChild(p);
      }
      return svg;
    }
    function paintSavedTitle(doc, heading, num, name) {
      var title = 'Slot ' + num + ' \u00b7 ' + String(name || '').trim();
      var text = heading.querySelector('.hub-uslot-title-text');
      if (!text) {
        text = mkEl(doc, 'span', 'hub-uslot-title-text', title);
        heading.insertBefore(text, heading.firstChild);
      } else if (text.textContent !== title) text.textContent = title;
      if (!heading.querySelector('.hub-uslot-gpt')) heading.appendChild(gptMark(doc));
      heading.title = 'Added by gpt/user';
    }

    function paintSavedHeader(doc, boardId, day, slot, el, num) {
      var tg = el.querySelector('.hg-slot-title-group');
      var meta = el.querySelector('.hub-uslot-meta');
      tg.textContent = '';
      meta.textContent = '';
      tg.appendChild(mkEl(doc, 'span', 'hg-slot-num', String(num)));
      var heading = mkEl(doc, 'span', 'hg-slot-heading');
      paintSavedTitle(doc, heading, num, slot.name);
      tg.appendChild(heading);
      var type = mkEl(doc, 'span', '', slotSubline(slot, day, doc));
      meta.appendChild(type);
      if (isHttpUrl(slot.link)) {
        var open = mkEl(doc, 'a', 'hub-uslot-saved-open', ' \u00b7 Open \u2197');
        open.href = String(slot.link).trim();
        open.target = '_blank';
        open.rel = 'noopener noreferrer';
        open.title = 'Open link';
        meta.appendChild(open);
      }
      var why = guardInput(mkEl(doc, 'input', 'hub-uslot-why'));
      why.type = 'text'; why.placeholder = 'Why this rating? (optional)'; why.setAttribute('aria-label', 'Review note'); why.value = slot.why || '';
      why.addEventListener('input', function () { patchSlot(boardId, day, slot.id, function (sl) { sl.why = why.value; }, { label: 'why' }); });
      meta.appendChild(why);
      el._hubSync = function () {};
    }
    function syncUserSlot(doc, boardId, day, slot, el, num) {
      var f = doc.activeElement;
      function setVal(inp, v) { if (inp && f !== inp && inp.value !== v) inp.value = v; }
      el.style.setProperty('--slot-accent', slotAccentOf(doc, boardId, num));
      var want = isSlotSaved(slot) ? 'saved' : 'form';
      if (el.getAttribute('data-hub-head') !== want) {
        el.setAttribute('data-hub-head', want);
        el.classList.toggle('is-saved', want === 'saved');
        if (want === 'saved') paintSavedHeader(doc, boardId, day, slot, el, num);
        else paintFormHeader(doc, boardId, day, slot, el, num);
      } else if (want === 'saved') {
        var badge = el.querySelector('.hg-slot-num');
        if (badge && badge.textContent !== String(num)) badge.textContent = String(num);
        var heading = el.querySelector('.hg-slot-heading');
        if (heading) paintSavedTitle(doc, heading, num, slot.name);
        var line = slotSubline(slot, day, doc);
        var lineEl = el.querySelector('.hub-uslot-meta > span');
        if (lineEl && lineEl.textContent !== line) lineEl.textContent = line;
        var open = el.querySelector('.hub-uslot-saved-open');
        var hrefOk = isHttpUrl(slot.link);
        if (hrefOk) {
          if (!open) {
            open = mkEl(doc, 'a', 'hub-uslot-saved-open', ' \u00b7 Open \u2197');
            open.target = '_blank'; open.rel = 'noopener noreferrer'; open.title = 'Open link';
            var mt = el.querySelector('.hub-uslot-meta'), wy = mt.querySelector('.hub-uslot-why');
            if (wy) mt.insertBefore(open, wy); else mt.appendChild(open);
          }
          if (open.getAttribute('href') !== String(slot.link).trim()) open.href = String(slot.link).trim();
        } else if (open) open.remove();
        var whyEl = el.querySelector('.hub-uslot-why');
        if (whyEl && doc.activeElement !== whyEl && whyEl.value !== (slot.why || '')) whyEl.value = slot.why || '';
      } else {
        var badge2 = el.querySelector('.hg-slot-num');
        if (badge2 && f !== badge2) {
          var label = String(num);
          if (badge2.textContent !== label) badge2.textContent = label;
        }
        setVal(el.querySelector('.hub-uslot-name'), slot.name || '');
        setVal(el.querySelector('.hub-uslot-ctx'), slot.context || '');
        setVal(el.querySelector('.hub-uslot-link'), slot.link || '');
        setVal(el.querySelector('.hub-uslot-note'), slot.note || '');
        if (el._hubSync) el._hubSync();
      }
      var stars = el.querySelectorAll('.hg-star');
      for (var si = 0; si < stars.length; si++) {
        var on = si + 1 <= slot.stars;
        stars[si].style.color = on ? '#8795ad' : '#555';
        var chk = (si + 1 === slot.stars) ? 'true' : 'false';
        if (stars[si].getAttribute('aria-checked') !== chk) stars[si].setAttribute('aria-checked', chk);
        var svg = stars[si].querySelector('svg');
        if (svg && svg.getAttribute('fill') !== (on ? 'currentColor' : 'none')) svg.setAttribute('fill', on ? 'currentColor' : 'none');
      }
      syncSelfCtl(el.querySelector('.hub-self-slot'), slot.self);
      var hint = el.querySelector('.hg-star-hint');
      var ht = slot.stars ? slot.stars + '/5 \u00b7 ' + STAR_TXT[slot.stars] : 'Rate this type';
      if (hint && hint.textContent !== ht) hint.textContent = ht;
      var grid = el.querySelector('.hub-uslot-grid');
      var keys = ['D'];
      for (var vi = 0; vi < slot.variants.length; vi++) keys.push(String(vi + 1));
      var laterDoc = laterIsOn;
      var existing = {};
      var nodes = grid.querySelectorAll(':scope > .hub-uslot-card');
      for (var n = 0; n < nodes.length; n++) existing[nodes[n].getAttribute('data-hub-uslot-key')] = nodes[n];
      var anchor = grid.querySelector(':scope > .hub-mine-card, :scope > .hub-add-tile');
      keys.forEach(function (k, idx) {
        var saved = laterDoc(doc, boardId, day + ':' + cardIdOf(slot, k));
        var node = existing[k];
        var sig = cardSig(slot, k, saved);
        if (node && node.getAttribute('data-hub-sig') !== sig && !(node.contains(f) && f && f.tagName === 'TEXTAREA' && false)) { node.remove(); node = null; }
        if (!node) { node = buildUslotCard(doc, boardId, day, slot, k, saved); existing[k] = node; }
        delete existing[k + '#seen'];
        var want = grid.querySelectorAll(':scope > .hub-uslot-card')[idx];
        if (want !== node) grid.insertBefore(node, want || anchor || null);
        var ta = node.querySelector('.hub-uslot-textarea');
        if (ta) {
          var val = k === 'D' ? (slot.draft || '') : (slot.variants[(k | 0) - 1] || '');
          setVal(ta, val);
          var pl = node.querySelector('.hg-post-link');
          if (pl && f !== ta) { var h = uslotPostHref(boardId, val); if (pl.getAttribute('href') !== h) pl.setAttribute('href', h); }
          fitUslotTa(ta);
        }
      });
      var all = grid.querySelectorAll(':scope > .hub-uslot-card');
      for (var r = 0; r < all.length; r++) if (keys.indexOf(all[r].getAttribute('data-hub-uslot-key')) === -1) all[r].remove();
    }
    function buildSlotsWrap(doc, boardId) {
      var wrap = mkEl(doc, 'div', 'hub-uslots');
      wrap.appendChild(mkEl(doc, 'div', 'hub-uslots-list'));
      var actions = mkEl(doc, 'div', 'hub-uslots-actions');
      var add = mkEl(doc, 'button', 'hub-add-slot hub-add-slot-btn', '+ Add more slots');
      add.type = 'button'; add.title = 'Add a slot'; add.setAttribute('aria-label', 'Add more slots');
      var imp = mkEl(doc, 'button', 'hub-add-slot hub-import-btn', 'Import slots');
      imp.type = 'button'; imp.title = 'Paste a JSON array of slots'; imp.setAttribute('aria-expanded', 'false');
      [add, imp].forEach(function (b) { b.addEventListener('pointerdown', function (e) { e.stopPropagation(); }); });
      actions.appendChild(add); actions.appendChild(imp);
      wrap.appendChild(actions);
      var panel = mkEl(doc, 'div', 'hub-import');
      var hint = mkEl(doc, 'p', 'hub-import-hint',
        'Paste a JSON array: [{"name":"\u2026","context":"\u2026","link":"https://\u2026","draft":"\u2026","variants":["\u2026","\u2026","\u2026"]}]. ' +
        'Optional per item: "board" (hugeicons|siam|noman|linkedin|all), "day" (YYYY-MM-DD), "id" (re-import updates instead of duplicating). Default = this board and day. Slots sync across browsers.');
      var ta = guardInput(mkEl(doc, 'textarea', 'hub-import-text'));
      ta.placeholder = '[{"name":"Sample slot","context":"\u2026","link":"https://example.com","draft":"\u2026","variants":["V1","V2","V3"]}]';
      ta.setAttribute('aria-label', 'Slots JSON');
      var row = mkEl(doc, 'div', 'hub-import-row');
      var go = mkEl(doc, 'button', 'hub-uslot-btn hub-import-go', 'Import'); go.type = 'button';
      var cancel = mkEl(doc, 'button', 'hub-uslot-btn hub-import-cancel', 'Close'); cancel.type = 'button';
      var msg = mkEl(doc, 'span', 'hub-import-msg', '');
      msg.setAttribute('role', 'status');
      row.appendChild(go); row.appendChild(cancel); row.appendChild(msg);
      panel.appendChild(hint); panel.appendChild(ta); panel.appendChild(row);
      wrap.appendChild(panel);
      function setOpen(on) {
        panel.classList.toggle('is-open', on);
        imp.setAttribute('aria-expanded', on ? 'true' : 'false');
        if (on) { try { ta.focus(); } catch (e) {} }
      }
      add.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        var d = mineDayKey(doc);
        var store = readSlotsStore();
        var key = slotsBucket(boardId, d);
        if (!Array.isArray(store.slots[key])) store.slots[key] = [];
        var fresh = normSlot({ name: '', by: 'user', variants: ['', '', ''] }, null);
        store.slots[key].push(fresh);
        writeSlotsStore(store);
        logEvent({ b: boardId, d: d, s: fresh.id, n: '', k: 'slot_created', v: 'user' });
        applyMoves(boardId);
        var nodes = doc.querySelectorAll('.hub-user-slot .hub-uslot-name');
        var last = nodes[nodes.length - 1];
        if (last) { try { last.focus(); last.scrollIntoView({ block: 'center' }); } catch (err) {} }
      });
      imp.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); setOpen(!panel.classList.contains('is-open')); });
      cancel.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); setOpen(false); });
      go.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        var parsed;
        try { parsed = JSON.parse(ta.value); } catch (err) { msg.textContent = 'Invalid JSON: ' + err.message; return; }
        if (parsed && !Array.isArray(parsed) && Array.isArray(parsed.slots)) parsed = parsed.slots;
        if (parsed && !Array.isArray(parsed) && typeof parsed === 'object') parsed = [parsed];
        var r = importSlots(parsed, { board: boardId, day: mineDayKey(doc) });
        if (r.error) { msg.textContent = r.error; return; }
        msg.textContent = 'Imported ' + r.added + ' new, ' + r.updated + ' updated' + (r.skipped ? ', ' + r.skipped + ' skipped' : '') + '.';
        if (r.added || r.updated) ta.value = '';
      });
      return wrap;
    }
    function applySlots(id) {
      var doc = iframeDoc(frames[id]);
      if (!doc || !doc.body) return;
      var natives = doc.querySelectorAll('.hg-slot:not(.hub-user-slot)');
      if (!natives.length) return;
      var last = natives[natives.length - 1];
      if (!last.parentNode) return;
      var day = mineDayKey(doc);
      var saved = validSlotsOf(readSlotsStore(), id, day);
      var wrap = doc.querySelector('.hub-uslots');
      if (!wrap) wrap = buildSlotsWrap(doc, id);
      if (wrap.previousElementSibling !== last || wrap.parentNode !== last.parentNode) last.parentNode.insertBefore(wrap, last.nextSibling);
      var list = wrap.querySelector('.hub-uslots-list');
      var valid = {};
      saved.forEach(function (s) { valid[s.id] = true; });
      var nodes = list.querySelectorAll(':scope > .hub-user-slot');
      for (var n = 0; n < nodes.length; n++) {
        var nid = nodes[n].getAttribute('data-hub-slot-id');
        if (!valid[nid] || nodes[n].getAttribute('data-hub-slot-day') !== day) nodes[n].remove();
      }
      saved.forEach(function (slot, idx) {
        var el = list.querySelector(':scope > .hub-user-slot[data-hub-slot-id="' + slot.id + '"]');
        if (!el) el = buildUserSlot(doc, id, day, slot);
        if (list.children[idx] !== el) list.insertBefore(el, list.children[idx] || null);
        syncUserSlot(doc, id, day, slot, el, nativeSlotBase(doc) + idx + 1);
      });
    }
    // Public API for other agents / the console. Everything here syncs to the other browsers.
    window.hubAddSlot = function (spec) {
      spec = spec || {};
      if (!spec.board) spec.board = active || DEFAULT_TAB;
      return importSlots([spec], { board: spec.board, day: dhakaToday() });
    };
    window.hubImportSlots = function (json, defaults) {
      var v = json;
      if (typeof v === 'string') { try { v = JSON.parse(v); } catch (e) { return { error: 'Invalid JSON: ' + e.message }; } }
      if (v && !Array.isArray(v) && Array.isArray(v.slots)) v = v.slots;
      if (v && !Array.isArray(v) && typeof v === 'object') v = [v];
      return importSlots(v, defaults || { board: active || DEFAULT_TAB, day: dhakaToday() });
    };
    window.hubSlots = {
      key: SLOTS_KEY,
      list: function () { return readSlotsStore(); },
      remove: function (board, day, id) { removeSlot(board, day, id); },
      apply: function () { tabIds().forEach(function (b) { if (loaded[b]) { try { applyMoves(b); } catch (e) {} } }); },
      sync: function () { return syncNow('api'); },
      // DoT self-rating from code: id = DoT slot id or DoT card id (mine-...). stars 0-5 (0 clears), why = one-line reason. Never touches the boss's own stars.
      rateSelf: function (board, day, id, stars, why) {
        var fn = function (o) { var cur = o.self || { s: 0, why: '' }; if (stars != null) cur.s = Math.max(0, Math.min(5, Number(stars) | 0)); if (why != null) cur.why = String(why); cur.at = Date.now(); o.self = cur; };
        var ok = patchSlot(board, day, id, fn, { label: 'self' });
        if (!ok) { var ms = readMineStore().slots; Object.keys(ms).forEach(function (bk) { if (bk.indexOf(board + '::' + day + '::') === 0 && patchMine(bk, id, fn, { label: 'self' })) ok = true; }); }
        if (ok && loaded[board]) { try { applyMoves(board); } catch (e) {} }
        return ok;
      },
      status: function () { return { ok: hubSync.lastOk, error: hubSync.lastErr, configured: !!hubSync.creds, busy: hubSync.busy }; }
    };
    window.addEventListener('storage', function (e) {
      if (e.key === SLOTS_KEY || e.key === MINE_KEY) window.hubSlots.apply();
    });
    setTimeout(startSync, 500);

    // ---- Single sign-on: the hub password also opens each embedded board's gate ----
    // The passphrase is injected into this (already password-encrypted) page at publish time.
    // It is only ever typed into a board's own password form, same-origin, once per gate.
    var SSO_PW = "";
    var ssoOn = typeof SSO_PW === 'string' && SSO_PW.length > 0 && SSO_PW.indexOf('__HUB_' + 'PW') !== 0;
    function ssoDrive(id) { ssoDriveWin(iframeWin(frames[id])); }
    function ssoDriveWin(w) {
      var doc = null;
      try { doc = w && w.document; } catch (e) { doc = null; }
      if (!doc || !doc.querySelector) return;
      var inp = doc.querySelector('input[type="password"]');
      if (!inp || inp.getAttribute('data-hub-sso')) return;
      var form = inp.form || (inp.closest && inp.closest('form'));
      if (!form) return;
      inp.setAttribute('data-hub-sso', '1');
      try {
        var setter = Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, 'value').set;
        setter.call(inp, SSO_PW);
        inp.dispatchEvent(new w.Event('input', { bubbles: true }));
        form.dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
      } catch (e) {}
      setTimeout(function () {
        try { if (inp.value === SSO_PW) inp.value = ''; } catch (e) {}
      }, 50);
    }
    function ssoTick() {
      if (!ssoOn) return;
      tabIds().forEach(function (id) { if (loaded[id]) ssoDrive(id); });
    }
    if (ssoOn) {
      setInterval(ssoTick, 400);
      window.addEventListener('focus', ssoTick);
    }
    window.hubSso = { enabled: ssoOn };

    // ---- Research tab: read / copy / download markdown files that live in the cloud store ----
    // Rows in the same board_state table the slot sync uses: hub-research-index (small), hub-research-pack, hub-research-YYYY-MM-DD.
    var RES_INDEX = 'hub-research-index', RES_PACK = 'hub-research-pack', RES_DAY_PREFIX = 'hub-research-', RES_KEEP_DAYS = 14;
    var res = { open: false, index: null, docs: {}, sel: null, timer: 0, lastOk: 0, err: '', loading: {}, inited: false, busy: false, fbAt: 0 };
    var RES_CSS = (
      '#hub-research{position:absolute;inset:0;z-index:3;display:none;overflow:hidden;background:var(--hr-bg);color:var(--hr-fg);' +
        'font:14px/1.55 Inter,ui-sans-serif,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}' +
      '#hub-research.is-open{display:flex}' +
      '#hub-research{--hr-bg:#111113;--hr-fg:#e7ebf2;--hr-mut:#8e98aa;--hr-line:rgba(255,255,255,.11);--hr-card:rgba(255,255,255,.05);--hr-hov:rgba(255,255,255,.09);--hr-code:rgba(255,255,255,.08);--hr-acc:#22D3EE}' +
      '#hub-research[data-theme="light"]{--hr-bg:#f7f7f8;--hr-fg:#1c222b;--hr-mut:#5d6878;--hr-line:#e3e4e7;--hr-card:#fff;--hr-hov:rgba(0,0,0,.05);--hr-code:rgba(0,0,0,.06);--hr-acc:#0e7490}' +
      '.hr-wrap{display:flex;gap:16px;width:100%;height:100%;padding:92px 32px 24px;box-sizing:border-box;min-height:0}' +
      '.hr-list{flex:0 0 270px;display:flex;flex-direction:column;gap:6px;overflow:auto;min-height:0;padding-right:4px}' +
      '.hr-list h4{margin:10px 6px 2px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--hr-mut);font-weight:700}' +
      '.hr-item{appearance:none;-webkit-appearance:none;text-align:left;cursor:pointer;display:flex;flex-direction:column;gap:2px;width:100%;padding:9px 12px;border-radius:12px;' +
        'border:1px solid var(--hr-line);background:var(--hr-card);color:inherit;font:inherit}' +
      '.hr-item:hover,.hr-item:focus-visible{background:var(--hr-hov);outline:none}' +
      '.hr-item[aria-current="true"]{border-color:var(--hr-acc);box-shadow:inset 0 0 0 1px var(--hr-acc)}' +
      '.hr-item b{font-size:13.5px;font-weight:650}' +
      '.hr-item small{font-size:11.5px;color:var(--hr-mut)}' +
      '.hr-item .hr-new{color:var(--hr-acc);font-weight:700}' +
      '.hr-empty{padding:10px 8px;color:var(--hr-mut);font-size:13px}' +
      '.hr-reader{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;border:1px solid var(--hr-line);border-radius:16px;background:var(--hr-card);min-height:0}' +
      '.hr-bar{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid var(--hr-line)}' +
      '.hr-title{flex:1 1 220px;min-width:0;font-weight:700;font-size:15px}' +
      '.hr-upd{font-size:12px;color:var(--hr-mut);white-space:nowrap}' +
      '.hr-btn{appearance:none;-webkit-appearance:none;cursor:pointer;border:1px solid var(--hr-line);background:transparent;color:inherit;border-radius:10px;padding:7px 12px;font:600 12.5px/1 inherit}' +
      '.hr-btn:hover,.hr-btn:focus-visible{background:var(--hr-hov);outline:none}' +
      '.hr-btn[disabled]{opacity:.45;cursor:default}' +
      '.hr-body{flex:1 1 auto;overflow:auto;padding:18px 24px 40px;min-height:0;overflow-wrap:anywhere}' +
      '.hr-body h1,.hr-body h2,.hr-body h3,.hr-body h4,.hr-body h5,.hr-body h6{line-height:1.25;margin:1.4em 0 .5em;font-weight:700}' +
      '.hr-body h1{font-size:24px}.hr-body h2{font-size:19px;border-bottom:1px solid var(--hr-line);padding-bottom:6px}.hr-body h3{font-size:16px}.hr-body h4,.hr-body h5,.hr-body h6{font-size:14px}' +
      '.hr-body>:first-child{margin-top:0}' +
      '.hr-body p{margin:.6em 0}.hr-body ul,.hr-body ol{margin:.5em 0;padding-left:1.4em}.hr-body li{margin:.2em 0}' +
      '.hr-body a{color:var(--hr-acc)}' +
      '.hr-body code{background:var(--hr-code);padding:1px 5px;border-radius:5px;font:12.5px ui-monospace,SFMono-Regular,Menlo,monospace}' +
      '.hr-body pre{background:var(--hr-code);padding:12px 14px;border-radius:10px;overflow:auto}.hr-body pre code{background:none;padding:0}' +
      '.hr-body blockquote{margin:.8em 0;padding:2px 14px;border-left:3px solid var(--hr-line);color:var(--hr-mut)}' +
      '.hr-body hr{border:0;border-top:1px solid var(--hr-line);margin:1.4em 0}' +
      '.hr-tablewrap{overflow:auto;margin:.8em 0}.hr-body table{border-collapse:collapse;font-size:13px}' +
      '.hr-body th,.hr-body td{border:1px solid var(--hr-line);padding:6px 10px;text-align:left;vertical-align:top}.hr-body th{background:var(--hr-code)}' +
      '.hub-tab .hr-ico{width:15px;height:15px;margin-right:6px;flex:0 0 auto;vertical-align:-2px}' +
      '.hub-tab .hr-badge{display:none;margin-left:7px;font-size:10.5px;font-weight:700;line-height:1;padding:3px 6px;border-radius:999px;color:#06281f;background:#34d399}' +
      '.hub-tab.has-today .hr-badge{display:inline-block}' +
      '@media(max-width:760px){.hr-wrap{flex-direction:column;padding:80px 12px 12px}.hr-list{flex:0 0 auto;max-height:34%}.hr-body{padding:14px 14px 40px}}'
    );
    function mdEsc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
    function mdInline(raw) {
      var codes = [];
      var s = String(raw).replace(/`([^`\n]+)`/g, function (_, c) { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; });
      s = mdEsc(s);
      s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g, function (_, a) { return a; });
      s = s.replace(/\[([^\]]+)\]\(([^)\s]+)[^)]*\)/g, function (m, t, u) {
        if (!/^(https?:\/\/|mailto:|#)/i.test(u)) return t;
        return '<a href="' + u + '" target="_blank" rel="noopener noreferrer">' + t + '</a>';
      });
      s = s.split(/(<a [^>]*>[\s\S]*?<\/a>)/).map(function (part, i) {
        if (i % 2) return part;
        return part.replace(/(^|[\s(])(https?:\/\/[^\s<)]+[^\s<).,;:!?])/g, function (m, pre, u) {
          return pre + '<a href="' + u + '" target="_blank" rel="noopener noreferrer">' + u + '</a>';
        });
      }).join('');
      s = s.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[^\w])__([^_\n]+)__(?!\w)/g, '$1<strong>$2</strong>');
      s = s.replace(/(^|[^\w*])\*([^*\n]+)\*(?![\w*])/g, '$1<em>$2</em>').replace(/(^|[^\w])_([^_\n]+)_(?![\w])/g, '$1<em>$2</em>');
      s = s.replace(/~~([^~\n]+)~~/g, '<del>$1</del>');
      return s.replace(/\u0000(\d+)\u0000/g, function (_, n) { return '<code>' + mdEsc(codes[+n]) + '</code>'; });
    }
    function mdRender(md) {
      var lines = String(md).replace(/\r\n?/g, '\n').split('\n'), n = lines.length, out = [], i = 0;
      var RE_LI = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/, RE_FENCE = /^\s*(```|~~~)/, RE_HR = /^\s*([-*_])(\s*\1){2,}\s*$/;
      var RE_SEP = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/;
      function cells(l) { return l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(function (c) { return c.trim(); }); }
      function isBlock(l, nx) {
        return RE_FENCE.test(l) || /^#{1,6}\s/.test(l) || RE_HR.test(l) || RE_LI.test(l) || /^\s*>/.test(l) || (/\|/.test(l) && nx != null && RE_SEP.test(nx));
      }
      while (i < n) {
        var ln = lines[i];
        if (RE_FENCE.test(ln)) {
          var buf = []; i++;
          while (i < n && !/^\s*(```|~~~)\s*$/.test(lines[i])) { buf.push(lines[i]); i++; }
          i++; out.push('<pre><code>' + mdEsc(buf.join('\n')) + '</code></pre>'); continue;
        }
        if (/^\s*$/.test(ln)) { i++; continue; }
        var h = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(ln);
        if (h) { out.push('<h' + h[1].length + '>' + mdInline(h[2]) + '</h' + h[1].length + '>'); i++; continue; }
        if (RE_HR.test(ln)) { out.push('<hr>'); i++; continue; }
        if (/\|/.test(ln) && i + 1 < n && RE_SEP.test(lines[i + 1])) {
          var head = cells(ln), rows = []; i += 2;
          while (i < n && /\|/.test(lines[i]) && !/^\s*$/.test(lines[i])) { rows.push(cells(lines[i])); i++; }
          var t = '<div class="hr-tablewrap"><table><thead><tr>' + head.map(function (c) { return '<th>' + mdInline(c) + '</th>'; }).join('') + '</tr></thead><tbody>';
          rows.forEach(function (r) { t += '<tr>' + r.map(function (c) { return '<td>' + mdInline(c) + '</td>'; }).join('') + '</tr>'; });
          out.push(t + '</tbody></table></div>'); continue;
        }
        if (/^\s*>/.test(ln)) {
          var q = [];
          while (i < n && /^\s*>/.test(lines[i])) { q.push(lines[i].replace(/^\s*>\s?/, '')); i++; }
          out.push('<blockquote>' + mdRender(q.join('\n')) + '</blockquote>'); continue;
        }
        if (RE_LI.test(ln)) {
          var stack = [], html = '';
          while (i < n) {
            var l2 = lines[i];
            if (/^\s*$/.test(l2)) { var k = i + 1; while (k < n && /^\s*$/.test(lines[k])) k++; if (k < n && RE_LI.test(lines[k])) { i = k; continue; } break; }
            var m = RE_LI.exec(l2);
            if (!m) { if (/^\s+\S/.test(l2) && stack.length && !RE_FENCE.test(l2)) { html += ' ' + mdInline(l2.trim()); i++; continue; } break; }
            var ind = m[1].replace(/\t/g, '    ').length, type = /\d/.test(m[2]) ? 'ol' : 'ul';
            if (!stack.length || ind > stack[stack.length - 1].ind) { html += '<' + type + '><li>'; stack.push({ ind: ind, type: type }); }
            else { while (stack.length > 1 && ind < stack[stack.length - 1].ind) html += '</li></' + stack.pop().type + '>'; html += '</li><li>'; }
            html += mdInline(m[3]); i++;
          }
          while (stack.length) html += '</li></' + stack.pop().type + '>';
          out.push(html); continue;
        }
        var para = [ln]; i++;
        while (i < n && !/^\s*$/.test(lines[i]) && !isBlock(lines[i], lines[i + 1])) { para.push(lines[i]); i++; }
        out.push('<p>' + mdInline(para.join(' ')) + '</p>');
      }
      return out.join('\n');
    }
    function resWhen(ms) {
      if (!ms) return '';
      try {
        return new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dhaka', weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date(ms)).replace(',', '') + ' (Dhaka)';
      } catch (e) { return ''; }
    }
    function resDayLabel(d) {
      var p = d.split('-'), dt = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2], 6));
      return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][dt.getUTCDay()] + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][dt.getUTCMonth()] + ' ' + dt.getUTCDate();
    }
    function resRecentDays() {
      var idx = res.index; if (!idx || !idx.days) return [];
      var cut = new Date(Date.now() - (RES_KEEP_DAYS - 1) * 864e5), min = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(cut);
      return Object.keys(idx.days).filter(function (d) { return /^\d{4}-\d{2}-\d{2}$/.test(d) && d >= min; }).sort().reverse();
    }
    function resSelMeta() {
      var idx = res.index || {};
      if (res.sel === 'fb') return { id: 'fb-live', title: 'Board feedback (live)', file: 'board-feedback-' + dhakaToday() + '.md', updatedAt: res.fbAt || 0 };
      if (res.sel === 'pack') return { id: RES_PACK, title: (idx.pack && idx.pack.name) || 'GPT briefing (rules + per-board structure)', file: 'gpt-briefing.md', updatedAt: idx.pack && idx.pack.updatedAt };
      if (res.sel && idx.days && idx.days[res.sel]) return { id: RES_DAY_PREFIX + res.sel, title: 'Daily research \u00b7 ' + resDayLabel(res.sel), file: 'daily-research-' + res.sel + '.md', updatedAt: idx.days[res.sel].updatedAt };
      return null;
    }
    function resGetRow(id) {
      return sbReq('board_state?day=eq.' + encodeURIComponent(id) + '&select=state,updated_at').then(function (rows) { return (rows && rows[0]) || null; });
    }
    function resBuildFb() {
      if (res.loading['fb-live']) return;
      res.loading['fb-live'] = true;
      fbGather().then(function (model) {
        var md = fbRenderMd(model), prev = res.docs['fb-live'];
        var strip = function (t) { return String(t || '').replace(/^Generated [^\n]*\n/m, ''); };
        if (!prev || strip(prev.md) !== strip(md)) { res.fbAt = Date.now(); res.docs['fb-live'] = { updatedAt: res.fbAt, md: md }; }
        else if (!res.fbAt) res.fbAt = prev.updatedAt;
        res.err = '';
      }).catch(function (e) { res.err = String(e && e.message || e); }).then(function () { delete res.loading['fb-live']; resRender(); });
    }
    function resLoadDoc(id, force) {
      var meta = resSelMeta(); if (!meta) return;
      if (res.sel === 'fb') { resBuildFb(); return; }
      var cached = res.docs[meta.id];
      if (cached && cached.updatedAt === meta.updatedAt && !force) return;
      if (res.loading[meta.id]) return;
      res.loading[meta.id] = true;
      resGetRow(meta.id).then(function (row) {
        var st = row && row.state;
        if (st && typeof st.md === 'string') res.docs[meta.id] = { updatedAt: st.updatedAt || meta.updatedAt, md: st.md };
      }).catch(function (e) { res.err = String(e && e.message || e); }).then(function () { delete res.loading[meta.id]; resRender(); });
    }
    function resPoll() {
      if (res.busy) return;
      if (!ensureCreds()) { res.err = 'no-client-config'; resSchedule(3000); return; }
      res.busy = true;
      resGetRow(RES_INDEX).then(function (row) {
        var st = (row && row.state) || { days: {} };
        var sig = stableStr(st);
        var changed = sig !== res.indexSig;
        res.index = st; res.indexSig = sig;
        res.lastOk = Date.now(); res.err = '';
        if (!res.sel || res.selAuto) { var t = dhakaToday(); res.sel = (res.index.days && res.index.days[t]) ? t : (res.index.pack ? 'pack' : (resRecentDays()[0] || 'fb')); res.selAuto = true; }
        if (changed) resRender(); else resBadge();
        resLoadDoc();
      }).catch(function (e) { res.err = String(e && e.message || e); }).then(function () { res.busy = false; resSchedule(60000); });
    }
    function resSchedule(ms) { clearTimeout(res.timer); res.timer = setTimeout(resPoll, ms); }
    function resBadge() {
      var btn = document.getElementById('tab-research'); if (!btn) return;
      var t = dhakaToday(), has = !!(res.index && res.index.days && res.index.days[t]);
      btn.classList.toggle('has-today', has);
      btn.title = has ? 'Today\u2019s research is ready (updated ' + resWhen(res.index.days[t].updatedAt) + ')' : 'Research files';
    }
    function resTheme() {
      var panel = document.getElementById('hub-research'); if (!panel) return;
      var light = null;
      try {
        var d = iframeDoc(frames[active]);
        if (d) {
          var app = d.querySelector('.hg-app') || d.body;
          var bg = getComputedStyle(app).backgroundColor;
          if (!bg || /rgba\(0, 0, 0, 0\)|transparent/.test(bg)) bg = getComputedStyle(d.body).backgroundColor;
          light = isLightColor(bg);
        }
      } catch (e) {}
      if (light == null) light = !!(window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches);
      panel.setAttribute('data-theme', light ? 'light' : 'dark');
    }
    function resRender() {
      resBadge();
      var panel = document.getElementById('hub-research'); if (!panel) return;
      var list = panel.querySelector('.hr-list'), idx = res.index;
      var days = resRecentDays(), today = dhakaToday();
      var h = '<h4>Pinned</h4>';
      h += '<button type="button" class="hr-item" data-doc="fb"' + (res.sel === 'fb' ? ' aria-current="true"' : '') + '><b>Board feedback (live)</b><small>' + (res.fbAt ? 'Built ' + mdEsc(resWhen(res.fbAt)) : 'Built from every review click \u00b7 opens live') + '</small></button>';
      h += '<button type="button" class="hr-item" data-doc="pack"' + (res.sel === 'pack' ? ' aria-current="true"' : '') + '><b>GPT briefing (rules + per-board structure)</b><small>' +
        (idx && idx.pack ? 'Updated ' + mdEsc(resWhen(idx.pack.updatedAt)) : (idx ? 'Not uploaded yet' : (res.err ? 'Waiting for the cloud\u2026' : 'Loading\u2026'))) + '</small></button>';
      h += '<h4>Daily research</h4>';
      if (!days.length) h += '<div class="hr-empty">' + (idx ? 'No daily research yet.' : '') + '</div>';
      days.forEach(function (d) {
        h += '<button type="button" class="hr-item" data-doc="' + d + '"' + (res.sel === d ? ' aria-current="true"' : '') + '><b>' + mdEsc(resDayLabel(d)) + (d === today ? ' <span class="hr-new">\u00b7 today</span>' : '') +
          '</b><small>Updated ' + mdEsc(resWhen(idx.days[d].updatedAt)) + '</small></button>';
      });
      if (list.getAttribute('data-sig') !== h) { var ly = list.scrollTop; list.setAttribute('data-sig', h); list.innerHTML = h; list.scrollTop = ly; }
      var meta = resSelMeta(), titleEl = panel.querySelector('.hr-title'), upd = panel.querySelector('.hr-upd'), body = panel.querySelector('.hr-body');
      var copy = panel.querySelector('.hr-copy'), dl = panel.querySelector('.hr-dl');
      if (!meta) {
        titleEl.textContent = 'Research'; upd.textContent = ''; copy.disabled = dl.disabled = true;
        var msg = idx ? 'Nothing to show yet.' : (res.err ? 'Connecting to the cloud store\u2026' : 'Loading\u2026');
        if (body.getAttribute('data-sig') !== 'e:' + msg) { body.setAttribute('data-sig', 'e:' + msg); body.textContent = msg; }
        return;
      }
      titleEl.textContent = meta.title;
      upd.textContent = meta.updatedAt ? 'Updated ' + resWhen(meta.updatedAt) : '';
      var doc = res.docs[meta.id];
      copy.disabled = dl.disabled = !doc;
      var sig = doc ? meta.id + ':' + doc.updatedAt : 'loading:' + meta.id;
      if (body.getAttribute('data-sig') !== sig) {
        var sameDoc = body.getAttribute('data-doc') === meta.id;
        var keepY = sameDoc ? body.scrollTop : 0, keepList = list.scrollTop;
        body.setAttribute('data-sig', sig);
        body.setAttribute('data-doc', meta.id);
        if (doc) { body.innerHTML = mdRender(doc.md); body.scrollTop = keepY; } else body.textContent = 'Loading\u2026';
        list.scrollTop = keepList;
      }
    }
    function resCopy(btn) {
      var meta = resSelMeta(), doc = meta && res.docs[meta.id]; if (!doc) return;
      function done(ok) { var o = btn.textContent; btn.textContent = ok ? 'Copied \u2713' : 'Copy failed'; setTimeout(function () { btn.textContent = o; }, 1600); }
      function legacy() {
        try { var ta = document.createElement('textarea'); ta.value = doc.md; ta.style.cssText = 'position:fixed;opacity:0;left:-9999px'; document.body.appendChild(ta); ta.select(); var ok = document.execCommand('copy'); ta.remove(); done(ok); } catch (e) { done(false); }
      }
      try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(doc.md).then(function () { done(true); }, legacy); else legacy(); } catch (e) { legacy(); }
    }
    function resDownload() {
      var meta = resSelMeta(), doc = meta && res.docs[meta.id]; if (!doc) return;
      var url = URL.createObjectURL(new Blob([doc.md], { type: 'text/markdown;charset=utf-8' }));
      var a = document.createElement('a'); a.href = url; a.download = meta.file; document.body.appendChild(a); a.click();
      setTimeout(function () { a.remove(); URL.revokeObjectURL(url); }, 1500);
    }
    function resShow() {
      res.open = true; window.__hubResearchOpen = true;
      resTheme();
      document.getElementById('hub-research').classList.add('is-open');
      TABS.forEach(function (tab) { var b = document.getElementById('tab-' + tab.id); if (b) { b.setAttribute('aria-selected', 'false'); b.setAttribute('tabindex', '-1'); } });
      var rb = document.getElementById('tab-research'); rb.setAttribute('aria-selected', 'true'); rb.setAttribute('tabindex', '0');
      if (openBtn) openBtn.style.display = 'none';
      try { fallbackDock(); } catch (e) {}
      resRender(); resPoll();
    }
    function resHide() {
      if (!res.open) return;
      res.open = false; window.__hubResearchOpen = false;
      var p = document.getElementById('hub-research'); if (p) p.classList.remove('is-open');
      var rb = document.getElementById('tab-research'); if (rb) { rb.setAttribute('aria-selected', 'false'); rb.setAttribute('tabindex', '-1'); }
      if (openBtn) openBtn.style.display = '';
    }
    var resActivateOrig = activate;
    activate = function () { resHide(); return resActivateOrig.apply(this, arguments); };
    var resLayoutOrig = layoutDock;
    layoutDock = function () { if (window.__hubResearchOpen) { fallbackDock(); return; } return resLayoutOrig.apply(this, arguments); };
    var RX_KEY = 'drafts-hub-x', rxTaps = [];
    function rxOn() { try { return localStorage.getItem(RX_KEY) === '1'; } catch (e) { return false; } }
    function rxToggle() {
      var on = rxOn();
      try { if (on) localStorage.removeItem(RX_KEY); else localStorage.setItem(RX_KEY, '1'); } catch (e) {}
      if (on) researchRemove(); else researchInit();
      try { layoutDock(); } catch (e) {}
    }
    function rxTap(e) {
      var t = e.target;
      if (!t || !t.closest || !t.closest('.hg-title, .hr-title')) return;
      var now = Date.now();
      rxTaps = rxTaps.filter(function (x) { return now - x < 4000; });
      rxTaps.push(now);
      if (rxTaps.length >= 7) { rxTaps = []; rxToggle(); }
    }
    function resOnVis() { if (!document.hidden) resPoll(); }
    function resOnFocus() { resPoll(); }
    function resOnResize() { if (res.open) { try { fallbackDock(); } catch (e) {} } }
    function researchRemove() {
      if (!res.inited) return;
      var wasOpen = res.open;
      resHide();
      clearTimeout(res.timer);
      document.removeEventListener('visibilitychange', resOnVis);
      window.removeEventListener('focus', resOnFocus);
      window.removeEventListener('resize', resOnResize);
      ['tab-research', 'hub-research', 'hub-research-css'].forEach(function (id) { var el = document.getElementById(id); if (el) el.remove(); });
      res.inited = false; res.index = null; res.indexSig = ''; res.docs = {}; res.sel = null; res.selAuto = false; res.fbAt = 0; res.busy = false;
      if (wasOpen) { try { activate(active || DEFAULT_TAB, true); } catch (e) {} }
    }
    function researchInit() {
      if (res.inited || !tablist || !framesEl) return;
      res.inited = true;
      var st = document.createElement('style'); st.id = 'hub-research-css'; st.textContent = RES_CSS; document.head.appendChild(st);
      var btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'hub-tab'; btn.id = 'tab-research';
      btn.setAttribute('role', 'tab'); btn.setAttribute('aria-controls', 'hub-research'); btn.setAttribute('aria-selected', 'false'); btn.setAttribute('tabindex', '-1');
      var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('class', 'hr-ico'); svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '1.5'); svg.setAttribute('stroke-linecap', 'round'); svg.setAttribute('stroke-linejoin', 'round'); svg.setAttribute('aria-hidden', 'true');
      ['M7.99978 3.5H6.60021C4.43183 3.5 3.34764 3.5 2.67399 4.17362C2.00034 4.84724 2.00029 5.93144 2.00021 8.09982L2 13.3998C1.99992 15.5684 1.99987 16.6526 2.67353 17.3263C3.34719 18 4.43146 18 6.6 18H8.95042C10.4329 18 11.7092 19.0464 11.9999 20.5V5.5C11.0556 4.24097 9.99989 3.5 7.99978 3.5Z',
       'M16.0001 3.5H17.3997C19.5681 3.5 20.6523 3.5 21.3259 4.17362C21.9996 4.84724 21.9996 5.93144 21.9997 8.09982L21.9999 13.3998C22 15.5684 22 16.6526 21.3264 17.3263C20.6527 18 19.5684 18 17.3999 18H15.0495C13.567 18 12.2907 19.0464 12 20.5V5.5C12.9443 4.24097 14 3.5 16.0001 3.5Z'].forEach(function (d) {
        var p = document.createElementNS(ns, 'path'); p.setAttribute('d', d); svg.appendChild(p);
      });
      btn.appendChild(svg);
      var lab = document.createElement('span'); lab.textContent = 'Research'; btn.appendChild(lab);
      var bd = document.createElement('span'); bd.className = 'hr-badge'; bd.textContent = 'Today'; btn.appendChild(bd);
      btn.addEventListener('click', resShow);
      tablist.appendChild(btn);
      var panel = document.createElement('section'); panel.id = 'hub-research'; panel.setAttribute('role', 'tabpanel'); panel.setAttribute('aria-label', 'Research');
      panel.innerHTML = '<div class="hr-wrap"><nav class="hr-list" aria-label="Research documents"></nav><div class="hr-reader"><div class="hr-bar"><div class="hr-title">Research</div><div class="hr-upd"></div>' +
        '<button type="button" class="hr-btn hr-copy" disabled>Copy all</button><button type="button" class="hr-btn hr-dl" disabled>Download .md</button></div><article class="hr-body"></article></div></div>';
      framesEl.appendChild(panel);
      panel.querySelector('.hr-list').addEventListener('click', function (e) {
        var b = e.target.closest && e.target.closest('.hr-item'); if (!b) return;
        res.sel = b.getAttribute('data-doc'); res.selAuto = false; resRender(); resLoadDoc();
      });
      panel.querySelector('.hr-copy').addEventListener('click', function (e) { resCopy(e.currentTarget); });
      panel.querySelector('.hr-dl').addEventListener('click', resDownload);
      document.addEventListener('visibilitychange', resOnVis);
      window.addEventListener('focus', resOnFocus);
      window.addEventListener('resize', resOnResize);
      var rp = document.getElementById('hub-research'); if (rp) rp.addEventListener('click', rxTap, true);
      resPoll();
    }
    if (!EXT && rxOn()) setTimeout(researchInit, 0);

    /* ---------- Board feedback (live): built in the browser from the cloud rows + this hub's own slot store ---------- */
    var FB_BOARDS = [
      { id: 'hugeicons', pre: 'hugeicons-', later: 'forlater', re: /^(\d{4}-\d{2}-\d{2})$/ },
      { id: 'noman', pre: 'board-', later: 'noman-forlater', re: /^noman:(\d{4}-\d{2}-\d{2})$/ },
      { id: 'linkedin', pre: 'masum-li-', later: 'masum-linkedin:forlater', re: /^masum-linkedin:(\d{4}-\d{2}-\d{2})$/ }
    ];
    function fbDayAgo(n) { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(new Date(Date.now() - n * 864e5)); }
    function fbVals(st) {
      var o = {};
      if (!st || typeof st !== 'object') return o;
      [st.state, st.values].forEach(function (m) { if (m && typeof m === 'object') Object.keys(m).forEach(function (k) { o[k] = m[k]; }); });
      return o;
    }
    function fbJ(v) { if (typeof v === 'string') { try { return JSON.parse(v); } catch (e) { return null; } } return v; }
    function fbBoardRows(id) {
      var w = iframeWin(frames[id]); if (!w) return null;
      try {
        var r = w.eval('(typeof ROWS!=="undefined"&&typeof DATE!=="undefined")?JSON.stringify({d:DATE,r:ROWS.map(function(x){return [x.Slot,x.Post,x.Type,x.Draft,x["Variant 1"],x["Variant 2"],x["Variant 3"]];})}):null');
        return r ? JSON.parse(r) : null;
      } catch (e) { return null; }
    }
    function fbGather() {
      var now = Date.now(), minNat = fbDayAgo(7), minUser = fbDayAgo(14), canCloud = !!ensureCreds();
      var q = encodeURIComponent;
      var p1 = canCloud ? sbReq('board_state?day=not.like.hub-*&updated_at=gte.' + q(new Date(now - 10 * 864e5).toISOString()) + '&select=day,state,updated_at&order=updated_at.desc&limit=300', null, 12000) : Promise.resolve(null);
      var p2 = canCloud ? sbReq('board_state?day=in.(' + FB_BOARDS.map(function (b) { return '"' + b.later + '"'; }).join(',') + ')&select=day,state,updated_at', null, 12000) : Promise.resolve(null);
      var p3 = canCloud ? sbReq('board_state?day=eq.' + q(LOG_ROW) + '&select=state,updated_at', null, 12000) : Promise.resolve(null);
      return Promise.all([p1.catch(function () { return undefined; }), p2.catch(function () { return undefined; }), p3.catch(function () { return undefined; })]).then(function (r) {
        var model = { now: now, boards: [], log: [], moves: [], later: [] };
        if (!canCloud) model.note = 'Cloud not reachable yet \u2014 only this browser\u2019s own data is shown.';
        else if (r[0] === undefined) model.note = 'Could not read the native board rows right now \u2014 showing user slots only.';
        var rows = r[0] || [], laterRows = r[1] || [];
        var logRemote = (r[2] && r[2][0] && r[2][0].state && Array.isArray(r[2][0].state.events)) ? r[2][0].state.events : [];
        var minLog = now - 14 * 864e5;
        model.log = mergeLog(readLog(), logRemote).filter(function (e) { return (e.t || 0) >= minLog; });
        model.moves = movesDocList().filter(function (m) { return (m.date || '') >= minUser; }).sort(function (a, b) { return (b.savedAt || 0) - (a.savedAt || 0); });
        var slotStore = readSlotsStore().slots, mineStore = readMineStore().slots;
        tabIds().forEach(function (id) {
          var cfg = null; FB_BOARDS.forEach(function (b) { if (b.id === id) cfg = b; });
          var days = {};
          function D(day) { return days[day] || (days[day] = { day: day, nat: null, names: {}, texts: {}, user: [], mine: [] }); }
          if (cfg) {
            rows.forEach(function (row) {
              var m = cfg.re.exec(row.day || ''); if (!m || m[1] < minNat) return;
              var v = fbVals(row.state), day = m[1], d = D(day);
              var fb = fbJ(v[cfg.pre + 'feedback-' + day]), hid = fbJ(v[cfg.pre + 'hidden-' + day]), done = fbJ(v[cfg.pre + 'done-' + day]), cop = fbJ(v[cfg.pre + 'feedback-copied-' + day]);
              d.nat = { fb: (fb && typeof fb === 'object' && !Array.isArray(fb)) ? fb : {}, hidden: Array.isArray(hid) ? hid : [], done: Array.isArray(done) ? done : [], copied: Array.isArray(cop) ? cop : [], updatedAt: Date.parse(row.updated_at) || 0 };
            });
            laterRows.forEach(function (row) {
              if (row.day !== cfg.later) return;
              var v = fbJ(fbVals(row.state)[cfg.pre + 'forlater']), items = v && v.items;
              if (!items) return;
              Object.keys(items).forEach(function (uid) {
                var it = items[uid]; if (!it) return;
                var active = !it.removedAt || (Number(it.removedAt) < Number(it.savedAt));
                var day = it.boardDate || String(uid).split(':')[0];
                if (active) model.later.push({ b: id, day: day, label: it.label || '', post: it.post || '', type: it.type || '' });
                if (day >= minNat && it.slot && (it.post || it.type)) { var dd = days[day]; if (dd && !dd.names[it.slot]) dd.names[it.slot] = { post: it.post || '', type: it.type || '' }; }
              });
            });
            var br = fbBoardRows(id);
            if (br && br.d && days[br.d]) {
              br.r.forEach(function (x) {
                var n = String(x[0]); days[br.d].names[n] = { post: x[1] || '', type: x[2] || '' };
                if (x[3]) days[br.d].texts[n + '-D'] = String(x[3]).slice(0, 160);
                for (var k = 1; k <= 3; k++) if (x[3 + k]) days[br.d].texts[n + '-V' + k] = String(x[3 + k]).slice(0, 160);
              });
            }
          }
          Object.keys(slotStore).forEach(function (bk) {
            var pr = bk.split('::'); if (pr[0] !== id || pr[1] < minUser) return;
            (slotStore[bk] || []).forEach(function (it) { if (it && !it.deleted) D(pr[1]).user.push(it); });
          });
          Object.keys(mineStore).forEach(function (bk) {
            var pr = bk.split('::'); if (pr[0] !== id || pr[1] < minUser) return;
            if (/^u-/.test(pr[2] || '')) { var alive = (slotStore[id + '::' + pr[1]] || []).some(function (x) { return x && x.id === pr[2].slice(2) && !x.deleted; }); if (!alive) return; }
            (mineStore[bk] || []).forEach(function (it) { if (it && !it.deleted) D(pr[1]).mine.push(Object.assign({ sk: pr[2] }, it)); });
          });
          var list = Object.keys(days).sort().reverse().map(function (k) { return days[k]; });
          model.boards.push({ id: id, days: list });
        });
        return model;
      });
    }

/*FB-MD-BEGIN*/
function fbRenderMd(model) {
  var STAR = { 1: "Don't show this type again", 2: 'Needs heavy improvement', 3: 'Needs improvement', 4: 'Good enough, can improve', 5: 'Good' };
  var LABEL = { hugeicons: 'Hugeicons', siam: 'Masum Parvej (Siam)', noman: 'Noman', linkedin: 'Masum LinkedIn' };
  var FLAGNAME = { hidden: 'hidden', copied: 'copied', quote: 'quote-marked', gem: 'posted (gem)', posted: 'opened Post link', approved: 'approved', needsWork: 'needs work', a: 'approved', g: 'posted (gem)', n: 'needs work', h: 'hidden', c: 'copied', o: 'opened Post link', l: 'saved for later', q: 'quote-marked' };
  var WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function clip(s, n) { s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '\u2026' : s; }
  function qt(s, n) { return '\u201c' + clip(s, n) + '\u201d'; }
  function bl(id) { return LABEL[id] || id; }
  function dayLabel(d) {
    var p = String(d).split('-'); if (p.length !== 3) return String(d);
    var dt = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2], 6));
    return WD[dt.getUTCDay()] + ' ' + MO[dt.getUTCMonth()] + ' ' + dt.getUTCDate() + ' (' + d + ')';
  }
  function when(ms) {
    try {
      var f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dhaka', weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date(ms));
      return f.replace(',', '');
    } catch (e) { return ''; }
  }
  function star(n) { return n + '/5 \u2014 ' + (STAR[n] || ''); }
  function byLabel(b) { return b === 'user' ? 'made by user' : (b === 'cmo' ? 'made by CMO bot' : (b === 'gpt' ? 'added by gpt (imported)' : 'origin not recorded')); }
  var now = model.now || Date.now();
  var out = [], sum = { natRatings: 0, natNotes: 0, natHidden: 0, natCopied: 0, natPosted: 0, natGem: 0, natApproved: 0, natQuote: 0, natDone: 0, uSlots: 0, uUser: 0, uGpt: 0, uUnk: 0, uRated: 0, uNotes: 0, uVars: 0, uMine: 0, uActions: 0 };
  var ratings = [], liked = [], likedS = [], disliked = [], hiddenN = 0;
  var selfAll = [], selfPairs = [];
  function selfTxt(o) { return o && o.s ? o.s + '/5' + (o.why ? ' \u2014 ' + qt(o.why, 200) : '') : (o && o.why ? 'no score \u2014 ' + qt(o.why, 200) : ''); }
  var body = [];
  (model.boards || []).forEach(function (b) {
    var sec = [];
    (b.days || []).forEach(function (d) {
      var nat = d.nat, names = d.names || {}, texts = d.texts || {};
      var slots = {};
      function S(n) { n = String(n); return slots[n] || (slots[n] = { n: n, cards: {}, rating: 0, note: '', done: false }); }
      var hasNat = false;
      if (nat) {
        var fb = nat.fb || {};
        Object.keys(fb).forEach(function (k) {
          var v = fb[k] || {};
          var m = /^slot-(\d+)$/.exec(k);
          if (m) { var s = S(m[1]); if (v.stars) { s.rating = v.stars; sum.natRatings++; hasNat = true; } if (v.note) { s.note = v.note; sum.natNotes++; hasNat = true; } return; }
          var cm = /^(\d+)-(D|V\d+)$/.exec(k); if (!cm) return;
          var c = (S(cm[1]).cards[k] = S(cm[1]).cards[k] || { flags: {}, note: '' });
          if (v.note) { c.note = v.note; sum.natNotes++; hasNat = true; }
          Object.keys(v).forEach(function (f) { if (f !== 'note' && f !== 'stars' && v[f] === true) { c.flags[f] = 1; hasNat = true; } });
        });
        (nat.hidden || []).forEach(function (id) { var cm = /^(\d+)-(D|V\d+)$/.exec(String(id)); if (cm) { var c = (S(cm[1]).cards[id] = S(cm[1]).cards[id] || { flags: {}, note: '' }); c.flags.hidden = 1; hasNat = true; } });
        (nat.copied || []).forEach(function (id) { var cm = /^(\d+)-(D|V\d+)$/.exec(String(id)); if (cm) { var c = (S(cm[1]).cards[id] = S(cm[1]).cards[id] || { flags: {}, note: '' }); c.flags.copied = 1; hasNat = true; } });
        (nat.done || []).forEach(function (n) { S(n).done = true; sum.natDone++; hasNat = true; });
      }
      var user = (d.user || []).filter(function (x) { return x && !x.deleted; });
      var mine = (d.mine || []).filter(function (x) { return x && !x.deleted && (String(x.text || '').trim() || (x.self && x.self.s)); });
      if (!hasNat && !user.length && !mine.length) return;
      var lines = ['### ' + dayLabel(d.day)];
      Object.keys(slots).sort(function (a, c) { return a - c; }).forEach(function (n) {
        var s = slots[n], nm = names[n] || {};
        var cardKeys = Object.keys(s.cards);
        if (!s.rating && !s.note && !cardKeys.length && !s.done) return;
        var type = nm.type || '';
        lines.push('#### Slot ' + n + (nm.post ? ' \u00b7 ' + clip(nm.post, 110) : '') + '  _(CMO draft)_');
        if (type) lines.push('- Type: ' + clip(type, 80));
        if (s.rating) { lines.push('- Rating: ' + star(s.rating)); ratings.push({ b: b.id, type: type || 'unknown type', n: s.rating }); if (s.rating >= 4) likedS.push(bl(b.id) + ' \u00b7 ' + d.day + ' \u00b7 Slot ' + n + (nm.post ? ' ' + clip(nm.post, 60) : '') + ' (' + s.rating + '/5)'); if (s.rating <= 2) disliked.push(bl(b.id) + ' \u00b7 ' + d.day + ' \u00b7 Slot ' + n + (nm.post ? ' ' + clip(nm.post, 60) : '') + ' (' + s.rating + '/5)'); }
        if (s.note) lines.push('- Notes: ' + qt(s.note, 400));
        if (s.done) lines.push('- Marked done/rated');
        cardKeys.sort().forEach(function (k) {
          var c = s.cards[k], fl = Object.keys(c.flags).map(function (f) { return FLAGNAME[f] || f; });
          if (c.flags.hidden) sum.natHidden++; if (c.flags.copied) sum.natCopied++; if (c.flags.posted) sum.natPosted++; if (c.flags.gem) sum.natGem++; if (c.flags.approved) sum.natApproved++; if (c.flags.quote) sum.natQuote++;
          if (c.flags.gem || c.flags.approved || c.flags.posted) liked.push(bl(b.id) + ' \u00b7 ' + d.day + ' \u00b7 card ' + k + (nm.post ? ' (' + clip(nm.post, 50) + ')' : '') + ' \u2014 ' + fl.join(', '));
          if (c.flags.hidden) hiddenN++;
          var t = texts[k] ? ' \u2014 ' + qt(texts[k], 100) : '';
          lines.push('- Card ' + k + (fl.length ? ': ' + fl.join(', ') : '') + (c.note ? ' \u00b7 note ' + qt(c.note, 300) : '') + t);
        });
      });
      user.forEach(function (u) {
        sum.uSlots++; if (u.by === 'user') sum.uUser++; else if (u.by === 'gpt' || u.by === 'cmo') sum.uGpt++; else sum.uUnk++;
        var num = u.num ? 'Slot ' + u.num + ' \u00b7 ' : '';
        lines.push('#### ' + num + clip(u.name || '(unnamed)', 110) + '  _(' + byLabel(u.by) + ')_');
        if (u.context) lines.push('- Type/context: ' + clip(u.context, 120));
        if (u.link) lines.push('- Link: ' + clip(u.link, 200));
        if (u.stars) { sum.uRated++; lines.push('- Rating: ' + star(u.stars)); ratings.push({ b: b.id, type: u.context || 'unknown type', n: u.stars }); if (u.stars >= 4) likedS.push(bl(b.id) + ' \u00b7 ' + d.day + ' \u00b7 ' + clip(u.name, 60) + ' (' + u.stars + '/5)'); if (u.stars <= 2) disliked.push(bl(b.id) + ' \u00b7 ' + d.day + ' \u00b7 ' + clip(u.name, 60) + ' (' + u.stars + '/5)'); }
        if (u.why) { sum.uNotes++; lines.push('- Review note: ' + qt(u.why, 400)); }
        if (u.self && (u.self.s || u.self.why)) {
          lines.push('- DoT self-rating: ' + selfTxt(u.self) + (u.stars ? ' \u00b7 boss: ' + u.stars + '/5' : ' \u00b7 boss: not rated yet'));
          if (u.self.s) { selfAll.push(u.self.s); if (u.stars) selfPairs.push({ self: u.self.s, boss: u.stars, what: bl(b.id) + ' \u00b7 ' + d.day + ' \u00b7 ' + clip(u.name, 50) }); }
        }
        if (u.note) lines.push('- Slot note: ' + qt(u.note, 300));
        var vars = (u.variants || []).map(function (v, i) { return [String(i + 1), v]; }).filter(function (p) { return String(p[1] || '').trim(); });
        sum.uVars += vars.length;
        if (u.draft) lines.push('- Draft: ' + qt(u.draft, 160) + cardFlags(u, 'D'));
        vars.forEach(function (p) { lines.push('- V' + p[0] + ': ' + qt(p[1], 140) + cardFlags(u, p[0])); });
        function cardFlags(slot, key) {
          var f = (slot.flags || {})[key]; if (!f) return '';
          var names = Object.keys(f).filter(function (x) { return f[x]; }).map(function (x) { sum.uActions++; var nmx = FLAGNAME[x] || x; if (x === 'g') liked.push(bl(b.id) + ' \u00b7 ' + d.day + ' \u00b7 ' + clip(slot.name, 50) + ' ' + (key === 'D' ? 'Draft' : 'V' + key) + ' gem'); if (x === 'h') hiddenN++; return nmx; });
          return names.length ? ' [' + names.join(', ') + ']' : '';
        }
      });
      if (mine.length) {
        sum.uMine += mine.length; lines.push('#### DoT cards (added on the board)');
        mine.forEach(function (m) {
          var f = m.flags || {}, fl = Object.keys(f).filter(function (x) { return f[x]; }).map(function (x) { sum.uActions++; if (x === 'h') hiddenN++; if (x === 'a' || x === 'g') liked.push(bl(b.id) + ' \u00b7 ' + d.day + ' \u00b7 DoT card ' + qt(m.text, 40) + ' ' + (FLAGNAME[x] || x)); return FLAGNAME[x] || x; });
          var slotTag = m.sk ? (/^u-/.test(m.sk) ? ' (in a DoT slot)' : ' (slot ' + m.sk + ')') : '';
          var bossN = m.sk && slots[m.sk] ? slots[m.sk].rating : 0;
          var st = m.self && (m.self.s || m.self.why) ? ' \u00b7 DoT self-rating ' + selfTxt(m.self) + (bossN ? ' \u00b7 boss slot rating ' + bossN + '/5' : '') : '';
          if (m.self && m.self.s) { selfAll.push(m.self.s); if (bossN) selfPairs.push({ self: m.self.s, boss: bossN, what: bl(b.id) + ' \u00b7 ' + d.day + ' \u00b7 DoT card ' + qt(m.text, 40) }); }
          lines.push('- ' + qt(m.text, 220) + slotTag + (fl.length ? ' [' + fl.join(', ') + ']' : '') + st);
        });
      }
      sec.push(lines.join('\n'));
    });
    if (sec.length) body.push('## ' + bl(b.id) + '\n\n' + sec.join('\n\n'));
  });
  var avg = {};
  ratings.forEach(function (r) { var k = r.b + '|' + r.type; (avg[k] = avg[k] || { b: r.b, type: r.type, sum: 0, n: 0 }); avg[k].sum += r.n; avg[k].n++; });
  var avgByBoard = {};
  Object.keys(avg).forEach(function (k) { var a = avg[k]; (avgByBoard[a.b] = avgByBoard[a.b] || []).push(clip(a.type, 50) + ' ' + (a.sum / a.n).toFixed(1) + '/5 (' + a.n + ')'); });
  liked = likedS.concat(liked);
  var sumLines = [];
  sumLines.push('- Boards with cloud feedback read: ' + ((model.boards || []).filter(function (b) { return b.id !== 'siam'; }).map(function (b) { return bl(b.id); }).join(', ') || 'none') + '. Masum Parvej (Siam) keeps feedback only in the browser, so it cannot be read here.');
  sumLines.push('- Native (CMO) cards: ' + sum.natRatings + ' slot ratings, ' + sum.natNotes + ' notes, ' + sum.natHidden + ' hidden, ' + sum.natCopied + ' copied, ' + sum.natPosted + ' posted, ' + sum.natGem + ' gem, ' + sum.natApproved + ' approved, ' + sum.natQuote + ' quote-marked, ' + sum.natDone + ' slots marked done.');
  sumLines.push('- User-created slots: ' + sum.uSlots + ' (' + sum.uUser + ' made by user, ' + sum.uGpt + ' added by gpt, ' + sum.uUnk + ' origin not recorded \u2014 created before origin tracking), ' + sum.uRated + ' rated, ' + sum.uNotes + ' with notes, ' + sum.uVars + ' variants, ' + sum.uActions + ' card actions (approve/posted/hide/copy/post/for later), ' + sum.uMine + ' DoT cards.');
  (function () {
    var avgf = function (a) { return a.length ? (a.reduce(function (x, y) { return x + y; }, 0) / a.length).toFixed(2) : '\u2013'; };
    var ps = selfPairs.map(function (p) { return p.self; }), pb = selfPairs.map(function (p) { return p.boss; });
    var gap = selfPairs.length ? (ps.reduce(function (x, y) { return x + y; }, 0) - pb.reduce(function (x, y) { return x + y; }, 0)) / selfPairs.length : 0;
    var line = '- DoT self-rating vs boss rating: DoT rated ' + selfAll.length + ' item(s), average ' + avgf(selfAll) + '/5. ';
    if (selfPairs.length) {
      line += 'On the ' + selfPairs.length + ' item(s) the boss also rated: DoT ' + avgf(ps) + '/5 vs boss ' + avgf(pb) + '/5 (' + (Math.abs(gap) < 0.05 ? 'DoT is calibrated' : (gap > 0 ? 'DoT rates itself ' + gap.toFixed(2) + ' higher than the boss' : 'DoT rates itself ' + (-gap).toFixed(2) + ' lower than the boss')) + ').';
      var big = selfPairs.filter(function (p) { return Math.abs(p.self - p.boss) >= 2; }).slice(0, 8);
      if (big.length) line += ' Biggest gaps: ' + big.map(function (p) { return p.what + ' (DoT ' + p.self + ' vs boss ' + p.boss + ')'; }).join(' | ') + '.';
    } else line += 'No item has both a DoT self-rating and a boss rating yet.';
    sumLines.push(line);
  })();
  var abKeys = Object.keys(avgByBoard);
  sumLines.push('- Average rating per slot type: ' + (abKeys.length ? abKeys.map(function (k) { return '**' + bl(k) + '**: ' + avgByBoard[k].join('; '); }).join(' \u00b7 ') : 'no ratings yet') + '.');
  sumLines.push('- The boss liked (4\u20135 stars, gem, approved, posted): ' + (liked.length ? liked.slice(0, 12).join(' | ') : 'nothing yet') + (liked.length > 12 ? ' \u2026(+' + (liked.length - 12) + ' more)' : '') + '.');
  sumLines.push('- The boss disliked (1\u20132 stars): ' + (disliked.length ? disliked.slice(0, 10).join(' | ') : 'no low ratings yet') + (disliked.length > 10 ? ' \u2026(+' + (disliked.length - 10) + ' more)' : '') + '. Hidden cards (dismissed): ' + hiddenN + ' (listed per card below).');
  out.push('# Board feedback (live)');
  out.push('');
  out.push('Generated ' + when(now) + ' (Dhaka). Native boards: last ' + (model.natDays || 7) + ' days. User slots, moves and interaction log: last ' + (model.userDays || 14) + ' days. Star scale: 1 = ' + STAR[1] + ', 2 = ' + STAR[2] + ', 3 = ' + STAR[3] + ', 4 = ' + STAR[4] + ', 5 = ' + STAR[5] + '.');
  out.push('');
  out.push('> **Note for DoT (the gpt bot):** right after a slot or DoT card is saved, give it an honest DoT self-rating (1\u20135) with a one-line why \u2014 in the hub\u2019s purple \u201cDoT self-rating\u201d box, or as `self_rating` + `self_why` in the Import slots JSON. Never set or change the boss\u2019s stars; they are his alone.');
  out.push('');
  if (model.note) { out.push('> ' + model.note); out.push(''); }
  out.push('## Summary');
  out.push('');
  out.push(sumLines.join('\n'));
  out.push('');
  if (body.length) out.push(body.join('\n\n')); else out.push('_No feedback recorded in this period yet._');
  var later = model.later || [];
  if (later.length) {
    out.push(''); out.push('## Saved for later (current)'); out.push('');
    later.slice(0, 40).forEach(function (l) { out.push('- ' + bl(l.b) + ' \u00b7 ' + (l.day || '') + ' ' + (l.label || '') + (l.post ? ' \u00b7 ' + clip(l.post, 70) : '') + (l.type ? ' (' + clip(l.type, 40) + ')' : '')); });
    if (later.length > 40) out.push('- \u2026(+' + (later.length - 40) + ' more)');
  }
  var moves = model.moves || [];
  if (moves.length) {
    out.push(''); out.push('## Moves between boards'); out.push('');
    moves.slice(0, 30).forEach(function (m) { out.push('- ' + (m.date || '') + ' \u00b7 ' + bl(m.from) + ' \u2192 ' + bl(m.to) + (m.post ? ' \u00b7 ' + clip(m.post, 60) : '') + (m.label ? ' ' + m.label : '') + ' \u2014 ' + qt(m.text, 90) + (m.undoneAt ? ' (undone)' : '')); });
  }
  var log = (model.log || []).slice().sort(function (a, c) { return (c.t || 0) - (a.t || 0); });
  if (log.length) {
    var N = { rated: 1 };
    out.push(''); out.push('## Interaction log (last ' + (model.userDays || 14) + ' days, newest first)'); out.push('');
    out.push('_Every review click is recorded with a time. Native-card changes are detected when the box runs pull-feedback.sh, so their times are approximate._'); out.push('');
    log.slice(0, 200).forEach(function (e) {
      var what;
      if (e.k === 'rated') what = e.v ? 'rated ' + star(+e.v) : 'cleared the rating';
      else if (e.k === 'note') what = 'wrote a review note ' + qt(e.v, 120);
      else if (e.k === 'header_note') what = 'edited the slot note ' + qt(e.v, 120);
      else if (e.k === 'edited') what = 'edited ' + (e.r === 'head' ? 'the slot header' : (e.r === 'D' ? 'the Draft' : 'V' + e.r));
      else if (e.k === 'slot_created') what = 'created the slot (' + byLabel(e.v) + ')';
      else if (e.k === 'slot_saved') what = 'saved the slot header';
      else if (e.k === 'slot_deleted') what = 'deleted the slot';
      else if (e.k === 'variant_added') what = 'added a variant (now ' + e.v + ')';
      else if (e.k === 'variant_removed') what = 'removed a variant (now ' + e.v + ')';
      else if (e.k === 'moved') what = 'moved card ' + (e.r || '') + ' to ' + bl(e.v);
      else if (e.k === 'move_undone') what = 'undid a move to ' + bl(e.v);
      else if (e.k === 'mine_added') what = 'added a DoT card';
      else if (e.k === 'mine_edited') what = 'edited a DoT card ' + qt(e.v, 100);
      else if (e.k === 'mine_deleted') what = 'deleted a DoT card';
      else if (e.k === 'mine_restored') what = 'restored a DoT card';
      else if (e.k === 'self_rated') what = e.v ? 'DoT self-rating set to ' + e.v + '/5' : 'DoT self-rating cleared';
      else if (e.k === 'self_note') what = 'DoT self-rating reason ' + qt(e.v, 120);
      else if (e.k === 'undo' || e.k === 'redo') what = (e.k === 'undo' ? 'undid' : 'redid') + ' a DoT change' + (e.v ? ' (' + e.v + ')' : '');
      else if (e.k === 'native') what = e.x || 'changed a native card';
      else what = String(e.k).replace(/_/g, ' ') + (e.r ? ' (' + (e.r === 'D' ? 'Draft' : (e.r === 'DoT' ? 'DoT card' : 'V' + e.r)) + ')' : '');
      out.push('- ' + when(e.t) + ' \u00b7 ' + bl(e.b) + (e.d ? ' ' + e.d : '') + (e.n ? ' \u00b7 ' + qt(e.n, 50) : '') + ' \u00b7 ' + what);
    });
  }
  var md = out.join('\n') + '\n';
  var CAP = 300000;
  if (md.length > CAP) md = md.slice(0, CAP - 40) + '\n\n_(truncated at 300 KB)_\n';
  return md;
}
/*FB-MD-END*/

    var TAB_DWELL = 600;
    var EDGE_DWELL = 600;
    var EDGE_ZONE = 60;
    var lastUndoId = null;
    var drag = null;
    var tabTimer = null;
    var edgeTimer = null;
    var toastTimer = null;
    var movesMo = {};

    var MOVE_CSS = (
      '.hub-move{position:relative;flex:0 0 auto;display:inline-flex;align-items:center;max-width:100%;min-width:0}' +
      '.hg-card-footer:has(> .hub-move),.hg-card-controls:has(> .hub-move),.hg-forlater-actions:has(> .hub-move){flex-wrap:wrap;row-gap:6px}' +
      '.hub-move-btn{appearance:none;border:1px solid currentColor;background:transparent;color:inherit;' +
        'opacity:.82;font:600 11px/1.2 inherit;padding:4px 8px;border-radius:8px;cursor:pointer;white-space:nowrap;' +
        'max-width:100%;overflow:hidden;text-overflow:ellipsis}' +
      '.hub-move-btn:hover,.hub-move-btn[aria-expanded="true"]{opacity:1}' +
      '.hub-move-menu{position:fixed;z-index:80;min-width:168px;' +
        'padding:4px;border-radius:10px;background:#1a1d24f5;color:#f0f2f6;border:1px solid rgba(255,255,255,.12);' +
        'box-shadow:0 12px 28px #00000059}' +
      '.hub-move-menu button{display:block;width:100%;text-align:left;appearance:none;border:0;background:transparent;' +
        'color:inherit;font:600 12px/1.3 inherit;padding:7px 10px;border-radius:7px;cursor:pointer}' +
      '.hub-move-menu button:hover{background:rgba(255,255,255,.08)}' +
      '.hg-card[data-hub-moved]{position:relative;min-height:0 !important;opacity:.72}' +
      '.hg-card[data-hub-moved]:not(.hub-moved-keep) .hg-card-text,' +
      '.hg-card[data-hub-moved]:not(.hub-moved-keep) .hg-card-footer,' +
      '.hg-card[data-hub-moved]:not(.hub-moved-keep) .hg-nw-preview{display:none !important}' +
      '.hub-moved-chip{display:inline-flex;align-items:center;gap:6px;margin:4px 0 0;font:600 11px/1.3 inherit}' +
      '.hub-moved-chip .hub-moved-x{appearance:none;border:0;background:transparent;color:inherit;cursor:pointer;' +
        'font:700 14px/1 inherit;width:18px;height:18px;padding:0;border-radius:6px;opacity:.7}' +
      '.hub-moved-chip .hub-moved-x:hover{opacity:1}' +
      '.hub-moved-hint{display:block;grid-column:1/-1;margin:0;padding:0;border:0;background:none;' +
        'font-size:10px;font-weight:500;line-height:1.25;letter-spacing:.01em;opacity:.62;color:inherit;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.hg-forlater-item.hub-moved-item{flex:0 0 auto}' +
      '.hg-forlater.is-hub-drop,.plan-inbox.is-hub-drop,[data-plan-day].is-hub-drop,.plan-over{' +
        'box-shadow:0 0 0 2px var(--focus,#22D3EE),0 0 0 6px color-mix(in srgb, var(--focus,#22D3EE) 30%, transparent) !important}'
    );

    function tabLabel(id) {
      for (var i = 0; i < TABS.length; i++) if (TABS[i].id === id) return TABS[i].label;
      return id;
    }
    function hashText(s) {
      s = String(s || '');
      var h = 2166136261;
      for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
      return (h >>> 0).toString(16);
    }
    function readMoves() {
      try {
        var v = JSON.parse(localStorage.getItem(MOVES_KEY) || 'null');
        if (!v || !Array.isArray(v.moves)) return [];
        return v.moves;
      } catch (e) { return []; }
    }
    function writeMoves(moves, quiet) {
      try { localStorage.setItem(MOVES_KEY, JSON.stringify({ version: 1, moves: moves })); } catch (e) {}
      if (!quiet && typeof syncMarkDirty === 'function') syncMarkDirty();
    }
    function activeMoves() {
      return readMoves().filter(function (m) { return m && !m.undoneAt; });
    }
    function boardDateOf(doc) {
      if (!doc) return dhakaToday();
      var sub = doc.querySelector('.hg-subtitle');
      var m = sub && /(\d{4}-\d{2}-\d{2})/.exec(sub.textContent || '');
      return m ? m[1] : dhakaToday();
    }
    function cardText(card) {
      if (!card) return '';
      var el = card.querySelector('.hub-mine-textarea, .hg-card-text, .hg-nw-preview, .hg-forlater-text, .saved-preview');
      if (!el) el = card;
      if (el && typeof el.value === 'string') return String(el.value).trim();
      return String((el.getAttribute && el.getAttribute('title')) || el.textContent || '').trim();
    }
    function captureCard(boardId, card) {
      var doc = card.ownerDocument;
      var cardId = card.getAttribute('data-card-id') || card.getAttribute('data-hub-mine-id') || card.getAttribute('data-forlater-uid') || '';
      var text = cardText(card);
      var slot = card.closest('.hg-slot');
      var heading = slot && slot.querySelector('.hg-slot-heading');
      var post = heading ? String(typeof heading.value === 'string' ? heading.value : (heading.textContent || '')).replace(/^Slot\s*\d+\s*·\s*/i, '').trim() : '';
      if (!post) {
        var topic = card.querySelector('.hg-forlater-topic, .hg-forlater-tag, .saved-label');
        if (topic) post = String(topic.textContent || '').trim();
      }
      var labelEl = card.querySelector('.hg-card-label, .hg-forlater-tag, .saved-label');
      var typeEl = (slot && slot.querySelector('.hg-slot-type, .hg-type')) || card.querySelector('.hg-forlater-meta span:nth-child(2)');
      var link = card.querySelector('a.hg-post-link, a[href*="x.com/"], a[href*="twitter.com/"], a[href*="linkedin.com/"]');
      var quoteBtn = card.querySelector('.hg-quote-toggle');
      var quoteOn = !!(quoteBtn && quoteBtn.getAttribute('aria-checked') === 'true');
      var quoteHref = '';
      if (link && /x\.com|twitter\.com/i.test(link.getAttribute('href') || '')) quoteHref = link.getAttribute('href') || '';
      return {
        from: boardId,
        cardId: cardId,
        date: boardDateOf(doc),
        text: text,
        textHash: hashText(text),
        label: labelEl ? String(labelEl.textContent || '').trim() : '',
        post: post,
        type: typeEl ? String(typeEl.textContent || '').trim() : '',
        slot: (slot && (slot.getAttribute('data-slot') || slot.getAttribute('data-slot-id'))) ||
          (card.classList.contains('hub-mine-card') ? '' : (cardId.split('-')[0] || '')),
        sourceUrl: link ? (link.getAttribute('href') || '') : '',
        quote: quoteOn,
        quoteUrl: quoteOn ? quoteHref : ''
      };
    }

    function injectMoveStyles(doc) {
      if (!doc) return;
      var el = doc.getElementById('drafts-hub-moves');
      if (!el) {
        el = doc.createElement('style');
        el.id = 'drafts-hub-moves';
        (doc.head || doc.documentElement).appendChild(el);
      }
      if (el.textContent !== MOVE_CSS) el.textContent = MOVE_CSS;
    }

    function laterHost(doc) {
      if (!doc) return null;
      var inbox = doc.querySelector('.plan-inbox');
      if (inbox) return inbox;
      var list = doc.querySelector('.hg-forlater-list');
      if (list) return list;
      var box = doc.querySelector('.hg-forlater');
      return box || null;
    }

    function openForLater(id) {
      var iframe = frames[id];
      var doc = iframeDoc(iframe);
      var win = iframeWin(iframe);
      if (!doc) return;
      try {
        if (win && win.__hgForLater && typeof win.__hgForLater.open === 'function') win.__hgForLater.open(true);
      } catch (e) {}
      var box = doc.querySelector('.hg-forlater');
      if (box && box.getAttribute('data-open') !== 'true') {
        var tog = box.querySelector('.hg-forlater-toggle');
        if (tog) {
          try { tog.click(); } catch (e2) {}
        }
        box.setAttribute('data-open', 'true');
      }
    }

    function clearLaterHighlights(doc) {
      if (!doc) return;
      var nodes = doc.querySelectorAll('.is-hub-drop');
      for (var i = 0; i < nodes.length; i++) nodes[i].classList.remove('is-hub-drop');
    }

    var moveMenuState = null;
    function closeMoveMenu() {
      var menu = document.getElementById('hub-move-menu');
      if (menu) {
        menu.hidden = true;
        while (menu.firstChild) menu.removeChild(menu.firstChild);
      }
      TABS.forEach(function (tab) {
        var doc = iframeDoc(frames[tab.id]);
        if (!doc) return;
        var btns = doc.querySelectorAll('.hub-move-btn[aria-expanded="true"]');
        for (var i = 0; i < btns.length; i++) btns[i].setAttribute('aria-expanded', 'false');
      });
      moveMenuState = null;
    }
    function openMoveMenu(boardId, card, btn) {
      var already = btn && btn.getAttribute('aria-expanded') === 'true';
      closeMoveMenu();
      if (already || !btn || !card) return;
      var payload = captureCard(boardId, card);
      if (!payload || !payload.text) return;
      var menu = document.getElementById('hub-move-menu');
      if (!menu) return;
      TABS.forEach(function (tab) {
        var item = document.createElement('button');
        item.type = 'button';
        item.setAttribute('role', 'menuitem');
        item.textContent = tab.label;
        if (tab.id === boardId) {
          item.disabled = true;
          item.setAttribute('aria-disabled', 'true');
        } else {
          item.addEventListener('click', function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
            closeMoveMenu();
            performMove(payload, tab.id, { openTarget: true, toast: true });
          });
        }
        menu.appendChild(item);
      });
      menu.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      var iframe = frames[boardId];
      var ir = iframe ? iframe.getBoundingClientRect() : { left: 0, top: 0 };
      var br = btn.getBoundingClientRect();
      var mw = Math.max(180, menu.offsetWidth || 180);
      var mh = menu.offsetHeight || 168;
      var left = ir.left + br.left;
      var top = ir.top + br.bottom + 6;
      if (left + mw > window.innerWidth - 8) left = Math.max(8, window.innerWidth - mw - 8);
      if (left < 8) left = 8;
      if (top + mh > window.innerHeight - 8) top = Math.max(8, ir.top + br.top - mh - 6);
      menu.style.left = left + 'px';
      menu.style.top = top + 'px';
      moveMenuState = { boardId: boardId };
      var first = menu.querySelector('button:not([disabled])');
      if (first && first.focus) first.focus();
    }

    function decorateMenus(id) {
      var doc = iframeDoc(frames[id]);
      if (!doc) return;
      var cards = doc.querySelectorAll('.hg-card[data-card-id], .hg-card.hub-mine-card, .hg-forlater-item[data-forlater-uid]');
      for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        if (card.hasAttribute('data-hub-moved')) continue;
        if (card.classList.contains('hub-moved-item')) continue;
        if (card.querySelector(':scope > .hub-move, :scope .hub-move')) continue;
        var wrap = doc.createElement('div');
        wrap.className = 'hub-move';
        var btn = doc.createElement('button');
        btn.type = 'button';
        btn.className = 'hub-move-btn';
        btn.setAttribute('aria-haspopup', 'menu');
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-controls', 'hub-move-menu');
        btn.textContent = 'Move to ▸';
        wrap.appendChild(btn);
        var footer = card.querySelector('.hg-card-footer, .hg-forlater-actions, .saved-details');
        var controls = card.querySelector('.hg-card-controls');
        if (footer) footer.appendChild(wrap);
        else if (controls) controls.appendChild(wrap);
        else card.appendChild(wrap);
      }
    }

    function markSourceCard(doc, move) {
      if (!doc || !move) return;
      var cards = doc.querySelectorAll('.hg-card[data-card-id], .hg-card.hub-mine-card');
      for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        if (card.classList.contains('hub-moved-item')) continue;
        var cid = card.getAttribute('data-card-id') || card.getAttribute('data-hub-mine-id') || card.getAttribute('data-forlater-uid') || '';
        var sameId = move.cardId && cid === move.cardId;
        var sameHash = move.textHash && hashText(cardText(card)) === move.textHash;
        var dateOk = !move.date || boardDateOf(doc) === move.date || sameHash;
        if (!(sameId || sameHash) || !dateOk) continue;
        if (sameId && move.date && boardDateOf(doc) !== move.date && !sameHash) continue;
        card.setAttribute('data-hub-moved', move.id);
        var chip = card.querySelector('.hub-moved-chip');
        if (!chip) {
          chip = doc.createElement('div');
          chip.className = 'hg-later-chip hub-moved-chip';
          var head = card.querySelector('.hg-card-head, .saved-card-toggle');
          if (head && head.parentNode) head.parentNode.insertBefore(chip, head.nextSibling);
          else card.insertBefore(chip, card.firstChild);
        }
        if (chip.getAttribute('data-for') !== move.id) {
          chip.setAttribute('data-for', move.id);
          chip.innerHTML = '';
          var tag = doc.createElement('span');
          tag.textContent = 'Moved to ' + tabLabel(move.to);
          chip.appendChild(tag);
          var back = doc.createElement('button');
          back.type = 'button';
          back.className = 'hub-moved-x';
          back.setAttribute('aria-label', 'Move back to this board');
          back.title = 'Move back';
          back.textContent = '\u00d7';
          back.addEventListener('click', function (ev) {
            ev.preventDefault(); ev.stopPropagation();
            undoMove(move.id, { toast: true });
          });
          chip.appendChild(back);
        }
        var menu = card.querySelector('.hub-move');
        if (menu && menu.style.display !== 'none') menu.style.display = 'none';
      }
    }

    function unmarkSourceCard(doc, moveId) {
      if (!doc) return;
      var cards = doc.querySelectorAll('[data-hub-moved="' + moveId + '"]');
      for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        card.removeAttribute('data-hub-moved');
        var chip = card.querySelector('.hub-moved-chip');
        if (chip) chip.remove();
        var menu = card.querySelector('.hub-move');
        if (menu) menu.style.display = '';
      }
    }

    function laterItemName(move) {
      var label = (move && move.label) || 'Draft';
      var slot = move && String(move.slot || '').trim();
      if (slot) return 'Slot ' + slot + ' · ' + label;
      return label;
    }

    function laterHostFor(doc, move) {
      if (!doc) return null;
      if (move && move.planDay && /^\d{4}-\d{2}-\d{2}$/.test(move.planDay)) {
        var day = doc.querySelector('[data-plan-day="' + move.planDay + '"]');
        if (day) return day;
      }
      return laterHost(doc);
    }

    function placeMovedNode(host, node) {
      if (!host || !node) return;
      var empty = host.querySelector('.hg-forlater-empty');
      if (empty) empty.style.display = 'none';
      if (node.parentNode === host) return;
      var cap = host.querySelector(':scope > .plan-caption');
      if (cap && cap.parentNode === host) {
        var ref = cap.nextSibling;
        while (ref && ref.nodeType === 1 && (ref.classList.contains('plan-caption') || ref.classList.contains('plan-hint') || ref.classList.contains('hg-forlater-empty'))) {
          ref = ref.nextSibling;
        }
        host.insertBefore(node, ref);
      } else {
        host.appendChild(node);
      }
    }

    function setLaterExpanded(art, on) {
      art.setAttribute('data-expanded', on ? 'true' : 'false');
      var details = art.querySelector('.saved-details');
      if (details) details.hidden = !on;
      var disc = art.querySelector('.saved-disclosure');
      if (disc) disc.textContent = on ? 'Collapse \u25b4' : '\u25be';
    }

    function postHref(move, boardId) {
      if (boardId === 'linkedin') return move.sourceUrl || '';
      var text = move.text || '';
      if (move.quote && move.quoteUrl) text = text.replace(/\s+$/, '') + '\n\n' + move.quoteUrl;
      return 'https://x.com/intent/tweet?text=' + encodeURIComponent(text);
    }

    function bindMovedItem(art, move, boardId) {
      var name = laterItemName(move);
      art.classList.add('hg-forlater-item', 'hub-moved-item');
      art.setAttribute('data-hub-move-id', move.id);
      art.setAttribute('data-forlater-uid', 'hub:' + move.id);
      art.setAttribute('data-sg', '1');
      if (!art.getAttribute('data-expanded')) art.setAttribute('data-expanded', 'false');
      art.removeAttribute('data-approved');
      art.removeAttribute('data-hub-moved');

      var label = art.querySelector('.saved-label');
      if (label) label.textContent = name;
      var preview = art.querySelector('.saved-preview');
      if (preview) preview.textContent = move.text || '';
      var textEl = art.querySelector('.hg-forlater-text');
      if (textEl) textEl.textContent = move.text || '';
      var topic = art.querySelector('.hg-forlater-topic');
      if (topic) {
        if (move.post) topic.textContent = move.post;
        else topic.remove();
      } else if (move.post) {
        var details0 = art.querySelector('.saved-details');
        if (details0) {
          topic = art.ownerDocument.createElement('div');
          topic.className = 'hg-forlater-topic';
          topic.textContent = move.post;
          var meta0 = details0.querySelector('.hg-forlater-meta');
          if (meta0 && meta0.nextSibling) details0.insertBefore(topic, meta0.nextSibling);
          else details0.insertBefore(topic, details0.firstChild);
        }
      }
      var hint = art.querySelector('.hub-moved-hint');
      if (!hint) {
        hint = art.ownerDocument.createElement('span');
        hint.className = 'hub-moved-hint';
        var toggle = art.querySelector('.saved-card-toggle');
        var prev = art.querySelector('.saved-preview');
        if (toggle) {
          if (prev && prev.parentNode === toggle) toggle.appendChild(hint);
          else toggle.appendChild(hint);
        } else {
          art.appendChild(hint);
        }
      }
      hint.textContent = 'moved from ' + tabLabel(move.from);

      var grip = art.querySelector('.saved-grip');
      if (grip) {
        grip.title = 'Drag to pick a posting date';
        grip.setAttribute('aria-label', 'Drag ' + name + ' to pick a posting date');
      }
      var rm = art.querySelector('.hg-forlater-remove');
      if (rm) {
        rm.title = 'Move back to ' + tabLabel(move.from);
        rm.setAttribute('aria-label', 'Move back to ' + tabLabel(move.from));
        rm.onclick = function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          undoMove(move.id, { toast: true });
        };
      }
      var toggleBtn = art.querySelector('.saved-card-toggle');
      if (toggleBtn) {
        toggleBtn.onclick = function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          setLaterExpanded(art, art.getAttribute('data-expanded') !== 'true');
        };
      }
      art.addEventListener('click', function (e) {
        var t = e.target;
        if (t && t.closest && t.closest('button,a,textarea,input,select,label,.hub-moved-hint')) return;
        setLaterExpanded(art, art.getAttribute('data-expanded') !== 'true');
      });

      var post = art.querySelector('a.hg-post-link, .hg-forlater-actions a[href]');
      var href = postHref(move, boardId);
      if (post) {
        if (href) {
          post.href = href;
          post.target = '_blank';
          post.rel = 'noopener noreferrer';
          if (boardId !== 'linkedin') post.textContent = move.quote && move.quoteUrl ? 'Quote on X' : 'Post on X';
        } else {
          post.style.display = 'none';
        }
      }
      var dateInp = art.querySelector('input[type="date"]');
      if (dateInp) {
        dateInp.value = move.planDay || '';
        dateInp.onchange = function () {
          setMovePlanDay(move.id, dateInp.value || '');
        };
      }
      var copyBtn = art.querySelector('.hg-copy-button, [data-label="Copy"]');
      if (copyBtn) {
        copyBtn.onclick = function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          var val = move.text || '';
          try { navigator.clipboard.writeText(val); } catch (err) {}
        };
      }
      var hide = art.querySelectorAll('.hg-edit-button, .hg-approve-button, .hg-gem-button, [data-label="Edit"], [data-label="Approve"]');
      for (var i = 0; i < hide.length; i++) {
        if (hide[i].classList && hide[i].classList.contains('hg-copy-button')) continue;
        hide[i].style.display = 'none';
      }
      setLaterExpanded(art, art.getAttribute('data-expanded') === 'true');
    }

    function buildNativeLaterItem(doc, move, boardId) {
      var name = laterItemName(move);
      var art = doc.createElement('article');
      art.className = 'hg-forlater-item hub-moved-item';
      var grip = doc.createElement('button');
      grip.type = 'button';
      grip.className = 'saved-grip';
      art.appendChild(grip);
      var rm = doc.createElement('button');
      rm.type = 'button';
      rm.className = 'hg-forlater-remove';
      rm.textContent = '\u00d7';
      art.appendChild(rm);
      var toggle = doc.createElement('button');
      toggle.type = 'button';
      toggle.className = 'saved-card-toggle';
      var lab = doc.createElement('span');
      lab.className = 'saved-label';
      lab.textContent = name;
      var disc = doc.createElement('span');
      disc.className = 'saved-disclosure';
      disc.setAttribute('aria-hidden', 'true');
      disc.textContent = '\u25be';
      var preview = doc.createElement('span');
      preview.className = 'saved-preview';
      preview.textContent = move.text || '';
      toggle.appendChild(lab);
      toggle.appendChild(disc);
      toggle.appendChild(preview);
      art.appendChild(toggle);
      var details = doc.createElement('div');
      details.className = 'saved-details';
      details.hidden = true;
      if (move.post) {
        var topic = doc.createElement('div');
        topic.className = 'hg-forlater-topic';
        topic.textContent = move.post;
        details.appendChild(topic);
      }
      var body = doc.createElement('div');
      body.className = 'hg-forlater-text';
      body.textContent = move.text || '';
      details.appendChild(body);
      var plan = doc.createElement('div');
      plan.className = 'saved-plan';
      var dates = doc.createElement('div');
      dates.className = 'hg-forlater-dates';
      dates.textContent = move.date ? ('From ' + move.date + ' board') : '';
      plan.appendChild(dates);
      var labDate = doc.createElement('label');
      labDate.className = 'plan-date';
      var labSpan = doc.createElement('span');
      labSpan.textContent = 'Posting date';
      var inp = doc.createElement('input');
      inp.type = 'date';
      inp.value = move.planDay || '';
      labDate.appendChild(labSpan);
      labDate.appendChild(inp);
      plan.appendChild(labDate);
      details.appendChild(plan);
      var acts = doc.createElement('div');
      acts.className = 'hg-forlater-actions';
      var href = postHref(move, boardId);
      if (href) {
        var a = doc.createElement('a');
        a.className = 'hg-post-link';
        a.href = href;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = boardId === 'linkedin' ? 'Open link' : (move.quote && move.quoteUrl ? 'Quote on X' : 'Post on X');
        acts.appendChild(a);
      }
      var copy = doc.createElement('button');
      copy.type = 'button';
      copy.className = 'hg-button hg-copy-button';
      copy.setAttribute('data-label', 'Copy');
      copy.textContent = 'Copy';
      acts.appendChild(copy);
      details.appendChild(acts);
      art.appendChild(details);
      bindMovedItem(art, move, boardId);
      return art;
    }

    function renderMovedItem(doc, move, boardId) {
      var tmpl = doc.querySelector('.plan-inbox .hg-forlater-item[data-sg]:not([data-hub-move-id]), .plan-day .hg-forlater-item[data-sg]:not([data-hub-move-id]), .hg-forlater-list .hg-forlater-item[data-sg]:not([data-hub-move-id])');
      if (tmpl) {
        var art = tmpl.cloneNode(true);
        art.setAttribute('data-expanded', 'false');
        bindMovedItem(art, move, boardId);
        return art;
      }
      return buildNativeLaterItem(doc, move, boardId);
    }

    function setMovePlanDay(moveId, day) {
      var moves = readMoves();
      var found = null;
      for (var i = 0; i < moves.length; i++) {
        if (moves[i].id === moveId) {
          moves[i].planDay = day || '';
          moves[i].plannedAt = Date.now();
          found = moves[i];
          break;
        }
      }
      if (!found) return;
      writeMoves(moves);
      applyMoves(found.to);
    }

    function startCalDrag(boardId, art, e) {
      var moveId = art.getAttribute('data-hub-move-id');
      if (!moveId) return;
      var doc = art.ownerDocument;
      var iframe = frames[boardId];
      var startX = e.clientX, startY = e.clientY;
      var live = false;
      var ghost = null;
      function pagePoint(ev) {
        var ir = iframe.getBoundingClientRect();
        var view = ev.view;
        if (view && view !== window && view.frameElement) {
          return { x: ev.clientX + ir.left, y: ev.clientY + ir.top, ix: ev.clientX, iy: ev.clientY };
        }
        return { x: ev.clientX, y: ev.clientY, ix: ev.clientX - ir.left, iy: ev.clientY - ir.top };
      }
      function hoverDay(ix, iy) {
        var el = null;
        try { el = doc.elementFromPoint(ix, iy); } catch (err) {}
        var day = el && el.closest && el.closest('[data-plan-day], .plan-inbox');
        var prev = doc.querySelectorAll('.plan-over, .is-hub-drop');
        for (var i = 0; i < prev.length; i++) prev[i].classList.remove('plan-over', 'is-hub-drop');
        if (day) day.classList.add('plan-over', 'is-hub-drop');
        return day;
      }
      function promote() {
        if (live) return;
        live = true;
        ghost = art.cloneNode(true);
        ghost.classList.add('saved-floating');
        ghost.style.width = '144px';
        ghost.style.height = '144px';
        ghost.style.position = 'fixed';
        ghost.style.pointerEvents = 'none';
        ghost.style.zIndex = '99999';
        (doc.body || doc.documentElement).appendChild(ghost);
        art.classList.add('saved-placeholder');
      }
      function moveGhost(ev) {
        var p = pagePoint(ev);
        if (!live && (Math.abs(p.ix - startX) > 6 || Math.abs(p.iy - startY) > 6)) promote();
        if (!live) return;
        if (ghost) {
          ghost.style.left = Math.max(0, p.ix - 72) + 'px';
          ghost.style.top = Math.max(0, p.iy - 24) + 'px';
        }
        hoverDay(p.ix, p.iy);
      }
      function end(ev) {
        doc.removeEventListener('pointermove', moveGhost, true);
        doc.removeEventListener('pointerup', end, true);
        doc.removeEventListener('pointercancel', end, true);
        window.removeEventListener('pointermove', moveGhost, true);
        window.removeEventListener('pointerup', end, true);
        var p = ev ? pagePoint(ev) : { ix: startX, iy: startY };
        var day = live ? hoverDay(p.ix, p.iy) : null;
        if (ghost && ghost.parentNode) ghost.parentNode.removeChild(ghost);
        art.classList.remove('saved-placeholder');
        var prev = doc.querySelectorAll('.plan-over, .is-hub-drop');
        for (var i = 0; i < prev.length; i++) prev[i].classList.remove('plan-over', 'is-hub-drop');
        if (!day) return;
        var plan = day.getAttribute('data-plan-day') || (day.classList.contains('plan-inbox') ? '' : '');
        setMovePlanDay(moveId, plan || '');
      }
      doc.addEventListener('pointermove', moveGhost, true);
      doc.addEventListener('pointerup', end, true);
      doc.addEventListener('pointercancel', end, true);
      window.addEventListener('pointermove', moveGhost, true);
      window.addEventListener('pointerup', end, true);
    }

    var HUB_OWNED_SEL = '.hub-pb-own, .hub-pb-menu, .hub-daypick, .hub-dot-card, .hub-uslots, .hub-move, .hub-move-menu, .hub-approved, .hub-self, .hub-add-tile, .hub-moved-item, .hr-panel, .hub-toast, .hub-move-popover, .hub-drag-ghost, .hub-drag-layer';
    function boardMutationMatters(r) {
      if (!r || r.type !== 'childList') return true;
      var t = r.target;
      try { if (t && t.nodeType === 1 && t.closest && t.closest(HUB_OWNED_SEL)) return false; } catch (e) {}
      var nodes = [];
      for (var i = 0; i < r.addedNodes.length; i++) nodes.push(r.addedNodes[i]);
      for (var j = 0; j < r.removedNodes.length; j++) nodes.push(r.removedNodes[j]);
      for (var k = 0; k < nodes.length; k++) if (nodes[k].nodeType === 1) return true;
      return false;                       // text-only changes (clocks, counters, labels) never need a re-apply
    }
    function applyMoves(id) {
      var doc = iframeDoc(frames[id]);
      if (!doc || !doc.body) return;
      withPreservedScroll(doc, function () { applyMovesUnguarded(id); });
    }
    /* ---------- Left navigation sidebar for boards that don't have Hugeicons' own (Dec 27) ----------
       Adds the basket logo button (top-left) and a left "Navigation" sidebar with Dates (the single date picker)
       and Themes (the board's own Background + Brightness controls, moved in). Idempotent; re-applied after re-renders. */
    var NAV_LOGO_SVG = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="flex-shrink:0"><path d="M2 9.5H22" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M20.5 9.5H3.5L4.23353 15.3682C4.59849 18.2879 4.78097 19.7477 5.77343 20.6239C6.76589 21.5 8.23708 21.5 11.1795 21.5H12.8205C15.7629 21.5 17.2341 21.5 18.2266 20.6239C19.219 19.7477 19.4015 18.2879 19.7665 15.3682L20.5 9.5Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M5 9C5 5.41015 8.13401 2.5 12 2.5C15.866 2.5 19 5.41015 19 9" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>';
    var NAV_CLOSE_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
    var NAV_CSS =
      '.hub-navlogo-wrap{position:fixed;top:22px;left:16px;z-index:960;display:flex}' +
      '.hub-navlogo{appearance:none;-webkit-appearance:none;display:inline-flex;align-items:center;justify-content:center;width:38px;height:36px;padding:0;border-radius:980px;cursor:pointer;color:var(--g-label,var(--label,#222));background-color:var(--g-glass,rgba(255,255,255,.5));border:1px solid var(--g-edge-soft,rgba(128,128,128,.35));box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 4px 14px rgba(0,0,0,.08);-webkit-backdrop-filter:blur(18px) saturate(160%);backdrop-filter:blur(18px) saturate(160%);position:relative;z-index:945}' +
      '.hub-navlogo:hover,.hub-navlogo[aria-expanded="true"]{background-color:var(--g-glass-h,rgba(255,255,255,.66))}' +
      '.hub-navlogo:focus-visible{outline:2px solid var(--g-focus,var(--focus,#22d3ee));outline-offset:2px}' +
      '.hub-navlogo:active{transform:scale(.95)}' +
      '#hub-nav-sidebar{position:fixed;top:0;left:0;bottom:0;width:292px;max-width:86vw;z-index:940;box-sizing:border-box;display:flex;flex-direction:column;gap:18px;padding:18px 16px 24px;overflow-y:auto;overflow-x:visible;background:var(--g-strong,rgba(250,250,250,.92));border-right:1px solid var(--g-edge-soft,rgba(128,128,128,.3));box-shadow:12px 0 36px rgba(8,24,14,.14);-webkit-backdrop-filter:blur(26px) saturate(170%);backdrop-filter:blur(26px) saturate(170%);color:var(--g-label,var(--label,#222));transform:translateX(-104%);visibility:hidden;transition:transform .26s cubic-bezier(.2,.8,.2,1),visibility 0s .26s;font-size:13.5px}' +
      '#hub-nav-sidebar.is-open{transform:translateX(0);visibility:visible;transition:transform .26s cubic-bezier(.2,.8,.2,1),visibility 0s}' +
      '#hub-nav-sidebar .hg-nav-head{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:36px;padding-left:48px}' +
      '#hub-nav-sidebar .hg-nav-title{font-size:15px;font-weight:700;letter-spacing:-.01em}' +
      '#hub-nav-sidebar .hg-nav-close{appearance:none;-webkit-appearance:none;display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;padding:0;border-radius:999px;border:1px solid var(--g-edge-soft,rgba(128,128,128,.3));background:var(--g-chip,rgba(128,128,128,.1));color:inherit;cursor:pointer}' +
      '#hub-nav-sidebar .hg-nav-close:hover{background:var(--g-chip-h,rgba(128,128,128,.18))}' +
      '#hub-nav-sidebar .hg-nav-sec{display:flex;flex-direction:column;gap:8px}' +
      '#hub-nav-sidebar .hg-nav-label{font-size:11.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--g-label2,var(--label2,#666));padding:0 4px}' +
      '#hub-nav-sidebar .hub-nav-viewtabs{display:flex;flex-direction:column;gap:4px;padding:5px;border-radius:18px;background:var(--g-glass,rgba(255,255,255,.4));border:1px solid var(--g-edge-soft,rgba(128,128,128,.3))}' +
      '#hub-nav-sidebar .hub-nav-viewtab{display:flex;align-items:center;height:38px;padding:0 14px;border-radius:13px;font-size:13.5px;font-weight:600;color:var(--g-label,var(--label,#222));background:var(--g-strong,rgba(255,255,255,.7));box-shadow:inset 0 0 0 1px var(--g-edge-soft,rgba(128,128,128,.25))}' +
      '#hub-nav-sidebar .hg-nav-themes{display:flex;flex-direction:column;gap:10px;padding:10px;border-radius:18px;background:var(--g-glass,rgba(255,255,255,.4));border:1px solid var(--g-edge-soft,rgba(128,128,128,.3))}' +
      '#hub-nav-sidebar .hg-nav-themes .hg-bgpick,#hub-nav-sidebar .hg-nav-themes .hg-bright-btn{position:static!important;top:auto!important;right:auto!important;left:auto!important}' +
      '#hub-nav-sidebar .hg-nav-themes .hg-bgpick{display:flex;align-items:center;gap:8px}' +
      '#hub-nav-sidebar .hg-nav-themes .hg-bright-btn{align-self:flex-start}' +
      '#hub-nav-sidebar .hg-nav-themes > *{max-width:100%}' +
      '#hub-nav-sidebar .hg-nav-themes .hg-bgpick-pop{left:0!important;right:auto!important}' +
      '.hg-app.hub-nav-host .hg-container{padding-left:50px;box-sizing:border-box}' +
      '.hg-app.hub-nav-host .hg-container{transition:margin-left .26s ease,margin-right .26s ease}' +
      '.hg-app.hub-nav-open .hg-container{margin-left:300px!important;margin-right:auto!important}' +
      '@media (max-width:760px){.hub-navlogo-wrap{top:14px;left:12px}.hg-app.hub-nav-host .hg-container{padding-left:46px}.hg-app.hub-nav-open .hg-container{margin-left:0!important}}' +
      '@media (prefers-reduced-motion:reduce){#hub-nav-sidebar,#hub-nav-sidebar.is-open,.hg-app.hub-nav-host .hg-container{transition:none!important}}';
    function navOpenPref(b) { try { return localStorage.getItem('drafts-hub-nav-' + b) === '1'; } catch (e) { return false; } }
    function navSetOpen(doc, b, on) {
      var side = doc.getElementById('hub-nav-sidebar'); if (!side) return;
      side.classList.toggle('is-open', on); side.setAttribute('aria-hidden', on ? 'false' : 'true');
      var btn = doc.querySelector('.hub-navlogo'); if (btn) btn.setAttribute('aria-expanded', on ? 'true' : 'false');
      var app = doc.querySelector('.hg-app'); if (app) app.classList.toggle('hub-nav-open', on);
      try { localStorage.setItem('drafts-hub-nav-' + b, on ? '1' : '0'); } catch (e) {}
      try { if (!EXT) scheduleLayout(); } catch (e2) {}
    }
    function applyCleanNav(b) {
      var doc = iframeDoc(frames[b]); if (!doc || !doc.body) return;
      if (doc.getElementById('hg-nav-sidebar')) return;          // Hugeicons has its own logo + sidebar
      var app = doc.querySelector('.hg-app'); if (!app || !doc.querySelector('.hg-container')) return;
      var st = doc.getElementById('hub-clean-nav-css');
      if (!st) { st = doc.createElement('style'); st.id = 'hub-clean-nav-css'; st.textContent = NAV_CSS; (doc.head || doc.documentElement).appendChild(st); }
      app.classList.add('hub-nav-host');
      var wrap = doc.querySelector('.hub-navlogo-wrap');
      if (!wrap) {
        wrap = doc.createElement('div'); wrap.className = 'hub-navlogo-wrap hub-pb-own';
        var lb = doc.createElement('button'); lb.type = 'button'; lb.className = 'hub-navlogo';
        lb.setAttribute('aria-controls', 'hub-nav-sidebar'); lb.setAttribute('aria-label', 'Toggle navigation sidebar'); lb.title = 'Toggle navigation sidebar';
        lb.innerHTML = NAV_LOGO_SVG;
        lb.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); var sd = doc.getElementById('hub-nav-sidebar'); navSetOpen(doc, b, !(sd && sd.classList.contains('is-open'))); });
        wrap.appendChild(lb); app.appendChild(wrap);
      }
      var side = doc.getElementById('hub-nav-sidebar');
      if (!side) {
        side = doc.createElement('aside'); side.id = 'hub-nav-sidebar'; side.className = 'hg-nav-side hub-pb-own';
        side.setAttribute('aria-label', 'Navigation');
        side.innerHTML = '<div class="hg-nav-head"><span class="hg-nav-title">Navigation</span><button type="button" class="hg-nav-close" aria-label="Collapse sidebar" title="Collapse sidebar">' + NAV_CLOSE_SVG + '</button></div>' +
          '<div class="hg-nav-sec hub-nav-tabs-sec"><div class="hg-nav-label">Tabs</div><div class="hg-view-tabs hub-nav-viewtabs"><span class="hg-view-tab hub-nav-viewtab" aria-current="page">Post drafts</span></div></div>' +
          '<div class="hg-nav-sec hub-nav-dates-sec"><div class="hg-nav-label">Dates</div><div class="hg-nav-dates" id="hg-nav-dates"></div></div>' +
          '<div class="hg-nav-sec hub-nav-themes-sec"><div class="hg-nav-label">Themes</div><div class="hg-nav-themes"></div></div>';
        side.querySelector('.hg-nav-close').addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); navSetOpen(doc, b, false); });
        doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && side.classList.contains('is-open')) navSetOpen(doc, b, false); });
        app.appendChild(side);
        navSetOpen(doc, b, navOpenPref(b));
      }
      var host = side.querySelector('#hg-nav-dates');
      var navs = doc.querySelectorAll('.hg-day-tabs');
      for (var i = 0; i < navs.length; i++) if (navs[i].parentNode !== host) host.appendChild(navs[i]);
      var picks = doc.querySelectorAll('.hub-daypick');
      for (var j = 0; j < picks.length; j++) if (picks[j].parentNode !== host) host.appendChild(picks[j]);
      var th = side.querySelector('.hg-nav-themes');
      var bg = doc.querySelector('.hg-bgpick');
      if (bg && bg.parentNode !== th) th.appendChild(bg);
      var br = doc.querySelector('.hg-bright-btn');
      var brHost = br && (br.parentNode === th ? br : (br.closest && br.closest('.hg-bright-wrap')) || br);
      if (brHost && brHost.parentNode !== th) th.appendChild(brHost);
      var sec = side.querySelector('.hub-nav-themes-sec'); if (sec) sec.hidden = !th.children.length;
    }

    /* ---------- BOARDS section in the left Navigation sidebar (Dec 27) ----------
       The top floating tab bar is gone. One click on the logo opens the sidebar; the sidebar lists the 4 boards. */
    var BOARDS_CSS =
      '.hub-boards-sec{display:flex;flex-direction:column;gap:8px}' +
      '.hub-boards-sec .hg-nav-label{font-size:11.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--g-label2,var(--label2,#666));padding:0 4px}' +
      '.hub-boards-list{display:flex;flex-direction:column;align-items:stretch;gap:4px;margin:0;padding:5px;border-radius:18px;background:var(--g-glass,var(--glass,rgba(255,255,255,.4)));border:1px solid var(--g-edge-soft,var(--edge-soft,rgba(128,128,128,.3)))}' +
      '.hub-board-item{appearance:none;-webkit-appearance:none;display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;height:38px;padding:0 14px;border-radius:13px;border:1px solid transparent;background:transparent;color:var(--g-label2,var(--label2,#666));font:inherit;font-size:13.5px;font-weight:600;text-align:left;cursor:pointer;box-sizing:border-box}' +
      '.hub-board-item:hover{color:var(--g-label,var(--label,#222));background:var(--g-chip,var(--chip,rgba(128,128,128,.1)))}' +
      '.hub-board-item:focus-visible{outline:2px solid var(--g-focus,var(--focus,#22d3ee));outline-offset:2px}' +
      '.hub-board-item[aria-current="page"]{color:var(--g-label,var(--label,#222));background:var(--g-strong,var(--glass-strong,rgba(255,255,255,.75)));border-color:var(--g-edge-soft,var(--edge-soft,rgba(128,128,128,.3)));box-shadow:0 1px 4px rgba(0,0,0,.12)}' +
      '.hub-board-item .hub-board-check{font-size:12px;opacity:.8}' +
      '.hub-board-item{justify-content:flex-start}' +
      '.hub-board-ico{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;flex:0 0 auto;color:inherit}' +
      '.hub-board-ico svg{width:18px;height:18px;display:block}' +
      '.hub-board-name{flex:1 1 auto}' +
      '.hub-head-logo{display:inline-flex;align-items:center;margin-right:8px;vertical-align:middle}' +
      '.hub-head-logo svg{width:18px;height:18px;display:block}' +
      '.hg-nav-title{display:inline-flex;align-items:center}';
    function boardsCurrent() { return EXT || active; }
    function boardsSwitch(id) {
      if (EXT) { if (id !== EXT) location.href = 'https://tanzim-grid.github.io/drafts-hub/#' + id; return; }
      boardsRememberOpen(true);
      if (id !== active) activate(id, true);
      setTimeout(function () { try { boardsEnsureOpen(id); } catch (e) {} }, 60);
      setTimeout(function () { try { boardsEnsureOpen(id); } catch (e) {} }, 700);
    }
    function boardsRememberOpen(on) {
      try {
        localStorage.setItem('hugeicons-nav-sidebar-open', on ? '1' : '0');
        ['siam', 'noman', 'linkedin'].forEach(function (b) { localStorage.setItem('drafts-hub-nav-' + b, on ? '1' : '0'); });
      } catch (e) {}
    }
    function boardsSideOf(doc) { return doc.querySelector('#hg-nav-sidebar, #hub-nav-sidebar'); }
    function boardsEnsureOpen(id) {
      var doc = EXT ? document : iframeDoc(frames[id]); if (!doc) return;
      var side = boardsSideOf(doc); if (!side || side.classList.contains('is-open')) return;
      if (side.id === 'hg-nav-sidebar') { var lb = doc.querySelector('.hg-logo-btn'); if (lb) lb.click(); }
      else navSetOpen(doc, id, true);
    }
    function boardsClose(doc, id) {
      var side = boardsSideOf(doc); if (!side || !side.classList.contains('is-open')) return;
      if (side.id === 'hg-nav-sidebar') { var lb = doc.querySelector('.hg-logo-btn'); if (lb) lb.click(); }
      else navSetOpen(doc, id, false);
      boardsRememberOpen(false);
    }

    var BOARD_LOGOS = {
      hugeicons: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="flex-shrink:0"><path d="M2 9.5H22" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M20.5 9.5H3.5L4.23353 15.3682C4.59849 18.2879 4.78097 19.7477 5.77343 20.6239C6.76589 21.5 8.23708 21.5 11.1795 21.5H12.8205C15.7629 21.5 17.2341 21.5 18.2266 20.6239C19.219 19.7477 19.4015 18.2879 19.7665 15.3682L20.5 9.5Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M5 9C5 5.41015 8.13401 2.5 12 2.5C15.866 2.5 19 5.41015 19 9" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>',
      siam: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="flex-shrink:0"><path d="M2 8C5.47582 13.3333 18.5242 13.3333 22 8" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M5 10L7.125 2.9922C7.76866 0.869541 9.27521 2.71887 10.5965 3.33984C11.4745 3.75243 12.5255 3.75243 13.4035 3.33984C14.7248 2.71887 16.2313 0.869541 16.875 2.9922L19 10" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M19 11C19 13.808 18.6968 16.4602 16.4312 18.0121C14.5873 19.2751 10.8574 19.3382 10 22" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M5 11C5 13.808 5.30317 16.4602 7.56884 18.0121C9.41265 19.2751 13.1426 19.3382 14 22" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>',
      noman: '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="flex-shrink:0"><path d="M14.2502 4.24976C14.2502 5.4924 13.2428 6.49976 12.0002 6.49976C10.7575 6.49976 9.75018 5.4924 9.75018 4.24976C9.75018 3.00712 10.7575 1.99976 12.0002 1.99976C13.2428 1.99976 14.2502 3.00712 14.2502 4.24976Z"/><path d="M7.75185 9.24264C8.28043 9.41883 8.82947 9.47438 9.4999 9.49175V13.0141C9.4999 13.7896 9.49567 14.0533 9.44912 14.3042C9.40254 14.555 9.31156 14.8028 9.0331 15.5268L7.06631 20.6401C6.86808 21.1555 7.12523 21.7347 7.64053 21.9331C8.15591 22.1313 8.73514 21.8741 8.9335 21.3588L10.9003 16.2446L10.9293 16.1692C11.0253 15.9198 11.1094 15.7013 11.1811 15.4995H12.8187C12.8904 15.7013 12.9745 15.9198 13.0705 16.1692L13.0995 16.2446L15.0663 21.3588C15.2647 21.8741 15.8439 22.1313 16.3593 21.9331C16.8746 21.7347 17.1317 21.1555 16.9335 20.6401L14.9667 15.5268C14.6882 14.8028 14.5973 14.555 14.5507 14.3042C14.5041 14.0533 14.4999 13.7896 14.4999 13.0141V9.49175C15.1703 9.47438 15.7194 9.41883 16.2479 9.24264C17.0209 8.98491 17.6738 8.49491 18.6145 7.78879L18.7333 7.69967L20.5995 6.29928C21.0413 5.96795 21.1309 5.34168 20.7997 4.89986C20.4684 4.45809 19.8421 4.36844 19.4003 4.69967L17.5331 6.09908C16.4241 6.9308 16.0415 7.20306 15.6151 7.34518C15.1888 7.4873 14.7191 7.49947 13.3329 7.49947H10.6669C9.2807 7.49947 8.81102 7.4873 8.38467 7.34518C7.95831 7.20306 7.57565 6.9308 6.4667 6.09908L4.59951 4.69967C4.15769 4.36844 3.53143 4.45809 3.2001 4.89986C2.86886 5.34168 2.95852 5.96795 3.40029 6.29928L5.2665 7.69967L5.38527 7.78879C6.32604 8.49491 6.97886 8.98491 7.75185 9.24264Z"/></svg>',
      linkedin: '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="flex-shrink:0"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>'
    };
    function boardLogoSvg(id, size) {
      var svg = BOARD_LOGOS[id] || BOARD_LOGOS.hugeicons;
      if (size && size !== 28) svg = svg.replace(/width="\d+" height="\d+"/, 'width="' + size + '" height="' + size + '"');
      return svg;
    }
    function applyBoardLogos(id) {
      var doc = EXT ? document : iframeDoc(frames[id]); if (!doc || !doc.body) return;
      var cur = EXT || id;
      var btn = doc.querySelector('.hg-logo-btn, .hub-navlogo');
      if (btn && btn.getAttribute('data-hub-logo') !== cur) {
        btn.innerHTML = boardLogoSvg(cur, 28);
        btn.setAttribute('data-hub-logo', cur);
      }
      var side = boardsSideOf(doc);
      if (side) {
        var title = side.querySelector('.hg-nav-title');
        if (false && title && !title.querySelector('.hub-head-logo')) {
          var mark = doc.createElement('span');
          mark.className = 'hub-head-logo';
          mark.setAttribute('aria-hidden', 'true');
          title.insertBefore(mark, title.firstChild);
        }
        var mark2 = title && title.querySelector('.hub-head-logo');
        if (mark2 && mark2.getAttribute('data-hub-logo') !== cur) {
          mark2.innerHTML = boardLogoSvg(cur, 18);
          mark2.setAttribute('data-hub-logo', cur);
        }
        side.querySelectorAll('.hub-board-item').forEach(function (b) {
          var bid = b.getAttribute('data-board');
          if (b.getAttribute('data-hub-logo') === bid) return;
          var name = b.textContent;
          b.innerHTML = '<span class="hub-board-ico" aria-hidden="true">' + boardLogoSvg(bid, 18) + '</span><span class="hub-board-name"></span>';
          b.querySelector('.hub-board-name').textContent = name.replace(/\s+/g, ' ').trim();
          b.setAttribute('data-hub-logo', bid);
        });
      }
      var h1 = doc.querySelector('h1.hg-title');
      if (h1 && cur !== 'hugeicons') {
        var ic = h1.querySelector('svg');
        if (ic && ic.getAttribute('data-hub-logo') !== cur) {
          var tmp = doc.createElement('span');
          tmp.innerHTML = boardLogoSvg(cur, 28);
          var ns = tmp.firstChild;
          ns.setAttribute('data-hub-logo', cur);
          ic.replaceWith(ns);
        }
      }
    }

    function applyBoards(id) {
      var doc = EXT ? document : iframeDoc(frames[id]); if (!doc || !doc.body) return;
      var side = boardsSideOf(doc); if (!side) return;
      var st = doc.getElementById('hub-boards-css');
      if (!st) { st = doc.createElement('style'); st.id = 'hub-boards-css'; st.textContent = BOARDS_CSS; (doc.head || doc.documentElement).appendChild(st); }
      var sec = side.querySelector('.hub-boards-sec');
      if (!sec) {
        sec = doc.createElement('div'); sec.className = 'hg-nav-sec hub-boards-sec hub-pb-own';
        var lab = doc.createElement('div'); lab.className = 'hg-nav-label'; lab.textContent = 'Boards'; sec.appendChild(lab);
        var list = doc.createElement('div'); list.className = 'hub-boards-list'; list.setAttribute('role', 'list'); list.setAttribute('aria-label', 'Draft boards');
        TABS.forEach(function (tab) {
          var b = doc.createElement('button'); b.type = 'button'; b.className = 'hub-board-item'; b.setAttribute('data-board', tab.id);
          b.textContent = tab.label;
          b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); boardsSwitch(tab.id); });
          list.appendChild(b);
        });
        sec.appendChild(list);
        var head = side.querySelector('.hg-nav-head');
        if (head && head.nextSibling) side.insertBefore(sec, head.nextSibling); else side.appendChild(sec);
      }
      var cur = boardsCurrent();
      sec.querySelectorAll('.hub-board-item').forEach(function (b) {
        if (b.getAttribute('data-board') === cur) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
      });
      if (doc.documentElement.getAttribute('data-hub-boards-close') !== '1') {
        doc.documentElement.setAttribute('data-hub-boards-close', '1');
        doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') boardsClose(doc, id); }, true);
        doc.addEventListener('pointerdown', function (e) {
          var side2 = boardsSideOf(doc); if (!side2 || !side2.classList.contains('is-open')) return;
          var t = e.target;
          if (t && t.closest && (side2.contains(t) || t.closest('.hg-logo-btn, .hub-navlogo') || t.closest('.hub-dp-pop, .hg-bgpick-pop, .hub-move-menu, .hub-pb-menu'))) return;
          boardsClose(doc, id);
        }, true);
        // remember open/closed when the user toggles via logo or close button
        doc.addEventListener('click', function (e) {
          var t = e.target; if (!t || !t.closest) return;
          if (t.closest('.hg-logo-btn, .hub-navlogo, .hg-nav-close')) setTimeout(function () { var s2 = boardsSideOf(doc); boardsRememberOpen(!!(s2 && s2.classList.contains('is-open'))); }, 50);
        }, true);
      }
    }


    /* ---------- Hugeicons clean theme system on the other boards (Dec 27) ---------- */
    var HUB_THEME_CSS = "html, body { margin: 0px; background: rgb(247, 247, 248); color: rgb(32, 33, 36); font-family: system-ui, -apple-system, sans-serif; }\n.hg-app.hg-light .hg-day-tabs, .hg-app.hg-metal .hg-day-tabs { background: color-mix(in srgb, rgb(255, 255, 255) 70%, transparent 30%); border-color: var(--line, #e3e4e7); box-shadow: rgba(32, 33, 36, 0.04) 0px 1px 2px; }\n.hg-app.hg-light .hg-day-tab, .hg-app.hg-metal .hg-day-tab { color: var(--muted, #5d6878); }\n.hg-app.hg-light .hg-day-tab:hover, .hg-app.hg-metal .hg-day-tab:hover { color: var(--ink, #0f141b); background: rgba(0, 0, 0, 0.04); }\n.hg-app.hg-light .hg-day-tab[aria-current=\"page\"], .hg-app.hg-metal .hg-day-tab[aria-current=\"page\"] { color: var(--ink, #0f141b); background: rgb(255, 255, 255); box-shadow: 0 1px 3px #0f172a14, inset 0 0 0 1px var(--line, #e3e4e7); }\n.hg-light .hg-hidden-row { background: rgb(243, 244, 246); border-color: rgb(200, 203, 210); color: rgb(104, 107, 114); }\n.hg-light .hg-card-editor textarea { background: rgb(255, 255, 255); color: rgb(48, 51, 58); border-color: rgb(185, 189, 199); }\n.hg-light .hg-forlater { background: rgb(255, 255, 255); border-color: rgb(223, 227, 233); box-shadow: rgba(15, 23, 42, 0.04) 0px 1px 3px; }\n.hg-light .hg-forlater-toggle { color: rgb(44, 52, 64); }\n.hg-light .hg-forlater-toggle:hover { background: rgb(245, 246, 248); color: rgb(15, 20, 27); }\n.hg-light .hg-forlater-count, .hg-light .hg-forlater-empty, .hg-light .hg-forlater-meta, .hg-light .hg-forlater-dates { color: rgb(93, 104, 120); }\n.hg-light .hg-forlater-posted { color: rgb(14, 116, 144); }\n.hg-light .hg-forlater-item { background: rgb(250, 251, 252); border-color: rgb(225, 229, 235); }\n.hg-light .hg-forlater-tag { border-color: rgb(211, 217, 225); color: rgb(44, 52, 64); }\n.hg-light .hg-forlater-topic { color: rgb(93, 104, 120); }\n.hg-light .hg-forlater-text { color: rgb(48, 51, 58); }\n.hg-light .hg-forlater-remove { border-color: rgb(211, 217, 225); color: rgb(81, 84, 92); background: rgb(255, 255, 255); }\n.hg-light .hg-forlater-remove:hover { background: rgb(253, 232, 234); border-color: rgb(229, 115, 127); color: rgb(180, 35, 50); }\n.hg-light .hg-later-button[aria-pressed=\"true\"] { background: rgb(230, 249, 252) !important; border-color: rgb(8, 145, 178) !important; color: rgb(14, 116, 144) !important; }\n.hg-light .hg-later-chip { color: rgb(14, 116, 144); border-color: rgba(8, 145, 178, 0.5); }\nhtml { --hgb: 1; --hgk: 0; --hgf: 1; --hgx: #000; }\nhtml.hg-bright-anim { transition: --hgb 0.2s, --hgk 0.2s, --hgf 0.2s, --hgx 0.2s; }\nhtml.hg-bright-on body { background: color-mix(in srgb,#f7f7f8 calc(var(--hgb)*100%),#0b0e13) !important; }\n.hg-bright-pop { position: fixed; z-index: 1000; max-width: calc(-16px + 100vw); touch-action: none; overscroll-behavior: contain; display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 12px; min-width: 220px; box-sizing: border-box; background: color-mix(in srgb,#fff calc(var(--hgb)*100%),#151a22); border: 1px solid color-mix(in srgb,#dfe3e9 calc(var(--hgb)*100%),#333b48); color: color-mix(in srgb,#2c3440 calc(var(--hgf)*100%),#dce2eb); box-shadow: rgba(15, 23, 42, 0.18) 0px 12px 32px; font: 500 12px / 1.3 Inter, ui-sans-serif, system-ui, sans-serif; }\n.hg-app.hg-light.hg-mix .hg-day-tabs { background-image: linear-gradient(color-mix(in srgb,color-mix(in srgb, rgb(255, 255, 255) 70%, transparent 30%) calc(var(--hgb) * var(--hgb) * var(--hgb) * 100%),transparent),color-mix(in srgb,color-mix(in srgb, rgb(255, 255, 255) 70%, transparent 30%) calc(var(--hgb) * var(--hgb) * var(--hgb) * 100%),transparent)); background-color: rgba(255, 255, 255, 0.075); border-top-color: color-mix(in srgb,var(--line, #e3e4e7) calc(var(--hgb) * 100%),rgba(255, 255, 255, 0.11)); border-right-color: color-mix(in srgb,var(--line, #e3e4e7) calc(var(--hgb) * 100%),rgba(255, 255, 255, 0.11)); border-bottom-color: color-mix(in srgb,var(--line, #e3e4e7) calc(var(--hgb) * 100%),rgba(255, 255, 255, 0.11)); border-left-color: color-mix(in srgb,var(--line, #e3e4e7) calc(var(--hgb) * 100%),rgba(255, 255, 255, 0.11)); box-shadow: color-mix(in srgb,rgba(32, 33, 36, 0.04) calc(var(--hgb) * 100%),transparent) 0px 1px 2px,color-mix(in srgb,rgba(255, 255, 255, 0.14) calc((1 - var(--hgb)) * 100%),transparent) 0px 1px 0px 0px inset; }\n.hg-app.hg-light.hg-mix .hg-day-tab { color: color-mix(in srgb,var(--muted, #5d6878) calc(var(--hgb) * 100%),color(srgb 0.247059 0.301961 0.266667)); }\n.hg-app.hg-light.hg-mix .hg-day-tab:hover { color: color-mix(in srgb,var(--ink, #0f141b) calc(var(--hgb) * 100%),color(srgb 0.247059 0.301961 0.266667)); background-image: linear-gradient(color-mix(in srgb,rgba(0, 0, 0, 0.04) calc(var(--hgb) * var(--hgb) * var(--hgb) * 100%),transparent),color-mix(in srgb,rgba(0, 0, 0, 0.04) calc(var(--hgb) * var(--hgb) * var(--hgb) * 100%),transparent)); background-color: rgba(0, 0, 0, 0); }\n.hg-app.hg-light.hg-mix .hg-day-tab[aria-current=\"page\"] { color: color-mix(in srgb,var(--ink, #0f141b) calc(var(--hgb) * 100%),color(srgb 0.0745098 0.12549 0.0980392)); background-image: linear-gradient(color-mix(in srgb,rgb(255, 255, 255) calc(var(--hgb) * var(--hgb) * var(--hgb) * 100%),transparent),color-mix(in srgb,rgb(255, 255, 255) calc(var(--hgb) * var(--hgb) * var(--hgb) * 100%),transparent)); background-color: rgba(255, 255, 255, 0.1); box-shadow: 0 1px 3px color-mix(in srgb,#0f172a14 calc(var(--hgb) * 100%),transparent), inset 0 0 0 1px color-mix(in srgb,var(--line, #e3e4e7) calc(var(--hgb) * 100%),transparent),color-mix(in srgb,rgba(255, 255, 255, 0.11) calc((1 - var(--hgb)) * 100%),transparent) 0px 0px 0px 1px inset; }\n.hg-light.hg-mix .hg-hidden-row { background-image: linear-gradient(color-mix(in srgb,rgb(243, 244, 246) calc(var(--hgb) * 100%),transparent),color-mix(in srgb,rgb(243, 244, 246) calc(var(--hgb) * 100%),transparent)); background-color: rgb(16, 21, 27); color: color-mix(in srgb,color-mix(in srgb,rgb(104, 107, 114) calc(var(--hgf) * 100%),rgb(145, 160, 176)) calc((1 - var(--hgk)) * 100%),var(--hgx)); }\n.hg-light.hg-mix .hg-card-editor textarea { background-image: linear-gradient(color-mix(in srgb,rgb(255, 255, 255) calc(var(--hgb) * 100%),transparent),color-mix(in srgb,rgb(255, 255, 255) calc(var(--hgb) * 100%),transparent)); background-color: rgb(16, 21, 28); color: color-mix(in srgb,color-mix(in srgb,rgb(48, 51, 58) calc(var(--hgf) * 100%),inherit) calc((1 - var(--hgk)) * 100%),var(--hgx)); border-top-color: color-mix(in srgb,rgb(185, 189, 199) calc(var(--hgb) * 100%),rgb(82, 96, 120)); border-right-color: color-mix(in srgb,rgb(185, 189, 199) calc(var(--hgb) * 100%),rgb(82, 96, 120)); border-bottom-color: color-mix(in srgb,rgb(185, 189, 199) calc(var(--hgb) * 100%),rgb(82, 96, 120)); border-left-color: color-mix(in srgb,rgb(185, 189, 199) calc(var(--hgb) * 100%),rgb(82, 96, 120)); }\n.hg-light.hg-mix .hg-forlater { background-image: linear-gradient(color-mix(in srgb,rgb(255, 255, 255) calc(var(--hgb) * 100%),transparent),color-mix(in srgb,rgb(255, 255, 255) calc(var(--hgb) * 100%),transparent)),linear-gradient(color(srgb 1 1 1 / 0.101961), rgba(255, 255, 255, 0) 42%), linear-gradient(155deg, color(srgb 0 0 0 / 0), rgba(0, 0, 0, 0) 48%); background-color: color(srgb 1 1 1 / 0.521569); border-top-color: color-mix(in srgb,rgb(223, 227, 233) calc(var(--hgb) * 100%),color(srgb 1 1 1 / 0.878431)); border-right-color: color-mix(in srgb,rgb(223, 227, 233) calc(var(--hgb) * 100%),color(srgb 1 1 1 / 0.878431)); border-bottom-color: color-mix(in srgb,rgb(223, 227, 233) calc(var(--hgb) * 100%),color(srgb 1 1 1 / 0.878431)); border-left-color: color-mix(in srgb,rgb(223, 227, 233) calc(var(--hgb) * 100%),color(srgb 1 1 1 / 0.878431)); box-shadow: color-mix(in srgb,rgba(15, 23, 42, 0.04) calc(var(--hgb) * 100%),transparent) 0px 1px 3px,color-mix(in srgb,color(srgb 1 1 1 / 0.54902) calc((1 - var(--hgb)) * 100%),transparent) 0px 1px 0px 0px inset, color-mix(in srgb,color(srgb 1 1 1 / 0.0588235) calc((1 - var(--hgb)) * 100%),transparent) 0px 0px 0px 1px inset, color-mix(in srgb,color(srgb 0 0 0 / 0) calc((1 - var(--hgb)) * 100%),transparent) 0px 1px 1px 0px inset, color-mix(in srgb,color(srgb 0 0 0 / 0) calc((1 - var(--hgb)) * 100%),transparent) 0px -1px 1px 0px inset, color-mix(in srgb,color(srgb 0.0313726 0.0941176 0.054902 / 0.0588235) calc((1 - var(--hgb)) * 100%),transparent) 0px 1px 1px 0px, color-mix(in srgb,color(srgb 0.0313726 0.0941176 0.054902 / 0.219608) calc((1 - var(--hgb)) * 100%),transparent) 0px 6px 16px -6px, color-mix(in srgb,color(srgb 0.0313726 0.0941176 0.054902 / 0.321569) calc((1 - var(--hgb)) * 100%),transparent) 0px 22px 44px -22px, color-mix(in srgb,color(srgb 0 0 0 / 0) calc((1 - var(--hgb)) * 100%),transparent) 0px 14px 30px -12px; }\n.hg-light.hg-mix .hg-forlater-toggle { color: color-mix(in srgb,rgb(44, 52, 64) calc(var(--hgb) * 100%),color(srgb 0.0745098 0.12549 0.0980392)); }\n.hg-light.hg-mix .hg-forlater-toggle:hover { background-image: linear-gradient(color-mix(in srgb,rgb(245, 246, 248) calc(var(--hgb) * var(--hgb) * var(--hgb) * 100%),transparent),color-mix(in srgb,rgb(245, 246, 248) calc(var(--hgb) * var(--hgb) * var(--hgb) * 100%),transparent)); background-color: rgba(255, 255, 255, 0.024); color: color-mix(in srgb,color-mix(in srgb,rgb(15, 20, 27) calc(var(--hgf) * 100%),rgb(255, 255, 255)) calc((1 - var(--hgk)) * 100%),var(--hgx)); }\n.hg-light.hg-mix .hg-forlater-count { color: color-mix(in srgb,rgb(93, 104, 120) calc(var(--hgb) * 100%),color(srgb 0.247059 0.301961 0.266667)); }\n.hg-light.hg-mix .hg-forlater-empty { color: color-mix(in srgb,color-mix(in srgb,rgb(93, 104, 120) calc(var(--hgf) * 100%),rgb(142, 152, 170)) calc((1 - var(--hgk)) * 100%),var(--hgx)); }\n.hg-light.hg-mix .hg-forlater-meta { color: color-mix(in srgb,rgb(93, 104, 120) calc(var(--hgb) * 100%),color(srgb 0.247059 0.301961 0.266667)); }\n.hg-light.hg-mix .hg-forlater-dates { color: color-mix(in srgb,rgb(93, 104, 120) calc(var(--hgb) * 100%),color(srgb 0.247059 0.301961 0.266667)); }\n.hg-light.hg-mix .hg-forlater-posted { color: color-mix(in srgb,color-mix(in srgb,rgb(14, 116, 144) calc(var(--hgf) * 100%),rgb(137, 231, 241)) calc((1 - var(--hgk)) * 100%),var(--hgx)); }\n.hg-light.hg-mix .hg-forlater-item { background-image: linear-gradient(color-mix(in srgb,rgb(250, 251, 252) calc(var(--hgb) * 100%),transparent),color-mix(in srgb,rgb(250, 251, 252) calc(var(--hgb) * 100%),transparent)); background-color: color(srgb 1 1 1 / 0.658824); border-top-color: color-mix(in srgb,rgb(225, 229, 235) calc(var(--hgb) * 100%),color(srgb 1 1 1 / 0.619608)); border-right-color: color-mix(in srgb,rgb(225, 229, 235) calc(var(--hgb) * 100%),color(srgb 1 1 1 / 0.619608)); border-bottom-color: color-mix(in srgb,rgb(225, 229, 235) calc(var(--hgb) * 100%),color(srgb 1 1 1 / 0.619608)); border-left-color: color-mix(in srgb,rgb(225, 229, 235) calc(var(--hgb) * 100%),color(srgb 1 1 1 / 0.619608)); }\n.hg-light.hg-mix .hg-forlater-tag { border-top-color: color-mix(in srgb,rgb(211, 217, 225) calc(var(--hgb) * 100%),color(srgb 1 1 1 / 0.619608)); border-right-color: color-mix(in srgb,rgb(211, 217, 225) calc(var(--hgb) * 100%),color(srgb 1 1 1 / 0.619608)); border-bottom-color: color-mix(in srgb,rgb(211, 217, 225) calc(var(--hgb) * 100%),color(srgb 1 1 1 / 0.619608)); border-left-color: color-mix(in srgb,rgb(211, 217, 225) calc(var(--hgb) * 100%),color(srgb 1 1 1 / 0.619608)); color: color-mix(in srgb,rgb(44, 52, 64) calc(var(--hgb) * 100%),color(srgb 0.0745098 0.12549 0.0980392)); }\n.hg-light.hg-mix .hg-forlater-topic { color: color-mix(in srgb,rgb(93, 104, 120) calc(var(--hgb) * 100%),color(srgb 0.247059 0.301961 0.266667)); }\n.hg-light.hg-mix .hg-forlater-text { color: color-mix(in srgb,rgb(48, 51, 58) calc(var(--hgb) * 100%),color(srgb 0.0745098 0.12549 0.0980392)); }\n.hg-light.hg-mix .hg-forlater-remove { border-top-color: color-mix(in srgb,rgb(211, 217, 225) calc(var(--hgb) * 100%),color(srgb 1 1 1 / 0.619608)); border-right-color: color-mix(in srgb,rgb(211, 217, 225) calc(var(--hgb) * 100%),color(srgb 1 1 1 / 0.619608)); border-bottom-color: color-mix(in srgb,rgb(211, 217, 225) calc(var(--hgb) * 100%),color(srgb 1 1 1 / 0.619608)); border-left-color: color-mix(in srgb,rgb(211, 217, 225) calc(var(--hgb) * 100%),color(srgb 1 1 1 / 0.619608)); color: color-mix(in srgb,rgb(81, 84, 92) calc(var(--hgb) * 100%),color(srgb 0.247059 0.301961 0.266667)); background-image: linear-gradient(color-mix(in srgb,rgb(255, 255, 255) calc(var(--hgb) * var(--hgb) * var(--hgb) * 100%),transparent),color-mix(in srgb,rgb(255, 255, 255) calc(var(--hgb) * var(--hgb) * var(--hgb) * 100%),transparent)); background-color: rgba(0, 0, 0, 0); }\n.hg-light.hg-mix .hg-forlater-remove:hover { background-image: linear-gradient(color-mix(in srgb,rgb(253, 232, 234) calc(var(--hgb) * 100%),transparent),color-mix(in srgb,rgb(253, 232, 234) calc(var(--hgb) * 100%),transparent)); background-color: rgb(58, 29, 34); border-top-color: color-mix(in srgb,rgb(229, 115, 127) calc(var(--hgb) * 100%),rgb(229, 115, 127)); border-right-color: color-mix(in srgb,rgb(229, 115, 127) calc(var(--hgb) * 100%),rgb(229, 115, 127)); border-bottom-color: color-mix(in srgb,rgb(229, 115, 127) calc(var(--hgb) * 100%),rgb(229, 115, 127)); border-left-color: color-mix(in srgb,rgb(229, 115, 127) calc(var(--hgb) * 100%),rgb(229, 115, 127)); color: color-mix(in srgb,color-mix(in srgb,rgb(180, 35, 50) calc(var(--hgf) * 100%),rgb(255, 179, 187)) calc((1 - var(--hgk)) * 100%),var(--hgx)); }\n.hg-light.hg-mix .hg-later-button[aria-pressed=\"true\"] { background-image: linear-gradient(color-mix(in srgb,rgb(230, 249, 252) calc(var(--hgb) * 100%),transparent),color-mix(in srgb,rgb(230, 249, 252) calc(var(--hgb) * 100%),transparent)) !important; background-color: rgb(19, 49, 59) !important; border-top-color: color-mix(in srgb,rgb(8, 145, 178) calc(var(--hgb) * 100%),rgb(34, 211, 238)) !important; border-right-color: color-mix(in srgb,rgb(8, 145, 178) calc(var(--hgb) * 100%),rgb(34, 211, 238)) !important; border-bottom-color: color-mix(in srgb,rgb(8, 145, 178) calc(var(--hgb) * 100%),rgb(34, 211, 238)) !important; border-left-color: color-mix(in srgb,rgb(8, 145, 178) calc(var(--hgb) * 100%),rgb(34, 211, 238)) !important; color: color-mix(in srgb,color-mix(in srgb,rgb(14, 116, 144) calc(var(--hgf) * 100%),rgb(137, 231, 241)) calc((1 - var(--hgk)) * 100%),var(--hgx)) !important; }\n.hg-light.hg-mix .hg-later-chip { color: color-mix(in srgb,rgb(14, 116, 144) calc(var(--hgb) * 100%),color(srgb 0 0.396078 0.478431)); border-top-color: color-mix(in srgb,rgba(8, 145, 178, 0.5) calc(var(--hgb) * 100%),color(srgb 0 0.396078 0.478431)); border-right-color: color-mix(in srgb,rgba(8, 145, 178, 0.5) calc(var(--hgb) * 100%),color(srgb 0 0.396078 0.478431)); border-bottom-color: color-mix(in srgb,rgba(8, 145, 178, 0.5) calc(var(--hgb) * 100%),color(srgb 0 0.396078 0.478431)); border-left-color: color-mix(in srgb,rgba(8, 145, 178, 0.5) calc(var(--hgb) * 100%),color(srgb 0 0.396078 0.478431)); }\n.hg-app.hg-light.hg-mix .hg-uni-history .hg-history-button { background-color: color-mix(in srgb,rgba(255, 255, 255, 0.78) calc(var(--hgb) * 100%),color(srgb 0.980392 0.988235 0.976471 / 0.858824)); }\n.hg-app.hg-light.hg-mix .hg-nav-side { background-image: linear-gradient(color-mix(in srgb,rgba(255, 255, 255, 0.82) calc(var(--hgb) * 100%),transparent),color-mix(in srgb,rgba(255, 255, 255, 0.82) calc(var(--hgb) * 100%),transparent)); background-color: color(srgb 0.980392 0.988235 0.976471 / 0.858824); }\n.hg-app { padding-top: calc(28px) !important; }\n500;600;700&display=swap\");\n@property --hgb { syntax: \"<number>\"; inherits: true; initial-value: 0; }\n@property --hgm { syntax: \"<number>\"; inherits: true; initial-value: 0; }\nhtml { --hgb: 0; --hgf: 0; --hgk: 0; --hgx: #fff; }\nhtml:not(.hg-bright-on) .hg-app.hg-light { --hgb: 1; --hgf: 1; --hgx: #000; }\nhtml:not(.hg-bright-on) .hg-app { transition: --hgb 0.22s, --hgf 0.22s, --hgm 0.24s; }\nhtml.hg-bright-on .hg-app { transition: --hgm 0.24s; }\n.hg-app.hg-metal { --hgm: 1; }\nbody { margin: 0px; background: rgb(19, 34, 26); color: rgb(243, 246, 241); font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"SF Pro Display\", \"Helvetica Neue\", Inter, \"Segoe UI\", Roboto, system-ui, sans-serif; }\nhtml.hg-bright-on body:has(.hg-app) { color: color-mix(in srgb,color-mix(in srgb,#132019 calc(var(--hgf)*100%),#f3f6f1) calc((1 - var(--hgk))*100%),var(--hgx)); background: color-mix(in srgb,#e3ebe1 calc(var(--hgb)*100%),#13221a) !important; }\n.hg-app { --bg: color-mix(in srgb,#f2f2f4 calc(var(--hgm)*100%),color-mix(in srgb,#e3ebe1 calc(var(--hgb)*100%),#13221a)); --glass: color-mix(in srgb,rgba(238,238,241,.53) calc(var(--hgm)*100%),color-mix(in srgb,rgba(255,255,255,.52) calc(var(--hgb)*100%),rgba(255,255,255,.075))); --glass-h: color-mix(in srgb,rgba(244,244,246,.70) calc(var(--hgm)*100%),color-mix(in srgb,rgba(255,255,255,.66) calc(var(--hgb)*100%),rgba(255,255,255,.11))); --glass-strong: color-mix(in srgb,rgba(246,246,248,.93) calc(var(--hgm)*100%),color-mix(in srgb,rgba(250,252,249,.86) calc(var(--hgb)*100%),rgba(30,46,36,.88))); --chip: color-mix(in srgb,rgba(240,240,240,.94) calc(var(--hgm)*100%),color-mix(in srgb,rgba(255,255,255,.66) calc(var(--hgb)*100%),rgba(255,255,255,.10))); --chip-h: color-mix(in srgb,rgba(250,250,250,.98) calc(var(--hgm)*100%),color-mix(in srgb,rgba(255,255,255,.92) calc(var(--hgb)*100%),rgba(255,255,255,.17))); --inset: color-mix(in srgb,rgba(255,255,255,.62) calc(var(--hgm)*100%),color-mix(in srgb,rgba(255,255,255,.45) calc(var(--hgb)*100%),rgba(0,0,0,.16))); --edge: color-mix(in srgb,rgba(255,255,255,.90) calc(var(--hgm)*100%),color-mix(in srgb,rgba(255,255,255,.88) calc(var(--hgb)*100%),rgba(255,255,255,.17))); --edge-soft: color-mix(in srgb,rgba(0,0,0,.13) calc(var(--hgm)*100%),color-mix(in srgb,rgba(255,255,255,.62) calc(var(--hgb)*100%),rgba(255,255,255,.11))); --hair: color-mix(in srgb,rgba(0,0,0,.10) calc(var(--hgm)*100%),color-mix(in srgb,rgba(22,40,28,.13) calc(var(--hgb)*100%),rgba(255,255,255,.11))); --label: color-mix(in srgb,#151517 calc(var(--hgm)*100%),color-mix(in srgb,color-mix(in srgb,#132019 calc(var(--hgf)*100%),#f3f6f1) calc((1 - var(--hgk))*100%),var(--hgx))); --label2: color-mix(in srgb,#56565c calc(var(--hgm)*100%),color-mix(in srgb,color-mix(in srgb,#3f4d44 calc(var(--hgf)*100%),#c3cec6) calc((1 - var(--hgk))*100%),var(--hgx))); --label3: color-mix(in srgb,#5d5d63 calc(var(--hgm)*100%),color-mix(in srgb,color-mix(in srgb,#56645a calc(var(--hgf)*100%),#a2ada5) calc((1 - var(--hgk))*100%),var(--hgx))); --star-off: color-mix(in srgb,rgba(21,21,23,.34) calc(var(--hgm)*100%),color-mix(in srgb,rgba(20,34,26,.30) calc(var(--hgb)*100%),rgba(255,255,255,.34))); --primary: color-mix(in srgb,#48484a calc(var(--hgm)*100%),color-mix(in srgb,#2d6a44 calc(var(--hgb)*100%),#3d7a54)); --primary-h: color-mix(in srgb,#38383a calc(var(--hgm)*100%),color-mix(in srgb,#265d3b calc(var(--hgb)*100%),#468660)); --green: color-mix(in srgb,#17703a calc(var(--hgm)*100%),color-mix(in srgb,color-mix(in srgb,#17703a calc(var(--hgf)*100%),#7fe39a) calc((1 - var(--hgk))*100%),var(--hgx))); --red: color-mix(in srgb,#b3203a calc(var(--hgm)*100%),color-mix(in srgb,color-mix(in srgb,#b3203a calc(var(--hgf)*100%),#ff8a8a) calc((1 - var(--hgk))*100%),var(--hgx))); --red-fill: color-mix(in srgb,rgba(253,232,235,.85) calc(var(--hgm)*100%),color-mix(in srgb,rgba(253,232,235,.85) calc(var(--hgb)*100%),rgba(255,107,107,.16))); --blue: color-mix(in srgb,#0b5bb5 calc(var(--hgm)*100%),color-mix(in srgb,color-mix(in srgb,#0b5bb5 calc(var(--hgf)*100%),#8cc4ff) calc((1 - var(--hgk))*100%),var(--hgx))); --orange: color-mix(in srgb,#984300 calc(var(--hgm)*100%),color-mix(in srgb,color-mix(in srgb,#984300 calc(var(--hgf)*100%),#ffb366) calc((1 - var(--hgk))*100%),var(--hgx))); --orange-fill: color-mix(in srgb,rgba(255,243,224,.78) calc(var(--hgm)*100%),color-mix(in srgb,rgba(255,243,224,.78) calc(var(--hgb)*100%),rgba(255,170,80,.13))); --yellow: color-mix(in srgb,#6f5300 calc(var(--hgm)*100%),color-mix(in srgb,color-mix(in srgb,#6f5300 calc(var(--hgf)*100%),#ffd84d) calc((1 - var(--hgk))*100%),var(--hgx))); --cyan: color-mix(in srgb,#00657a calc(var(--hgm)*100%),color-mix(in srgb,color-mix(in srgb,#00657a calc(var(--hgf)*100%),#7fd9f5) calc((1 - var(--hgk))*100%),var(--hgx))); --cyan-fill: color-mix(in srgb,rgba(222,246,251,.85) calc(var(--hgm)*100%),color-mix(in srgb,rgba(222,246,251,.85) calc(var(--hgb)*100%),rgba(90,200,250,.16))); --teal: color-mix(in srgb,#0a6b5b calc(var(--hgm)*100%),color-mix(in srgb,color-mix(in srgb,#0a6b5b calc(var(--hgf)*100%),#7fe0c6) calc((1 - var(--hgk))*100%),var(--hgx))); --focus: color-mix(in srgb,rgba(72,72,74,.50) calc(var(--hgm)*100%),color-mix(in srgb,rgba(45,106,68,.45) calc(var(--hgb)*100%),rgba(170,225,185,.55))); --label-card: color-mix(in srgb,#454548 calc(var(--hgm)*100%),color-mix(in srgb,#151517 calc(var(--hgm)*100%),color-mix(in srgb,color-mix(in srgb,#132019 calc(var(--hgf)*100%),#f3f6f1) calc((1 - var(--hgk))*100%),var(--hgx)))); --card-bg: color-mix(in srgb,rgba(227,228,230,.72) calc(var(--hgm)*100%),var(--glass)); --card-bg-h: color-mix(in srgb,rgba(233,234,236,.80) calc(var(--hgm)*100%),var(--glass-h)); --card-edge: color-mix(in srgb,rgba(255,255,255,.55) calc(var(--hgm)*100%),var(--edge)); --card-m: inset 0 2px 2px color-mix(in srgb,rgba(255,255,255,.87) calc(var(--hgm)*100%),transparent),inset 0 -2px 3px color-mix(in srgb,rgba(0,0,0,.067) calc(var(--hgm)*100%),transparent),0 2px 4px color-mix(in srgb,rgba(0,0,0,.067) calc(var(--hgm)*100%),transparent),0 12px 29px -10px color-mix(in srgb,rgba(0,0,0,.2) calc(var(--hgm)*100%),transparent); --sheen: linear-gradient(180deg,color-mix(in srgb,rgba(255,255,255,.10) calc((1 - var(--hgm))*100%),transparent),rgba(255,255,255,0) 42%),linear-gradient(155deg,color-mix(in srgb,rgba(255,255,255,.20) calc(var(--hgm)*100%),transparent),transparent 48%); --card-sheen: linear-gradient(180deg,color-mix(in srgb,rgba(255,255,255,.10) calc((1 - var(--hgm))*100%),transparent),rgba(255,255,255,0) 42%),linear-gradient(135deg,color-mix(in srgb,rgba(255,255,255,.34) calc(var(--hgm)*100%),transparent),transparent 49%,color-mix(in srgb,rgba(255,255,255,.125) calc(var(--hgm)*100%),transparent))\n  --hg-ink:var(--label); --hg-muted: var(--label2); --hg-r-card: 20px; --hg-r-pill: 980px; --spec: inset 0 1px 0 color-mix(in srgb,rgba(255,255,255,.55) calc((1 - var(--hgm))*100%),transparent),inset 0 0 0 1px color-mix(in srgb,rgba(255,255,255,.06) calc((1 - var(--hgm))*100%),transparent),inset 0 1px 1px color-mix(in srgb,rgba(255,255,255,.62) calc(var(--hgm)*100%),transparent),inset 0 -1px 1px color-mix(in srgb,rgba(255,255,255,.22) calc(var(--hgm)*100%),transparent); --depth: 0 1px 1px color-mix(in srgb,rgba(8,24,14,.06) calc((1 - var(--hgm))*100%),transparent),0 6px 16px -6px color-mix(in srgb,rgba(8,24,14,.22) calc((1 - var(--hgm))*100%),transparent),0 22px 44px -22px color-mix(in srgb,rgba(8,24,14,.32) calc((1 - var(--hgm))*100%),transparent),0 14px 30px -12px color-mix(in srgb,rgba(29,29,35,.14) calc(var(--hgm)*100%),transparent); --blur: blur(18px) saturate(1.35); position: relative; isolation: isolate; min-height: 100vh; background: var(--bg); color: var(--label2); font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"SF Pro Display\", \"Helvetica Neue\", Inter, \"Segoe UI\", Roboto, system-ui, sans-serif; font-size: 14px; line-height: 1.47; letter-spacing: -0.01em; padding: 28px 32px 96px; -webkit-font-smoothing: antialiased; color-scheme: dark; }\n.hg-app.hg-light { color-scheme: light; }\n.hg-app::before { opacity: calc((1 - var(--hgb,0))*(1 - var(--hgm,0))); background: radial-gradient(1320px 480px at 50% 35.7%, rgb(50, 76, 60) 0%, transparent 80%), radial-gradient(624px 552px at 9.7% 21.4%, rgb(52, 85, 62) 0%, transparent 74%), radial-gradient(456px 408px at 41% 10%, rgb(38, 69, 72) 0%, transparent 74%), radial-gradient(576px 480px at 79.2% 34.3%, rgb(46, 75, 52) 0%, transparent 74%), radial-gradient(360px 336px at 24.3% 60%, rgb(60, 103, 70) 0%, transparent 74%), radial-gradient(504px 384px at 91% 65.7%, rgb(33, 64, 58) 0%, transparent 74%), radial-gradient(216px 216px at 54.9% 41.4%, rgb(92, 146, 86) 0%, transparent 74%), radial-gradient(168px 168px at 10.4% 27.1%, rgb(70, 118, 77) 0%, transparent 74%), radial-gradient(264px 240px at 49.3% 8.6%, rgb(50, 110, 94) 0%, transparent 74%), radial-gradient(336px 288px at 96.5% 8.6%, rgb(66, 98, 72) 0%, transparent 74%), radial-gradient(240px 216px at 10.4% 64.3%, rgb(25, 51, 38) 0%, transparent 74%), radial-gradient(312px 264px at 63.2% 67.1%, rgb(54, 85, 62) 0%, transparent 74%), radial-gradient(132px 132px at 38.5% 27.9%, rgb(91, 142, 90) 0%, transparent 74%), radial-gradient(288px 264px at 5.6% 44.3%, rgb(39, 70, 56) 0%, transparent 74%); }\n.hg-app::after { opacity: calc(var(--hgb,0)*(1 - var(--hgm,0))); background: radial-gradient(624px 552px at 9.7% 21.4%, rgb(158, 201, 164) 0%, transparent 74%), radial-gradient(456px 408px at 41% 10%, rgb(183, 216, 208) 0%, transparent 74%), radial-gradient(576px 480px at 79.2% 34.3%, rgb(197, 219, 200) 0%, transparent 74%), radial-gradient(360px 336px at 24.3% 60%, rgb(180, 212, 182) 0%, transparent 74%), radial-gradient(504px 384px at 91% 65.7%, rgb(207, 227, 216) 0%, transparent 74%), radial-gradient(216px 216px at 54.9% 41.4%, rgb(213, 235, 196) 0%, transparent 74%), radial-gradient(168px 168px at 10.4% 27.1%, rgb(200, 227, 184) 0%, transparent 74%), radial-gradient(264px 240px at 49.3% 8.6%, rgb(185, 224, 210) 0%, transparent 74%), radial-gradient(336px 288px at 96.5% 8.6%, rgb(210, 228, 200) 0%, transparent 74%), radial-gradient(240px 216px at 10.4% 64.3%, rgb(213, 230, 214) 0%, transparent 74%), radial-gradient(312px 264px at 63.2% 67.1%, rgb(195, 220, 198) 0%, transparent 74%), radial-gradient(132px 132px at 38.5% 27.9%, rgb(198, 230, 196) 0%, transparent 74%), radial-gradient(288px 264px at 5.6% 44.3%, rgb(207, 224, 212) 0%, transparent 74%); }\n.hg-theme-face-dark { opacity: calc(1 - var(--hgb,0)); }\n.hg-theme-face-light { opacity: var(--hgb,0); }\n.hg-app .hg-card-controls button:hover { background: var(--chip); color: var(--label); }\n.hg-app .hg-card-status[style] { border-color: currentcolor !important; }\n#hg-sync-status { background-position-x:  !important; background-position-y:  !important; background-size:  !important; background-repeat:  !important; background-attachment:  !important; background-origin:  !important; background-clip:  !important; background-color:  !important; background-image: none !important; border: 1px solid color-mix(in srgb,rgba(255,255,255,.9) calc(var(--hgb)*100%),rgba(255,255,255,.18)) !important; color: color-mix(in srgb,color-mix(in srgb,#2b3a30 calc(var(--hgf)*100%),#d5ddd7) calc((1 - var(--hgk))*100%),var(--hgx)) !important; backdrop-filter: blur(20px) saturate(1.3) !important; border-radius: 980px !important; box-shadow: rgba(255, 255, 255, 0.4) 0px 1px 0px inset, rgba(8, 24, 14, 0.18) 0px 4px 14px !important; }\nhtml.hg-bright-on body:has(.hg-app.hg-metal), body:has(.hg-app.hg-metal) { background: rgb(242, 242, 244) !important; color: rgb(21, 21, 23) !important; }\n.hg-app.hg-metal { color-scheme: light; }\n.hg-app > .hg-container::before { content: \"\"; position: fixed; inset: 0px; pointer-events: none; z-index: -1; opacity: var(--hgm,0); will-change: opacity; transform: translateZ(0px); filter: blur(60px); background: radial-gradient(8rem 9rem at 48% 24%, rgb(175, 160, 172), transparent 85%), radial-gradient(11rem 7rem at 15% 48%, rgb(175, 177, 182), transparent 90%), radial-gradient(10rem 12rem at 88% 70%, rgb(194, 197, 203), transparent 85%), rgb(246, 246, 247); }\n.hg-app.hg-metal :is(.hg-toolbar-primary, .hg-trending) { border-radius: 26px; }\n#root .hg-app.hg-metal .hg-forlater { border-radius: 26px; }\n.hg-app .hg-card:not(.hg-card--nw) { isolation: isolate; background-color: var(--card-bg); background-image: var(--card-sheen); border-color: var(--card-edge); box-shadow: var(--spec),var(--depth),var(--card-m); transition: padding 0.24s, border-radius 0.24s; }\n.hg-app .hg-card:not(.hg-card--nw):not(.is-hidden):hover { background-color: var(--card-bg-h); }\n.hg-app .hg-card:not(.hg-card--nw)::before { content: \"\"; position: absolute; inset: 52px 10px 10px; z-index: -1; pointer-events: none; border-radius: 28px; border: 1px solid rgba(255, 255, 255, 0.52); background: linear-gradient(155deg, rgba(255, 255, 255, 0.72), transparent 45%), rgba(235, 235, 235, 0.75); box-shadow: rgba(255, 255, 255, 0.88) 0px 1px 1px inset; opacity: var(--hgm,0); }\n.hg-app .hg-card:not(.hg-card--nw)::after { content: \"\"; position: absolute; inset: 0px; z-index: -1; pointer-events: none; border-radius: inherit; opacity: calc(var(--hgm,0)*.1); background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.86' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%23777' filter='url(%23g)' d='M0 0h120v120H0z'/%3E%3C/svg%3E\"); }\n.hg-app .hg-card:not(.hg-card--nw) > .hg-card-head::before { content: \"\"; position: absolute; left: 50%; top: -60px; width: 68px; height: 44px; margin-left: -34px; pointer-events: none; opacity: var(--hgm,0); background: radial-gradient(circle at 11px 33px, rgba(0, 0, 0, 0.2) 0px, rgba(0, 0, 0, 0.2) 6px, transparent 7px), radial-gradient(circle at 57px 33px, rgba(0, 0, 0, 0.2) 0px, rgba(0, 0, 0, 0.2) 6px, transparent 7px); }\n.hg-app .hg-card:not(.hg-card--nw) > .hg-card-head::after { content: \"\"; position: absolute; left: 50%; top: -51px; width: 50px; height: 25px; margin-left: -25px; box-sizing: border-box; pointer-events: none; opacity: var(--hgm,0); border-width: 4px 4px 0px; border-style: solid solid none; border-color: transparent transparent currentcolor; border-image: none; border-radius: 13px 13px 2px 2px; background: linear-gradient(112deg, rgb(71, 75, 80) 0%, rgb(172, 178, 183) 13%, rgb(250, 251, 252) 24%, rgb(113, 119, 126) 34%, rgb(220, 224, 227) 48%, rgb(255, 255, 255) 58%, rgb(101, 107, 112) 76%, rgb(203, 208, 212) 90%, rgb(84, 88, 91)) border-box; mask: linear-gradient(rgb(255, 255, 255) 0px, rgb(255, 255, 255) 0px) padding-box exclude, linear-gradient(rgb(255, 255, 255) 0px, rgb(255, 255, 255) 0px); }\n.hg-app.hg-metal .hg-card:not(.hg-card--nw) { padding: 66px 22px 22px; border-radius: 36px; min-height: 244px; }\n.hg-app.hg-metal .hg-hidden-placeholder { border-radius: 36px; }\n.hg-app .hg-card-text { color: var(--label-card); }\n.hg-app .hg-card .hg-card-label { color: var(--label-card); }\n.hg-app.hg-metal :is(.hg-post-link, .hg-copy-button) { border-radius: 10px; }\n.hg-app.hg-metal .hg-post-link { font-weight: 650; }\n.hg-slot-history .hg-history-button::before { content: \"\"; position: absolute; inset: -1px; border-radius: inherit; z-index: -1; pointer-events: none; opacity: var(--hgm,0); background: radial-gradient(62% 40% at 26% 3%, rgba(255, 255, 255, 0.85), transparent 80%), radial-gradient(65% 30% at 72% 96%, rgba(245, 255, 255, 0.75), transparent 85%), linear-gradient(174deg, rgb(192, 201, 202) 0%, rgb(249, 255, 255) 13%, rgb(183, 194, 195) 35%, rgb(132, 146, 146) 46%, rgb(220, 228, 228) 53%, rgb(172, 185, 186) 76%, rgb(230, 238, 238) 100%); box-shadow: rgb(255, 255, 255) 0px 1px 1px inset, rgba(53, 71, 72, 0.5) 0px -1px 1px inset; }\n.hg-app.hg-metal .hg-slot-history .hg-history-button { border-color: rgb(137, 151, 153); font-weight: 650; text-shadow: rgba(255, 255, 255, 0.61) 0px 1px 0px; box-shadow: rgba(16, 28, 29, 0.22) 0px 2px 4px; color: rgb(23, 37, 38) !important; }\n.hg-app.hg-metal .hg-slot-history .hg-history-button:last-child { border-left: 1px solid rgb(137, 151, 153); }\n.hg-app.hg-metal .hg-slot-history .hg-history-button:not(:disabled):hover { filter: brightness(1.07); }\n.hg-app.hg-metal .hg-slot-history .hg-history-button:disabled { filter: saturate(0.4); }\nbody:has(.hg-app.hg-metal) #hg-sync-status { background: rgba(72, 72, 74, 0.92) !important; border-color: rgba(255, 255, 255, 0.22) !important; color: rgb(242, 242, 244) !important; }\n.hg-themes { position: absolute; top: 0px; right: 0px; z-index: 60; }\n.hg-app .hg-themes-btn { gap: 8px; min-height: 36px; padding: 6px 13px 6px 9px; font-weight: 600; user-select: none; touch-action: manipulation; }\n.hg-themes-dots { display: inline-flex; align-items: center; }\n.hg-themes-dots > i { width: 14px; height: 14px; border-radius: 50%; border: 1px solid rgba(0, 0, 0, 0.18); box-shadow: rgba(255, 255, 255, 0.6) 0px 1px 0px inset; }\n.hg-themes-dots > i + i { margin-left: -5px; }\n.hg-themes-chev { width: 7px; height: 7px; border-right: 1.6px solid; border-bottom: 1.6px solid; transform: translateY(-2px) rotate(45deg); opacity: 0.7; margin-left: 1px; transition: transform 0.16s; }\n.hg-themes-btn[aria-expanded=\"true\"] .hg-themes-chev { transform: translateY(1px) rotate(225deg); }\n.hg-tsw--white { background: radial-gradient(circle at 35% 30%, rgb(255, 255, 255), rgb(227, 235, 225) 70%, rgb(201, 216, 200)); }\n.hg-tsw--green { background: radial-gradient(circle at 35% 30%, rgb(95, 154, 114), rgb(42, 74, 54) 60%, rgb(19, 34, 26)); }\n.hg-tsw--metallic { background: linear-gradient(112deg, rgb(71, 75, 80) 0%, rgb(172, 178, 183) 13%, rgb(250, 251, 252) 24%, rgb(113, 119, 126) 34%, rgb(220, 224, 227) 48%, rgb(255, 255, 255) 58%, rgb(101, 107, 112) 76%, rgb(203, 208, 212) 90%, rgb(84, 88, 91)); }\n.hg-themes-menu { position: absolute; top: calc(100% + 8px); right: 0px; width: min(260px, -32px + 100vw); padding: 6px; border-radius: 18px; background: var(--glass-strong); border: 1px solid var(--edge); box-shadow: var(--spec),var(--depth); backdrop-filter: var(--blur); transform-origin: right top; animation: 0.14s ease-out 0s 1 normal none running hgMenuIn; }\n.hg-themes-head { padding: 7px 10px 5px; font-size: 11.5px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: var(--label2); }\n.hg-themes-item { display: flex; align-items: center; gap: 11px; width: 100%; min-height: 46px; padding: 7px 10px; border: 0px; border-radius: 12px; background: none; color: var(--label); font: inherit; text-align: left; cursor: pointer; }\n.hg-themes-item:not(:disabled):hover, .hg-themes-item:focus-visible { background: var(--chip); }\n.hg-themes-item[aria-checked=\"true\"] { background: var(--chip); box-shadow: inset 0 0 0 1px var(--edge-soft); }\n.hg-themes-item:disabled { cursor: default; opacity: 0.5; }\n.hg-themes-item .hg-tsw { flex: 0 0 auto; width: 26px; height: 26px; border-radius: 50%; border: 1px solid rgba(0, 0, 0, 0.16); box-shadow: rgba(255, 255, 255, 0.65) 0px 1px 0px inset, rgba(0, 0, 0, 0.12) 0px 1px 2px; }\n.hg-tsw--bright { display: inline-flex; align-items: center; justify-content: center; background: var(--chip); color: var(--label); }\n.hg-themes-txt { display: flex; flex-direction: column; gap: 1px; min-width: 0px; }\n.hg-themes-name { font-size: 13.5px; font-weight: 600; line-height: 1.25; color: var(--label); }\n.hg-themes-sub { font-size: 12px; line-height: 1.3; color: var(--label2); }\n.hg-themes-check { margin-left: auto; display: inline-flex; color: var(--green); }\n.hg-themes-sep { height: 1px; margin: 6px; background: var(--hair); }\n@media (max-width: 760px) {\n  .hg-title { padding-right: 144px; }\n  .hg-app .hg-themes-btn { padding: 6px 11px 6px 8px; }\n  .hg-app.hg-metal .hg-card:not(.hg-card--nw) { padding: 58px 16px 16px; border-radius: 30px; min-height: 0px; }\n  .hg-app .hg-card:not(.hg-card--nw)::before { inset: 46px 7px 7px; border-radius: 24px; }\n  .hg-app .hg-card:not(.hg-card--nw) > .hg-card-head::before { top: -54px; }\n  .hg-app .hg-card:not(.hg-card--nw) > .hg-card-head::after { top: -45px; }\n}\n.hg-app .hg-card { position: relative; }\n.hg-app:not(.hg-metal) .hg-card:not(.hg-card--nw) { padding-top: 24px; }\n.hg-app.hg-metal .hg-grip { top: 6px; width: 68px; height: 44px; border-radius: 12px; }\n.hg-app.hg-metal .hg-grip-bar { opacity: 0 !important; }\n.hg-app.hg-metal .hg-card:has(> .hg-grip:hover) > .hg-card-head::after { filter: brightness(1.1); }\n.hg-app.hg-metal .saved-grip::before { left: 11px; right: 11px; top: 5px; height: 14px; background: none; opacity: 1; border-width: 3px 3px 0px; border-style: solid solid none; border-color: rgb(182, 186, 189) rgb(133, 136, 138) currentcolor; border-image: none; border-radius: 8px 8px 1px 1px; box-shadow: rgb(255, 255, 255) 0px 1px 1px inset, rgb(255, 255, 255) 0px -1px 1px; }\n.hg-app.hg-silver :is(.hg-card, .hg-forlater-item) { --shell: #e3e4e6; --face: #ebebeb; --ink: #454548; --quiet: color-mix(in srgb,#ebebeb,white 26%); }\n.hg-app.hg-silver :is(.hg-card, .hg-forlater-item)[data-finish=\"blue\"] { --shell: #549cf5; --face: #b8d9ff; --ink: #30494d; --quiet: color-mix(in srgb,#b8d9ff,white 26%); }\n.hg-app.hg-silver .hg-card:not(.hg-card--nw) { padding: 70px 24px 24px; border-radius: 36px; color: var(--ink); backdrop-filter: blur(18px) saturate(1.24); transition: padding 0.24s, border-radius 0.24s, background-color 0.3s; border: 1px solid rgba(255, 255, 255, 0.55) !important; background: linear-gradient(135deg,rgba(255,255,255,.34),transparent 49%,rgba(255,255,255,.125)),color-mix(in srgb,var(--shell) 72%,transparent) !important; box-shadow: rgba(255, 255, 255, 0.87) 0px 2px 2px inset, rgba(0, 0, 0, 0.067) 0px -2px 3px inset, rgba(0, 0, 0, 0.067) 0px 2px 4px, rgba(0, 0, 0, 0.2) 0px 12px 29px -10px !important; }\n.hg-app.hg-silver .hg-card:not(.hg-card--nw)::before { inset: 54px 10px 10px; border-radius: 28px; border: 1px solid rgba(255, 255, 255, 0.52); opacity: 1; background: linear-gradient(155deg,rgba(255,255,255,.72),transparent 45%),color-mix(in srgb,var(--face) 75%,transparent); box-shadow: rgba(255, 255, 255, 0.88) 0px 1px 1px inset; }\n.hg-app.hg-silver .hg-card:not(.hg-card--nw) > .hg-card-head::before { top: -64px; }\n.hg-app.hg-silver .hg-card:not(.hg-card--nw) > .hg-card-head::after { top: -55px; }\n.hg-app.hg-silver .hg-card :is(.hg-card-text, .hg-card-label) { color: var(--ink) !important; }\n.hg-app.hg-silver .hg-card .hg-approve-button, .hg-app.hg-silver .hg-forlater-item .hg-approve-button { background: var(--quiet) !important; color: var(--ink) !important; border: 1px solid rgba(0, 0, 0, 0.133) !important; box-shadow: none !important; }\n.hg-app.hg-silver .hg-card[data-finish=\"blue\"] .hg-copy-button { background: var(--quiet); color: var(--ink); border-color: rgba(0, 0, 0, 0.133); }\n#root .hg-app.hg-silver .hg-forlater-item[data-sg] { isolation: isolate; color: var(--ink); backdrop-filter: blur(18px) saturate(1.24); border: 1px solid rgba(255, 255, 255, 0.55) !important; border-radius: 21px !important; background: linear-gradient(135deg,rgba(255,255,255,.34),transparent 49%,rgba(255,255,255,.125)),color-mix(in srgb,var(--shell) 72%,transparent) !important; box-shadow: rgba(255, 255, 255, 0.87) 0px 2px 2px inset, rgba(0, 0, 0, 0.067) 0px -2px 3px inset, rgba(0, 0, 0, 0.067) 0px 2px 4px, rgba(0, 0, 0, 0.2) 0px 12px 29px -10px !important; }\n#root .hg-app.hg-silver .hg-forlater-item[data-sg]::before { content: \"\"; position: absolute; inset: 20px 5px 5px; z-index: -1; pointer-events: none; border-radius: 16px; border: 1px solid rgba(255, 255, 255, 0.52); background: linear-gradient(155deg,rgba(255,255,255,.72),transparent 45%),color-mix(in srgb,var(--face) 75%,transparent); box-shadow: rgba(255, 255, 255, 0.88) 0px 1px 1px inset; }\n#root .hg-app.hg-silver .hg-forlater-item[data-sg] :is(.saved-label, .saved-preview, .saved-disclosure, .saved-card-toggle, .hg-forlater-text, .hg-forlater-topic, .hg-forlater-meta, .hg-forlater-dates, .hg-forlater-tag, .hg-forlater-remove) { color: var(--ink) !important; }\n#root .hg-app.hg-silver .hg-forlater-item[data-sg] .hg-forlater-text { font-size: 15px; line-height: 1.55; }\n.hg-tsw--silver { background: linear-gradient(135deg, rgb(251, 251, 252) 0%, rgb(212, 214, 218) 38%, rgb(159, 195, 243) 68%, rgb(84, 156, 245) 100%); }\n@media (max-width: 760px) {\n  .hg-app:not(.hg-metal) .hg-card:not(.hg-card--nw) { padding-top: 22px; }\n  .hg-app.hg-silver .hg-card:not(.hg-card--nw) { padding: 58px 16px 16px; border-radius: 30px; }\n  .hg-app.hg-silver .hg-card:not(.hg-card--nw)::before { inset: 46px 7px 7px; border-radius: 24px; }\n  .hg-app.hg-silver .hg-card:not(.hg-card--nw) > .hg-card-head::before { top: -54px; }\n  .hg-app.hg-silver .hg-card:not(.hg-card--nw) > .hg-card-head::after { top: -45px; }\n  .hg-app.hg-metal .hg-grip { top: 4px; }\n}\n#root .hg-app.hg-silver .plan-day .hg-forlater-item[data-sg]::before { inset: 18px 4px 4px; border-radius: 11px; }\n#root .hg-app.hg-silver .hg-forlater-item[data-sg] .saved-details > .hg-forlater-text { background: linear-gradient(rgba(255, 255, 255, 0.78), rgba(240, 243, 247, 0.62)); border-color: rgba(150, 160, 175, 0.38); box-shadow: rgb(255, 255, 255) 0px 1px 0px inset, rgba(140, 150, 165, 0.18) 0px -1px 0px inset, rgba(40, 50, 70, 0.08) 0px 1px 3px; }\n.hg-app .hg-card:not(.hg-card--nw) > .hg-card-head::before, .hg-app .hg-card:not(.hg-card--nw) > .hg-card-head::after { display: none !important; }\n.hg-app .hg-card[data-card-id] { cursor: grab; }\n.hg-app .hg-card[data-card-id] :is(.hg-card-text, button, a, input, textarea, select, label) { cursor: auto; }\n.hg-app .hg-card[data-card-id] :is(button, a, label) { cursor: pointer; }\n.hg-app .hg-card[data-card-id] .hg-card-text { cursor: text; }\n.hg-app.hg-metal .hg-card:not(.hg-card--nw) { padding-top: 36px !important; }\n.hg-app.hg-metal .hg-card:not(.hg-card--nw)::before { top: 16px !important; }\n.hg-app.hg-light .hg-imgs-item { background: rgba(255, 255, 255, 0.55); }\n#root .hg-app .hg-tooltip.hg-ctx-tip--xcard, #root .hg-app.hg-light .hg-tooltip.hg-ctx-tip--xcard, #root .hg-app.hg-metal .hg-tooltip.hg-ctx-tip--xcard, #root .hg-app.hg-silver .hg-tooltip.hg-ctx-tip--xcard { width: min(392px, -32px + 100vw); max-width: min(392px, -32px + 100vw); padding: 10px; border-radius: 16px; color-scheme: dark; background: rgb(22, 24, 28) !important; border: 1px solid rgb(47, 51, 54) !important; color: rgb(231, 233, 234) !important; box-shadow: rgba(255, 255, 255, 0.06) 0px 0px 0px 1px, rgba(0, 0, 0, 0.55) 0px 16px 44px !important; backdrop-filter: none !important; filter: none !important; }\n#root .hg-app .hg-ctx-tip--xcard .xc-card, #root .hg-app.hg-light .hg-ctx-tip--xcard .xc-card, #root .hg-app.hg-metal .hg-ctx-tip--xcard .xc-card, #root .hg-app.hg-silver .hg-ctx-tip--xcard .xc-card, #root .hg-app .hg-ctx-tip--xcard .xc-card:hover { background: rgb(0, 0, 0) !important; border: 1px solid rgb(47, 51, 54) !important; color: rgb(231, 233, 234) !important; box-shadow: rgba(255, 255, 255, 0.04) 0px 0px 0px 1px, rgba(0, 0, 0, 0.28) 0px 8px 24px !important; backdrop-filter: none !important; filter: none !important; text-shadow: none !important; text-decoration: none !important; }\n#root .hg-app .hg-ctx-tip--xcard .hg-copy-button, #root .hg-app.hg-light .hg-ctx-tip--xcard .hg-copy-button, #root .hg-app.hg-metal .hg-ctx-tip--xcard .hg-copy-button, #root .hg-app.hg-silver .hg-ctx-tip--xcard .hg-copy-button { margin-top: 8px; background: rgb(30, 32, 36) !important; color: rgb(231, 233, 234) !important; border: 1px solid rgb(62, 65, 68) !important; box-shadow: none !important; filter: none !important; text-shadow: none !important; }\n#root .hg-app .xc-card, #root .hg-app.hg-light .xc-card, #root .hg-app.hg-metal .xc-card, #root .hg-app.hg-silver .xc-card { background: rgb(0, 0, 0) !important; border: 1px solid rgb(47, 51, 54) !important; color: rgb(231, 233, 234) !important; box-shadow: rgba(255, 255, 255, 0.04) 0px 0px 0px 1px, rgba(0, 0, 0, 0.28) 0px 8px 24px !important; backdrop-filter: none !important; filter: none !important; text-decoration: none !important; }\n.hg-app.hg-rx .hg-themes-btn, .hg-app.hg-rx .hg-button.hg-themes-btn { box-shadow: none !important; backdrop-filter: none !important; }\n.hg-app.hg-rx-dark .hg-themes-btn { background: rgb(0, 0, 0) !important; border-color: rgb(47, 51, 54) !important; color: rgb(231, 233, 234) !important; }\n.hg-app.hg-rx-light .hg-themes-btn { background: rgb(255, 255, 255) !important; border-color: rgb(207, 217, 222) !important; color: rgb(15, 20, 25) !important; }\n.hg-app.hg-rx-dark .hg-themes-menu { background: rgb(0, 0, 0) !important; border-color: rgb(47, 51, 54) !important; color: rgb(231, 233, 234) !important; }\n.hg-app.hg-rx-light .hg-themes-menu { background: rgb(255, 255, 255) !important; border-color: rgb(207, 217, 222) !important; color: rgb(15, 20, 25) !important; }\n.hg-app.hg-light .hg-ip-fpill-on, .hg-app.hg-metal .hg-ip-fpill-on { background: color-mix(in srgb, rgb(29, 155, 240) 14%, rgba(255, 255, 255, 0.7) 86%); }\n#root .hg-app.hg-silver .hg-ip-fpill { border-color: rgba(255, 255, 255, 0.75); background: linear-gradient(rgba(255, 255, 255, 0.72), rgba(232, 236, 242, 0.5)); }\n#root .hg-app.hg-silver .hg-ip-fpill-on { border-color: color-mix(in srgb, rgb(29, 155, 240) 60%, rgba(255, 255, 255, 0.8) 40%); background: linear-gradient(color-mix(in srgb, rgb(29, 155, 240) 16%, rgba(255, 255, 255, 0.85) 84%), color-mix(in srgb, rgb(29, 155, 240) 22%, rgba(226, 236, 248, 0.7) 78%)); }\n.hg-app.hg-light .hg-ip-ctx a { color: rgb(11, 107, 203); }\n.hg-uni-history .hg-history-button::before { content: \"\"; position: absolute; inset: -1px; border-radius: inherit; z-index: -1; pointer-events: none; opacity: var(--hgm,0); background: radial-gradient(62% 40% at 26% 3%, rgba(255, 255, 255, 0.85), transparent 80%), radial-gradient(65% 30% at 72% 96%, rgba(245, 255, 255, 0.75), transparent 85%), linear-gradient(174deg, rgb(192, 201, 202) 0%, rgb(249, 255, 255) 13%, rgb(183, 194, 195) 35%, rgb(132, 146, 146) 46%, rgb(220, 228, 228) 53%, rgb(172, 185, 186) 76%, rgb(230, 238, 238) 100%); box-shadow: rgb(255, 255, 255) 0px 1px 1px inset, rgba(53, 71, 72, 0.5) 0px -1px 1px inset; }\n.hg-app.hg-metal .hg-uni-history .hg-history-button { border-color: rgb(137, 151, 153); box-shadow: rgba(16, 28, 29, 0.22) 0px 2px 4px, rgba(16, 28, 29, 0.18) 0px 6px 18px; color: rgb(23, 37, 38) !important; }\n.hg-app.hg-metal .hg-uni-history .hg-history-button:last-child { border-left: 1px solid rgb(137, 151, 153); }\n.hg-app.hg-metal .hg-uni-history .hg-history-button:not(:disabled):hover { filter: brightness(1.07); }\n.hg-app.hg-metal .hg-uni-history .hg-history-button:disabled { filter: saturate(0.4); }\n.hg-app.hg-light .hg-uni-history .hg-history-button { background-color: rgba(255, 255, 255, 0.78); }\n.hg-themes { display: flex; align-items: center; gap: 8px; }\n.hg-app.hg-metal .hg-logo-btn { background: linear-gradient(174deg, rgb(230, 238, 238) 0%, rgb(183, 194, 195) 45%, rgb(220, 228, 228) 100%); border-color: rgb(137, 151, 153); color: rgb(23, 37, 38); }\n.hg-app.hg-light .hg-nav-side { background: rgba(255, 255, 255, 0.82); }\n.hg-app.hg-metal .hg-nav-side { background: rgba(236, 238, 239, 0.92); border-left-color: rgb(169, 180, 181); color: rgb(23, 37, 38); }\n.hg-themes { left: 0px; right: auto; }\n.hg-app.hg-metal .hg-nav-side { border-right-color: rgb(169, 180, 181); }\n.hg-themes { position: fixed; top: 22px; left: 16px; right: auto; z-index: 960; }\n.hg-nav-themes { display: flex; flex-direction: column; gap: 4px; padding: 5px; border-radius: 18px; background: var(--glass); border: 1px solid var(--edge-soft); }\n.hg-nav-themes .hg-themes-item { min-height: 44px; }\n.hg-nav-bright { display: flex; align-items: center; gap: 9px; padding: 8px 10px 6px; color: var(--label2); }\n.hg-nav-bright input[type=\"range\"] { flex: 1 1 auto; min-width: 0px; margin: 0px; accent-color: rgb(34, 211, 238); height: 22px; cursor: pointer; }\n.hg-nav-bright output { min-width: 36px; text-align: right; font-size: 12px; font-variant-numeric: tabular-nums; color: var(--label); }\n.hg-nav-bright.is-off { opacity: 0.5; }\n.hg-nav-bright.is-off input[type=\"range\"] { cursor: default; }\n.hg-nav-bright-note { font-size: 11.5px; color: var(--label2); padding: 0px 10px 6px; }\n\n#root .hg-app.hg-silver .hg-card:not(.hg-card--nw),\n#root .hg-app.hg-metal .hg-card:not(.hg-card--nw){border-radius:36px!important}\n#root .hg-app.hg-silver .hg-card:not(.hg-card--nw)::before,\n#root .hg-app.hg-metal .hg-card:not(.hg-card--nw)::before{border-radius:28px!important}\n#root .hg-app .hg-post-link{\n  background:#1d1f23!important;color:#f5f6f7!important;border-color:#1d1f23!important;\n  border-radius:12px!important;box-shadow:none!important;\n}\n#root .hg-app .hg-post-link:hover{background:#2c3036!important;color:#fff!important}\n#root .hg-app.hg-silver .hg-post-link,\n#root .hg-app.hg-metal .hg-post-link,\n#root .hg-app.hg-light .hg-post-link{background:#1d1f23!important;color:#f4f5f6!important}\n.hub-theme-hide{display:none!important}\n.hg-themes-check[hidden]{display:none!important}\n.hub-theme-item .hg-themes-check{margin-left:auto}\n#hub-nav-sidebar .hg-nav-themes.hub-theme-list{display:flex;flex-direction:column;gap:4px;padding:5px;border-radius:18px}\n";
    var HUB_THEMES = [
      {id:'white', name:'White', sub:'Light frosted glass'},
      {id:'green', name:'Green', sub:'Dark sage glass'},
      {id:'metallic', name:'Metallic', sub:'Brushed silver tiles'},
      {id:'silver', name:'Silver Glass', sub:'Frosted silver · blue when approved'}
    ];
    function hubThemeKey(id) { return 'drafts-hub-board-theme-' + id; }
    function hubThemeRead(id) {
      try { var v = localStorage.getItem(hubThemeKey(id)); if (v === 'white' || v === 'green' || v === 'metallic' || v === 'silver') return v; } catch (e) {}
      return 'silver';
    }
    function hubThemeWrite(id, v) { try { localStorage.setItem(hubThemeKey(id), v); } catch (e) {} }
    function hubApplyThemeChoice(doc, id, choice) {
      var app = doc.querySelector('.hg-app'); if (!app) return;
      app.classList.remove('hg-metal', 'hg-silver');
      var win = doc.defaultView;
      var B = win && win.__hgBrightness;
      doc.documentElement.classList.add('hg-bright-on');
      if (choice === 'metallic') { app.classList.add('hg-metal', 'hg-light'); if (B && B.set) B.set(100); }
      else if (choice === 'silver') { app.classList.add('hg-silver', 'hg-light'); if (B && B.set) B.set(100); }
      else if (choice === 'green') { app.classList.remove('hg-light'); if (B && B.set) B.set(0); }
      else { app.classList.add('hg-light'); if (B && B.set) B.set(100); }
      hubThemeWrite(id, choice);
      hubPaintThemeList(doc, id);
    }
    function hubPaintThemeList(doc, id) {
      var side = doc.getElementById('hub-nav-sidebar'); if (!side) return;
      var cur = hubThemeRead(id);
      side.querySelectorAll('.hub-theme-item').forEach(function (b) {
        b.setAttribute('aria-checked', b.getAttribute('data-theme') === cur ? 'true' : 'false');
        var ck = b.querySelector('.hg-themes-check');
        if (ck) ck.hidden = b.getAttribute('data-theme') !== cur;
      });
      var range = side.querySelector('.hub-theme-bright input');
      var out = side.querySelector('.hub-theme-bright output');
      var wrap = side.querySelector('.hub-theme-bright');
      var B = doc.defaultView && doc.defaultView.__hgBrightness;
      var val = B && B.get ? B.get() : 100;
      if (range && doc.activeElement !== range) range.value = String(val);
      if (out) out.textContent = val + '%';
      if (wrap) wrap.classList.toggle('is-off', cur === 'metallic' || cur === 'silver');
      if (range) range.disabled = cur === 'metallic' || cur === 'silver';
    }
    function applyHubThemes(id) {
      var board = EXT || id;
      if (board === 'hugeicons') return;
      var doc = EXT ? document : iframeDoc(frames[id]); if (!doc || !doc.body) return;
      if (doc.getElementById('hg-nav-sidebar')) return;
      var side = doc.getElementById('hub-nav-sidebar'); if (!side) return;
      if (!doc.getElementById('hub-theme-pack')) {
        var st = doc.createElement('style'); st.id = 'hub-theme-pack'; st.textContent = HUB_THEME_CSS;
        (doc.head || doc.documentElement).appendChild(st);
      }
      var host = side.querySelector('.hg-nav-themes'); if (!host) return;
      host.classList.add('hub-theme-list');
      var bg = doc.querySelector('.hg-bgpick'); if (bg) bg.classList.add('hub-theme-hide');
      var br = doc.querySelector('.hg-bright-btn');
      var brHost = br && ((br.closest && br.closest('.hg-bright-wrap')) || br);
      if (brHost) brHost.classList.add('hub-theme-hide');
      if (!host.querySelector('.hub-theme-item')) {
        HUB_THEMES.forEach(function (t) {
          var b = doc.createElement('button');
          b.type = 'button'; b.className = 'hg-themes-item hub-theme-item'; b.setAttribute('role', 'radio');
          b.setAttribute('data-theme', t.id);
          b.innerHTML = '<span class="hg-tsw hg-tsw--' + t.id + '" aria-hidden="true"></span><span class="hg-themes-txt"><span class="hg-themes-name"></span><span class="hg-themes-sub"></span></span><span class="hg-themes-check" aria-hidden="true">✓</span>';
          b.querySelector('.hg-themes-name').textContent = t.name;
          b.querySelector('.hg-themes-sub').textContent = t.sub;
          b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); hubApplyThemeChoice(doc, board, t.id); });
          host.appendChild(b);
        });
        var sep = doc.createElement('div'); sep.className = 'hg-themes-sep'; sep.setAttribute('role', 'separator'); host.appendChild(sep);
        var bright = doc.createElement('div'); bright.className = 'hg-nav-bright hub-theme-bright';
        bright.innerHTML = '<span aria-hidden="true">☀</span><input type="range" min="0" max="100" step="1" aria-label="Brightness"><output>100%</output>';
        bright.querySelector('input').addEventListener('input', function (e) {
          var B = doc.defaultView && doc.defaultView.__hgBrightness;
          var v = Number(e.target.value);
          if (B && B.set) B.set(v);
          var out = bright.querySelector('output'); if (out) out.textContent = v + '%';
          var app = doc.querySelector('.hg-app');
          if (app) app.classList.toggle('hg-light', v >= 50);
        });
        host.appendChild(bright);
      }
      var choice = hubThemeRead(board);
      var app = doc.querySelector('.hg-app');
      var wantMetal = choice === 'metallic', wantSilver = choice === 'silver';
      if (app && (app.classList.contains('hg-metal') !== wantMetal || app.classList.contains('hg-silver') !== wantSilver || (choice === 'white' && !app.classList.contains('hg-light')) || (choice === 'green' && app.classList.contains('hg-light')))) {
        hubApplyThemeChoice(doc, board, choice);
      } else {
        hubPaintThemeList(doc, board);
      }
    }

    function applyMovesUnguarded(id) {
      var doc = iframeDoc(frames[id]);
      if (!doc || !doc.body) return;
      injectMoveStyles(doc);
      applySlots(id);
      applyMine(id);
      decorateMenus(id);
      syncUndoButtons(id);
      try { apprReconcileOpenDay(id); apprRefreshNative(id); applyApproved(id); } catch (eA) {}
      try { applyDayTabs(id); } catch (eD) {}
      try { applyCalendar(id); } catch (eC) {}
      try { applyPlanBox(id); } catch (eP) {}
      try { applyHiddenSlots(id); } catch (eH) {}
      try { applyDayPicker(id); } catch (eK) {}
      try { applyCleanNav(id); applyDayPicker(id); } catch (eN) {}
      try { applyBoards(id); } catch (eB) {}
      try { applyBoardLogos(id); } catch (eL) {}
      try { applyHubThemes(id); } catch (eT) {}
      var list = activeMoves();
      var inbound = list.filter(function (m) { return m.to === id; });
      var outbound = list.filter(function (m) { return m.from === id; });
      var hostsNeed = inbound.length > 0;
      if (hostsNeed) {
        openForLater(id);
        for (var i = 0; i < inbound.length; i++) {
          var move = inbound[i];
          var host = laterHostFor(doc, move);
          if (!host) host = laterHost(doc);
          if (!host) continue;
          var existing = doc.querySelector('[data-hub-move-id="' + move.id + '"]');
          if (existing && !existing.hasAttribute('data-sg')) {
            var repl = renderMovedItem(doc, move, id);
            existing.parentNode.replaceChild(repl, existing);
            existing = repl;
          }
          if (existing) {
            placeMovedNode(host, existing);
            continue;
          }
          placeMovedNode(host, renderMovedItem(doc, move, id));
        }
      }
      var stale = doc.querySelectorAll('[data-hub-move-id]');
      for (var s = 0; s < stale.length; s++) {
        var sid = stale[s].getAttribute('data-hub-move-id');
        var still = inbound.some(function (m) { return m.id === sid; });
        if (!still) stale[s].remove();
      }
      var marked = doc.querySelectorAll('[data-hub-moved]');
      for (var k = 0; k < marked.length; k++) {
        var mid = marked[k].getAttribute('data-hub-moved');
        if (!outbound.some(function (m) { return m.id === mid; })) unmarkSourceCard(doc, mid);
      }
      for (var o = 0; o < outbound.length; o++) markSourceCard(doc, outbound[o]);
    }

    function refreshBoard(id) {
      if (!validId(id)) return;
      installMoveHooks(id);
      applyMoves(id);
    }

    function installMoveHooks(id) {
      var iframe = frames[id];
      var doc = iframeDoc(iframe);
      if (!doc || !doc.documentElement) return;
      if (doc.URL === 'about:blank') return;
      injectMoveStyles(doc);
      injectMineStyles(doc);
      if (doc.documentElement.getAttribute('data-hub-move') === '1') return;
      doc.documentElement.setAttribute('data-hub-move', '1');
      doc.addEventListener('pointerdown', function (e) { onCardPointerDown(id, e); }, true);
      doc.addEventListener('click', rxTap, true);
      doc.addEventListener('click', function (e) { onBoardUndoClick(id, e); }, true);
      doc.addEventListener('click', function (e) { onNativeApproveClick(id, e); }, true);
      doc.addEventListener('click', function (e) {
        var t = e.target, qb = t && t.closest ? t.closest('.hg-quote-toggle') : null;
        if (!qb || qb.closest('.hub-dot-card, .hub-approved')) return;
        setTimeout(function () { try { applyApproved(id); } catch (x) {} }, 250);
      }, true);
      doc.addEventListener('pointerdown', function (e) {
        if (e.button != null && e.button !== 0) return;
        var t = e.target;
        if (!t || !t.closest) return;
        var grip = t.closest('.hub-moved-item .saved-grip');
        if (!grip) return;
        var art = grip.closest('.hub-moved-item');
        if (!art) return;
        e.preventDefault();
        e.stopPropagation();
        startCalDrag(id, art, e);
      }, true);
      doc.addEventListener('pointermove', function (e) { if (drag) { var p = eventPoint(e); onDragMove(p.x, p.y); } }, true);
      doc.addEventListener('pointerup', function (e) { if (drag) onWinUp(e); }, true);
      doc.addEventListener('pointercancel', function (e) { if (drag) onWinUp(e); }, true);
      doc.addEventListener('pointerdown', function (e) {
        var t = e.target;
        if (t && t.closest && t.closest('.hub-move-btn, .hub-move, .hub-add-tile, .hub-mine-del, .hub-mine-textarea, .hub-uslot-textarea, .hub-uslot-name, .hub-uslot-ctx, .hub-uslot-link, .hub-uslot-note, .hub-uslot-btn, .hub-add-slot')) e.stopPropagation();
      }, true);
      doc.addEventListener('click', function (e) {
        var t = e.target;
        if (t && t.closest && t.closest('.hg-day-tab')) {
          setTimeout(function () { applyMoves(id); }, 50);
        }
        var btn = t && t.closest ? t.closest('.hub-move-btn') : null;
        if (btn) {
          e.preventDefault();
          e.stopPropagation();
          if (e.stopImmediatePropagation) e.stopImmediatePropagation();
          var card = btn.closest('.hg-card[data-card-id], .hg-card.hub-mine-card, .hg-forlater-item[data-forlater-uid]');
          if (card && !card.hasAttribute('data-hub-moved') && !card.classList.contains('hub-moved-item')) {
            openMoveMenu(id, card, btn);
          }
          return;
        }
        closeMoveMenu();
      }, true);
      doc.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape' && e.key !== 'Esc') return;
        var menu = document.getElementById('hub-move-menu');
        if (!menu || menu.hidden) return;
        e.preventDefault();
        closeMoveMenu();
      }, true);
      if (!(movesMo[id] && movesMo[id].doc === doc && movesMo[id].root === doc.documentElement)) {
        if (movesMo[id] && movesMo[id].mo) {
          try { movesMo[id].mo.disconnect(); } catch (e2) {}
        }
        if (movesMo[id] && movesMo[id].timer) clearTimeout(movesMo[id].timer);
        var mo = new MutationObserver(function (records) {
          var rec = movesMo[id];
          if (!rec) return;
          if (records && !records.some(boardMutationMatters)) return;
          if (rec.applying) { rec.dirty = true; return; }
          if (rec.timer) return;
          rec.timer = setTimeout(function tick() {
            rec.timer = 0;
            rec.applying = true;
            rec.dirty = false;
            try { applyMoves(id); } finally {
              rec.applying = false;
              if (rec.dirty && !rec.timer) rec.timer = setTimeout(tick, 200);
            }
          }, 200);
        });
        mo.observe(doc.documentElement, { childList: true, subtree: true });
        movesMo[id] = { mo: mo, doc: doc, root: doc.documentElement, timer: 0, applying: false, dirty: false };
      }
    }

    function showToast(message, actionLabel, onAction) {
      var el = document.getElementById('hub-toast');
      if (!el) return;
      el.innerHTML = '';
      var span = document.createElement('span');
      span.textContent = message;
      el.appendChild(span);
      if (actionLabel && onAction) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = actionLabel;
        btn.addEventListener('click', function () { hideToast(); onAction(); });
        el.appendChild(btn);
      }
      el.classList.add('is-on');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(hideToast, 8000);
    }
    function hideToast() {
      var el = document.getElementById('hub-toast');
      if (el) el.classList.remove('is-on');
      clearTimeout(toastTimer);
    }

    function performMove(payload, toId, opts) {
      opts = opts || {};
      if (!payload || !payload.text || !validId(toId) || payload.from === toId) return null;
      var move = {
        id: 'm' + Date.now().toString(36) + '-' + (payload.textHash || hashText(payload.text)).slice(0, 8) + '-' + payload.from + '-' + toId,
        from: payload.from,
        to: toId,
        date: payload.date || dhakaToday(),
        cardId: payload.cardId || '',
        text: payload.text,
        textHash: payload.textHash || hashText(payload.text),
        label: payload.label || '',
        post: payload.post || '',
        type: payload.type || '',
        slot: payload.slot || '',
        sourceUrl: payload.sourceUrl || '',
        quote: !!payload.quote,
        quoteUrl: payload.quoteUrl || '',
        savedAt: Date.now(),
        undoneAt: null
      };
      var moves = readMoves();
      moves.push(move);
      writeMoves(moves);
      logEvent({ b: payload.from, d: move.date, s: '', r: move.cardId || '', k: 'moved', v: toId, n: clipStr(move.post || move.text, 60) });
      lastUndoId = move.id;
      applyMoves(payload.from);
      if (opts.openTarget) {
        activate(toId, true);
        openForLater(toId);
      }
      applyMoves(toId);
      if (opts.toast) {
        showToast('Moved to ' + tabLabel(toId) + ' · For later', 'Undo', function () { undoMove(move.id, { toast: false }); });
      }
      return move;
    }

    function undoMove(moveId, opts) {
      opts = opts || {};
      var moves = readMoves();
      var found = null;
      for (var i = 0; i < moves.length; i++) {
        if (moves[i].id === moveId) {
          moves[i].undoneAt = Date.now();
          found = moves[i];
          break;
        }
      }
      if (!found) return false;
      writeMoves(moves);
      logEvent({ b: found.from, d: found.date, s: '', r: found.cardId || '', k: 'move_undone', v: found.to, n: clipStr(found.post || found.text, 60) });
      applyMoves(found.from);
      applyMoves(found.to);
      if (opts.toast !== false) {
        showToast('Moved back to ' + tabLabel(found.from));
        activate(found.from, true);
      }
      return true;
    }

    function neighbor(id, dir) {
      var ids = tabIds();
      var i = ids.indexOf(id);
      if (i < 0) return null;
      var j = i + dir;
      if (j < 0 || j >= ids.length) return null;
      return ids[j];
    }

    function clearDragTimers() {
      if (tabTimer) { clearTimeout(tabTimer); tabTimer = null; }
      if (edgeTimer) { clearTimeout(edgeTimer); edgeTimer = null; }
    }

    function eventPoint(e) {
      var view = e && e.view;
      if (view && view !== window && view.frameElement) {
        var ir = view.frameElement.getBoundingClientRect();
        return { x: e.clientX + ir.left, y: e.clientY + ir.top };
      }
      return { x: e.clientX, y: e.clientY };
    }
    function tabFromPoint(x, y) {
      var tabs = document.querySelectorAll('.hub-tab');
      for (var i = 0; i < tabs.length; i++) {
        var r = tabs[i].getBoundingClientRect();
        if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) {
          return tabs[i].id.replace(/^tab-/, '');
        }
      }
      return null;
    }

    function laterFromPoint(id, x, y) {
      var iframe = frames[id];
      var doc = iframeDoc(iframe);
      if (!iframe || !doc) return null;
      var ir = iframe.getBoundingClientRect();
      var ix = x - ir.left;
      var iy = y - ir.top;
      if (ix < 0 || iy < 0 || ix > ir.width || iy > ir.height) return null;
      var el = null;
      try { el = doc.elementFromPoint(ix, iy); } catch (e) { return null; }
      if (!el || !el.closest) return null;
      return el.closest('.plan-inbox, .hg-forlater, [data-plan-day]');
    }

    function setTabDropStyles(overId) {
      TABS.forEach(function (tab) {
        var btn = document.getElementById('tab-' + tab.id);
        if (!btn) return;
        btn.classList.toggle('is-drop', !!(drag && tab.id !== (drag.payload && drag.payload.from)));
        btn.classList.toggle('is-drop-over', !!(overId && tab.id === overId));
      });
    }

    function setEdgeArmed(side) {
      var left = document.getElementById('hub-edge-left');
      var right = document.getElementById('hub-edge-right');
      if (left) left.classList.toggle('is-armed', side === 'left');
      if (right) right.classList.toggle('is-armed', side === 'right');
    }

    function switchDuringDrag(toId) {
      if (!validId(toId) || !drag) return;
      if (toId === active) return;
      drag.switchedTo = toId;
      activate(toId, false);
      openForLater(toId);
      applyMoves(toId);
    }

    function updateGhost(x, y) {
      var ghost = document.getElementById('hub-drag-ghost');
      if (!ghost) return;
      ghost.style.left = Math.max(8, x + 14) + 'px';
      ghost.style.top = Math.max(8, y + 16) + 'px';
    }


    function releaseBoardPointers(id, pointerId) {
      var doc = iframeDoc(frames[id]);
      if (!doc) return;
      var ids = pointerId != null && pointerId !== undefined ? [pointerId] : [0, 1, 2];
      var nodes = [doc.documentElement, doc.body];
      try {
        var extra = doc.querySelectorAll('.hg-grip, .saved-grip, .hg-card, .hg-forlater-item, .floating-draft, .saved-floating');
        for (var i = 0; i < extra.length; i++) nodes.push(extra[i]);
      } catch (e) {}
      for (var n = 0; n < nodes.length; n++) {
        var el = nodes[n];
        if (!el || !el.releasePointerCapture) continue;
        for (var j = 0; j < ids.length; j++) {
          try {
            if (!el.hasPointerCapture || el.hasPointerCapture(ids[j])) el.releasePointerCapture(ids[j]);
          } catch (e2) {}
        }
      }
      try { doc.body.classList.remove('hg-dragging'); } catch (e4) {}
      try {
        var floats = doc.querySelectorAll('.saved-floating, .floating-draft');
        for (var k = 0; k < floats.length; k++) floats[k].remove();
      } catch (e5) {}
    }

    function promoteDrag() {
      if (!drag || drag.live) return;
      drag.live = true;
      document.body.classList.add('hub-dragging');
      var layer = document.getElementById('hub-drag-layer');
      var ghost = document.getElementById('hub-drag-ghost');
      if (layer) {
        layer.hidden = false;
        layer.addEventListener('pointermove', onWinMove, true);
        layer.addEventListener('pointerup', onWinUp, true);
        layer.addEventListener('pointercancel', onWinUp, true);
      }
      if (ghost) {
        ghost.hidden = false;
        var p = drag.payload;
        ghost.innerHTML = '';
        var sm = document.createElement('small');
        sm.textContent = 'Move to another board’s For later';
        ghost.appendChild(sm);
        var tx = document.createElement('div');
        tx.textContent = (p.text || '').slice(0, 220);
        ghost.appendChild(tx);
      }
      setTabDropStyles(null);
      if (drag && drag.payload) releaseBoardPointers(drag.payload.from, drag.pointerId);
    }

    function endDrag(commit) {
      var state = drag;
      drag = null;
      clearDragTimers();
      setEdgeArmed(null);
      setTabDropStyles(null);
      document.body.classList.remove('hub-dragging');
      var layer = document.getElementById('hub-drag-layer');
      var ghost = document.getElementById('hub-drag-ghost');
      if (layer) layer.hidden = true;
      if (ghost) ghost.hidden = true;
      var pid = state && state.pointerId;
      var fromId = state && state.payload && state.payload.from;
      TABS.forEach(function (tab) { releaseBoardPointers(tab.id, pid); });
      if (fromId) releaseBoardPointers(fromId, pid);
      TABS.forEach(function (tab) { clearLaterHighlights(iframeDoc(frames[tab.id])); });
      if (!state || !commit || !state.payload) return;
      var toId = commit.to;
      if (!validId(toId) || toId === state.payload.from) return;
      var move = performMove(state.payload, toId, { openTarget: true, toast: true });
      if (move) openForLater(toId);
    }

    function onDragMove(x, y) {
      if (!drag) return;
      var iframe = frames[active];
      var ir = iframe ? iframe.getBoundingClientRect() : null;
      var overTab = tabFromPoint(x, y);
      var insideIframe = !!(ir && x >= ir.left && x <= ir.right && y >= ir.top && y <= ir.bottom);
      if (!drag.live) {
        var nearEdge = x <= EDGE_ZONE || x >= window.innerWidth - EDGE_ZONE;
        var leftIframe = ir && (x < ir.left - 2 || x > ir.right + 2 || y < ir.top - 2 || y > ir.bottom + 2);
        if (overTab || nearEdge || leftIframe) promoteDrag();
        else return;
      }
      updateGhost(x, y);
      if (overTab) {
        setEdgeArmed(null);
        if (edgeTimer) { clearTimeout(edgeTimer); edgeTimer = null; }
        drag.edgeSide = null;
        setTabDropStyles(overTab);
        if (overTab !== active) {
          if (drag.hoverTab !== overTab) {
            drag.hoverTab = overTab;
            if (tabTimer) clearTimeout(tabTimer);
            tabTimer = setTimeout(function () {
              tabTimer = null;
              if (drag && drag.hoverTab === overTab) switchDuringDrag(overTab);
            }, TAB_DWELL);
          }
        } else if (tabTimer) {
          clearTimeout(tabTimer); tabTimer = null;
        }
        TABS.forEach(function (tab) { clearLaterHighlights(iframeDoc(frames[tab.id])); });
        drag.drop = { type: 'tab', to: overTab };
        return;
      }
      drag.hoverTab = null;
      if (tabTimer) { clearTimeout(tabTimer); tabTimer = null; }
      setTabDropStyles(null);

      var side = null;
      if (x <= EDGE_ZONE && neighbor(active, -1)) side = 'left';
      else if (x >= window.innerWidth - EDGE_ZONE && neighbor(active, 1)) side = 'right';
      setEdgeArmed(side);
      if (side) {
        if (drag.edgeSide !== side) {
          drag.edgeSide = side;
          if (edgeTimer) clearTimeout(edgeTimer);
          edgeTimer = setTimeout(function tick() {
            edgeTimer = null;
            if (!drag || drag.edgeSide !== side) return;
            var next = neighbor(active, side === 'left' ? -1 : 1);
            if (!next) { setEdgeArmed(null); drag.edgeSide = null; return; }
            switchDuringDrag(next);
            if (drag && ((side === 'left' && neighbor(active, -1)) || (side === 'right' && neighbor(active, 1)))) {
              edgeTimer = setTimeout(tick, EDGE_DWELL);
            } else {
              setEdgeArmed(neighbor(active, side === 'left' ? -1 : 1) ? side : null);
              if (!neighbor(active, side === 'left' ? -1 : 1)) drag.edgeSide = null;
            }
          }, EDGE_DWELL);
        }
      } else {
        drag.edgeSide = null;
        if (edgeTimer) { clearTimeout(edgeTimer); edgeTimer = null; }
      }

      var laterEl = laterFromPoint(active, x, y);
      TABS.forEach(function (tab) { clearLaterHighlights(iframeDoc(frames[tab.id])); });
      if (laterEl && active !== drag.payload.from) {
        laterEl.classList.add('is-hub-drop');
        drag.drop = { type: 'later', to: active };
      } else {
        drag.drop = side ? null : null;
        if (!laterEl) drag.drop = null;
      }
    }

    function onDragUp(x, y) {
      if (!drag) return;
      if (!drag.live) { endDrag(null); return; }
      var overTab = tabFromPoint(x, y);
      if (overTab && overTab !== drag.payload.from) { endDrag({ to: overTab }); return; }
      var laterEl = laterFromPoint(active, x, y);
      if (laterEl && active !== drag.payload.from) { endDrag({ to: active }); return; }
      if (drag.drop && drag.drop.to && drag.drop.to !== drag.payload.from) { endDrag({ to: drag.drop.to }); return; }
      endDrag(null);
    }

    function onCardPointerDown(id, e) {
      if (EXT) return;                               // dragging cards onto other boards needs the hub's tab bar
      if (e.button != null && e.button !== 0) return;
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest('button, a, input, textarea, select, label, .hub-move, .hg-later-button, .hg-quote-toggle, .hg-edit-button, .hg-hide-button, .hg-approve-button')) return;
      var card = t.closest('.hg-card[data-card-id], .hg-card.hub-mine-card, .hg-forlater-item[data-forlater-uid]');
      if (!card || card.classList.contains('hub-moved-item') || card.hasAttribute('data-hub-moved')) return;
      var viaGrip = !!t.closest('.hg-grip, .saved-grip');
      if (!viaGrip && t.closest('.hg-card-controls')) return;
      var payload = captureCard(id, card);
      if (!payload || !payload.text) return;
      drag = {
        payload: payload,
        live: false,
        startX: e.clientX,
        startY: e.clientY,
        hoverTab: null,
        edgeSide: null,
        drop: null,
        switchedTo: null,
        pointerId: e.pointerId
      };
      // Parent listeners catch the pointer once it leaves the iframe.
      window.addEventListener('pointermove', onWinMove, true);
      window.addEventListener('pointerup', onWinUp, true);
      window.addEventListener('pointercancel', onWinUp, true);
      window.addEventListener('keydown', onDragKey, true);
    }

    function onWinMove(e) { if (drag) { var p = eventPoint(e); onDragMove(p.x, p.y); } }
    function detachDragListeners() {
      window.removeEventListener('pointermove', onWinMove, true);
      window.removeEventListener('pointerup', onWinUp, true);
      window.removeEventListener('pointercancel', onWinUp, true);
      window.removeEventListener('keydown', onDragKey, true);
      var layer = document.getElementById('hub-drag-layer');
      if (layer) {
        layer.removeEventListener('pointermove', onWinMove, true);
        layer.removeEventListener('pointerup', onWinUp, true);
        layer.removeEventListener('pointercancel', onWinUp, true);
      }
    }
    function onWinUp(e) {
      if (!drag) return;
      var p = eventPoint(e);
      detachDragListeners();
      onDragUp(p.x, p.y);
    }
    function onDragKey(e) {
      if (e.key === 'Escape') {
        detachDragListeners();
        endDrag(null);
      }
    }

    function initMoves() {
      document.addEventListener('click', function (e) {
        var menu = document.getElementById('hub-move-menu');
        if (!menu || menu.hidden) return;
        if (menu.contains(e.target)) return;
        closeMoveMenu();
      }, true);
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeMoveMenu();
      }, true);
      window.addEventListener('resize', closeMoveMenu);
      window.__draftsHubMoves = {
        key: MOVES_KEY,
        list: readMoves,
        active: activeMoves,
        move: function (payload, toId) { return performMove(payload, toId, { openTarget: true, toast: true }); },
        undo: function (id) { return undoMove(id, { toast: true }); },
        apply: applyMoves,
        cancelDrag: function () { detachDragListeners(); endDrag(null); },
        labels: TABS.map(function (t) { return { id: t.id, label: t.label }; })
      };
    }

    function extBoot() {                             // direct board link: same extras, this page is the only "frame"
      var d = document;
      frames[EXT] = {
        id: 'frame-' + EXT, contentDocument: d, contentWindow: window, classList: d.createElement('i').classList,
        getBoundingClientRect: function () { return { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight, width: window.innerWidth, height: window.innerHeight }; }
      };
      loaded[EXT] = true; active = EXT;
      function shell() {
        if (!d.body) { setTimeout(shell, 100); return; }
        if (window.__HUB_EXT_CSS__ && !d.getElementById('hub-ext-shell-css')) {
          var st = d.createElement('style'); st.id = 'hub-ext-shell-css'; st.textContent = window.__HUB_EXT_CSS__; (d.head || d.documentElement).appendChild(st);
        }
        [['hub-drag-layer', 'hub-drag-layer', 1], ['hub-drag-ghost', 'hub-drag-ghost', 1], ['hub-toast', 'hub-toast', 0], ['hub-move-popover', 'hub-move-menu', 1]].forEach(function (x) {
          if (d.getElementById(x[1])) return;
          var el = d.createElement('div'); el.className = x[0]; el.id = x[1]; if (x[2]) el.hidden = true;
          if (x[1] === 'hub-toast') { el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite'); }
          if (x[1] === 'hub-move-menu') { el.setAttribute('role', 'menu'); el.setAttribute('aria-label', 'Move to board'); }
          d.body.appendChild(el);
        });
        initMoves();
        var tries = 0;
        (function waitBoard() {
          if (d.querySelector('.hg-card[data-card-id]')) { refreshBoard(EXT); setTimeout(function () { refreshBoard(EXT); }, 1500); return; }
          setTimeout(waitBoard, ++tries > 240 ? 1000 : 250);   // the board may still be locked (password) — keep waiting
        })();
      }
      shell();
    }


    /* ---------- Blank-board rescue (Dec 23) ----------
       Every board loads React + ReactDOM from unpkg.com with parser-blocking <script> tags. When unpkg fails
       (network hiccup, blocked CDN, offline cache miss) the board's app script dies with "React is not defined"
       and #root stays empty: the hub tabs and the board's "Synced" pill show, the board area stays blank.
       Fix: keep React 18.3.1 UMD copies on the hub itself. When a decrypted board has an empty #root and no
       React, inject the local copies and run the board's app script again, wrapped in a function (the failed
       run already declared its top-level const names, so a plain re-run would throw "already been declared").
       Runs in the hub for every tab iframe, and through board-ext.js on direct board links. */
    var REACT_BASE = 'https://tanzim-grid.github.io/drafts-hub/';
    var reactText = {};
    var rescueState = typeof WeakMap === 'function' ? new WeakMap() : null;
    function reactLib(name) {
      if (reactText[name]) return reactText[name];
      reactText[name] = fetch(REACT_BASE + name, { cache: 'force-cache' }).then(function (r) {
        if (!r.ok) throw new Error('react copy ' + r.status);
        return r.text();
      }).then(function (t) {
        if (t.indexOf('React') === -1 || t.length < 5000) throw new Error('react copy invalid');
        return t;
      }).catch(function (e) { delete reactText[name]; throw e; });
      return reactText[name];
    }
    function runInline(doc, code) {
      var s = doc.createElement('script');
      s.textContent = code;
      (doc.body || doc.head || doc.documentElement).appendChild(s);
      s.remove();
    }
    function boardAppScripts(doc) {
      return Array.prototype.filter.call(doc.scripts, function (s) {
        if (s.src) return false;
        var t = s.getAttribute('type');
        if (t && !/^(text|application)\/javascript$/i.test(t)) return false;   // skip text/plain templates (Siam private UI)
        return /^\s*(\/\*[\s\S]*?\*\/\s*)?const\s*\{\s*useState\b/.test(s.textContent || '');
      });
    }
    function rescueDoc(doc, win) {
      try {
        if (!doc || !win || !doc.body || doc.URL === 'about:blank') return;
        if (doc.readyState !== 'complete') return;
        var root = doc.getElementById('root');
        if (!root || root.childNodes.length) return;                 // rendered, or not a board page
        if (doc.querySelector('input[type="password"]')) return;      // still on a password gate
        var missingReact = typeof win.React === 'undefined' || typeof win.ReactDOM === 'undefined';
        if (!missingReact) return;
        var apps = boardAppScripts(doc);
        if (!apps.length) return;                                     // app script not in the page yet (still syncing/decrypting)
        if (rescueState) {
          var st = rescueState.get(doc);
          if (st && (st.busy || st.tries >= 3)) return;
          rescueState.set(doc, { busy: true, tries: (st ? st.tries : 0) + 1 });
        } else if (doc.documentElement.getAttribute('data-hub-react-rescue')) return;
        doc.documentElement.setAttribute('data-hub-react-rescue', '1');
        Promise.all([
          typeof win.React === 'undefined' ? reactLib('react.production.min.js') : null,
          typeof win.ReactDOM === 'undefined' ? reactLib('react-dom.production.min.js') : null
        ]).then(function (libs) {
          if (root.childNodes.length) return;
          if (libs[0] && typeof win.React === 'undefined') runInline(doc, libs[0]);
          if (libs[1] && typeof win.ReactDOM === 'undefined') runInline(doc, libs[1]);
          if (typeof win.React === 'undefined' || typeof win.ReactDOM === 'undefined') return;
          boardAppScripts(doc).forEach(function (s) {
            if (s.getAttribute('data-hub-react-rerun')) return;
            s.setAttribute('data-hub-react-rerun', '1');
            runInline(doc, '(function(){\n' + s.textContent + '\n})();');
          });
          try { console.info('Drafts Hub: board React loaded from the hub copy (unpkg failed).'); } catch (e) {}
        }).catch(function () {}).then(function () {
          if (rescueState) { var s2 = rescueState.get(doc) || { tries: 1 }; rescueState.set(doc, { busy: false, tries: s2.tries }); }
        });
      } catch (e) {}
    }
    function rescueAll() {
      if (EXT) { rescueDoc(document, window); return; }
      tabIds().forEach(function (id) {
        if (!loaded[id]) return;
        rescueDoc(iframeDoc(frames[id]), iframeWin(frames[id]));
      });
    }
    setInterval(rescueAll, 1000);
    window.addEventListener('load', rescueAll);

    if (EXT) {
      try { extBoot(); } catch (eExt) {}
    } else {
      resolveInitialUrls();
      build();
      initMoves();
      var start = readHash() || readSaved() || DEFAULT_TAB;
      if (start === 'noman') {
        activate(start, true, { deferLoad: true });
      } else {
        activate(start, true);
      }
      refreshNoman();
      confirmLinkedin();
      window.addEventListener('hashchange', function () {
        var id = readHash();
        if (id && id !== active) activate(id, true);
      });
      window.addEventListener('resize', scheduleLayout);
    }
  })();
  } catch (e1) { try { console.warn('drafts hub extras disabled:', e1); } catch (e2) {} }
})();
