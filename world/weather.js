(function () {
  'use strict';

  var CAPS = {
    snowmen: 3,
    snowballs: 6,
    rain: 75,
    snow: 90,
    ripples: 24,
    petals: 28,
    fog: 5,
    bolts: 4,
    remnants: 6
  };

  var SNOW_MAX_HEIGHT = 8.5;
  var BALL_MIN_R = 1.5;
  var BALL_MAX_R = 6.0;
  var GRAVITY = 155;

  var RAINBOW_COLORS = [
    '#ff5a5f',
    '#ff9f43',
    '#ffe066',
    '#5cd669',
    '#4da6ff',
    '#a77bff'
  ];

  var SCARF_COLORS = ['#ef4444', '#3b82f6', '#10b981', '#e879f9'];
  var PETAL_COLORS = [
    { main: '#fbcfe8', shade: '#f472b6' },
    { main: '#fce7f3', shade: '#f9a8d4' },
    { main: '#ffffff', shade: '#fbcfe8' },
    { main: '#fda4af', shade: '#fb7185' }
  ];
  var LEAF_COLORS = [
    { main: '#f97316', shade: '#c2410c' },
    { main: '#eab308', shade: '#a16207' },
    { main: '#ef4444', shade: '#991b1b' },
    { main: '#d97706', shade: '#92400e' }
  ];

  function clamp(v, lo, hi) {
    if (!isFinite(v)) return lo;
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function safeNum(v, fallback) {
    return (typeof v === 'number' && isFinite(v)) ? v : fallback;
  }

  function segCircleHit(x1, y1, x2, y2, cx, cy, r) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    var lenSq = dx * dx + dy * dy;
    var t = 0;
    if (lenSq > 0.0001) {
      t = clamp(((cx - x1) * dx + (cy - y1) * dy) / lenSq, 0, 1);
    }
    var nx = x1 + t * dx;
    var ny = y1 + t * dy;
    var ex = cx - nx;
    var ey = cy - ny;
    return (ex * ex + ey * ey) <= (r * r);
  }

  function drawPixelLine(ctx, x0, y0, x1, y1, size) {
    var ix0 = Math.round(x0);
    var iy0 = Math.round(y0);
    var ix1 = Math.round(x1);
    var iy1 = Math.round(y1);
    var dx = Math.abs(ix1 - ix0);
    var dy = Math.abs(iy1 - iy0);
    var sx = ix0 < ix1 ? 1 : -1;
    var sy = iy0 < iy1 ? 1 : -1;
    var err = dx - dy;
    var s = size || 1;
    var guard = 0;
    while (guard++ < 400) {
      ctx.fillRect(ix0, iy0, s, s);
      if (ix0 === ix1 && iy0 === iy1) break;
      var e2 = err * 2;
      if (e2 > -dy) {
        err -= dy;
        ix0 += sx;
      }
      if (e2 < dx) {
        err += dx;
        iy0 += sy;
      }
    }
  }

  function drawPixelCircle(ctx, cx, cy, r, pal, isAI, spin, hasShadow, shadowY) {
    var icx = Math.round(cx);
    var icy = Math.round(cy);
    var rr = Math.max(1.2, r);
    var ir = Math.ceil(rr);
    var rSq = rr * rr;
    var topCol = (pal && pal.snowTop) || '#f6fbff';
    var midCol = '#e6f1fa';
    var shadeCol = (pal && pal.snowShade) || '#b5cfe6';
    var aiCol = '#38f2c8';

    if (hasShadow) {
      var sy = Math.round(isFinite(shadowY) ? shadowY : (icy + rr));
      var sw = Math.max(2, Math.round(rr * 1.9));
      ctx.fillStyle = 'rgba(20, 42, 70, 0.22)';
      ctx.fillRect(icx - Math.floor(sw / 2), sy, sw, 1);
      if (rr >= 3.5) {
        ctx.fillRect(icx - Math.floor(sw / 2) + 1, sy + 1, Math.max(1, sw - 2), 1);
      }
    }

    for (var dy = -ir; dy <= ir; dy++) {
      for (var dx = -ir; dx <= ir; dx++) {
        var d2 = dx * dx + dy * dy;
        if (d2 > rSq + 0.15) continue;
        // Upper-left crisp highlight, bottom-right cool shade
        var lit = (-dx - dy) / (rr * 1.45);
        if (isAI && d2 > (rr - 1) * (rr - 1) && dx > 0 && dy < 0) {
          ctx.fillStyle = aiCol;
        } else if (lit > 0.35) {
          ctx.fillStyle = topCol;
        } else if (lit < -0.22) {
          ctx.fillStyle = shadeCol;
        } else {
          ctx.fillStyle = midCol;
        }
        ctx.fillRect(icx + dx, icy + dy, 1, 1);
      }
    }

    // Subtle rolling speckle so rotation reads clearly
    if (spin && rr >= 2.4) {
      var sx = icx + Math.round(Math.cos(spin) * (rr * 0.45));
      var sy2 = icy + Math.round(Math.sin(spin) * (rr * 0.45));
      ctx.fillStyle = shadeCol;
      ctx.fillRect(sx, sy2, 1, 1);
    }
  }

  function create(host) {
    host = host || {};

    function getState() {
      var st = (typeof host.getState === 'function') ? (host.getState() || {}) : {};
      return st;
    }

    function emitParticle(p) {
      if (typeof host.addParticle === 'function') {
        host.addParticle(p);
      }
    }

    function emitPopup(x, y, text, maxLife) {
      if (typeof host.addPopup === 'function') {
        host.addPopup(x, y, text, maxLife);
      }
    }

    function toast(msg, ms) {
      if (typeof host.showToast === 'function') {
        host.showToast(msg, ms || 2600);
      }
    }

    function sfx(name) {
      if (typeof host.playSound === 'function') {
        host.playSound(name);
      }
    }

    function hitDuck() {
      if (typeof host.onSnowballHitDuck === 'function') {
        host.onSnowballHitDuck();
      }
    }

    function hitCloud(x, y) {
      if (typeof host.onSnowballHitCloud === 'function') {
        return !!host.onSnowballHitCloud(x, y);
      }
      return false;
    }

    function getClouds() {
      if (typeof host.getClouds === 'function') {
        var list = host.getClouds();
        return Array.isArray(list) ? list : [];
      }
      return [];
    }

    var initSt = getState();
    var W = Math.max(40, Math.floor(safeNum(initSt.logicalW, 320)));
    var H = Math.max(40, Math.floor(safeNum(initSt.logicalH, 200)));
    var horizonY = clamp(Math.floor(safeNum(initSt.horizonY, H * 0.56)), 10, H - 10);
    var waterH = Math.max(6, Math.floor(safeNum(initSt.waterH, H * 0.22)));
    var grassY = clamp(Math.floor(safeNum(initSt.grassY, horizonY + waterH)), horizonY + 4, H - 6);

    var snowDepth = [];
    var snowballs = [];
    var snowmen = [];
    var remnants = [];
    var rainDrops = [];
    var snowflakes = [];
    var ripples = [];
    var petals = [];
    var fogBands = [];
    var lightningBolts = [];

    var activeBall = null;
    var pointerHistory = [];
    var dragMovedDist = 0;
    var crunchCooldown = 0;
    var bounceSparkCooldown = 0;
    var relaxTimer = 0;
    var auroraPhase = 0;
    var stormTimer = 6 + Math.random() * 6;
    var lightningFlash = 0;
    var rainbowTimer = 0;
    var rainbowAlpha = 0;
    var poofedRainClouds = 0;
    var prevEnv = {
      time: initSt.time || 'day',
      season: initSt.season || 'summer',
      weather: initSt.weather || 'clear',
      holiday: initSt.holiday || 'none',
      isAI: !!initSt.isAI
    };

    function initSnowArray(len) {
      snowDepth = new Array(len);
      for (var i = 0; i < len; i++) {
        snowDepth[i] = 0;
      }
    }

    function getSnowDepthAt(x) {
      if (!snowDepth.length || !isFinite(x)) return 0;
      var ix = Math.max(0, Math.min(snowDepth.length - 1, Math.floor(x)));
      return snowDepth[ix] || 0;
    }

    function getAvgSnowDepth() {
      if (!snowDepth.length) return 0;
      var sum = 0;
      for (var i = 0; i < snowDepth.length; i++) sum += snowDepth[i];
      return sum / snowDepth.length;
    }

    function relaxSnowOnce() {
      var len = snowDepth.length;
      if (len < 3) return;
      var prev = snowDepth[0];
      for (var i = 1; i < len - 1; i++) {
        var cur = snowDepth[i];
        var next = snowDepth[i + 1];
        var avg = (prev + next) * 0.5;
        if (Math.abs(cur - avg) > 0.32) {
          snowDepth[i] = clamp(cur * 0.86 + avg * 0.14, 0, SNOW_MAX_HEIGHT);
        }
        prev = cur;
      }
      snowDepth[0] = clamp(snowDepth[0] * 0.9 + snowDepth[1] * 0.1, 0, SNOW_MAX_HEIGHT);
      snowDepth[len - 1] = clamp(snowDepth[len - 1] * 0.9 + snowDepth[len - 2] * 0.1, 0, SNOW_MAX_HEIGHT);
    }

    function seedSnowDrift(baseMin, baseMax) {
      if (snowDepth.length !== W) initSnowArray(W);
      var p1 = Math.random() * Math.PI * 2;
      var p2 = Math.random() * Math.PI * 2;
      var span = baseMax - baseMin;
      for (var i = 0; i < W; i++) {
        var wave = 0.5 + 0.32 * Math.sin(i * 0.045 + p1) + 0.18 * Math.sin(i * 0.11 + p2);
        var jitter = (Math.random() - 0.5) * 0.3;
        var target = clamp(baseMin + wave * span + jitter, 0.2, SNOW_MAX_HEIGHT);
        snowDepth[i] = Math.max(snowDepth[i], target);
      }
      relaxSnowOnce();
      relaxSnowOnce();
    }

    function makeRainDrop(fromTop, storm) {
      return {
        x: Math.random() * (W + 60) - 20,
        y: fromTop ? (-Math.random() * 24) : (Math.random() * H),
        speed: (storm ? 155 : 108) + Math.random() * (storm ? 55 : 42),
        len: (storm ? 5 : 4) + (Math.random() > 0.65 ? 2 : 0),
        depth: 0.5 + Math.random() * 0.5
      };
    }

    function seedRain(count, storm) {
      rainDrops = [];
      var target = Math.min(CAPS.rain, count);
      for (var i = 0; i < target; i++) {
        rainDrops.push(makeRainDrop(false, storm));
      }
    }

    function makeSnowflake(fromTop) {
      var depth = 0.35 + Math.random() * 0.65;
      return {
        x: Math.random() * W,
        y: fromTop ? (-Math.random() * 14) : (Math.random() * (grassY + 4)),
        vy: 10 + depth * 18 + Math.random() * 6,
        driftPhase: Math.random() * Math.PI * 2,
        driftAmp: 4 + depth * 8,
        driftFreq: 0.7 + Math.random() * 1.1,
        size: depth > 0.78 ? 2 : 1,
        depth: depth,
        alpha: 0.45 + depth * 0.5
      };
    }

    function seedSnowflakes(count) {
      snowflakes = [];
      var target = Math.min(CAPS.snow, count);
      for (var i = 0; i < target; i++) {
        snowflakes.push(makeSnowflake(false));
      }
    }

    function makePetal(kind, fromTop) {
      var paletteSet = kind === 'leaf' ? LEAF_COLORS : PETAL_COLORS;
      var pick = paletteSet[Math.floor(Math.random() * paletteSet.length)];
      return {
        x: Math.random() * (W + 30) - 15,
        y: fromTop ? (-Math.random() * 16) : (Math.random() * H * 0.9),
        vx: (kind === 'leaf' ? 12 : 8) + Math.random() * 14,
        vy: (kind === 'leaf' ? 10 : 8) + Math.random() * 10,
        phase: Math.random() * Math.PI * 2,
        freq: 1.4 + Math.random() * 2.0,
        color: pick.main,
        shade: pick.shade,
        kind: kind,
        settled: false,
        groundY: clamp(grassY + Math.random() * Math.max(4, H - grassY - 3), grassY, H - 2),
        settleLife: 6 + Math.random() * 8,
        size: (kind === 'leaf' && Math.random() > 0.35) ? 2 : 1,
        flip: Math.random() * Math.PI * 2
      };
    }

    function seedPetals(kind, count) {
      petals = [];
      var target = Math.min(CAPS.petals, count);
      for (var i = 0; i < target; i++) {
        petals.push(makePetal(kind, false));
      }
    }

    function seedFog() {
      fogBands = [];
      for (var i = 0; i < CAPS.fog; i++) {
        var bw = 55 + Math.random() * 75;
        fogBands.push({
          x: Math.random() * (W + bw) - bw * 0.5,
          y: clamp(horizonY - 24 + i * 7 + Math.random() * 3, 16, Math.max(20, horizonY - 2)),
          w: bw,
          h: 4 + (i % 2) * 2,
          speed: 3 + Math.random() * 5,
          alpha: 0.14 + Math.random() * 0.12,
          partX: 0,
          partY: 0,
          seed: Math.random() * 100
        });
      }
    }

    function addRipple(x, y) {
      if (ripples.length >= CAPS.ripples) {
        ripples.shift();
      }
      ripples.push({
        x: x,
        y: clamp(y, horizonY + 1, grassY - 2),
        r: 1,
        maxR: 3.5 + Math.random() * 3.5,
        life: 0,
        maxLife: 0.55 + Math.random() * 0.35
      });
    }

    function spawnBolt(startX, startY, endY) {
      var segs = [];
      var cx = startX;
      var cy = startY;
      var steps = Math.max(5, Math.floor((endY - startY) / 11));
      var dy = (endY - startY) / steps;
      for (var i = 0; i < steps; i++) {
        var nx = cx + (Math.random() - 0.5) * 18;
        var ny = cy + dy;
        if (i === steps - 1) ny = endY;
        segs.push({ x1: cx, y1: cy, x2: nx, y2: ny });
        // Occasional small fork branch
        if (i > 1 && i < steps - 1 && Math.random() < 0.35) {
          segs.push({
            x1: nx,
            y1: ny,
            x2: nx + (Math.random() > 0.5 ? 1 : -1) * (6 + Math.random() * 8),
            y2: ny + 6 + Math.random() * 9
          });
        }
        cx = nx;
        cy = ny;
      }
      if (lightningBolts.length >= CAPS.bolts) lightningBolts.shift();
      lightningBolts.push({
        segments: segs,
        life: 0,
        maxLife: 0.28,
        color: '#e0f7ff'
      });
      lightningFlash = 0.82;
      sfx('thunder');

      for (var s = 0; s < 6; s++) {
        emitParticle({
          x: cx,
          y: endY,
          vx: (Math.random() - 0.5) * 45,
          vy: -18 - Math.random() * 28,
          gravity: 95,
          life: 0,
          maxLife: 0.35 + Math.random() * 0.2,
          size: 1,
          color: s % 2 === 0 ? '#ffffff' : '#bae6fd'
        });
      }
    }

    function spawnSnowBurst(x, y, count, speed, isAI, colorOverride) {
      var n = count || 8;
      var spd = speed || 36;
      for (var i = 0; i < n; i++) {
        var ang = Math.random() * Math.PI * 2;
        var mag = (0.35 + Math.random() * 0.85) * spd;
        var col = colorOverride;
        if (!col) {
          if (isAI) {
            col = i % 3 === 0 ? '#38f2c8' : (i % 2 === 0 ? '#a5f3fc' : '#ffffff');
          } else {
            col = i % 3 === 0 ? '#d8ebfa' : '#ffffff';
          }
        }
        emitParticle({
          x: x + (Math.random() - 0.5) * 2,
          y: y + (Math.random() - 0.5) * 2,
          vx: Math.cos(ang) * mag,
          vy: Math.sin(ang) * mag - 14,
          gravity: 90,
          life: 0,
          maxLife: 0.35 + Math.random() * 0.32,
          size: Math.random() > 0.72 ? 2 : 1,
          color: col
        });
      }
    }

    function spawnCelebrationSparkles(x, y) {
      var colors = ['#fef08a', '#ffffff', '#7dd3fc', '#fda4af', '#6ee7b7'];
      for (var i = 0; i < 18; i++) {
        var ang = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.2;
        var mag = 18 + Math.random() * 34;
        emitParticle({
          x: x,
          y: y,
          vx: Math.cos(ang) * mag,
          vy: Math.sin(ang) * mag - 22,
          gravity: 55,
          life: 0,
          maxLife: 0.55 + Math.random() * 0.45,
          size: Math.random() > 0.6 ? 2 : 1,
          color: colors[i % colors.length]
        });
      }
    }

    function getSnowmanTierCenters(sm) {
      var sc = sm.meltScale;
      var out = [];
      var curY = sm.y;
      for (var i = 0; i < sm.tiers.length; i++) {
        var tr = Math.max(1.2, sm.tiers[i].r * sc);
        var cy;
        if (i === 0) {
          cy = curY - tr;
        } else {
          var prevR = out[i - 1].r;
          cy = out[i - 1].y - prevR * 0.86 - tr * 0.72;
        }
        out.push({ x: sm.x, y: cy, r: tr });
      }
      return out;
    }

    function getDuckBounds(st) {
      var dm = st && st.duckMetrics;
      if (!dm) return null;
      if (isFinite(dm.left) && isFinite(dm.right) && isFinite(dm.top) && isFinite(dm.bottom)) {
        return { x1: dm.left, y1: dm.top, x2: dm.right, y2: dm.bottom };
      }
      var x = safeNum(dm.x, NaN);
      var y = safeNum(dm.y, NaN);
      if (!isFinite(x) || !isFinite(y)) return null;
      var w = safeNum(dm.w, safeNum(dm.width, 18));
      var h = safeNum(dm.h, safeNum(dm.height, 12));
      return { x1: x - w * 0.5, y1: y - h * 0.5, x2: x + w * 0.5, y2: y + h * 0.5 };
    }

    function pushPointerHistory(lx, ly) {
      var now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
      pointerHistory.push({ x: lx, y: ly, t: now });
      if (pointerHistory.length > 4) pointerHistory.shift();
    }

    function getReleaseVelocity() {
      if (pointerHistory.length < 2) return { vx: 0, vy: 0 };
      var last = pointerHistory[pointerHistory.length - 1];
      var first = null;
      // Only consider recent samples within 220ms (pausing before release drops gently)
      for (var i = 0; i < pointerHistory.length - 1; i++) {
        if (last.t - pointerHistory[i].t <= 220) {
          first = pointerHistory[i];
          break;
        }
      }
      if (!first) return { vx: 0, vy: 0 };
      var dt = (last.t - first.t) / 1000;
      if (dt < 0.008) return { vx: 0, vy: 0 };
      var vx = (last.x - first.x) / dt;
      var vy = (last.y - first.y) / dt;
      return {
        vx: clamp(vx, -280, 280),
        vy: clamp(vy, -280, 280)
      };
    }

    function computeMeltRate(st) {
      var w = st.weather || 'clear';
      var s = st.season || 'summer';
      if (w === 'snow') return 0;
      if (w === 'rain' || w === 'storm') return 0.58;
      if (s === 'summer') return w === 'clear' ? 0.65 : 0.42;
      if (s === 'spring') return w === 'clear' ? 0.42 : 0.25;
      if (s === 'fall' || s === 'autumn') return 0.2;
      return 0;
    }

    function isFallSeason(s) {
      return s === 'fall' || s === 'autumn';
    }

    function resize(newW, newH, newHorizonY, newWaterH, newGrassY) {
      var nextW = Math.max(40, Math.floor(safeNum(newW, W)));
      var nextH = Math.max(40, Math.floor(safeNum(newH, H)));
      var nextHorizon = clamp(Math.floor(safeNum(newHorizonY, nextH * 0.56)), 10, nextH - 10);
      var nextWaterH = Math.max(6, Math.floor(safeNum(newWaterH, nextH * 0.22)));
      var nextGrass = clamp(Math.floor(safeNum(newGrassY, nextHorizon + nextWaterH)), nextHorizon + 4, nextH - 6);

      var oldW = W;
      var oldGrass = grassY;
      var xScale = oldW > 0 ? nextW / oldW : 1;
      var dGrass = nextGrass - oldGrass;

      // Resample snowDepth smoothly
      if (snowDepth.length > 0 && snowDepth.length !== nextW) {
        var resampled = new Array(nextW);
        for (var i = 0; i < nextW; i++) {
          var src = (i / Math.max(1, nextW - 1)) * (snowDepth.length - 1);
          var lo = Math.floor(src);
          var hi = Math.min(snowDepth.length - 1, lo + 1);
          var frac = src - lo;
          resampled[i] = snowDepth[lo] * (1 - frac) + snowDepth[hi] * frac;
        }
        snowDepth = resampled;
      } else if (snowDepth.length === 0) {
        initSnowArray(nextW);
      }

      W = nextW;
      H = nextH;
      horizonY = nextHorizon;
      waterH = nextWaterH;
      grassY = nextGrass;

      for (var m = 0; m < snowmen.length; m++) {
        snowmen[m].x = clamp(snowmen[m].x * xScale, 10, W - 10);
        snowmen[m].y = clamp(snowmen[m].y + dGrass, grassY + 1, H - 2);
      }
      for (var b = 0; b < snowballs.length; b++) {
        var sb = snowballs[b];
        sb.x = clamp(sb.x * xScale, sb.r, W - sb.r);
        if (sb.state !== 'flying') {
          sb.y = clamp(sb.y + dGrass, 2, H - sb.r - 1);
        }
        sb.groundedY = clamp(sb.groundedY + dGrass, grassY + 1, H - 2);
      }
      for (var r = 0; r < remnants.length; r++) {
        remnants[r].x = clamp(remnants[r].x * xScale, 8, W - 8);
        remnants[r].y = clamp(remnants[r].y + dGrass, grassY + 1, H - 2);
      }
      for (var p = 0; p < petals.length; p++) {
        petals[p].x = clamp(petals[p].x * xScale, 0, W);
        petals[p].groundY = clamp(grassY + Math.random() * Math.max(4, H - grassY - 3), grassY, H - 2);
      }
      for (var f = 0; f < fogBands.length; f++) {
        fogBands[f].y = clamp(horizonY - 24 + f * 7, 16, Math.max(20, horizonY - 2));
      }
    }

    function onEnvironmentChange(prev, next) {
      var p = prev || prevEnv || {};
      var n = next || {};
      var prevW = p.weather || 'clear';
      var nextW = n.weather || 'clear';
      var prevS = p.season || 'summer';
      var nextS = n.season || 'summer';

      // Trigger rainbow when rain/storm clears up
      if ((prevW === 'rain' || prevW === 'storm') && (nextW === 'clear' || nextW === 'partly-cloudy')) {
        rainbowTimer = 18;
        rainbowAlpha = Math.max(rainbowAlpha, 0.08);
        sfx('rainbow');
      }

      // Pre-seed organic 2-3px snow drift when entering snow weather
      if (nextW === 'snow' || (nextS === 'winter' && nextW === 'snow')) {
        if (getAvgSnowDepth() < 1.8) {
          seedSnowDrift(2.0, 3.2);
        }
        if (snowflakes.length < 40) {
          seedSnowflakes(CAPS.snow);
        }
      } else if (nextS === 'winter' && prevS !== 'winter' && nextW !== 'rain' && nextW !== 'storm') {
        // Gentle winter landing dusting if coming fresh into winter
        if (getAvgSnowDepth() < 0.8) {
          seedSnowDrift(1.2, 2.2);
        }
      }

      // Precipitation pool transitions
      if (nextW === 'rain' || nextW === 'storm') {
        poofedRainClouds = nextW === 'rain' ? (prevW === 'rain' ? poofedRainClouds : 0) : 0;
        var targetRain = nextW === 'storm' ? CAPS.rain : 50;
        if (rainDrops.length < targetRain * 0.5) {
          seedRain(targetRain, nextW === 'storm');
        }
      } else {
        rainDrops = [];
        poofedRainClouds = 0;
      }

      if (nextW !== 'storm') {
        lightningFlash = 0;
        stormTimer = 6 + Math.random() * 6;
      }

      if (nextW === 'fog' || nextW === 'foggy') {
        if (fogBands.length === 0) seedFog();
      } else {
        fogBands = [];
      }

      // Season petals / leaves
      if (nextS === 'spring') {
        if (!petals.length || petals[0].kind !== 'petal') seedPetals('petal', 22);
      } else if (isFallSeason(nextS)) {
        if (!petals.length || petals[0].kind !== 'leaf') seedPetals('leaf', 26);
      } else {
        petals = [];
      }

      prevEnv = {
        time: n.time || prevEnv.time,
        season: nextS,
        weather: nextW,
        holiday: n.holiday || 'none',
        isAI: !!n.isAI
      };
    }

    // Initialize starting environment cleanly
    initSnowArray(W);
    onEnvironmentChange({}, initSt);

    function update(dt) {
      if (!isFinite(dt) || dt <= 0) return;
      dt = Math.min(dt, 0.05);

      var st = getState();
      var weather = st.weather || 'clear';
      var season = st.season || 'summer';
      var isAI = !!st.isAI;
      var reduced = !!st.reducedMotion;
      var ptr = st.pointer || null;
      var storm = weather === 'storm';
      var raining = weather === 'rain' || storm;
      var snowing = weather === 'snow';
      var foggy = weather === 'fog' || weather === 'foggy';

      if (crunchCooldown > 0) crunchCooldown -= dt;
      if (bounceSparkCooldown > 0) bounceSparkCooldown -= dt;
      if (!reduced) auroraPhase += dt;

      // Rainbow fade
      var stPat = st.holiday === 'st-patricks';
      if (rainbowTimer > 0) rainbowTimer = Math.max(0, rainbowTimer - dt);
      var targetRainbow = 0;
      if (rainbowTimer > 0) {
        targetRainbow = rainbowTimer < 3 ? (rainbowTimer / 3) * 0.78 : 0.78;
      } else if (stPat) {
        targetRainbow = 0.55;
      }
      rainbowAlpha += (targetRainbow - rainbowAlpha) * Math.min(1, dt * 2.0);

      // Lightning flash & natural storm bolts
      if (lightningFlash > 0) {
        lightningFlash = Math.max(0, lightningFlash - dt * 3.4);
      }
      for (var li = lightningBolts.length - 1; li >= 0; li--) {
        lightningBolts[li].life += dt;
        if (lightningBolts[li].life >= lightningBolts[li].maxLife) {
          lightningBolts.splice(li, 1);
        }
      }
      if (storm && !reduced) {
        stormTimer -= dt;
        if (stormTimer <= 0) {
          var cls = getClouds().filter(function (c) { return c && c.alive !== false; });
          var bx = W * (0.2 + Math.random() * 0.6);
          var by = Math.max(10, horizonY * 0.35);
          if (cls.length) {
            var pick = cls[Math.floor(Math.random() * cls.length)];
            var sc = pick.scale || 1;
            bx = pick.x + pick.w * sc * 0.5;
            by = pick.y + pick.h * sc * 0.75;
          }
          spawnBolt(bx, by, horizonY + Math.random() * Math.max(8, waterH * 0.75));
          stormTimer = 7 + Math.random() * 8;
        }
      }

      // Snow accumulation / melt
      var meltRate = computeMeltRate(st);
      if (snowing && !reduced) {
        // Accumulate gently up to ~6px
        var accRate = season === 'winter' ? 0.14 : 0.08;
        for (var sa = 0; sa < W; sa++) {
          if (snowDepth[sa] < 6.0) {
            snowDepth[sa] = Math.min(SNOW_MAX_HEIGHT, snowDepth[sa] + accRate * dt * (0.7 + Math.random() * 0.6));
          }
        }
      } else if (meltRate > 0) {
        for (var sm = 0; sm < W; sm++) {
          if (snowDepth[sm] > 0) {
            snowDepth[sm] = Math.max(0, snowDepth[sm] - meltRate * dt * (0.85 + Math.random() * 0.3));
          }
        }
      }

      // Gentle 1-pass neighbor relaxation so drifts look organic
      relaxTimer += dt;
      if (relaxTimer >= 0.09) {
        relaxTimer = 0;
        relaxSnowOnce();
      }

      // Snowflakes
      if (snowing) {
        while (snowflakes.length < CAPS.snow) {
          snowflakes.push(makeSnowflake(true));
        }
      }
      for (var sf = snowflakes.length - 1; sf >= 0; sf--) {
        var f = snowflakes[sf];
        if (!reduced) {
          f.driftPhase += f.driftFreq * dt;
          f.x += Math.sin(f.driftPhase) * f.driftAmp * dt;
          f.y += f.vy * dt;
        }
        if (f.x < -2) f.x = W + 1;
        if (f.x > W + 2) f.x = -1;
        var gLimit = grassY - getSnowDepthAt(f.x);
        if (f.y >= gLimit) {
          if (snowing) {
            var ix = Math.max(0, Math.min(W - 1, Math.floor(f.x)));
            if (snowDepth[ix] < 6.2) snowDepth[ix] = Math.min(SNOW_MAX_HEIGHT, snowDepth[ix] + 0.03);
            snowflakes[sf] = makeSnowflake(true);
          } else {
            snowflakes.splice(sf, 1);
          }
        }
      }

      // Rain drops with cursor umbrella deflection
      var targetRain = storm ? CAPS.rain : (raining ? 50 : 0);
      if (raining) {
        while (rainDrops.length < targetRain) {
          rainDrops.push(makeRainDrop(true, storm));
        }
        if (rainDrops.length > targetRain) {
          rainDrops.length = targetRain;
        }
      }
      var hasPtr = ptr && isFinite(ptr.x) && isFinite(ptr.y) && ptr.inside !== false;
      var umbR = 14;
      var windVx = storm ? -78 : -20;
      for (var rd = rainDrops.length - 1; rd >= 0; rd--) {
        var d = rainDrops[rd];
        if (!reduced) {
          d.x += windVx * d.depth * dt;
          d.y += d.speed * d.depth * dt;
        }

        // Cursor umbrella deflection
        if (hasPtr && !reduced) {
          var dxp = d.x - ptr.x;
          var dyp = d.y - (ptr.y - 2);
          var distSq = dxp * dxp + dyp * dyp;
          if (distSq < umbR * umbR && dyp <= 2) {
            // Deflect outwards around umbrella arc
            var side = dxp >= 0 ? 1 : -1;
            d.x = ptr.x + side * (umbR + 1.5);
            d.y = Math.min(d.y, ptr.y - 2 - Math.sqrt(Math.max(0, umbR * umbR - Math.min(umbR * umbR, dxp * dxp))) * 0.3);
            if (bounceSparkCooldown <= 0) {
              bounceSparkCooldown = 0.045;
              emitParticle({
                x: ptr.x + dxp * 0.85,
                y: ptr.y - 4 + dyp * 0.5,
                vx: side * (16 + Math.random() * 20),
                vy: -14 - Math.random() * 14,
                gravity: 95,
                life: 0,
                maxLife: 0.24,
                size: 1,
                color: isAI ? '#a5f3fc' : '#e0f2fe'
              });
            }
          }
        }

        if (d.x < -25) d.x = W + 20;
        if (d.y >= horizonY + 2 && d.y < grassY - 1 && Math.random() < (storm ? 0.08 : 0.045)) {
          addRipple(d.x, d.y);
        }
        if (d.y >= grassY + Math.random() * 10) {
          if (raining) {
            rainDrops[rd] = makeRainDrop(true, storm);
          } else {
            rainDrops.splice(rd, 1);
          }
        }
      }

      // Water ripples
      for (var rp = ripples.length - 1; rp >= 0; rp--) {
        var rip = ripples[rp];
        rip.life += dt;
        rip.r = 1 + (rip.life / rip.maxLife) * (rip.maxR - 1);
        if (rip.life >= rip.maxLife) ripples.splice(rp, 1);
      }

      // Spring petals / fall leaves
      var wantPetals = season === 'spring' ? 'petal' : (isFallSeason(season) ? 'leaf' : null);
      if (wantPetals) {
        var targetPetals = wantPetals === 'leaf' ? 26 : 22;
        if (petals.length && petals[0].kind !== wantPetals) petals = [];
        while (petals.length < targetPetals) {
          petals.push(makePetal(wantPetals, true));
        }
      }
      var windBoost = storm ? 2.1 : (raining ? 1.35 : 1.0);
      for (var pi = petals.length - 1; pi >= 0; pi--) {
        var pt = petals[pi];
        if (pt.settled) {
          pt.settleLife -= dt;
          if (pt.settleLife <= 0) {
            if (wantPetals) {
              petals[pi] = makePetal(wantPetals, true);
            } else {
              petals.splice(pi, 1);
            }
          }
        } else if (!reduced) {
          pt.phase += pt.freq * dt;
          pt.flip += dt * 3.5;
          pt.x += (pt.vx * windBoost + Math.sin(pt.phase) * 14) * dt;
          pt.y += (pt.vy + Math.cos(pt.phase * 1.3) * 4) * dt;
          if (pt.x > W + 16) pt.x = -10;
          if (pt.x < -16) pt.x = W + 10;
          if (pt.y >= pt.groundY) {
            pt.y = pt.groundY;
            pt.settled = true;
          }
        }
      }

      // Fog bands
      if (foggy) {
        while (fogBands.length < CAPS.fog) seedFog();
        for (var fi = 0; fi < fogBands.length; fi++) {
          var fb = fogBands[fi];
          if (!reduced) {
            fb.x += fb.speed * dt;
            if (fb.x > W + fb.w * 0.5) fb.x = -fb.w * 0.6;
          }
          fb.partX += (0 - fb.partX) * Math.min(1, dt * 2.2);
          fb.partY += (0 - fb.partY) * Math.min(1, dt * 2.2);
        }
      }

      // Loose snowballs update & physics
      var duckBounds = getDuckBounds(st);
      var clouds = getClouds();
      for (var bi = snowballs.length - 1; bi >= 0; bi--) {
        var b = snowballs[bi];
        b.age += dt;

        if (b !== activeBall && meltRate > 0) {
          b.meltScale = Math.max(0, b.meltScale - dt * meltRate * 0.2);
          if (b.r * b.meltScale < 1.0) {
            snowballs.splice(bi, 1);
            continue;
          }
        }

        if (b.state === 'flying') {
          b.vy += GRAVITY * dt;
          b.vx *= Math.pow(0.88, dt);
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.spin += b.vx * dt * 0.22;

          var hitSomething = false;

          // Check clouds
          for (var ci = 0; ci < clouds.length; ci++) {
            var cl = clouds[ci];
            if (!cl || cl.alive === false) continue;
            var csc = cl.scale || 1;
            var cw = cl.w * csc;
            var ch = cl.h * csc;
            if (b.x + b.r >= cl.x && b.x - b.r <= cl.x + cw && b.y + b.r >= cl.y && b.y - b.r <= cl.y + ch) {
              if (hitCloud(b.x, b.y)) {
                spawnSnowBurst(b.x, b.y, 12, 42, isAI);
                sfx('pop');
                snowballs.splice(bi, 1);
                hitSomething = true;
                break;
              }
            }
          }
          if (hitSomething) continue;

          // Check duck
          if (duckBounds &&
              b.x + b.r >= duckBounds.x1 && b.x - b.r <= duckBounds.x2 &&
              b.y + b.r >= duckBounds.y1 && b.y - b.r <= duckBounds.y2) {
            hitDuck();
            spawnSnowBurst(b.x, b.y, 12, 40, isAI);
            sfx('bonk');
            snowballs.splice(bi, 1);
            continue;
          }

          // Check aimed water splash
          if (b.waterLandY !== null && b.vy > 0 && b.y + b.r >= b.waterLandY) {
            addRipple(b.x, b.waterLandY);
            spawnSnowBurst(b.x, b.waterLandY, 10, 34, isAI, '#d8f0ff');
            sfx('splash');
            snowballs.splice(bi, 1);
            continue;
          }

          // Check landing on snow/grass bank
          var groundTarget = Math.max(grassY - getSnowDepthAt(b.x) + 2, b.groundedY || (grassY + 2));
          if (b.vy > 0 && b.y + b.r >= groundTarget) {
            b.y = groundTarget - b.r;
            if (b.bounces < 1 && Math.abs(b.vy) > 45) {
              b.vy = -Math.abs(b.vy) * 0.28;
              b.vx *= 0.45;
              b.bounces++;
              spawnSnowBurst(b.x, b.y + b.r, 5, 22, isAI);
              sfx('crunch');
            } else {
              b.state = 'resting';
              b.vx = 0;
              b.vy = 0;
              b.waterLandY = null;
            }
          }

          // Bounds safety
          if (b.x < -12 || b.x > W + 12 || b.y > H + 12) {
            snowballs.splice(bi, 1);
          }
        }
      }

      // Snowmen update & melt
      for (var mi = snowmen.length - 1; mi >= 0; mi--) {
        var man = snowmen[mi];
        if (man.popTimer > 0) man.popTimer = Math.max(0, man.popTimer - dt);
        if (man.waveTimer > 0) man.waveTimer = Math.max(0, man.waveTimer - dt);

        if (meltRate > 0) {
          man.meltScale -= dt * meltRate * 0.14;
          if (!reduced && Math.random() < dt * 1.4) {
            emitParticle({
              x: man.x + (Math.random() - 0.5) * 6,
              y: man.y - 2,
              vx: (Math.random() - 0.5) * 10,
              vy: -6,
              gravity: 40,
              life: 0,
              maxLife: 0.35,
              size: 1,
              color: '#bae6fd'
            });
          }
          if (man.meltScale <= 0.14) {
            if (remnants.length >= CAPS.remnants) remnants.shift();
            remnants.push({
              x: man.x,
              y: man.y,
              life: 16,
              maxLife: 16,
              scarfColor: man.scarfColor,
              hatColor: man.hatColor
            });
            spawnSnowBurst(man.x, man.y - 2, 6, 18, isAI, '#d8f0ff');
            snowmen.splice(mi, 1);
          }
        }
      }

      // Melted snowman remnants fade
      for (var ri = remnants.length - 1; ri >= 0; ri--) {
        remnants[ri].life -= dt;
        if (remnants[ri].life <= 0) remnants.splice(ri, 1);
      }
    }

    function drawAurora(ctx, pal, st) {
      var isWinterNight = st.season === 'winter' && (st.time === 'night' || st.time === 'midnight');
      var alpha = (pal && typeof pal.auroraAlpha === 'number')
        ? pal.auroraAlpha
        : (isWinterNight ? 0.55 : 0);
      if (isWinterNight && alpha < 0.05) alpha = 0.55;
      if (alpha <= 0.01) return;

      var bandTopMax = Math.max(8, Math.floor(horizonY * 0.62));
      var colors = st.isAI
        ? ['#38f2c8', '#22d3ee', '#818cf8']
        : ['#34d399', '#38f2c8', '#a78bfa'];

      ctx.save();
      for (var b = 0; b < 2; b++) {
        var step = 3;
        for (var x = 0; x < W; x += step) {
          var wave = Math.sin(x * 0.028 + auroraPhase * 0.45 + b * 2.1)
                   + 0.5 * Math.sin(x * 0.06 - auroraPhase * 0.28 + b);
          var baseY = Math.round(14 + b * 14 + wave * 9);
          var h = Math.round(12 + 7 * Math.sin(x * 0.04 + auroraPhase * 0.7 + b * 1.5));
          if (baseY + h > bandTopMax) h = Math.max(3, bandTopMax - baseY);
          var shimmer = 0.6 + 0.4 * Math.sin(x * 0.09 + auroraPhase * 1.1 + b * 3);
          ctx.globalAlpha = alpha * (b === 0 ? 0.28 : 0.2) * shimmer;
          ctx.fillStyle = colors[(b + (Math.floor(x / 36) % 2)) % colors.length];
          ctx.fillRect(x, baseY, step, h);
          ctx.globalAlpha = alpha * 0.36 * shimmer;
          ctx.fillStyle = colors[0];
          ctx.fillRect(x, baseY + h - 3, step, 3);
        }
      }
      ctx.restore();
    }

    function drawRainbow(ctx) {
      if (rainbowAlpha <= 0.01) return;
      var cx = Math.floor(W * 0.5);
      var cy = horizonY + 8;
      var outerR = Math.min(Math.floor(W * 0.42), Math.floor(horizonY * 0.88));
      var bandW = 2;

      ctx.save();
      ctx.globalAlpha = rainbowAlpha * 0.58;
      for (var c = 0; c < RAINBOW_COLORS.length; c++) {
        var r = outerR - c * bandW;
        if (r <= 8) break;
        ctx.fillStyle = RAINBOW_COLORS[c];
        // Stepped crisp pixel arc
        var xMin = Math.max(0, cx - r - bandW);
        var xMax = Math.min(W - 1, cx + r + bandW);
        for (var x = xMin; x <= xMax; x++) {
          var dx = x - cx;
          var inner = r * r - dx * dx;
          if (inner < 0) continue;
          var y = Math.floor(cy - Math.sqrt(inner));
          if (y >= 0 && y < horizonY) {
            ctx.fillRect(x, y, 1, bandW);
          }
        }
      }
      ctx.restore();
    }

    function drawFogBands(ctx, pal) {
      if (!fogBands.length) return;
      var col = (pal && pal.horizon) || '#e2e8f0';
      ctx.save();
      ctx.fillStyle = col;
      for (var i = 0; i < fogBands.length; i++) {
        var fb = fogBands[i];
        var fx = Math.round(fb.x + fb.partX);
        var fy = Math.round(fb.y + fb.partY);
        var fw = Math.round(fb.w);
        ctx.globalAlpha = fb.alpha;
        ctx.fillRect(fx, fy, fw, fb.h);
        ctx.globalAlpha = fb.alpha * 0.55;
        ctx.fillRect(fx + 6, fy - 1, Math.max(4, fw - 12), 1);
        ctx.fillRect(fx + 4, fy + fb.h, Math.max(4, fw - 8), 1);
      }
      ctx.restore();
    }

    function drawLightningBolts(ctx) {
      if (!lightningBolts.length) return;
      ctx.save();
      for (var i = 0; i < lightningBolts.length; i++) {
        var bolt = lightningBolts[i];
        var t = 1 - bolt.life / bolt.maxLife;
        if (t <= 0) continue;
        // Soft cyan glow
        ctx.globalAlpha = t * 0.45;
        ctx.fillStyle = '#7dd3fc';
        for (var g = 0; g < bolt.segments.length; g++) {
          var sg = bolt.segments[g];
          drawPixelLine(ctx, sg.x1, sg.y1, sg.x2, sg.y2, 3);
        }
        // Crisp white core
        ctx.globalAlpha = Math.min(1, t * 1.25);
        ctx.fillStyle = '#ffffff';
        for (var c = 0; c < bolt.segments.length; c++) {
          var sc = bolt.segments[c];
          drawPixelLine(ctx, sc.x1, sc.y1, sc.x2, sc.y2, 1);
        }
      }
      ctx.restore();
    }

    function drawSkyLayer(ctx, pal) {
      if (!ctx) return;
      var st = getState();
      drawAurora(ctx, pal, st);
      drawRainbow(ctx);
      drawFogBands(ctx, pal);
      drawLightningBolts(ctx);
    }

    function drawSnowDrifts(ctx, pal) {
      var avg = getAvgSnowDepth();
      if (avg < 0.08) return;

      var topCol = (pal && pal.snowTop) || '#f6fbff';
      var midCol = '#e6f1fa';
      var shadeCol = (pal && pal.snowShade) || '#b5cfe6';

      // Soft snow ground blanket across grass area when enough snow exists
      if (avg > 0.3) {
        var coverAlpha = clamp(avg / 2.4, 0, 0.94);
        ctx.save();
        ctx.globalAlpha = coverAlpha;
        ctx.fillStyle = midCol;
        ctx.fillRect(0, grassY + 1, W, Math.max(0, H - grassY - 1));
        ctx.fillStyle = shadeCol;
        // Subtle pixel contour stripes across lower ground
        for (var sy = grassY + 8; sy < H; sy += 9) {
          for (var sx = (sy % 18 === 0 ? 4 : 18); sx < W; sx += 34) {
            ctx.fillRect(sx, sy, 10, 1);
            ctx.fillRect(sx + 2, sy + 1, 6, 1);
          }
        }
        ctx.restore();
      }

      // Column-by-column organic snow drifts along grassY crest
      for (var x = 0; x < W; x++) {
        var d = snowDepth[x];
        if (d < 0.15) continue;
        var ih = Math.round(d);
        var topY = grassY - ih;
        // Top sunlit snow cap
        ctx.fillStyle = topCol;
        ctx.fillRect(x, topY, 1, Math.max(1, Math.min(2, ih)));
        // Mid body
        if (ih > 2) {
          ctx.fillStyle = midCol;
          ctx.fillRect(x, topY + 2, 1, ih - 2);
        }
        // Cool lip shade right on grass edge
        ctx.fillStyle = shadeCol;
        ctx.fillRect(x, grassY, 1, 2);
      }
    }

    function drawRipples(ctx, pal) {
      if (!ripples.length) return;
      var col = (pal && pal.glint) || '#e0f2fe';
      ctx.save();
      ctx.fillStyle = col;
      for (var i = 0; i < ripples.length; i++) {
        var rip = ripples[i];
        var t = 1 - rip.life / rip.maxLife;
        var rx = Math.round(rip.r * 1.9);
        var ix = Math.round(rip.x);
        var iy = Math.round(rip.y);
        ctx.globalAlpha = t * 0.55;
        ctx.fillRect(ix - rx, iy, rx * 2, 1);
        if (rx > 3) {
          ctx.globalAlpha = t * 0.35;
          ctx.fillRect(ix - rx + 1, iy - 1, Math.max(1, rx * 2 - 2), 1);
        }
      }
      ctx.restore();
    }

    function drawPetals(ctx, settledOnly) {
      if (!petals.length) return;
      for (var i = 0; i < petals.length; i++) {
        var p = petals[i];
        if (settledOnly && !p.settled) continue;
        if (!settledOnly && p.settled) continue;
        var alpha = p.settled ? clamp(p.settleLife / 2.2, 0, 1) : 1;
        ctx.save();
        ctx.globalAlpha = alpha;
        var ix = Math.round(p.x);
        var iy = Math.round(p.y);
        ctx.fillStyle = Math.sin(p.flip) > 0 ? p.color : p.shade;
        ctx.fillRect(ix, iy, p.size, 1);
        if (p.size >= 2 && p.kind === 'leaf') {
          ctx.fillStyle = p.shade;
          ctx.fillRect(ix + 1, iy + 1, 1, 1);
        }
        ctx.restore();
      }
    }

    function drawRemnants(ctx) {
      for (var i = 0; i < remnants.length; i++) {
        var r = remnants[i];
        var alpha = clamp(r.life / 3.5, 0, 1);
        var ix = Math.round(r.x);
        var iy = Math.round(r.y);
        ctx.save();
        ctx.globalAlpha = alpha * 0.55;
        ctx.fillStyle = '#7dd3fc';
        ctx.fillRect(ix - 5, iy, 10, 2);
        ctx.fillRect(ix - 3, iy - 1, 6, 1);
        ctx.globalAlpha = alpha;
        // Soggy carrot
        ctx.fillStyle = '#f97316';
        ctx.fillRect(ix + 2, iy, 3, 1);
        // Fallen tiny top hat
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(ix - 5, iy - 1, 5, 1);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(ix - 4, iy - 3, 3, 2);
        ctx.restore();
      }
    }

    function drawSnowman(ctx, sm, pal, isAI) {
      var centers = getSnowmanTierCenters(sm);
      if (!centers.length) return;
      var sc = sm.meltScale;
      var bounce = sm.popTimer > 0 ? Math.sin(sm.popTimer * Math.PI * 6) * 0.9 : 0;

      // Ground shadow
      var base = centers[0];
      var sw = Math.max(4, Math.round(base.r * 2.2));
      ctx.fillStyle = 'rgba(20, 42, 70, 0.26)';
      ctx.fillRect(Math.round(sm.x - sw * 0.5), Math.round(sm.y), sw, 2);

      // Draw stick arms behind/beside torso (tier 2)
      if (centers.length >= 2 && sc > 0.35) {
        var torso = centers[1];
        var armY = Math.round(torso.y + bounce);
        var armLen = Math.max(3, Math.round(torso.r * 1.45));
        var waveAng = sm.waveTimer > 0 ? Math.sin(sm.waveTimer * 16) * 3 : 0;
        ctx.fillStyle = '#5c3a21';
        // Left arm
        drawPixelLine(
          ctx,
          torso.x - torso.r + 1,
          armY,
          torso.x - torso.r - armLen,
          armY - 3,
          1
        );
        ctx.fillRect(Math.round(torso.x - torso.r - armLen), armY - 4, 1, 1);
        // Right arm (waves when clicked!)
        drawPixelLine(
          ctx,
          torso.x + torso.r - 1,
          armY,
          torso.x + torso.r + armLen,
          armY - 3 - waveAng,
          1
        );
        ctx.fillRect(Math.round(torso.x + torso.r + armLen), Math.round(armY - 4 - waveAng), 1, 1);
      }

      // Draw snow tiers bottom-to-top
      for (var i = 0; i < centers.length; i++) {
        var c = centers[i];
        drawPixelCircle(ctx, c.x, c.y + bounce, c.r, pal, isAI, 0, false, sm.y);
      }

      // Coal buttons on torso
      if (centers.length >= 2 && sc > 0.45) {
        var t2 = centers[1];
        ctx.fillStyle = isAI ? '#38f2c8' : '#1e293b';
        ctx.fillRect(Math.round(t2.x), Math.round(t2.y - 1 + bounce), 1, 1);
        ctx.fillRect(Math.round(t2.x), Math.round(t2.y + 1 + bounce), 1, 1);
      }

      // Completed snowman head features + scarf + top hat
      if (centers.length >= 3 && sc > 0.35) {
        var head = centers[2];
        var hx = Math.round(head.x);
        var hy = Math.round(head.y + bounce);
        var hr = Math.round(head.r);

        // Scarf wrapped between torso and head
        var scarfY = Math.round(head.y + head.r - 1 + bounce);
        var scarfCol = isAI ? '#06b6d4' : sm.scarfColor;
        var scarfShade = isAI ? '#38f2c8' : '#1e293b';
        ctx.fillStyle = scarfCol;
        ctx.fillRect(hx - hr, scarfY, hr * 2 + 1, 2);
        // Trailing dangling tail
        ctx.fillRect(hx + Math.max(1, hr - 1), scarfY + 1, 2, 4);
        ctx.fillStyle = scarfShade;
        ctx.fillRect(hx + Math.max(1, hr - 1), scarfY + 5, 2, 1);

        // Eyes (or glowing cyan visor in AI mode!)
        if (isAI) {
          ctx.fillStyle = '#083344';
          ctx.fillRect(hx - 2, hy - 1, 5, 2);
          ctx.fillStyle = '#38f2c8';
          ctx.fillRect(hx - 2, hy - 1, 4, 1);
          ctx.fillStyle = '#a5f3fc';
          ctx.fillRect(hx - 1, hy - 1, 2, 1);
        } else {
          ctx.fillStyle = '#111827';
          ctx.fillRect(hx - 1, hy - 1, 1, 1);
          ctx.fillRect(hx + 1, hy - 1, 1, 1);
        }

        // Carrot nose
        ctx.fillStyle = '#f97316';
        ctx.fillRect(hx, hy, 2, 1);
        ctx.fillStyle = '#ea580c';
        ctx.fillRect(hx + 2, hy, 1, 1);

        // Top hat (tips upward joyfully when waved!)
        var hatLift = sm.waveTimer > 0 ? Math.round(Math.sin(Math.min(1, sm.waveTimer / 1.6) * Math.PI) * 3) : 0;
        var hatBaseY = hy - hr - hatLift;
        // Brim
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(hx - hr - 1, hatBaseY, hr * 2 + 3, 1);
        // Crown
        ctx.fillStyle = '#1e293b';
        var cw = Math.max(3, hr * 2 - 1);
        var cx0 = hx - Math.floor(cw / 2);
        ctx.fillRect(cx0, hatBaseY - 4, cw, 4);
        // Hat ribbon matching scarf
        ctx.fillStyle = scarfCol;
        ctx.fillRect(cx0, hatBaseY - 1, cw, 1);
      }
    }

    function drawGroundLayer(ctx, pal) {
      if (!ctx) return;
      var st = getState();
      var isAI = !!st.isAI;

      drawRipples(ctx, pal);
      drawSnowDrifts(ctx, pal);
      drawPetals(ctx, true);
      drawRemnants(ctx);

      // Sort snowmen and resting snowballs by ground y for natural depth overlap
      var items = [];
      for (var m = 0; m < snowmen.length; m++) {
        items.push({ kind: 'man', y: snowmen[m].y, obj: snowmen[m] });
      }
      for (var b = 0; b < snowballs.length; b++) {
        var sb = snowballs[b];
        if (sb.state !== 'flying') {
          items.push({ kind: 'ball', y: sb.groundedY || (sb.y + sb.r), obj: sb });
        }
      }
      items.sort(function (a, b) { return a.y - b.y; });

      for (var i = 0; i < items.length; i++) {
        if (items[i].kind === 'man') {
          drawSnowman(ctx, items[i].obj, pal, isAI);
        } else {
          var ball = items[i].obj;
          var br = ball.r * ball.meltScale;
          var shY = Math.min(H - 2, Math.round(ball.y + br));
          drawPixelCircle(ctx, ball.x, ball.y, br, pal, isAI, ball.spin, true, shY);
        }
      }
    }

    function drawForegroundLayer(ctx, pal) {
      if (!ctx) return;
      var st = getState();
      var isAI = !!st.isAI;
      var ptr = st.pointer || null;

      // Flying snowballs in foreground so they soar cleanly over scene
      for (var fb = 0; fb < snowballs.length; fb++) {
        var sb = snowballs[fb];
        if (sb.state === 'flying') {
          drawPixelCircle(ctx, sb.x, sb.y, sb.r * sb.meltScale, pal, isAI, sb.spin, false, sb.y);
        }
      }

      // Falling rain
      if (rainDrops.length) {
        var storm = st.weather === 'storm';
        var dx = storm ? -2 : -1;
        ctx.save();
        for (var r = 0; r < rainDrops.length; r++) {
          var d = rainDrops[r];
          ctx.globalAlpha = 0.35 + d.depth * 0.42;
          ctx.fillStyle = isAI ? '#a5f3fc' : (d.depth > 0.75 ? '#e0f2fe' : '#93c5fd');
          var ix = Math.round(d.x);
          var iy = Math.round(d.y);
          var steps = Math.max(2, Math.floor(d.len));
          for (var s = 0; s < steps; s++) {
            ctx.fillRect(ix + Math.floor((dx * s) / steps), iy + s, 1, 1);
          }
        }
        // Subtle pixel umbrella shimmer when cursor deflects rain
        if (ptr && isFinite(ptr.x) && isFinite(ptr.y) && ptr.inside !== false) {
          ctx.globalAlpha = 0.25;
          ctx.fillStyle = isAI ? '#38f2c8' : '#e0f2fe';
          var ux = Math.round(ptr.x);
          var uy = Math.round(ptr.y - 12);
          ctx.fillRect(ux - 5, uy, 10, 1);
          ctx.fillRect(ux - 8, uy + 1, 3, 1);
          ctx.fillRect(ux + 5, uy + 1, 3, 1);
          ctx.fillRect(ux - 10, uy + 2, 2, 1);
          ctx.fillRect(ux + 8, uy + 2, 2, 1);
        }
        ctx.restore();
      }

      // Falling snowflakes
      if (snowflakes.length) {
        ctx.save();
        for (var sf = 0; sf < snowflakes.length; sf++) {
          var f = snowflakes[sf];
          ctx.globalAlpha = f.alpha;
          ctx.fillStyle = isAI
            ? (f.depth > 0.72 ? '#a5f3fc' : '#38f2c8')
            : (f.depth > 0.75 ? '#ffffff' : '#e0f2fe');
          var fx = Math.round(f.x);
          var fy = Math.round(f.y);
          if (f.size >= 2) {
            ctx.fillRect(fx, fy, 2, 2);
          } else {
            ctx.fillRect(fx, fy, 1, 1);
          }
        }
        ctx.restore();
      }

      // Airborne spring petals / fall leaves
      drawPetals(ctx, false);

      // Brief storm lightning sky flash
      if (lightningFlash > 0.01) {
        ctx.save();
        ctx.globalAlpha = lightningFlash * 0.22;
        ctx.fillStyle = '#e0f2fe';
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
      }
    }

    function onPointerDown(lx, ly) {
      if (!isFinite(lx) || !isFinite(ly)) return false;
      pointerHistory = [];
      pushPointerHistory(lx, ly);
      dragMovedDist = 0;

      // 1. Click a completed snowman -> wave / tip hat!
      for (var mi = snowmen.length - 1; mi >= 0; mi--) {
        var man = snowmen[mi];
        if (!man.complete) continue;
        var centers = getSnowmanTierCenters(man);
        var topC = centers[centers.length - 1];
        var baseC = centers[0];
        var hitX = Math.max(8, baseC.r + 4);
        var hitTop = topC.y - topC.r - 6;
        if (Math.abs(lx - man.x) <= hitX && ly >= hitTop && ly <= man.y + 3) {
          man.waveTimer = 1.65;
          man.popTimer = 0.25;
          sfx('chime');
          spawnSnowBurst(man.x, topC.y - topC.r - 2, 7, 22, !!getState().isAI);
          return true;
        }
      }

      // 2. Pick up an existing loose snowball
      for (var bi = snowballs.length - 1; bi >= 0; bi--) {
        var sb = snowballs[bi];
        if (sb.state === 'flying') continue;
        var dx = lx - sb.x;
        var dy = ly - sb.y;
        var hitR = Math.max(5.5, sb.r * sb.meltScale + 3.5);
        if (dx * dx + dy * dy <= hitR * hitR) {
          sb.state = 'dragging';
          sb.vx = 0;
          sb.vy = 0;
          activeBall = sb;
          return true;
        }
      }

      // 3. Start rolling a new snowball core on accumulated snow
      var localSnow = getSnowDepthAt(lx);
      var snowTopY = grassY - localSnow - 4;
      if (ly >= Math.max(horizonY + 2, snowTopY) && ly <= H && localSnow >= 0.8) {
        if (snowballs.length >= CAPS.snowballs) {
          // Evict oldest resting loose ball so user can always roll a new one
          var evictIdx = -1;
          for (var ei = 0; ei < snowballs.length; ei++) {
            if (snowballs[ei].state === 'resting') {
              evictIdx = ei;
              break;
            }
          }
          if (evictIdx >= 0) snowballs.splice(evictIdx, 1);
          else snowballs.shift();
        }
        var nb = {
          x: clamp(lx, BALL_MIN_R, W - BALL_MIN_R),
          y: clamp(ly, Math.max(grassY - localSnow, 4), H - 3),
          r: BALL_MIN_R,
          vx: 0,
          vy: 0,
          state: 'rolling',
          meltScale: 1,
          rollDist: 0,
          spin: 0,
          bounces: 0,
          age: 0,
          waterLandY: null,
          groundedY: clamp(Math.max(grassY + 1, ly), grassY + 1, H - 2)
        };
        snowballs.push(nb);
        activeBall = nb;
        return true;
      }

      return false;
    }

    function onPointerMove(lx, ly) {
      if (!isFinite(lx) || !isFinite(ly)) return false;

      // Passive fog parting
      for (var fi = 0; fi < fogBands.length; fi++) {
        var fb = fogBands[fi];
        var fcx = fb.x + fb.w * 0.5 + fb.partX;
        var fcy = fb.y + fb.h * 0.5 + fb.partY;
        var fdx = fcx - lx;
        var fdy = fcy - ly;
        var fd2 = fdx * fdx + fdy * fdy;
        if (fd2 < 34 * 34) {
          var strength = (1 - Math.sqrt(fd2) / 34) * 5;
          fb.partX += (fdx >= 0 ? 1 : -1) * strength * 0.3;
          fb.partY += (fdy >= 0 ? 1 : -1) * strength * 0.2;
          fb.partX = clamp(fb.partX, -22, 22);
          fb.partY = clamp(fb.partY, -12, 12);
        }
      }

      // Passive leaf / petal kick-up when moving cursor over settled ones
      for (var pi = 0; pi < petals.length; pi++) {
        var p = petals[pi];
        if (!p.settled) continue;
        var pdx = p.x - lx;
        var pdy = p.y - ly;
        if (pdx * pdx + pdy * pdy < 12 * 12) {
          p.settled = false;
          p.vx = (pdx >= 0 ? 1 : -1) * (18 + Math.random() * 18);
          p.vy = -12 - Math.random() * 14;
          p.y -= 2;
        }
      }

      if (!activeBall) return false;

      pushPointerHistory(lx, ly);
      var dx = lx - activeBall.x;
      var dy = ly - activeBall.y;
      var dist = Math.hypot(dx, dy);
      dragMovedDist += dist;

      activeBall.x = clamp(lx, activeBall.r, W - activeBall.r);
      activeBall.y = clamp(ly, 2, H - activeBall.r - 1);
      activeBall.spin += dx * 0.28;

      // Rolling across snow grows snowball & carves visible furrow
      var isAI = !!getState().isAI;
      if (activeBall.y >= grassY - 8 && dist > 0.2) {
        var ix = Math.max(0, Math.min(W - 1, Math.floor(activeBall.x)));
        var avail = snowDepth[ix];
        if (avail > 0.25) {
          var grow = dist * 0.085 * Math.min(1, avail / 1.4);
          if (activeBall.r < BALL_MAX_R) {
            activeBall.r = Math.min(BALL_MAX_R, activeBall.r + grow);
          }
          // Carve visible furrow out of snowDepth beneath ball
          var carveSpan = Math.max(2, Math.ceil(activeBall.r * 0.85));
          for (var c = -carveSpan; c <= carveSpan; c++) {
            var ci = ix + c;
            if (ci < 0 || ci >= W) continue;
            var falloff = 1 - Math.abs(c) / (carveSpan + 0.5);
            snowDepth[ci] = Math.max(0, snowDepth[ci] - dist * 0.08 * falloff);
          }
          activeBall.groundedY = clamp(activeBall.y + activeBall.r * 0.3, grassY + 1, H - 2);
          activeBall.rollDist += dist;

          // Emit snow spray particles
          if (dist > 0.8 && Math.random() < 0.65) {
            emitParticle({
              x: activeBall.x - (dx > 0 ? 1 : -1) * activeBall.r * 0.7,
              y: activeBall.y + activeBall.r * 0.6,
              vx: -dx * 1.6 + (Math.random() - 0.5) * 18,
              vy: -10 - Math.random() * 14,
              gravity: 85,
              life: 0,
              maxLife: 0.26 + Math.random() * 0.18,
              size: 1,
              color: isAI && Math.random() < 0.3 ? '#a5f3fc' : '#ffffff'
            });
          }

          if (crunchCooldown <= 0 && dist > 0.6) {
            crunchCooldown = 0.13;
            sfx('crunch');
          }
        }
      }

      return true;
    }

    function onPointerUp(lx, ly) {
      if (!activeBall) return false;
      if (isFinite(lx) && isFinite(ly)) {
        pushPointerHistory(lx, ly);
      }

      var b = activeBall;
      activeBall = null;
      var isAI = !!getState().isAI;

      // Ignore zero-distance taps if snowball is still tiny
      if (b.r < 1.8 && dragMovedDist < 4) {
        var idxTiny = snowballs.indexOf(b);
        if (idxTiny >= 0) snowballs.splice(idxTiny, 1);
        return true;
      }

      // 1. Magnetic stacking onto existing incomplete snowman
      for (var mi = snowmen.length - 1; mi >= 0; mi--) {
        var man = snowmen[mi];
        if (man.complete || man.tiers.length >= 3) continue;
        var centers = getSnowmanTierCenters(man);
        var topC = centers[centers.length - 1];
        var dxm = b.x - topC.x;
        var dym = b.y - (topC.y - topC.r * 0.9);
        var snapR = Math.max(12, topC.r + b.r + 5);
        if (dxm * dxm + dym * dym <= snapR * snapR && b.r <= topC.r + 1.4) {
          var tierIdx = man.tiers.length;
          var minR = tierIdx === 1 ? 2.4 : 2.0;
          var maxR = tierIdx === 1 ? topC.r * 0.88 : topC.r * 0.82;
          var nr = clamp(b.r, minR, Math.max(minR, maxR));
          man.tiers.push({ r: nr });

          var remIdx = snowballs.indexOf(b);
          if (remIdx >= 0) snowballs.splice(remIdx, 1);

          if (man.tiers.length === 3) {
            man.complete = true;
            man.popTimer = 0.45;
            man.waveTimer = 1.9;
            sfx('chime');
            toast('Built a snowman!', 3000);
            spawnCelebrationSparkles(man.x, topC.y - topC.r - nr - 2);
          } else {
            man.popTimer = 0.25;
            sfx('pop');
            spawnSnowBurst(man.x, topC.y - topC.r, 8, 26, isAI);
          }
          return true;
        }
      }

      // 2. Magnetic stacking onto another resting snowball -> new partial snowman!
      if (snowmen.length < CAPS.snowmen) {
        for (var oi = snowballs.length - 1; oi >= 0; oi--) {
          var other = snowballs[oi];
          if (other === b || other.state !== 'resting') continue;
          var dxo = b.x - other.x;
          var dyo = b.y - other.y;
          var snapO = Math.max(11, other.r + b.r + 4);
          if (dxo * dxo + dyo * dyo <= snapO * snapO) {
            var baseR = Math.max(other.r, b.r);
            var torsoR = Math.min(other.r, b.r);
            if (baseR < 2.2) continue;
            torsoR = clamp(torsoR, 2.2, Math.max(2.2, baseR * 0.88));
            var baseX = other.x;
            var baseY = clamp(other.groundedY || (other.y + other.r), grassY + 1, H - 2);
            snowmen.push({
              x: baseX,
              y: baseY,
              tiers: [{ r: baseR }, { r: torsoR }],
              complete: false,
              popTimer: 0.25,
              waveTimer: 0,
              meltScale: 1,
              seed: Math.random() * 100,
              scarfColor: SCARF_COLORS[Math.floor(Math.random() * SCARF_COLORS.length)],
              hatColor: '#1e293b'
            });
            // Remove both loose balls
            var bIdx = snowballs.indexOf(b);
            if (bIdx >= 0) snowballs.splice(bIdx, 1);
            var oIdx = snowballs.indexOf(other);
            if (oIdx >= 0) snowballs.splice(oIdx, 1);

            sfx('pop');
            spawnSnowBurst(baseX, baseY - baseR, 8, 24, isAI);
            return true;
          }
        }
      }

      // 3. Swipe velocity toss!
      var vel = getReleaseVelocity();
      var speed = Math.hypot(vel.vx, vel.vy);
      if (speed > 28) {
        b.state = 'flying';
        b.vx = vel.vx;
        b.vy = vel.vy;
        b.bounces = 0;
        b.age = 0;
        var ry = isFinite(ly) ? ly : b.y;
        // If aimed gently into the water zone, splash there on descent
        if (ry >= horizonY && ry < grassY - 3 && vel.vy > -55) {
          b.waterLandY = clamp(ry + 4, horizonY + 8, grassY - 4);
        } else {
          b.waterLandY = null;
          b.groundedY = clamp(Math.max(grassY + 1, ry + 2), grassY + 1, H - 2);
        }
        return true;
      }

      // 4. Dropped high in sky? Fall gently with gravity. Otherwise rest on snow.
      if (b.y < grassY - b.r - 4) {
        b.state = 'flying';
        b.vx = 0;
        b.vy = 6;
        b.bounces = 0;
        if (b.y >= horizonY + 2 && b.y < grassY - 4) {
          b.waterLandY = clamp(b.y + 8, horizonY + 8, grassY - 4);
        } else {
          b.waterLandY = null;
          b.groundedY = grassY + 3;
        }
      } else {
        b.state = 'resting';
        b.vx = 0;
        b.vy = 0;
        b.waterLandY = null;
        b.groundedY = clamp(Math.max(grassY + 1, b.y + b.r * 0.5), grassY + 1, H - 2);
      }
      return true;
    }

    function onClickCloud(cloud) {
      if (!cloud) return false;
      var st = getState();
      var sc = cloud.scale || 1;
      var cx = safeNum(cloud.x, W * 0.5) + safeNum(cloud.w, 20) * sc * 0.5;
      var cy = safeNum(cloud.y, horizonY * 0.4) + safeNum(cloud.h, 10) * sc * 0.7;

      if (st.weather === 'storm') {
        spawnBolt(cx, cy, horizonY + Math.random() * Math.max(8, waterH * 0.75));
        return true;
      }

      if (st.weather === 'rain') {
        // Mini cloudburst of raindrops beneath the cloud
        var cw = Math.max(12, safeNum(cloud.w, 20) * sc);
        for (var i = 0; i < 18; i++) {
          emitParticle({
            x: cx + (Math.random() - 0.5) * cw,
            y: cy + Math.random() * 4,
            vx: -14 + (Math.random() - 0.5) * 16,
            vy: 65 + Math.random() * 40,
            gravity: 60,
            life: 0,
            maxLife: 0.45 + Math.random() * 0.35,
            size: 1,
            color: st.isAI ? '#a5f3fc' : '#bae6fd'
          });
        }
        poofedRainClouds++;
        if (poofedRainClouds >= 3) {
          poofedRainClouds = 0;
          rainbowTimer = 20;
          rainbowAlpha = Math.max(rainbowAlpha, 0.14);
          sfx('rainbow');
          toast('Double... well, rainbow!', 3600);
        }
        return true;
      }

      return false;
    }

    function onLaserSegment(x1, y1, x2, y2) {
      if (!isFinite(x1) || !isFinite(y1) || !isFinite(x2) || !isFinite(y2)) return false;
      var hit = false;
      for (var i = snowballs.length - 1; i >= 0; i--) {
        var b = snowballs[i];
        var hitR = Math.max(3, b.r * b.meltScale + 2);
        if (segCircleHit(x1, y1, x2, y2, b.x, b.y, hitR)) {
          if (b === activeBall) activeBall = null;
          // Vaporize into cyan steam particles
          for (var p = 0; p < 12; p++) {
            emitParticle({
              x: b.x + (Math.random() - 0.5) * 4,
              y: b.y + (Math.random() - 0.5) * 4,
              vx: (Math.random() - 0.5) * 28,
              vy: -22 - Math.random() * 24,
              gravity: -12,
              life: 0,
              maxLife: 0.45 + Math.random() * 0.35,
              size: Math.random() > 0.5 ? 2 : 1,
              color: p % 3 === 0 ? '#ffffff' : (p % 2 === 0 ? '#a5f3fc' : '#38f2c8')
            });
          }
          emitPopup(b.x, b.y - 4, '+50', 1.1);
          sfx('pop');
          snowballs.splice(i, 1);
          hit = true;
        }
      }
      return hit;
    }

    return {
      resize: resize,
      onEnvironmentChange: onEnvironmentChange,
      update: update,
      drawSkyLayer: drawSkyLayer,
      drawGroundLayer: drawGroundLayer,
      drawForegroundLayer: drawForegroundLayer,
      onPointerDown: onPointerDown,
      onPointerMove: onPointerMove,
      onPointerUp: onPointerUp,
      onClickCloud: onClickCloud,
      onLaserSegment: onLaserSegment,
      getSnowDepthAt: getSnowDepthAt
    };
  }

  window.WorldWeather = {
    create: create
  };
})();
