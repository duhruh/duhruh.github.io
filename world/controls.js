/* ==========================================================================
   World Switcher / Tuner UI Controls — duhruh.me
   Classic browser-safe IIFE exposing window.WorldControls.create(opts).
   Depends on window.WorldConfig (TIMES, TIME_LABELS, SEASONS, SEASON_LABELS,
   WEATHERS, WEATHER_LABELS, HOLIDAYS, HOLIDAY_LABELS).
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'duhruh_world_overrides';

  function loadSessionOverrides() {
    var out = {
      time: null,
      season: null,
      weather: null,
      holiday: null,
      activity: null
    };
    try {
      if (typeof window === 'undefined' || !window.sessionStorage) return out;
      var raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return out;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return out;
      var i, group;
      for (i = 0; i < GROUPS.length; i++) {
        group = GROUPS[i];
        if (typeof parsed[group.key] === 'string') {
          out[group.key] = validateParam(group, parsed[group.key]);
        }
      }
    } catch (err) {
      // Ignore storage access or JSON errors.
    }
    return out;
  }

  function saveSessionOverrides(ov) {
    try {
      if (typeof window === 'undefined' || !window.sessionStorage) return;
      var hasAny = false;
      var payload = {};
      var i, key;
      for (i = 0; i < GROUPS.length; i++) {
        key = GROUPS[i].key;
        if (ov && typeof ov[key] === 'string' && ov[key].length > 0) {
          payload[key] = ov[key];
          hasAny = true;
        }
      }
      if (hasAny) {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      } else {
        window.sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch (err) {
      // Ignore storage quota or privacy-mode errors.
    }
  }

  function clearSessionOverrides() {
    try {
      if (typeof window === 'undefined' || !window.sessionStorage) return;
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      // Ignore storage errors.
    }
  }

  var GROUPS = [
    { key: 'time', label: 'TIME', listKey: 'TIMES', labelsKey: 'TIME_LABELS' },
    { key: 'season', label: 'SEASON', listKey: 'SEASONS', labelsKey: 'SEASON_LABELS' },
    { key: 'weather', label: 'WEATHER', listKey: 'WEATHERS', labelsKey: 'WEATHER_LABELS' },
    { key: 'holiday', label: 'HOLIDAY', listKey: 'HOLIDAYS', labelsKey: 'HOLIDAY_LABELS' },
    { key: 'activity', label: 'DAVID', listKey: 'ACTIVITIES', labelsKey: 'ACTIVITY_LABELS' }
  ];

  function getConfig() {
    return window.WorldConfig || {};
  }

  function getConfigList(listKey) {
    var list = getConfig()[listKey];
    return Array.isArray(list) ? list : [];
  }

  function getConfigLabels(labelsKey) {
    return getConfig()[labelsKey] || {};
  }

  function hasClass(el, name) {
    if (!el) return false;
    if (el.classList) return el.classList.contains(name);
    return (' ' + (el.className || '') + ' ').indexOf(' ' + name + ' ') !== -1;
  }

  function toggleClass(el, name, enabled) {
    if (!el) return;
    if (el.classList) {
      if (enabled) {
        el.classList.add(name);
      } else {
        el.classList.remove(name);
      }
      return;
    }
    var classes = (' ' + (el.className || '') + ' ').replace(' ' + name + ' ', ' ');
    if (enabled) {
      classes += name + ' ';
    }
    el.className = classes.replace(/^\s+|\s+$/g, '');
  }

  function findClosest(el, className, stopAt) {
    var node = el;
    while (node && node !== stopAt && node !== document) {
      if (node.nodeType === 1 && hasClass(node, className)) {
        return node;
      }
      node = node.parentNode;
    }
    return null;
  }

  function copyOverrides(src) {
    var out = {
      time: null,
      season: null,
      weather: null,
      holiday: null,
      activity: null
    };
    if (!src) return out;
    var i, key, val;
    for (i = 0; i < GROUPS.length; i++) {
      key = GROUPS[i].key;
      val = src[key];
      out[key] = (typeof val === 'string' && val.length > 0) ? val : null;
    }
    return out;
  }

  function validateParam(group, raw) {
    if (typeof raw !== 'string') return null;
    var val = raw.trim().toLowerCase();
    if (!val) return null;
    if (group.key === 'time' && val === 'day') {
      val = 'mid-day';
    }
    var list = getConfigList(group.listKey);
    return list.indexOf(val) !== -1 ? val : null;
  }

  function create(opts) {
    opts = opts || {};
    var toggleBtn = opts.toggleBtn || null;
    var panelEl = opts.panelEl || null;
    var onChange = typeof opts.onChange === 'function' ? opts.onChange : null;
    var getResolvedState = typeof opts.getResolvedState === 'function' ? opts.getResolvedState : null;

    var overrides = {
      time: null,
      season: null,
      weather: null,
      holiday: null,
      activity: null
    };
    var panelOpen = false;
    var pillButtons = [];
    var statusTextEl = null;
    var statusBadgeEl = null;

    function buildPanel() {
      if (!panelEl) return;

      while (panelEl.firstChild) {
        panelEl.removeChild(panelEl.firstChild);
      }
      pillButtons = [];

      // Header
      var head = document.createElement('div');
      head.className = 'world-panel-head';

      var title = document.createElement('span');
      title.className = 'world-panel-title';
      title.textContent = 'WORLD TUNER';

      var resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'world-reset-btn';
      resetBtn.textContent = 'Reset';

      head.appendChild(title);
      head.appendChild(resetBtn);
      panelEl.appendChild(head);

      // Groups: TIME, SEASON, WEATHER, HOLIDAY
      var g, i, group, list, labels, groupEl, labelEl, pillsEl, autoBtn, val, btn;
      for (g = 0; g < GROUPS.length; g++) {
        group = GROUPS[g];
        list = getConfigList(group.listKey);
        labels = getConfigLabels(group.labelsKey);

        groupEl = document.createElement('div');
        groupEl.className = 'world-group';

        labelEl = document.createElement('div');
        labelEl.className = 'world-group-label';
        labelEl.textContent = group.label;

        pillsEl = document.createElement('div');
        pillsEl.className = 'world-pills';

        autoBtn = document.createElement('button');
        autoBtn.type = 'button';
        autoBtn.className = 'world-pill';
        autoBtn.setAttribute('data-group', group.key);
        autoBtn.setAttribute('data-value', '');
        autoBtn.textContent = 'Auto';
        pillsEl.appendChild(autoBtn);
        pillButtons.push(autoBtn);

        for (i = 0; i < list.length; i++) {
          val = list[i];
          btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'world-pill';
          btn.setAttribute('data-group', group.key);
          btn.setAttribute('data-value', val);
          btn.textContent = labels[val] || val;
          pillsEl.appendChild(btn);
          pillButtons.push(btn);
        }

        groupEl.appendChild(labelEl);
        groupEl.appendChild(pillsEl);
        panelEl.appendChild(groupEl);
      }

      // Footer
      var footer = document.createElement('div');
      footer.className = 'world-panel-footer';

      statusTextEl = document.createElement('span');
      statusTextEl.className = 'world-status-text';

      statusBadgeEl = document.createElement('span');
      statusBadgeEl.className = 'world-status-badge';
      statusBadgeEl.textContent = 'LIVE';

      footer.appendChild(statusTextEl);
      footer.appendChild(statusBadgeEl);
      panelEl.appendChild(footer);
    }

    function parseUrlOverrides() {
      var out = {
        time: null,
        season: null,
        weather: null,
        holiday: null,
        activity: null,
        ai: false
      };
      try {
        if (typeof URLSearchParams !== 'function') return out;
        var search = (window.location && window.location.search) || '';
        var params = new URLSearchParams(search);
        var i, group, raw;
        for (i = 0; i < GROUPS.length; i++) {
          group = GROUPS[i];
          raw = params.get(group.key);
          if (raw !== null) {
            out[group.key] = validateParam(group, raw);
          }
        }
        var aiRaw = params.get('ai');
        if (typeof aiRaw === 'string') {
          var aiNorm = aiRaw.trim().toLowerCase();
          out.ai = (aiNorm === '1' || aiNorm === 'true');
        }
      } catch (err) {
        // Guard against missing URLSearchParams or malformed query strings.
      }
      return out;
    }

    function syncUI() {
      var resolved = getResolvedState ? (getResolvedState() || null) : null;
      var isCustom = false;
      var i, key, btn, group, value, isOverrideNull, isActive, isAutoResolved;

      for (i = 0; i < GROUPS.length; i++) {
        if (overrides[GROUPS[i].key] !== null) {
          isCustom = true;
          break;
        }
      }

      for (i = 0; i < pillButtons.length; i++) {
        btn = pillButtons[i];
        group = btn.getAttribute('data-group');
        value = btn.getAttribute('data-value');
        isOverrideNull = overrides[group] === null;
        isActive = isOverrideNull ? (value === '') : (overrides[group] === value);
        isAutoResolved = Boolean(
          isOverrideNull &&
          value !== '' &&
          resolved &&
          resolved[group] === value
        );

        toggleClass(btn, 'is-active', isActive);
        toggleClass(btn, 'is-auto-resolved', isAutoResolved);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      }

      if (statusTextEl) {
        var parts = [];
        if (resolved) {
          for (i = 0; i < GROUPS.length; i++) {
            key = GROUPS[i].key;
            if (resolved[key]) {
              parts.push(String(resolved[key]));
            }
          }
          if (resolved.isAI) {
            parts.push('ai');
          }
        }
        statusTextEl.textContent = parts.join(' \u00b7 ');
      }

      if (statusBadgeEl) {
        statusBadgeEl.textContent = isCustom ? 'CUSTOM' : 'LIVE';
        toggleClass(statusBadgeEl, 'is-custom', isCustom);
      }
    }

    function setOverrides(next) {
      overrides = copyOverrides(next);
      syncUI();
    }

    function setOpenState(nextOpen) {
      panelOpen = Boolean(nextOpen);
      if (panelEl) {
        panelEl.hidden = !panelOpen;
        toggleClass(panelEl, 'is-open', panelOpen);
      }
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-expanded', String(panelOpen));
      }
      if (panelOpen) {
        syncUI();
      }
    }

    function isOpen() {
      return panelOpen;
    }

    function open() {
      setOpenState(true);
    }

    function close() {
      setOpenState(false);
    }

    function toggle() {
      setOpenState(!panelOpen);
    }

    // Build initial UI and closed state
    buildPanel();
    setOpenState(false);
    syncUI();

    // Panel click delegation (also blocks bubbling to canvas Easter eggs)
    if (panelEl) {
      panelEl.addEventListener('click', function (e) {
        e.stopPropagation();

        var resetTarget = findClosest(e.target, 'world-reset-btn', panelEl);
        if (resetTarget) {
          overrides = {
            time: null,
            season: null,
            weather: null,
            holiday: null,
            activity: null
          };
          clearSessionOverrides();
          if (onChange) {
            onChange({
              time: null,
              season: null,
              weather: null,
              holiday: null,
              activity: null
            });
          }
          syncUI();
          return;
        }

        var pillTarget = findClosest(e.target, 'world-pill', panelEl);
        if (pillTarget) {
          var group = pillTarget.getAttribute('data-group');
          var rawVal = pillTarget.getAttribute('data-value');
          if (group && Object.prototype.hasOwnProperty.call(overrides, group)) {
            overrides[group] = (rawVal && rawVal.length > 0) ? rawVal : null;
            saveSessionOverrides(overrides);
            if (onChange) {
              onChange(copyOverrides(overrides));
            }
            syncUI();
          }
        }
      });
    }

    // Close when clicking outside panelEl and toggleBtn
    document.addEventListener('click', function (e) {
      if (!panelOpen) return;
      var target = e.target;
      if (panelEl && panelEl.contains(target)) return;
      if (toggleBtn && toggleBtn.contains(target)) return;
      close();
    }, false);

    // Close on Escape in capture phase so scene.js doesn't exit subviews
    document.addEventListener('keydown', function (e) {
      if (!panelOpen) return;
      if (e.key === 'Escape' || e.key === 'Esc') {
        e.stopPropagation();
        if (typeof e.preventDefault === 'function') {
          e.preventDefault();
        }
        close();
        if (toggleBtn && typeof toggleBtn.focus === 'function') {
          toggleBtn.focus();
        }
      }
    }, true);

    return {
      parseUrlOverrides: parseUrlOverrides,
      loadSessionOverrides: loadSessionOverrides,
      saveSessionOverrides: saveSessionOverrides,
      clearSessionOverrides: clearSessionOverrides,
      setOverrides: setOverrides,
      syncUI: syncUI,
      isOpen: isOpen,
      open: open,
      close: close,
      toggle: toggle
    };
  }

  window.WorldControls = {
    create: create
  };
})();
