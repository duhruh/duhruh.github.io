/* ==========================================================================
   Persistent Bottom-Left Character — duhruh.me (Full 16-bit Overhaul, v20)
   100% Zero-Morph Matrix: ALL 14 outfits x 10 poses (140/140 dedicated!).
   Zero legacy char_* fallbacks, zero cross-outfit snaps on transitions,
   7 distinct time-of-day routines (night = cozy campfire coffee!), active
   rain routines, real lit campfire on Thanksgiving, unified swaying
   hammocks, rear chair + tucked cooler, laptop coding, 2-layer tent walk-in.
   ========================================================================== */
(function () {
  'use strict';

  var ASSET_BASE = './assets/character/';

  function clamp(v, lo, hi) {
    if (!isFinite(v)) return lo;
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function rand(lo, hi) {
    return lo + Math.random() * (hi - lo);
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function px(ctx, x, y, w, h, color) {
    if (!color || w <= 0 || h <= 0) return;
    ctx.fillStyle = color;
    ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
  }

  function oval(ctx, cx, cy, rx, ry, color, alpha) {
    var prev = ctx.globalAlpha;
    if (alpha !== undefined) ctx.globalAlpha = prev * alpha;
    ctx.fillStyle = color;
    var icx = Math.floor(cx);
    var icy = Math.floor(cy);
    for (var dy = -ry; dy <= ry; dy++) {
      var span = Math.round(Math.sqrt(Math.max(0, 1 - (dy * dy) / (ry * ry))) * rx);
      if (span > 0) ctx.fillRect(icx - span, icy + dy, span * 2 + 1, 1);
    }
    ctx.globalAlpha = prev;
  }

  /* ------------------------------------------------------------------
   * Preloader: All Core + Seasonal + Rain + Holiday Candid Sprites
   * ------------------------------------------------------------------ */

  var ALL_SPRITES = [
    // Flat 90° side-elevation 2-layer tents (131x86)
    'core_tent_open_back', 'core_tent_open_front', 'core_tent_closed_lit', 'core_tent_tron',
    // Compact 16-bit campfire (35x34) & end-on mossy log (21x17)
    'core_fire_unlit', 'core_fire_0', 'core_fire_1', 'core_fire_2', 'core_fire_3', 'core_fire_4', 'core_fire_embers',
    'core_log_empty',
    // Winter Core Candid Set
    'core_walk_0', 'core_walk_1', 'core_walk_2', 'core_walk_3', 'core_walk_4', 'core_walk_5',
    'core_duck_0', 'core_duck_1', 'core_kneel_left',
    'core_camp_sit_0', 'core_camp_sit_1', 'core_camp_sit_2', 'core_camp_sit_3', 'core_camp_sit_4', 'core_camp_sit_5',
    'core_coffee_0', 'core_coffee_1', 'core_coffee_2', 'core_coffee_3',
    'core_laptop_winter_0', 'core_laptop_winter_1', 'core_laptop_winter_2', 'core_laptop_winter_3',
    'core_hammock_0', 'core_hammock_1', 'core_hammock_2', 'core_hammock_3', 'core_hammock_4', 'core_hammock_5',
    'core_fish_back_0', 'core_fish_back_1', 'core_fish_back_2', 'core_fish_back_3',
    'core_chair_back_0', 'core_chair_back_1', 'core_chair_back_2', 'core_chair_back_3',
    'core_ai_code_0', 'core_ai_code_1', 'core_ai_code_2', 'core_ai_code_3', 'core_ai_code_4', 'core_ai_code_5',
    // Spring (charcoal zip hoodie)
    'season_spring_walk_0', 'season_spring_walk_1', 'season_spring_walk_2', 'season_spring_walk_3',
    'season_spring_kneel', 'season_spring_duck',
    'season_spring_coffee', 'season_spring_campfire', 'season_spring_fish', 'season_spring_chair',
    'season_spring_hammock_0', 'season_spring_hammock_1', 'season_spring_hammock_2', 'season_spring_hammock_3',
    'season_spring_laptop_0', 'season_spring_laptop_1', 'season_spring_laptop_2', 'season_spring_laptop_3',
    // Summer (coral tee + khaki shorts)
    'season_summer_walk_0', 'season_summer_walk_1', 'season_summer_walk_2', 'season_summer_walk_3',
    'season_summer_kneel', 'season_summer_duck',
    'season_summer_coffee', 'season_summer_campfire', 'season_summer_fish', 'season_summer_chair',
    'season_summer_hammock_0', 'season_summer_hammock_1', 'season_summer_hammock_2', 'season_summer_hammock_3',
    'season_summer_laptop_0', 'season_summer_laptop_1', 'season_summer_laptop_2', 'season_summer_laptop_3',
    // Fall (burnt-orange plaid flannel)
    'season_fall_walk_0', 'season_fall_walk_1', 'season_fall_walk_2', 'season_fall_walk_3',
    'season_fall_kneel', 'season_fall_duck',
    'season_fall_coffee', 'season_fall_campfire', 'season_fall_fish', 'season_fall_chair',
    'season_fall_hammock_0', 'season_fall_hammock_1', 'season_fall_hammock_2', 'season_fall_hammock_3',
    'season_fall_laptop_0', 'season_fall_laptop_1', 'season_fall_laptop_2', 'season_fall_laptop_3',
    // Rain (yellow rain slicker + navy umbrella; hood UP no-umbrella for hammock/laptop/chair/kneel)
    'season_rain_walk_0', 'season_rain_walk_1', 'season_rain_walk_2', 'season_rain_walk_3',
    'season_rain_kneel', 'season_rain_watch', 'season_rain_fish', 'season_rain_coffee', 'season_rain_duck',
    'season_rain_chair',
    'season_rain_hammock_0', 'season_rain_hammock_1', 'season_rain_hammock_2', 'season_rain_hammock_3',
    'season_rain_laptop_0', 'season_rain_laptop_1', 'season_rain_laptop_2', 'season_rain_laptop_3',
    // AI Cyberpunk (Tron x Matrix hoodie — complete 10/10 zero-morph set)
    'season_ai_walk_0', 'season_ai_walk_1', 'season_ai_walk_2', 'season_ai_walk_3',
    'season_ai_kneel', 'season_ai_duck', 'season_ai_coffee', 'season_ai_campfire', 'season_ai_fish', 'season_ai_chair',
    'season_ai_hammock_0', 'season_ai_hammock_1', 'season_ai_hammock_2', 'season_ai_hammock_3',
    // Christmas (complete 10/10 zero-morph set)
    'hol_xmas_walk_0', 'hol_xmas_walk_1', 'hol_xmas_walk_2', 'hol_xmas_walk_3',
    'hol_xmas_kneel', 'hol_xmas_duck', 'hol_xmas_fish',
    'hol_xmas_coffee', 'hol_xmas_campfire', 'hol_xmas_chair',
    'hol_xmas_hammock_0', 'hol_xmas_hammock_1', 'hol_xmas_hammock_2', 'hol_xmas_hammock_3',
    'hol_xmas_laptop_0', 'hol_xmas_laptop_1', 'hol_xmas_laptop_2', 'hol_xmas_laptop_3',
    // New Year's (complete 10/10 zero-morph set)
    'hol_nye_walk_0', 'hol_nye_walk_1', 'hol_nye_walk_2', 'hol_nye_walk_3',
    'hol_nye_kneel', 'hol_nye_duck', 'hol_nye_fish',
    'hol_nye_coffee', 'hol_nye_campfire', 'hol_nye_chair',
    'hol_nye_hammock_0', 'hol_nye_hammock_1', 'hol_nye_hammock_2', 'hol_nye_hammock_3',
    'hol_nye_laptop_0', 'hol_nye_laptop_1', 'hol_nye_laptop_2', 'hol_nye_laptop_3',
    // 4th of July (complete 10/10 zero-morph set)
    'hol_july4_walk_0', 'hol_july4_walk_1', 'hol_july4_walk_2', 'hol_july4_walk_3',
    'hol_july4_kneel', 'hol_july4_duck', 'hol_july4_fish',
    'hol_july4_coffee', 'hol_july4_campfire', 'hol_july4_chair',
    'hol_july4_hammock_0', 'hol_july4_hammock_1', 'hol_july4_hammock_2', 'hol_july4_hammock_3',
    'hol_july4_laptop_0', 'hol_july4_laptop_1', 'hol_july4_laptop_2', 'hol_july4_laptop_3',
    // Halloween (complete 10/10 zero-morph set)
    'hol_halloween_walk_0', 'hol_halloween_walk_1', 'hol_halloween_walk_2', 'hol_halloween_walk_3',
    'hol_halloween_kneel', 'hol_halloween_duck', 'hol_halloween_fish',
    'hol_halloween_coffee', 'hol_halloween_campfire', 'hol_halloween_chair',
    'hol_halloween_hammock_0', 'hol_halloween_hammock_1', 'hol_halloween_hammock_2', 'hol_halloween_hammock_3',
    'hol_halloween_laptop_0', 'hol_halloween_laptop_1', 'hol_halloween_laptop_2', 'hol_halloween_laptop_3',
    // Thanksgiving (complete 10/10 zero-morph set)
    'hol_tg_walk_0', 'hol_tg_walk_1', 'hol_tg_walk_2', 'hol_tg_walk_3',
    'hol_tg_kneel', 'hol_tg_duck', 'hol_tg_fish',
    'hol_tg_coffee', 'hol_tg_campfire', 'hol_tg_chair',
    'hol_tg_hammock_0', 'hol_tg_hammock_1', 'hol_tg_hammock_2', 'hol_tg_hammock_3',
    'hol_tg_laptop_0', 'hol_tg_laptop_1', 'hol_tg_laptop_2', 'hol_tg_laptop_3',
    // Valentine's Day (complete 10/10 zero-morph set)
    'hol_val_walk_0', 'hol_val_walk_1', 'hol_val_walk_2', 'hol_val_walk_3',
    'hol_val_kneel', 'hol_val_duck', 'hol_val_fish',
    'hol_val_coffee', 'hol_val_campfire', 'hol_val_chair',
    'hol_val_hammock_0', 'hol_val_hammock_1', 'hol_val_hammock_2', 'hol_val_hammock_3',
    'hol_val_laptop_0', 'hol_val_laptop_1', 'hol_val_laptop_2', 'hol_val_laptop_3',
    // St. Patrick's Day (complete 10/10 zero-morph set)
    'hol_stpat_walk_0', 'hol_stpat_walk_1', 'hol_stpat_walk_2', 'hol_stpat_walk_3',
    'hol_stpat_kneel', 'hol_stpat_duck', 'hol_stpat_fish',
    'hol_stpat_coffee', 'hol_stpat_campfire', 'hol_stpat_chair',
    'hol_stpat_hammock_0', 'hol_stpat_hammock_1', 'hol_stpat_hammock_2', 'hol_stpat_hammock_3',
    'hol_stpat_laptop_0', 'hol_stpat_laptop_1', 'hol_stpat_laptop_2', 'hol_stpat_laptop_3',
    // April Fools' Day (complete 10/10 zero-morph set)
    'hol_april_walk_0', 'hol_april_walk_1', 'hol_april_walk_2', 'hol_april_walk_3',
    'hol_april_kneel', 'hol_april_duck', 'hol_april_fish',
    'hol_april_coffee', 'hol_april_campfire', 'hol_april_chair',
    'hol_april_hammock_0', 'hol_april_hammock_1', 'hol_april_hammock_2', 'hol_april_hammock_3',
    'hol_april_laptop_0', 'hol_april_laptop_1', 'hol_april_laptop_2', 'hol_april_laptop_3'
  ];

  // Exact pixel coordinates measured from core_tent_side (131x86) & fishing sprites
  var TENT_W = 131;
  var TENT_H = 86;
  var TENT_DOOR_LEFT_X = 96;
  var TENT_DOOR_PEAK_X = 103;
  var TENT_DOOR_PEAK_Y = 32;
  var TENT_DOOR_RIGHT_X = 116;

  var FISH_ROD_TIPS_WINTER = [[35, 3], [39, 2], [42, 11], [35, 7]];
  var FISH_ROD_TIPS = {
    spring: [41, 6],
    summer: [41, 4],
    fall: [40, 11],
    rain: [46, 10],
    ai: [34, 4],
    xmas: [42, 5],
    nye: [35, 11],
    july4: [38, 10],
    halloween: [39, 9],
    tg: [38, 9],
    val: [35, 12],
    stpat: [34, 16],
    april: [40, 9]
  };

  function sampleTimeline(frames, durations, t) {
    var total = 0;
    for (var i = 0; i < durations.length; i++) total += durations[i];
    var rem = ((t % total) + total) % total;
    for (var j = 0; j < durations.length; j++) {
      if (rem < durations[j]) return frames[j];
      rem -= durations[j];
    }
    return frames[0];
  }

  var CAMP_FRAMES = [0, 1, 2, 3, 4, 5];
  var CAMP_DURS = [2.4, 1.5, 2.2, 1.1, 1.8, 1.2];
  var COFFEE_FRAMES = [0, 1, 2, 3];
  var COFFEE_DURS = [2.8, 1.4, 2.0, 1.6];
  var LAPTOP_FRAMES = [0, 1, 0, 1, 2, 3];
  var LAPTOP_DURS = [0.9, 0.9, 0.9, 0.9, 2.2, 1.4];
  var CODE_FRAMES = [0, 1, 2, 5, 0, 1, 3, 4, 5];
  var CODE_DURS = [0.7, 0.7, 0.8, 0.7, 0.7, 0.7, 2.0, 1.7, 0.8];
  var CHAIR_FRAMES = [0, 1, 2, 3];
  var CHAIR_DURS = [3.8, 3.0, 2.2, 1.3];
  var HAMMOCK_WINTER_SWING = [0, 1, 2, 3, 4, 3, 2, 1];
  var HAMMOCK_SUMMER_SWING = [0, 1, 2, 1];
  var FISH_WATCH_FRAMES = [2, 3];
  var FISH_WATCH_DURS = [5.5, 1.1];

  function createSpriteBank(keys) {
    var map = {};
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var img = new Image();
      img.decoding = 'async';
      img.src = ASSET_BASE + k + '.png?v=20';
      map[k] = img;
    }
    return {
      get: function (k) {
        var img = map[k];
        return (img && img.complete && img.naturalWidth > 0) ? img : null;
      }
    };
  }

  function drawImg(ctx, img, x, y, flipX, drawW, drawH, alpha) {
    if (!img) return;
    var w = drawW || img.naturalWidth;
    var h = drawH || img.naturalHeight;
    var ix = Math.floor(x);
    var iy = Math.floor(y);
    var prevA = ctx.globalAlpha;
    if (alpha !== undefined && alpha !== 1) ctx.globalAlpha = prevA * alpha;
    if (!flipX) {
      ctx.drawImage(img, ix, iy, w, h);
    } else {
      ctx.save();
      ctx.translate(ix + w, iy);
      ctx.scale(-1, 1);
      ctx.drawImage(img, 0, 0, w, h);
      ctx.restore();
    }
    ctx.globalAlpha = prevA;
  }

  var HOLIDAY_PREFIX = {
    christmas: 'xmas',
    'new-years': 'nye',
    'july-4th': 'july4',
    halloween: 'halloween',
    thanksgiving: 'tg',
    'st-patricks': 'stpat',
    valentines: 'val',
    'april-fools': 'april'
  };

  /* ------------------------------------------------------------------
   * Factory
   * ------------------------------------------------------------------ */

  function create(host) {
    host = host || {};
    var bank = createSpriteBank(ALL_SPRITES);

    function getState() {
      return typeof host.getState === 'function' ? (host.getState() || {}) : {};
    }

    function playSound(name) {
      if (typeof host.playSound === 'function') host.playSound(name);
    }

    function getDuckMetrics() {
      return typeof host.getDuckMetrics === 'function' ? host.getDuckMetrics() : null;
    }

    function getSkyEvents() {
      return typeof host.getSkyEvents === 'function' ? (host.getSkyEvents() || {}) : {};
    }

    var initSt = getState();
    var W = Math.max(200, Math.floor(initSt.logicalW || 640));
    var H = Math.max(160, Math.floor(initSt.logicalH || 400));
    var horizonY = Math.floor(initSt.horizonY || H * 0.86);
    var waterH = Math.max(12, Math.floor(initSt.waterH || 24));
    var grassY = Math.floor(initSt.grassY || horizonY + waterH);

    var anchors = {
      tentX: -54,
      tentDoorX: 49,
      tentInsideX: 18,
      fireX: 92,
      logX: 118,
      fishX: 82,
      hammockX: 16,
      chairX: 28,
      deskX: 88,
      groundY: grassY + 22
    };

    var localParticles = [];
    var localPopups = [];

    var timeAcc = 0;
    var breathTimer = 2.0;
    var smokeTimer = 0.25;
    var emberTimer = 0.45;
    var steamTimer = 0.35;
    var zzzTimer = 1.4;
    var sparklerTimer = 0.08;
    var skyCheckTimer = 1.6;
    var rainStrollRight = true;
    var activityOverride = null;

    var char = {
      x: -60,
      dir: 1,
      pose: 'idle',      // idle | walk | duck | kneel | sit_coffee | sit_camp | fish_back | chair_back | code_work | hammock | rain_watch
      walkPhase: 0,
      duckPhase: 0,
      stepUpY: 0,
      hopY: 0,
      hopVy: 0,
      hidden: false,
      inHammock: false,
      inChair: false,
      holdingProp: null,
      catchAnim: null
    };

    var tent = { stage: 0, doorOpen: true, lit: false, glow: 0, wiggle: 0 };
    var fire = { state: 'none', stokeTimer: 0 };
    var logVisible = false;
    var hammock = { visible: false, swayPhase: 0, swayBoost: 0 };
    var chairVisible = false;
    var deskVisible = false;

    var fishing = {
      active: false,
      castProgress: 0,
      castAnim: 0,
      bobberX: 0,
      bobberY: 0,
      bobberPhase: 0,
      biteTimer: 0,
      biteActive: false,
      biteDip: 0,
      rippleTimer: 0
    };

    var currentRoutine = 'campfire';
    var stepQueue = [];
    var activeStep = null;
    var microTimer = 7;

    function addLocalParticle(p) {
      if (localParticles.length > 130) localParticles.shift();
      localParticles.push(p);
    }

    function addLocalPopup(x, y, text, maxLife) {
      if (localPopups.length > 10) localPopups.shift();
      localPopups.push({ x: x, y: y, text: text, life: 0, maxLife: maxLife || 1.3 });
    }

    function computeGroundY() {
      var bandH = Math.max(20, H - grassY);
      return Math.min(H - 4, grassY + Math.max(18, Math.floor(bandH * 0.78)));
    }

    function layout(st) {
      var compact = W < 360;
      var baseX = compact ? 4 : clamp(Math.round(W * 0.012), 8, 16);
      var gy = computeGroundY();

      anchors.tentX = compact ? -58 : -Math.round(TENT_W * 0.41); // -54 on desktop
      anchors.tentDoorX = anchors.tentX + TENT_DOOR_PEAK_X;       // ~49
      anchors.tentInsideX = anchors.tentX + TENT_DOOR_LEFT_X - 24;// ~18
      anchors.fireX = anchors.tentX + (compact ? 138 : 146);      // ~92
      anchors.logX = anchors.fireX + (compact ? 24 : 26);         // ~118
      anchors.fishX = baseX + (compact ? 48 : 74);
      anchors.hammockX = baseX + (compact ? 4 : 10);
      anchors.chairX = baseX + (compact ? 12 : 20);
      anchors.deskX = anchors.tentX + (compact ? 134 : 142);      // ~88
      anchors.groundY = gy;
    }

    function standFootY() {
      if (currentRoutine === 'fishing' || currentRoutine === 'rain_stroll') {
        return Math.min(H - 6, grassY + 14);
      }
      return anchors.groundY;
    }

    function resize(lw, lh, hy, wh, gy) {
      W = Math.max(200, Math.floor(lw || W));
      H = Math.max(160, Math.floor(lh || H));
      horizonY = Math.floor(hy !== undefined ? hy : H * 0.86);
      waterH = Math.max(12, Math.floor(wh !== undefined ? wh : 24));
      grassY = Math.floor(gy !== undefined ? gy : horizonY + waterH);
      layout(getState());
      if (fishing.active) {
        fishing.bobberX = clamp(char.x + 76, 40, W - 26);
        fishing.bobberY = horizonY + Math.max(4, Math.floor(waterH * 0.52));
      }
    }

    function isDark(st) {
      var t = st.time || 'mid-day';
      return t === 'sunset' || t === 'night' || t === 'midnight';
    }

    /* ------------------------------------------------------------------
     * True Outfit & 7 Distinct Time-of-Day + Dynamic Rain Resolvers
     * ------------------------------------------------------------------ */

    function resolveOutfit(st) {
      if (st.isAI) return 'ai';
      var w = st.weather || 'clear';
      if (w === 'rain' || w === 'storm') return 'rain';
      var h = st.holiday || 'none';
      if (HOLIDAY_PREFIX[h]) return HOLIDAY_PREFIX[h];
      var s = st.season || 'spring';
      if (s === 'winter' || w === 'snow') return 'winter';
      if (s === 'fall') return 'fall';
      if (s === 'summer') return 'summer';
      return 'spring';
    }

    function isHolidayOutfit(outfit) {
      return (
        outfit === 'xmas' || outfit === 'nye' || outfit === 'july4' ||
        outfit === 'halloween' || outfit === 'tg' || outfit === 'stpat' ||
        outfit === 'val' || outfit === 'april'
      );
    }

    function chooseTargetRoutine(st) {
      if (activityOverride) return activityOverride === 'stargazing' ? 'fire_coffee' : activityOverride;
      var time = st.time || 'mid-day';
      var weather = st.weather || 'clear';
      var hol = st.holiday || 'none';
      var ai = !!st.isAI;

      if (weather === 'storm') return 'rain_shelter';

      if (weather === 'rain') {
        if (time === 'midnight') return ai ? 'coding' : 'sleep';
        if (time === 'early-morning' || time === 'sunset' || time === 'night') return 'coffee';
        if (time === 'morning') return 'fishing';
        return 'rain_stroll'; // mid-day & afternoon actively stroll under umbrella + pause watching ocean!
      }

      if (ai && time === 'midnight') return 'coding';

      if ((hol === 'july-4th' && (time === 'sunset' || time === 'night' || time === 'midnight')) ||
          (hol === 'new-years' && (time === 'night' || time === 'midnight'))) {
        return 'fireworks';
      }

      // 7 DISTINCT time-of-day routines (ZERO duplicates!)
      if (time === 'early-morning') return 'coffee';
      if (time === 'morning') return 'fishing';
      if (time === 'mid-day') return 'coding';
      if (time === 'afternoon') return 'hammock';
      if (time === 'sunset') return 'campfire';
      if (time === 'night') return 'fire_coffee';
      if (time === 'midnight') return 'sleep';
      return 'campfire';
    }

    /* ------------------------------------------------------------------
     * Rendering Helpers
     * ------------------------------------------------------------------ */

    function getTentX() {
      return Math.floor(anchors.tentX + (tent.wiggle > 0 ? Math.sin(timeAcc * 48) * 1.5 : 0));
    }

    function drawTentBack(ctx, st) {
      if (tent.stage <= 0) return;
      var tx = getTentX();
      var gy = anchors.groundY;
      var ai = !!st.isAI;
      var litNow = tent.lit && (isDark(st) || st.weather === 'storm' || st.weather === 'fog');

      oval(ctx, tx + 64, gy - 3, 52, 3, 'rgba(0,0,0,0.16)');

      if (tent.stage === 1) {
        px(ctx, tx + 18, gy - 4, 88, 4, ai ? '#0f172a' : '#3a4a2b');
        px(ctx, tx + 16, gy - 14, 3, 12, ai ? '#00f0ff' : '#78350f');
        px(ctx, tx + 106, gy - 14, 3, 12, ai ? '#00f0ff' : '#78350f');
        return;
      }
      if (tent.stage === 2) {
        px(ctx, tx + 18, gy - 4, 88, 4, ai ? '#0f172a' : '#3a4a2b');
        px(ctx, tx + 60, gy - 68, 4, 66, ai ? '#00f0ff' : '#78350f');
        px(ctx, tx + 24, gy - 26, 78, 2, ai ? '#00f0ff' : '#78350f');
        return;
      }

      if (litNow && tent.glow > 0.1) {
        var pulse = 0.88 + 0.12 * Math.sin(timeAcc * 3.2);
        oval(ctx, tx + 86, gy - 28, 56, 26, ai ? '#00f0ff' : '#fbbf24', tent.glow * 0.15 * pulse);
      }

      var key = ai ? 'core_tent_tron' : (tent.doorOpen ? 'core_tent_open_back' : 'core_tent_closed_lit');
      var img = bank.get(key);
      if (img) drawImg(ctx, img, tx, gy - img.naturalHeight + 1, false);
    }

    function drawTentFront(ctx, st) {
      if (tent.stage < 3 || st.isAI || !tent.doorOpen) return;
      var img = bank.get('core_tent_open_front');
      if (!img) return;
      drawImg(ctx, img, getTentX(), anchors.groundY - img.naturalHeight + 1, false);
    }

    function drawCampfireAndLog(ctx, st) {
      var ai = !!st.isAI;
      var gy = anchors.groundY;

      var usingUnifiedSit = !char.hidden && (char.pose === 'sit_camp' || char.pose === 'sit_coffee');
      if (logVisible && !usingUnifiedSit) {
        var logImg = bank.get('core_log_empty');
        if (logImg) {
          oval(ctx, anchors.logX + 36, gy - 1, 10, 2, 'rgba(0,0,0,0.18)');
          drawImg(ctx, logImg, anchors.logX + 26, gy - logImg.naturalHeight + 1, false);
        }
      }

      if (fire.state === 'none') return;

      var fx = anchors.fireX;
      var key = 'core_fire_unlit';
      if (fire.state === 'lit') {
        var flick = 0.88 + 0.12 * Math.sin(timeAcc * 6.5);
        oval(ctx, fx + 18, gy - 10, fire.stokeTimer > 0 ? 28 : 22, fire.stokeTimer > 0 ? 15 : 11, ai ? '#00f0ff' : '#fb923c', (isDark(st) ? 0.24 : 0.12) * flick);
        key = 'core_fire_' + (Math.floor(timeAcc * 4.2) % 5);
      } else if (fire.state === 'embers') {
        oval(ctx, fx + 18, gy - 8, 16, 8, ai ? '#00f0ff' : '#ea580c', isDark(st) ? 0.14 : 0.06);
        key = 'core_fire_embers';
      }

      var fireImg = bank.get(key);
      if (fireImg) drawImg(ctx, fireImg, fx, gy - fireImg.naturalHeight + 1, false);
    }

    function drawHammock(ctx, st) {
      if (!hammock.visible) return;
      var hx = anchors.hammockX;
      var gy = anchors.groundY;
      var outfit = resolveOutfit(st);
      var sStep = Math.floor(hammock.swayPhase) % HAMMOCK_SUMMER_SWING.length;
      var sFrame = char.inHammock ? HAMMOCK_SUMMER_SWING[sStep] : 1;
      var wStep = Math.floor(hammock.swayPhase) % HAMMOCK_WINTER_SWING.length;
      var wFrame = char.inHammock ? HAMMOCK_WINTER_SWING[wStep] : 2;

      var hKey;
      if (outfit === 'winter') hKey = 'core_hammock_' + wFrame;
      else if (isHolidayOutfit(outfit)) hKey = 'hol_' + outfit + '_hammock_' + sFrame;
      else hKey = 'season_' + outfit + '_hammock_' + sFrame;

      var hImg = bank.get(hKey);
      if (hImg) {
        oval(ctx, hx + 8, gy - 1, 6, 2, 'rgba(0,0,0,0.18)');
        oval(ctx, hx + hImg.naturalWidth - 8, gy - 1, 6, 2, 'rgba(0,0,0,0.18)');
        drawImg(ctx, hImg, hx, gy - hImg.naturalHeight + 2, false);
      }
    }

    function getFishingSpriteAndTip(outfit) {
      if (outfit === 'winter') {
        var fIdx;
        if (fishing.castAnim < 0.45) fIdx = 0;
        else if (fishing.castAnim < 0.9) fIdx = 1;
        else if (fishing.biteActive) fIdx = 3;
        else fIdx = sampleTimeline(FISH_WATCH_FRAMES, FISH_WATCH_DURS, timeAcc);
        return { key: 'core_fish_back_' + fIdx, tip: FISH_ROD_TIPS_WINTER[fIdx] || FISH_ROD_TIPS_WINTER[2] };
      }
      var fKey = isHolidayOutfit(outfit) ? ('hol_' + outfit + '_fish') : ('season_' + outfit + '_fish');
      return { key: fKey, tip: FISH_ROD_TIPS[outfit] || FISH_ROD_TIPS_WINTER[2] };
    }

    function drawFishingLine(ctx, st, leftX, topY, tip) {
      if (!fishing.active || char.hidden) return;
      var tipX = leftX + tip[0];
      var tipY = topY + tip[1];
      var bob = Math.sin(fishing.bobberPhase) > 0.3 ? 2 : 0;
      var dip = fishing.biteActive ? 4 : 0;
      var bx = Math.round(tipX + (fishing.bobberX - tipX) * fishing.castProgress);
      var by = Math.round(fishing.bobberY + bob + dip);

      if (fishing.castProgress >= 0.15) {
        for (var j = 1; j < 26; j++) {
          var lt = j / 26;
          var lx = Math.round(tipX + (bx - tipX) * lt);
          var ly = Math.round(tipY + (by - tipY) * lt + Math.sin(lt * Math.PI) * 3);
          px(ctx, lx, ly, 1, 1, 'rgba(241,245,249,0.88)');
        }
        px(ctx, bx - 2, by - 3, 5, 2, st.isAI ? '#00f0ff' : '#ef4444');
        px(ctx, bx - 2, by - 1, 5, 2, '#f8fafc');
        px(ctx, bx - 1, by - 4, 3, 1, st.isAI ? '#4ade80' : '#b91c1c');
      }

      if (char.catchAnim) {
        var lift = Math.round(Math.sin(Math.min(1, char.catchAnim.timer / 0.4) * Math.PI * 0.5) * 10);
        var fx = tipX - 6;
        var fy = topY + 22 - lift;
        if (char.catchAnim.type === 'boot') {
          px(ctx, fx, fy, 6, 8, '#78350f'); px(ctx, fx, fy + 7, 11, 4, '#451a03');
        } else if (char.catchAnim.type === 'duck') {
          px(ctx, fx + 2, fy, 10, 9, '#ffd93d'); px(ctx, fx + 12, fy + 2, 4, 3, '#f97316'); px(ctx, fx + 8, fy + 2, 2, 2, '#1c2a3a');
        } else if (char.catchAnim.type === 'packet') {
          px(ctx, fx, fy, 12, 9, '#00f0ff'); px(ctx, fx + 2, fy + 2, 8, 5, '#0f172a'); px(ctx, fx + 4, fy + 4, 4, 2, '#4ade80');
        } else {
          var fc = char.catchAnim.type === 'shiny' ? '#fde047' : (char.catchAnim.type === 'candy' ? '#a78bfa' : '#38bdf8');
          px(ctx, fx + 2, fy + 2, 10, 7, fc); px(ctx, fx, fy + 1, 3, 9, fc); px(ctx, fx + 9, fy + 3, 2, 2, '#0f172a');
        }
      }
    }

    function drawCharacter(ctx, st) {
      if (char.hidden || char.inHammock) return;
      var gy = anchors.groundY;
      var footY = Math.floor(standFootY() + char.hopY + char.stepUpY);
      var outfit = resolveOutfit(st);

      // 1) Coding workstation (AI cyberpunk desk OR outdoor wooden folding camp table + laptop!)
      if (char.pose === 'code_work') {
        var cKey, codeImg;
        if (st.isAI) {
          cKey = 'core_ai_code_' + sampleTimeline(CODE_FRAMES, CODE_DURS, timeAcc);
          codeImg = bank.get(cKey);
          if (codeImg) {
            var acx = Math.floor(anchors.deskX);
            var acy = gy - codeImg.naturalHeight + 2;
            oval(ctx, acx + 44, acy + 24, 30, 20, '#00f0ff', 0.14 + 0.04 * Math.sin(timeAcc * 3));
            oval(ctx, acx + 31, gy - 1, 28, 2, 'rgba(0,0,0,0.18)');
            drawImg(ctx, codeImg, acx, acy, false);
          }
          return;
        }
        var lapIdx = sampleTimeline(LAPTOP_FRAMES, LAPTOP_DURS, timeAcc);
        if (outfit === 'winter') cKey = 'core_laptop_winter_' + lapIdx;
        else if (isHolidayOutfit(outfit)) cKey = 'hol_' + outfit + '_laptop_' + lapIdx;
        else cKey = 'season_' + outfit + '_laptop_' + lapIdx;
        codeImg = bank.get(cKey);
        if (codeImg) {
          var lcx = Math.floor(anchors.deskX);
          var lcy = gy - codeImg.naturalHeight + 2;
          oval(ctx, lcx + Math.round(codeImg.naturalWidth * 0.5), gy - 1, 26, 2, 'rgba(0,0,0,0.18)');
          drawImg(ctx, codeImg, lcx, lcy, false);
        }
        return;
      }

      // 2) Morning & Night Coffee on end-on mossy log (100% outfit-dedicated!)
      if (char.pose === 'sit_coffee') {
        var cofKey;
        if (outfit === 'winter') cofKey = 'core_coffee_' + sampleTimeline(COFFEE_FRAMES, COFFEE_DURS, timeAcc);
        else if (isHolidayOutfit(outfit)) cofKey = 'hol_' + outfit + '_coffee';
        else cofKey = 'season_' + outfit + '_coffee';
        var cofImg = bank.get(cofKey);
        if (cofImg) {
          var cfx = Math.floor(anchors.logX + 49 - cofImg.naturalWidth);
          var cfy = gy - cofImg.naturalHeight + 2;
          oval(ctx, cfx + cofImg.naturalWidth - 18, gy - 1, 16, 2, 'rgba(0,0,0,0.18)');
          drawImg(ctx, cofImg, cfx, cfy, false);
        }
        return;
      }

      // 3) Sunset Campfire Roasting on end-on mossy log (100% outfit-dedicated!)
      if (char.pose === 'sit_camp') {
        var campKey;
        if (outfit === 'winter') campKey = 'core_camp_sit_' + sampleTimeline(CAMP_FRAMES, CAMP_DURS, timeAcc);
        else if (isHolidayOutfit(outfit)) campKey = 'hol_' + outfit + '_campfire';
        else if (outfit === 'rain') campKey = 'season_rain_coffee';
        else campKey = 'season_' + outfit + '_campfire';
        var sitImg = bank.get(campKey);
        if (sitImg) {
          var sx = Math.floor(anchors.logX + 49 - sitImg.naturalWidth);
          var sy = gy - sitImg.naturalHeight + 2;
          oval(ctx, sx + sitImg.naturalWidth - 18, gy - 1, 16, 2, 'rgba(0,0,0,0.18)');
          drawImg(ctx, sitImg, sx, sy, false);
        }
        return;
      }

      // 4) Rear-facing Folding Camp Chair + Tucked Cooler (100% outfit-dedicated!)
      if (char.pose === 'chair_back') {
        var chKey;
        if (outfit === 'winter') chKey = 'core_chair_back_' + sampleTimeline(CHAIR_FRAMES, CHAIR_DURS, timeAcc);
        else if (isHolidayOutfit(outfit)) chKey = 'hol_' + outfit + '_chair';
        else chKey = 'season_' + outfit + '_chair';
        var chImg = bank.get(chKey);
        if (chImg) {
          var chx = Math.floor(anchors.chairX);
          var chy = gy - chImg.naturalHeight + 2;
          oval(ctx, chx + 22, gy - 1, 20, 2, 'rgba(0,0,0,0.16)');
          drawImg(ctx, chImg, chx, chy, false);
        }
        return;
      }

      // 5) Rear 3/4 Ocean Fishing (100% outfit-dedicated with measured rod tips!)
      if (char.pose === 'fish_back') {
        var fInfo = getFishingSpriteAndTip(outfit);
        var fImg = bank.get(fInfo.key);
        if (fImg) {
          var fx = Math.floor(char.x - 16);
          var fy = footY - fImg.naturalHeight + 2;
          oval(ctx, char.x - 1, footY - 1, 11, 2, 'rgba(0,0,0,0.16)');
          drawImg(ctx, fImg, fx, fy, false);
          drawFishingLine(ctx, st, fx, fy, fInfo.tip);
        }
        return;
      }

      // 6) Rainy ocean watch under umbrella
      if (char.pose === 'rain_watch') {
        var rwImg = bank.get('season_rain_watch');
        if (rwImg) {
          oval(ctx, char.x, footY - 1, 11, 2, 'rgba(0,0,0,0.16)');
          drawImg(ctx, rwImg, Math.floor(char.x - rwImg.naturalWidth / 2), footY - rwImg.naturalHeight + 2, false);
          return;
        }
      }

      // 7) Real 2-layer Tent Entry/Exit Duck-Walk (1:1 scale, ZERO shrink/fade, 100% outfit-dedicated!)
      if (char.pose === 'duck') {
        var dKey;
        if (outfit === 'winter') dKey = 'core_duck_' + (Math.floor(char.duckPhase) % 2);
        else if (isHolidayOutfit(outfit)) dKey = 'hol_' + outfit + '_duck';
        else dKey = 'season_' + outfit + '_duck';
        var dImg = bank.get(dKey);
        if (!dImg) return;
        var dx = Math.floor(char.x - dImg.naturalWidth / 2);
        var dy = footY - dImg.naturalHeight + 2;
        var flipDuck = char.dir < 0;

        var enteringOrExiting = activeStep && (activeStep.type === 'enter_tent' || activeStep.type === 'exit_tent');
        if (enteringOrExiting && tent.stage === 3) {
          var tx = getTentX();
          var tentTopY = gy - TENT_H + 1;
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(tx + TENT_DOOR_LEFT_X - 2, gy + 6);
          ctx.lineTo(tx + TENT_DOOR_LEFT_X - 2, tentTopY + TENT_DOOR_PEAK_Y + 4);
          ctx.lineTo(tx + TENT_DOOR_RIGHT_X + 2, tentTopY + TENT_DOOR_PEAK_Y + 4);
          ctx.lineTo(tx + TENT_DOOR_RIGHT_X + 2, 0);
          ctx.lineTo(W + 40, 0);
          ctx.lineTo(W + 40, gy + 6);
          ctx.closePath();
          ctx.clip();
          oval(ctx, char.x, footY - 1, 10, 2, 'rgba(0,0,0,0.16)');
          drawImg(ctx, dImg, dx, dy, flipDuck);
          ctx.restore();
        } else {
          oval(ctx, char.x, footY - 1, 10, 2, 'rgba(0,0,0,0.16)');
          drawImg(ctx, dImg, dx, dy, flipDuck);
        }
        return;
      }

      // 8) Outfit-dedicated Walk Cycle (6-frame winter; 4-frame all other 13 outfits!)
      if (char.pose === 'walk') {
        var wk;
        if (outfit === 'winter') wk = 'core_walk_' + (Math.floor(char.walkPhase) % 6);
        else if (isHolidayOutfit(outfit)) wk = 'hol_' + outfit + '_walk_' + (Math.floor(char.walkPhase) % 4);
        else wk = 'season_' + outfit + '_walk_' + (Math.floor(char.walkPhase) % 4);
        var wImg = bank.get(wk);
        if (wImg) {
          oval(ctx, char.x, footY - 1, 10, 2, 'rgba(0,0,0,0.16)');
          drawImg(ctx, wImg, Math.floor(char.x - wImg.naturalWidth / 2), footY - wImg.naturalHeight + 2, char.dir < 0);
          return;
        }
      }

      // 9) Strict LEFT-facing Kneel for lighting/tending campfire (ALL 14 outfits face LEFT!)
      if (char.pose === 'kneel') {
        var kKey;
        if (outfit === 'winter') kKey = 'core_kneel_left';
        else if (isHolidayOutfit(outfit)) kKey = 'hol_' + outfit + '_kneel';
        else kKey = 'season_' + outfit + '_kneel';
        var kImg = bank.get(kKey);
        if (kImg) {
          oval(ctx, char.x, footY - 1, 12, 2, 'rgba(0,0,0,0.16)');
          drawImg(ctx, kImg, Math.floor(char.x - kImg.naturalWidth / 2), footY - kImg.naturalHeight + 2, char.dir > 0);
          return;
        }
      }

      // 10) Idle using each outfit's own dedicated passing frame
      var idleKey;
      if (outfit === 'winter') idleKey = 'core_walk_2';
      else if (outfit === 'rain') idleKey = 'season_rain_watch';
      else if (outfit === 'ai') idleKey = 'season_ai_walk_1';
      else if (isHolidayOutfit(outfit)) idleKey = 'hol_' + outfit + '_walk_1';
      else idleKey = 'season_' + outfit + '_walk_2';
      var iImg = bank.get(idleKey);
      if (iImg) {
        oval(ctx, char.x, footY - 1, 10, 2, 'rgba(0,0,0,0.16)');
        drawImg(ctx, iImg, Math.floor(char.x - iImg.naturalWidth / 2), footY - iImg.naturalHeight + 2, char.dir < 0);
      }
    }

    function drawLocalParticles(ctx) {
      for (var i = 0; i < localParticles.length; i++) {
        var p = localParticles[i];
        var maxA = p.maxAlpha !== undefined ? p.maxAlpha : 1;
        ctx.globalAlpha = Math.max(0, (1 - p.life / p.maxLife) * maxA);
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.floor(p.x), Math.floor(p.y), p.size, p.size);
      }
      ctx.globalAlpha = 1;
    }

    function drawLocalPopups(ctx, st) {
      if (!localPopups.length) return;
      ctx.font = 'bold 9px "Silkscreen", monospace';
      ctx.textAlign = 'center';
      for (var i = 0; i < localPopups.length; i++) {
        var po = localPopups[i];
        ctx.globalAlpha = Math.max(0, 1 - po.life / po.maxLife);
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.fillText(po.text, Math.floor(po.x) + 1, Math.floor(po.y) + 1);
        ctx.fillStyle = st.isAI ? '#38f2c8' : (isDark(st) ? '#fff8e7' : '#142338');
        ctx.fillText(po.text, Math.floor(po.x), Math.floor(po.y));
      }
      ctx.globalAlpha = 1;
    }

    function drawGroundLayer(ctx) {
      var st = getState();
      drawTentBack(ctx, st);
      drawHammock(ctx, st);
      drawCampfireAndLog(ctx, st);
      drawCharacter(ctx, st);
      drawTentFront(ctx, st);
      drawLocalParticles(ctx);
      drawLocalPopups(ctx, st);
    }

    /* ------------------------------------------------------------------
     * Choreographed Multi-Step Routines
     * ------------------------------------------------------------------ */

    function enqueueWalk(targetX) { stepQueue.push({ type: 'walk', targetX: targetX }); }
    function enqueueWait(dur, pose, dir) { stepQueue.push({ type: 'wait', dur: dur, pose: pose || 'idle', dir: dir }); }
    function enqueueEnterTent() { stepQueue.push({ type: 'enter_tent', dur: 1.4 }); }
    function enqueueExitTent() { stepQueue.push({ type: 'exit_tent', dur: 1.3 }); }
    function enqueueAction(fn) { stepQueue.push({ type: 'action', fn: fn }); }

    function buildPackupSteps(targetRoutine) {
      var keepTent = (targetRoutine === 'campfire' || targetRoutine === 'fire_coffee' || targetRoutine === 'sleep' || targetRoutine === 'coffee' || targetRoutine === 'rain_shelter' || targetRoutine === 'coding' || targetRoutine === 'rain_stroll');

      if (char.inHammock) {
        enqueueAction(function () { char.inHammock = false; char.x = anchors.hammockX + 44; char.hopVy = -36; char.holdingProp = null; });
        enqueueWait(0.35, 'idle');
      }
      if (hammock.visible && targetRoutine !== 'hammock') {
        enqueueAction(function () { hammock.visible = false; });
      }
      if (fishing.active && targetRoutine !== 'fishing') {
        enqueueAction(function () { fishing.active = false; fishing.biteActive = false; char.holdingProp = null; });
      }
      if (char.inChair && targetRoutine !== 'fireworks' && targetRoutine !== 'stargazing') {
        enqueueAction(function () { char.inChair = false; char.holdingProp = null; });
      }
      if (chairVisible && targetRoutine !== 'fireworks' && targetRoutine !== 'stargazing') {
        enqueueAction(function () { chairVisible = false; });
      }
      if (deskVisible && targetRoutine !== 'coding') {
        enqueueAction(function () { deskVisible = false; });
      }
      if (char.hidden) enqueueExitTent();
      if (fire.state === 'lit' && targetRoutine !== 'campfire' && targetRoutine !== 'fire_coffee' && targetRoutine !== 'coffee') {
        if (targetRoutine === 'sleep' || targetRoutine === 'rain_shelter' || targetRoutine === 'rain_stroll') {
          enqueueAction(function () { fire.state = 'embers'; spawnSteamPuff(anchors.fireX + 18, anchors.groundY - 16, 8); });
        } else {
          enqueueAction(function () { fire.state = 'none'; logVisible = false; });
        }
      } else if (fire.state !== 'none' && !keepTent && targetRoutine !== 'fireworks' && targetRoutine !== 'stargazing') {
        enqueueAction(function () { fire.state = 'none'; logVisible = false; });
      }
      if (!keepTent && tent.stage > 0) {
        enqueueAction(function () { tent.stage = 0; tent.doorOpen = true; tent.lit = false; tent.glow = 0; });
      }
    }

    function applyImmediateState(routine, st) {
      stepQueue = [];
      activeStep = null;
      currentRoutine = routine;
      layout(st);

      char.hidden = false; char.inHammock = false; char.inChair = false;
      char.hopY = 0; char.hopVy = 0; char.stepUpY = 0; char.holdingProp = null;
      fishing.active = false; fishing.biteActive = false; fishing.castAnim = 0;
      hammock.visible = false; chairVisible = false; deskVisible = false;
      tent.stage = 0; tent.doorOpen = true; tent.lit = false; tent.glow = 0;
      fire.state = 'none'; logVisible = false;

      if (routine === 'campfire') {
        tent.stage = 3; tent.doorOpen = true; tent.lit = isDark(st); tent.glow = isDark(st) ? 0.55 : 0.1;
        fire.state = 'lit';
        logVisible = true;
        char.x = anchors.logX + 36; char.dir = -1; char.pose = 'sit_camp'; char.holdingProp = 'marshmallow';
      } else if (routine === 'fire_coffee') {
        tent.stage = 3; tent.doorOpen = true; tent.lit = true; tent.glow = 0.55;
        fire.state = 'lit';
        logVisible = true;
        char.x = anchors.logX + 36; char.dir = -1; char.pose = 'sit_coffee'; char.holdingProp = 'mug';
      } else if (routine === 'coffee') {
        tent.stage = 3; tent.doorOpen = true; tent.lit = false;
        fire.state = 'embers';
        logVisible = true;
        char.x = anchors.logX + 36; char.dir = -1; char.pose = 'sit_coffee'; char.holdingProp = 'mug';
      } else if (routine === 'fishing') {
        char.x = anchors.fishX; char.dir = 1; char.pose = 'fish_back';
        fishing.castAnim = 1; startFishingCast(); fishing.castProgress = 1;
      } else if (routine === 'hammock') {
        hammock.visible = true; char.inHammock = true;
        char.x = anchors.hammockX + 42; char.dir = 1; char.pose = 'hammock';
      } else if (routine === 'sleep') {
        tent.stage = 3; tent.doorOpen = false; tent.lit = true; tent.glow = 0.68;
        fire.state = 'embers';
        logVisible = true; char.hidden = true; char.x = anchors.tentInsideX;
      } else if (routine === 'rain_shelter') {
        tent.stage = 3; tent.doorOpen = false; tent.lit = true; tent.glow = 0.8;
        logVisible = true; char.hidden = true; char.x = anchors.tentInsideX;
      } else if (routine === 'rain_stroll') {
        tent.stage = 3; tent.doorOpen = true; tent.lit = true; tent.glow = 0.3;
        char.x = anchors.fishX + 10; char.dir = 1; char.pose = 'rain_watch';
      } else if (routine === 'stargazing') {
        chairVisible = true; char.inChair = true;
        char.x = anchors.chairX + 16; char.dir = 1; char.pose = 'chair_back';
        char.holdingProp = null;
      } else if (routine === 'fireworks') {
        chairVisible = true; char.inChair = true;
        char.x = anchors.chairX + 16; char.dir = 1; char.pose = 'chair_back';
        char.holdingProp = 'sparkler';
      } else if (routine === 'coding') {
        tent.stage = 3; tent.doorOpen = true; tent.lit = true; tent.glow = 0.45;
        deskVisible = true;
        char.x = anchors.deskX + 24; char.dir = 1; char.pose = 'code_work';
      }

      microTimer = rand(3.5, 5.5);
    }

    function scheduleRoutine(targetRoutine, st, fromOffscreen) {
      stepQueue = [];
      activeStep = null;
      layout(st);

      if (!fromOffscreen) {
        buildPackupSteps(targetRoutine);
      } else {
        tent.stage = 0; tent.doorOpen = true; tent.lit = false; tent.glow = 0;
        fire.state = 'none'; logVisible = false;
        hammock.visible = false; chairVisible = false; deskVisible = false;
        fishing.active = false; char.hidden = false; char.inHammock = false; char.inChair = false;
        char.stepUpY = 0; char.holdingProp = null;
        char.x = -46; char.dir = 1; char.pose = 'walk';
      }

      currentRoutine = targetRoutine;

      if (targetRoutine === 'campfire') {
        if (tent.stage < 3) {
          enqueueWalk(anchors.tentDoorX + 14);
          enqueueAction(function () { tent.stage = 1; });
          enqueueWait(0.45, 'kneel', -1);
          enqueueAction(function () { tent.stage = 2; playSound('pop'); });
          enqueueWait(0.45, 'idle', -1);
          enqueueAction(function () { tent.stage = 3; tent.doorOpen = true; tent.lit = isDark(st); tent.glow = isDark(st) ? 0.55 : 0.1; playSound('pop'); });
        }
        enqueueWalk(anchors.fireX + 18);
        enqueueAction(function () { logVisible = true; fire.state = 'unlit'; char.dir = -1; });
        enqueueWait(0.6, 'kneel', -1);
        enqueueAction(function () { fire.state = 'lit'; fire.stokeTimer = 1.6; spawnFlintSpark(anchors.fireX + 18, anchors.groundY - 12, st.isAI); playSound('pop'); });
        enqueueWait(0.3, 'kneel', -1);
        enqueueWalk(anchors.logX + 36);
        enqueueAction(function () { char.dir = -1; char.pose = 'sit_camp'; char.holdingProp = 'marshmallow'; });
      } else if (targetRoutine === 'fire_coffee') {
        if (tent.stage < 3) {
          enqueueWalk(anchors.tentDoorX + 14);
          enqueueAction(function () { tent.stage = 1; });
          enqueueWait(0.45, 'kneel', -1);
          enqueueAction(function () { tent.stage = 2; playSound('pop'); });
          enqueueWait(0.45, 'idle', -1);
          enqueueAction(function () { tent.stage = 3; tent.doorOpen = true; tent.lit = true; tent.glow = 0.55; playSound('pop'); });
        }
        if (fire.state !== 'lit') {
          enqueueWalk(anchors.fireX + 18);
          enqueueAction(function () { logVisible = true; fire.state = 'unlit'; char.dir = -1; });
          enqueueWait(0.6, 'kneel', -1);
          enqueueAction(function () { fire.state = 'lit'; fire.stokeTimer = 1.6; spawnFlintSpark(anchors.fireX + 18, anchors.groundY - 12, st.isAI); playSound('pop'); });
          enqueueWait(0.3, 'kneel', -1);
        } else {
          enqueueAction(function () { logVisible = true; });
        }
        enqueueWalk(anchors.logX + 36);
        enqueueAction(function () {
          char.dir = -1; char.pose = 'sit_coffee'; char.holdingProp = 'mug';
          addLocalPopup(char.x, anchors.groundY - 62, 'cozy...', 1.3);
        });
      } else if (targetRoutine === 'coffee') {
        if (tent.stage < 3) {
          enqueueWalk(anchors.tentDoorX + 14);
          enqueueAction(function () { tent.stage = 3; tent.doorOpen = true; logVisible = true; if (fire.state === 'none') fire.state = 'embers'; });
        }
        enqueueWalk(anchors.logX + 36);
        enqueueAction(function () {
          char.dir = -1; char.pose = 'sit_coffee'; char.holdingProp = 'mug';
          addLocalPopup(char.x, anchors.groundY - 62, st.time === 'early-morning' ? 'yawn...' : 'sip', 1.3);
        });
      } else if (targetRoutine === 'fishing') {
        enqueueWalk(anchors.fishX);
        enqueueAction(function () { char.dir = 1; char.pose = 'fish_back'; startFishingCast(); playSound('splash'); });
      } else if (targetRoutine === 'hammock') {
        enqueueWalk(anchors.hammockX + 42);
        enqueueAction(function () { hammock.visible = true; char.inHammock = true; hammock.swayBoost = 1.2; char.pose = 'hammock'; playSound('pop'); });
      } else if (targetRoutine === 'sleep') {
        if (tent.stage < 3) {
          enqueueWalk(anchors.tentDoorX + 22);
          enqueueAction(function () { tent.stage = 3; tent.doorOpen = true; logVisible = true; });
        }
        if (fire.state === 'lit') {
          enqueueWalk(anchors.fireX + 16);
          enqueueWait(0.45, 'kneel', -1);
          enqueueAction(function () { fire.state = 'embers'; spawnSteamPuff(anchors.fireX + 18, anchors.groundY - 14, 8); });
        }
        enqueueWalk(anchors.tentDoorX + 22);
        enqueueAction(function () { addLocalPopup(char.x, anchors.groundY - 62, 'yawn...', 1.1); tent.doorOpen = true; tent.lit = true; tent.glow = 0.25; });
        enqueueEnterTent();
      } else if (targetRoutine === 'rain_shelter') {
        if (tent.stage < 3) {
          enqueueWalk(anchors.tentDoorX + 22);
          enqueueAction(function () { tent.stage = 3; tent.doorOpen = true; });
        } else {
          enqueueWalk(anchors.tentDoorX + 22);
        }
        enqueueEnterTent();
        enqueueAction(function () { addLocalPopup(anchors.tentDoorX, anchors.groundY - 72, 'cozy!', 1.3); });
      } else if (targetRoutine === 'rain_stroll') {
        if (tent.stage < 3) {
          enqueueAction(function () { tent.stage = 3; tent.doorOpen = true; tent.lit = true; tent.glow = 0.3; });
        }
        enqueueWalk(anchors.fishX + 10);
        enqueueWait(4.0, 'rain_watch', 1);
      } else if (targetRoutine === 'stargazing') {
        enqueueWalk(anchors.chairX + 16);
        enqueueAction(function () { chairVisible = true; char.inChair = true; char.dir = 1; char.pose = 'chair_back'; char.holdingProp = null; playSound('pop'); });
      } else if (targetRoutine === 'fireworks') {
        enqueueWalk(anchors.chairX + 16);
        enqueueAction(function () { chairVisible = true; char.inChair = true; char.dir = 1; char.pose = 'chair_back'; char.holdingProp = 'sparkler'; playSound('pop'); });
      } else if (targetRoutine === 'coding') {
        enqueueWalk(anchors.deskX + 24);
        enqueueAction(function () {
          tent.stage = 3; tent.doorOpen = true; tent.lit = true; tent.glow = 0.45;
          deskVisible = true; char.dir = 1; char.pose = 'code_work';
          addLocalPopup(anchors.deskX + 30, anchors.groundY - 72, st.isAI ? 'ssh prod' : 'coding...', 1.3);
        });
      }

      microTimer = rand(3.5, 5.5);
    }

    /* ------------------------------------------------------------------
     * Particles & Fishing
     * ------------------------------------------------------------------ */

    function spawnFlintSpark(x, y, isAI) {
      var cols = isAI ? ['#00f0ff', '#4ade80', '#ffffff'] : ['#fef08a', '#fb923c', '#ffffff'];
      for (var i = 0; i < 10; i++) {
        addLocalParticle({ x: x, y: y, vx: rand(-26, 26), vy: rand(-36, -10), gravity: 58, life: 0, maxLife: rand(0.28, 0.55), size: 2, color: pick(cols) });
      }
    }

    function spawnSteamPuff(x, y, count) {
      for (var i = 0; i < count; i++) {
        addLocalParticle({ x: x + rand(-6, 6), y: y, vx: rand(-5, 8), vy: rand(-20, -9), gravity: -3, life: 0, maxLife: rand(0.75, 1.3), maxAlpha: 0.5, size: 3, color: '#e2e8f0' });
      }
    }

    function spawnCampSmoke(x, y, isAI) {
      var col = isAI ? '#38f2c8' : pick(['#cbd5e1', '#e2e8f0', '#94a3b8']);
      addLocalParticle({ x: x + rand(-4, 4), y: y, vx: rand(4, 11), vy: rand(-20, -13), gravity: -3, life: 0, maxLife: rand(1.6, 2.6), maxAlpha: 0.42, size: Math.random() > 0.45 ? 4 : 3, color: col });
    }

    function spawnCampEmber(x, y, isAI, burst) {
      var cols = isAI ? ['#00f0ff', '#4ade80', '#ffffff'] : ['#fef08a', '#fb923c', '#ef4444'];
      addLocalParticle({ x: x + rand(-6, 6), y: y, vx: burst ? rand(-24, 24) : rand(-6, 8), vy: burst ? rand(-40, -14) : rand(-24, -10), gravity: burst ? 44 : -4, life: 0, maxLife: burst ? rand(0.4, 0.78) : rand(0.6, 1.15), size: 2, color: pick(cols) });
    }

    function startFishingCast() {
      fishing.active = true;
      fishing.castProgress = 0;
      fishing.castAnim = 0;
      fishing.bobberX = clamp(char.x + 76, 40, W - 26);
      fishing.bobberY = horizonY + Math.max(4, Math.floor(waterH * 0.52));
      fishing.biteTimer = rand(12, 22);
      fishing.biteActive = false;
      fishing.biteDip = 0;
      fishing.rippleTimer = 0.6;
    }

    function reelInCatch(st) {
      fishing.biteActive = false;
      fishing.biteTimer = rand(14, 24);
      playSound('pop');
      var type = 'fish';
      if (st.holiday === 'april-fools') type = 'duck';
      else if (st.isAI && Math.random() < 0.65) type = 'packet';
      else {
        var rr = Math.random();
        if (rr < 0.14) type = 'candy';
        else if (rr < 0.30) type = 'shiny';
        else if (rr < 0.45) type = 'boot';
      }
      var labels = { fish: 'Nice catch!', shiny: 'Shiny fish!', boot: 'An old boot...', candy: 'Rare Candy!', duck: 'quack?!', packet: '200 OK' };
      char.catchAnim = { type: type, timer: 0, maxTimer: 2.2 };
      addLocalPopup(char.x + 22, anchors.groundY - 68, labels[type] || 'Caught!', 1.6);
      for (var i = 0; i < 8; i++) {
        addLocalParticle({ x: fishing.bobberX + rand(-4, 4), y: fishing.bobberY, vx: rand(-20, 20), vy: rand(-28, -8), gravity: 60, life: 0, maxLife: 0.45, size: 2, color: '#e0f2fe' });
      }
      playSound(type === 'candy' || type === 'shiny' ? 'chime' : 'splash');
    }

    /* ------------------------------------------------------------------
     * Update Loop
     * ------------------------------------------------------------------ */

    function updateStep(dt) {
      if (!activeStep && stepQueue.length > 0) {
        activeStep = stepQueue.shift();
        activeStep.elapsed = 0;
        if (activeStep.type === 'enter_tent') {
          activeStep.startX = char.x; tent.doorOpen = true; tent.wiggle = 0.25;
        } else if (activeStep.type === 'exit_tent') {
          char.hidden = false; char.pose = 'duck'; char.dir = 1;
          char.x = anchors.tentInsideX; char.stepUpY = -5;
          tent.doorOpen = true; tent.wiggle = 0.25;
        }
      }
      if (!activeStep) return false;

      if (activeStep.type === 'action') {
        var fn = activeStep.fn;
        activeStep = null;
        if (typeof fn === 'function') fn();
        return true;
      }
      if (activeStep.type === 'walk') {
        var dx = activeStep.targetX - char.x;
        var spd = 46;
        if (Math.abs(dx) <= 2.2) {
          char.x = activeStep.targetX; char.pose = 'idle'; activeStep = null;
          return true;
        }
        char.dir = dx >= 0 ? 1 : -1;
        char.x += char.dir * spd * dt;
        char.walkPhase += dt * 6.0;
        char.pose = 'walk';
        return true;
      }
      if (activeStep.type === 'wait') {
        activeStep.elapsed += dt;
        if (activeStep.pose) char.pose = activeStep.pose;
        if (activeStep.dir !== undefined) char.dir = activeStep.dir;
        if (activeStep.elapsed >= activeStep.dur) activeStep = null;
        return true;
      }
      if (activeStep.type === 'enter_tent') {
        activeStep.elapsed += dt;
        var t = clamp(activeStep.elapsed / activeStep.dur, 0, 1);
        char.pose = 'duck'; char.dir = -1; char.duckPhase += dt * 3.4;
        char.x = activeStep.startX + (anchors.tentInsideX - activeStep.startX) * t;
        char.stepUpY = -5 * Math.min(1, t / 0.35);
        if (t >= 1) {
          char.hidden = true; char.stepUpY = 0;
          tent.doorOpen = false; tent.lit = true; tent.glow = 0.68; tent.wiggle = 0.25;
          activeStep = null;
        }
        return true;
      }
      if (activeStep.type === 'exit_tent') {
        activeStep.elapsed += dt;
        var e = clamp(activeStep.elapsed / activeStep.dur, 0, 1);
        char.pose = 'duck'; char.dir = 1; char.duckPhase += dt * 3.4;
        char.x = anchors.tentInsideX + (anchors.tentDoorX + 26 - anchors.tentInsideX) * e;
        char.stepUpY = -5 * (1 - Math.max(0, (e - 0.55) / 0.45));
        if (e >= 1) { char.stepUpY = 0; char.pose = 'idle'; activeStep = null; }
        return true;
      }
      activeStep = null;
      return false;
    }

    function updateMicroBehaviors(dt, st) {
      microTimer -= dt;
      if (microTimer > 0) return;

      // Active umbrella stroll during daytime rain!
      if (currentRoutine === 'rain_stroll') {
        rainStrollRight = !rainStrollRight;
        var targetX = rainStrollRight ? (anchors.fishX + 36) : (anchors.tentDoorX + 34);
        enqueueWalk(targetX);
        enqueueWait(rand(3.8, 5.8), 'rain_watch', 1);
        microTimer = rand(3.5, 5.5);
        return;
      }

      microTimer = rand(10, 17);
      if ((currentRoutine === 'campfire' || currentRoutine === 'fire_coffee') && fire.state === 'lit') {
        fire.stokeTimer = 1.4;
        for (var i = 0; i < 5; i++) spawnCampEmber(anchors.fireX + 18, anchors.groundY - 16, st.isAI, true);
      } else if (currentRoutine === 'coding') {
        addLocalPopup(anchors.deskX + 34, anchors.groundY - 72, st.isAI ? pick(['git push', 'LGTM', '0 errors']) : pick(['npm test', 'drafting', 'sip...']), 1.3);
      } else if (st.holiday === 'valentines') {
        addLocalPopup(char.x, anchors.groundY - 64, '\u2665', 1.3);
      }
    }

    function update(dt) {
      var st = getState();
      timeAcc += dt;
      if (st.reducedMotion) return;

      if (tent.wiggle > 0) tent.wiggle = Math.max(0, tent.wiggle - dt);
      if (fire.stokeTimer > 0) fire.stokeTimer = Math.max(0, fire.stokeTimer - dt);

      if (char.hopY < 0 || char.hopVy !== 0) {
        char.hopVy += 300 * dt;
        char.hopY += char.hopVy * dt;
        if (char.hopY < -18) { char.hopY = -18; if (char.hopVy < 0) char.hopVy = 0; }
        if (char.hopY >= 0) { char.hopY = 0; char.hopVy = 0; }
      }

      if (char.catchAnim) {
        char.catchAnim.timer += dt;
        if (char.catchAnim.timer >= char.catchAnim.maxTimer) char.catchAnim = null;
      }

      if (!updateStep(dt)) {
        updateMicroBehaviors(dt, st);
      }

      if (fire.state === 'lit') {
        smokeTimer -= dt;
        if (smokeTimer <= 0) { smokeTimer = fire.stokeTimer > 0 ? 0.16 : rand(0.32, 0.48); spawnCampSmoke(anchors.fireX + 18, anchors.groundY - 26, st.isAI); }
        emberTimer -= dt;
        if (emberTimer <= 0) { emberTimer = fire.stokeTimer > 0 ? 0.18 : rand(0.6, 1.1); spawnCampEmber(anchors.fireX + 18, anchors.groundY - 16, st.isAI, false); }
      } else if (fire.state === 'embers') {
        smokeTimer -= dt;
        if (smokeTimer <= 0) { smokeTimer = rand(1.2, 2.0); spawnCampSmoke(anchors.fireX + 18, anchors.groundY - 14, st.isAI); }
      }

      if ((char.holdingProp === 'mug' || char.pose === 'sit_coffee') && !char.hidden && !char.inHammock) {
        steamTimer -= dt;
        if (steamTimer <= 0) {
          steamTimer = rand(0.55, 0.95);
          addLocalParticle({ x: char.x - 14, y: anchors.groundY - 34, vx: rand(-2, 4), vy: rand(-12, -7), gravity: -2, life: 0, maxLife: rand(0.65, 1.05), maxAlpha: 0.5, size: 2, color: '#f8fafc' });
        }
      }

      if ((st.season === 'winter' || st.weather === 'snow') && !char.hidden && !char.inHammock) {
        breathTimer -= dt;
        if (breathTimer <= 0) {
          breathTimer = rand(3.2, 4.8);
          addLocalParticle({ x: char.x + (char.dir > 0 ? 8 : -8), y: anchors.groundY - 40, vx: char.dir * 5, vy: -5, gravity: -1, life: 0, maxLife: 0.65, maxAlpha: 0.48, size: 2, color: '#e2e8f0' });
        }
      }

      if (hammock.visible) {
        hammock.swayPhase += dt * (1.5 + hammock.swayBoost * 2.2);
        if (hammock.swayBoost > 0) hammock.swayBoost = Math.max(0, hammock.swayBoost - dt * 0.65);
      }

      if (char.hidden && currentRoutine === 'sleep') {
        zzzTimer -= dt;
        if (zzzTimer <= 0) { zzzTimer = rand(2.4, 3.6); addLocalPopup(anchors.tentDoorX - 8, anchors.groundY - 72, 'zZz', 1.6); }
      }

      if (fishing.active) {
        fishing.castAnim = Math.min(1, fishing.castAnim + dt * 1.1);
        fishing.castProgress = Math.min(1, fishing.castProgress + dt * 1.8);
        fishing.bobberPhase += dt * 3.2;
        if (!fishing.biteActive && !char.catchAnim) {
          fishing.biteTimer -= dt;
          if (fishing.biteTimer <= 0) {
            fishing.biteActive = true; fishing.biteDip = 1.6;
            addLocalPopup(char.x, anchors.groundY - 68, '!', 0.9);
            playSound('pop');
          }
        } else if (fishing.biteActive) {
          fishing.biteDip -= dt;
          if (fishing.biteDip <= 0) reelInCatch(st);
        }
        fishing.rippleTimer -= dt;
        if (fishing.rippleTimer <= 0) {
          fishing.rippleTimer = rand(0.9, 1.6);
          addLocalParticle({ x: fishing.bobberX + rand(-4, 4), y: fishing.bobberY + 2, vx: rand(-4, 4), vy: 0, gravity: 0, life: 0, maxLife: 0.5, size: 2, color: '#dbeafe' });
        }
      }

      if (char.holdingProp === 'sparkler' && !char.hidden && currentRoutine === 'fireworks') {
        sparklerTimer -= dt;
        if (sparklerTimer <= 0) {
          sparklerTimer = 0.08;
          addLocalParticle({ x: anchors.chairX + 38, y: anchors.groundY - 30, vx: rand(-18, 18), vy: rand(-24, -6), gravity: 48, life: 0, maxLife: rand(0.18, 0.34), size: 2, color: pick(['#ffffff', '#fef08a', '#fb7185']) });
        }
      }

      skyCheckTimer -= dt;
      if (skyCheckTimer <= 0) {
        skyCheckTimer = rand(1.8, 3.0);
        var ev = getSkyEvents();
        if (ev.shootingStars > 0 && !char.hidden && Math.random() < 0.35) {
          addLocalPopup(char.x, anchors.groundY - 64, 'ooh!', 1.2);
        }
        var dm = getDuckMetrics();
        if (dm && !char.hidden && !char.inHammock && Math.abs(dm.x - char.x) < 58 && Math.random() < 0.22) {
          addLocalPopup(char.x, anchors.groundY - 64, 'hey!', 1.0);
        }
      }

      for (var pi = localParticles.length - 1; pi >= 0; pi--) {
        var pt = localParticles[pi];
        pt.x += pt.vx * dt; pt.y += pt.vy * dt;
        if (pt.gravity) pt.vy += pt.gravity * dt;
        pt.life += dt;
        if (pt.life >= pt.maxLife) localParticles.splice(pi, 1);
      }
      for (var pp = localPopups.length - 1; pp >= 0; pp--) {
        var po = localPopups[pp];
        po.y -= 16 * dt; po.life += dt;
        if (po.life >= po.maxLife) localPopups.splice(pp, 1);
      }
    }

    /* ------------------------------------------------------------------
     * Event Hooks
     * ------------------------------------------------------------------ */

    function onEnvironmentChange(prev, next) {
      var isInit = !prev || prev.time === null;
      var prevHol = prev && prev.holiday;
      var nextHol = next && next.holiday;
      if (isInit || prevHol !== nextHol) layout(next);

      var target = chooseTargetRoutine(next);
      if (isInit) {
        if (next.reducedMotion || Math.random() < 0.7) {
          applyImmediateState(target, next);
        } else {
          scheduleRoutine(target, next, true);
        }
        return;
      }

      var rainJustHit = (next.weather === 'rain' || next.weather === 'storm') &&
                        prev && prev.weather !== next.weather &&
                        fire.state === 'lit';
      if (rainJustHit) {
        fire.state = 'embers';
        spawnSteamPuff(anchors.fireX + 18, anchors.groundY - 14, 9);
        addLocalPopup(anchors.fireX + 18, anchors.groundY - 36, 'uh oh', 1.2);
      }
      if (target !== currentRoutine) {
        scheduleRoutine(target, next, false);
      }
    }

    function setActivityOverride(next) {
      activityOverride = next || null;
      var st = getState();
      scheduleRoutine(chooseTargetRoutine(st), st, false);
    }

    function onPointerMove() {}

    function hitBox(lx, ly, x, y, w, h, pad) {
      var p = pad || 0;
      return lx >= x - p && lx <= x + w + p && ly >= y - p && ly <= y + h + p;
    }

    function triggerGroundedHop() {
      if (char.hopY === 0 && char.hopVy === 0 && !char.inChair && char.pose !== 'sit_coffee' && char.pose !== 'sit_camp' && char.pose !== 'code_work' && char.pose !== 'chair_back') {
        char.hopVy = -110;
      }
    }

    function onClick(lx, ly) {
      var st = getState();
      var footY = standFootY();

      if (char.pose === 'code_work' && hitBox(lx, ly, anchors.deskX, anchors.groundY - 66, 62, 66, 6)) {
        addLocalPopup(anchors.deskX + 32, anchors.groundY - 72, st.isAI ? pick(['200 OK', 'compiled!', 'git push', 'LGTM']) : pick(['coffee break', 'shipping!', 'tests green']), 1.3);
        playSound('pop');
        return true;
      }

      if (char.pose === 'chair_back' && hitBox(lx, ly, anchors.chairX, anchors.groundY - 56, 46, 56, 8)) {
        addLocalPopup(anchors.chairX + 24, anchors.groundY - 62, currentRoutine === 'fireworks' ? (st.holiday === 'new-years' ? 'cheers!' : 'woo!') : 'peaceful...', 1.3);
        playSound(currentRoutine === 'fireworks' ? 'partyHorn' : 'chime');
        return true;
      }

      if (!char.hidden && !char.inHammock && hitBox(lx, ly, char.x - 24, footY - 60, 48, 62, 8)) {
        if (fishing.active && !char.catchAnim) { reelInCatch(st); return true; }
        if (currentRoutine === 'campfire') {
          fire.stokeTimer = 2.6;
          for (var i = 0; i < 9; i++) spawnCampEmber(anchors.fireX + 18, anchors.groundY - 14, st.isAI, true);
          addLocalPopup(char.x, footY - 62, st.isAI ? '01101000' : "s'more?", 1.3);
          playSound('pop');
          return true;
        }
        if (currentRoutine === 'coffee' || currentRoutine === 'fire_coffee') {
          if (currentRoutine === 'fire_coffee' && fire.state === 'lit') {
            fire.stokeTimer = 2.6;
            for (var fe = 0; fe < 9; fe++) spawnCampEmber(anchors.fireX + 18, anchors.groundY - 14, st.isAI, true);
            addLocalPopup(char.x, footY - 62, st.isAI ? '01101000' : 'cozy!', 1.3);
          } else {
            addLocalPopup(char.x, footY - 62, 'warm!', 1.2);
          }
          playSound('pop');
          return true;
        }
        triggerGroundedHop();
        addLocalPopup(char.x, footY - 62, pick(['hey!', 'hi!', '\u266a']), 1.2);
        playSound('pop');
        return true;
      }

      if (hammock.visible && hitBox(lx, ly, anchors.hammockX, anchors.groundY - 60, 88, 60, 6)) {
        hammock.swayBoost = 2.0;
        addLocalPopup(anchors.hammockX + 44, anchors.groundY - 62, char.inHammock ? '?!' : 'sway~', 1.1);
        playSound('pop');
        return true;
      }

      if (fire.state === 'lit' && hitBox(lx, ly, anchors.fireX, anchors.groundY - 34, 35, 34, 6)) {
        fire.stokeTimer = 3.0;
        for (var e = 0; e < 10; e++) spawnCampEmber(anchors.fireX + 18, anchors.groundY - 14, st.isAI, true);
        playSound('pop');
        return true;
      }

      if (tent.stage === 3 && hitBox(lx, ly, anchors.tentX, anchors.groundY - TENT_H, TENT_W, TENT_H, 4)) {
        tent.wiggle = 0.4;
        if (char.hidden) {
          tent.lit = true;
          addLocalPopup(anchors.tentDoorX - 8, anchors.groundY - 78, currentRoutine === 'sleep' ? 'shh...' : 'cozy!', 1.3);
        }
        playSound('pop');
        return true;
      }

      return false;
    }

    var st0 = getState();
    layout(st0);
    var initRoutine = chooseTargetRoutine(st0);
    if (st0.reducedMotion || Math.random() < 0.7) {
      applyImmediateState(initRoutine, st0);
    } else {
      scheduleRoutine(initRoutine, st0, true);
    }

    return {
      resize: resize,
      onEnvironmentChange: onEnvironmentChange,
      setActivityOverride: setActivityOverride,
      update: update,
      drawGroundLayer: drawGroundLayer,
      onPointerMove: onPointerMove,
      onClick: onClick
    };
  }

  window.WorldCharacter = { create: create };
})();
