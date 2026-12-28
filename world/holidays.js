(function () {
  'use strict';

  // ---- Fallback pixel-art sprites (used only if WorldSprites lacks a sprite) ----

  var FB_CHRISTMAS_TREE = [
    '      S      ',
    '     SSS     ',
    '      G      ',
    '     GgG     ',
    '    GgLgG    ',
    '   GGgGGgG   ',
    '    GgGGg    ',
    '   GgGOGgG   ',
    '  GGGGgGGGG  ',
    ' GgGgGGBgGgG ',
    '   GGgGGgG   ',
    '  GgGRGgGgG  ',
    ' GgGGGGGGgGG ',
    'GGgGBGgGOGgGG',
    'GggggGRgggggG',
    '     TTT     ',
    '     TtT     '
  ];

  var FB_TREE_COLORS = {
    S: '#fde047',
    G: '#1f7a3e',
    g: '#165b2e',
    T: '#6b3e26',
    t: '#4a2918',
    L: '#fde68a',
    O: '#f97316',
    B: '#60a5fa',
    R: '#ef4444'
  };

  var FB_PRESENT = [
    ' RRR ',
    'MBBBM',
    'MRBRM',
    'MBBBM',
    'MMMMM'
  ];

  var FB_PRESENT_PALETTES = [
    { M: '#dc2626', B: '#b91c1c', R: '#fde047' },
    { M: '#16a34a', B: '#15803d', R: '#fef3c7' },
    { M: '#2563eb', B: '#1d4ed8', R: '#f8fafc' }
  ];

  var FB_SANTA_SLEIGH = [
    '            R  R   ',
    ' W  S     BBBB BB  ',
    'WW SSS   BBBBB BBE ',
    'RRRRRR  BBBBBBBBBN ',
    'RRRRRR--B B  B B   ',
    ' GGGGGGGGG         '
  ];

  var FB_SLEIGH_COLORS = {
    R: '#dc2626',
    W: '#ffffff',
    S: '#fde68a',
    G: '#fbbf24',
    B: '#854d0e',
    E: '#1f2937',
    N: '#ef4444',
    '-': '#fde047'
  };

  var FB_NYE_BALL = [
    '   WWW   ',
    ' WGGYGGW ',
    'WGYWYGYGW',
    'GGYGGGYGG',
    'WYGWYWGYW',
    'GGYGGGYGG',
    'WGYWYGYGW',
    ' WGGYGGW ',
    '   WWW   '
  ];

  var FB_NYE_BALL_COLORS = {
    W: '#ffffff',
    Y: '#fde047',
    G: '#eab308'
  };

  var FB_PUMPKIN_FACES = [
    [
      '    G    ',
      '  OOOOO  ',
      ' OoOoOoO ',
      'OOBOoOBOO',
      'OoOoOoOoO',
      'OBOBOBOBO',
      ' OoOOOoO ',
      '  ooOoo  '
    ],
    [
      '    G    ',
      '  OOOOO  ',
      ' OoOoOoO ',
      'OOBOoOBOO',
      'OoOOBOoOO',
      'OoBBBBBoO',
      ' OoOOOoO ',
      '  ooOoo  '
    ],
    [
      '    G    ',
      '  OOOOO  ',
      ' OOBOBOO ',
      'OBOBOBOBO',
      'OoOoOoOoO',
      'OoBBBBBoO',
      ' OOBBBOO ',
      '  ooOoo  '
    ],
    [
      '    G    ',
      '  OOOOO  ',
      ' OoOoOoO ',
      'OOCCoCCOO',
      'OoOoCoOoO',
      'OCCOCOCCO',
      ' OoCCCoO ',
      '  ooOoo  '
    ]
  ];

  var FB_GHOST_FRAMES = [
    [
      '  WWWW  ',
      ' WwwWWW ',
      'WWKWWKWW',
      'WWWWWWWW',
      'WWWRRWWW',
      'WWWWWWWW',
      'W W  W W'
    ],
    [
      '  WWWW  ',
      ' WwwWWW ',
      'WWKWWKWW',
      'WWWWWWWW',
      'WWWRRWWW',
      'WWWWWWWW',
      ' WW  WW '
    ]
  ];

  var FB_BAT_FRAMES = [
    [
      'B   B   B',
      'BB BKB BB',
      ' BBBBBBB ',
      '   B B   '
    ],
    [
      '   B B   ',
      ' BBBKBBB ',
      'BB BBB BB',
      'B       B'
    ]
  ];

  var FB_WITCH_BROOM = [
    '     K      ',
    '    KKK     ',
    '   KKKKK    ',
    '    PGG     ',
    '   PPPP     ',
    'BBBBBBBBSSYY',
    '  PP    SSYY'
  ];

  var FB_TURKEY_FRAMES = [
    [
      ' ORY      ',
      'ORYOR  RR ',
      'ORYOR RKK ',
      ' BRB  BBBO',
      '  BBBBBB  ',
      '  BBBBBB  ',
      '   O  O   '
    ],
    [
      ' ORY      ',
      'ORYOR  RR ',
      'ORYOR RKK ',
      ' BRB  BBBO',
      '  BBBBBB  ',
      '  BBBBBB  ',
      '  O    O  '
    ],
    [
      ' OYROR    ',
      'ORYORYRRR ',
      'ORYORBRKK ',
      'ORBYBBBBBO',
      ' ORBBBBBB ',
      '  BBBBBB  ',
      '  O    O  '
    ]
  ];

  var FB_CAMPFIRE_FRAMES = [
    [
      '   Y   ',
      '  OYO  ',
      ' ROROR ',
      '  RRR  ',
      'WW   WW',
      ' WWwWW '
    ],
    [
      '  Y    ',
      ' OYO R ',
      ' ROROR ',
      '  OYO  ',
      'WW   WW',
      ' WWwWW '
    ]
  ];

  var FB_HAY_BALE = [
    'YYYYYYYY',
    'yYYRRYYy',
    'YYYYYYYY',
    'yYyyYYyy',
    'yYYRRYYy',
    'yyyyyyyy'
  ];

  var FB_MINI_PUMPKIN = [
    '  G  ',
    ' OOO ',
    'OoOoO',
    ' oo  '
  ];

  var FB_POT_OF_GOLD = [
    '  YGYGY  ',
    ' YGYGYGY ',
    'KKKKKKKKK',
    ' KkKKKkK ',
    ' KKKKKKK ',
    '  KKKKK  '
  ];

  var FB_HEART = [
    ' RR RR ',
    'RPPRRRR',
    'RRRRRRR',
    ' RRRRR ',
    '  RRR  ',
    '   R   '
  ];

  // Crisp 3x5 pixel bitmap font for NYE countdown & banner
  var PIXEL_FONT = {
    '0': ['111', '101', '101', '101', '111'],
    '1': ['010', '110', '010', '010', '111'],
    '2': ['111', '001', '111', '100', '111'],
    '3': ['111', '001', '111', '001', '111'],
    '4': ['101', '101', '111', '001', '001'],
    '5': ['111', '100', '111', '001', '111'],
    '6': ['111', '100', '111', '101', '111'],
    '7': ['111', '001', '001', '010', '010'],
    '8': ['111', '101', '111', '101', '111'],
    '9': ['111', '101', '111', '001', '111'],
    ':': ['000', '010', '000', '010', '000'],
    'N': ['101', '111', '111', '101', '101'],
    'Y': ['101', '101', '010', '010', '010'],
    'E': ['111', '100', '110', '100', '111'],
    '!': ['010', '010', '010', '000', '010'],
    ' ': ['000', '000', '000', '000', '000']
  };

  var TREE_LIGHT_MODES = ['twinkle', 'chase', 'warm-gold', 'rainbow'];
  var TREE_LIGHT_LABELS = {
    'twinkle': 'Twinkle',
    'chase': 'Chase',
    'warm-gold': 'Warm Gold',
    'rainbow': 'Rainbow'
  };
  var TREE_BULB_OFFSETS = [
    { x: 5, y: 4 }, { x: 7, y: 5 },
    { x: 4, y: 7 }, { x: 6, y: 7 }, { x: 8, y: 8 },
    { x: 3, y: 9 }, { x: 5, y: 10 }, { x: 7, y: 9 }, { x: 9, y: 10 },
    { x: 2, y: 12 }, { x: 4, y: 12 }, { x: 6, y: 13 }, { x: 8, y: 12 }, { x: 10, y: 13 },
    { x: 1, y: 14 }, { x: 5, y: 14 }, { x: 9, y: 14 }, { x: 11, y: 14 }
  ];

  var PRESENT_TOASTS = [
    'Unwrapped a mechanical keyboard!',
    'Unwrapped an O(1) cache!',
    'Unwrapped cozy socks!',
    'Unwrapped zero merge conflicts!',
    'Unwrapped a rubber duck!'
  ];

  var RAINBOW_COLORS = ['#ef4444', '#f97316', '#fde047', '#4ade80', '#60a5fa', '#c084fc'];
  var NYE_COLORS = ['#fde047', '#fbbf24', '#f8fafc', '#e2e8f0', '#fef08a', '#f5d0fe'];
  var JULY4_COLORS = ['#ef4444', '#fb7185', '#ffffff', '#e2e8f0', '#3b82f6', '#60a5fa', '#fde047'];
  var HEART_COLORS = ['#fb7185', '#f43f5e', '#fda4af', '#f472b6', '#fecdd3'];
  var FEATHER_COLORS = ['#92400e', '#b45309', '#dc2626', '#f97316', '#fbbf24'];

  var MAX_ROCKETS = 10;
  var MAX_FW_SPARKS = 260;
  var MAX_CONFETTI = 100;
  var MAX_BUBBLES = 28;
  var MAX_CHUTES = 8;
  var MAX_GHOSTS = 5;
  var MAX_BATS = 14;
  var MAX_HEARTS = 28;
  var MAX_EMBERS = 24;

  // ---- Helpers ----

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function randInt(min, max) {
    return Math.floor(rand(min, max + 1));
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function distSqToSegment(px, py, x1, y1, x2, y2) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    var lenSq = dx * dx + dy * dy;
    if (lenSq < 0.0001) {
      var sx = px - x1;
      var sy = py - y1;
      return sx * sx + sy * sy;
    }
    var t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
    var cx = x1 + t * dx;
    var cy = y1 + t * dy;
    var ex = px - cx;
    var ey = py - cy;
    return ex * ex + ey * ey;
  }

  function drawGrid(ctx, grid, colorMap, x, y, flipX) {
    if (!grid || !grid.length) return;
    var ix = Math.round(x);
    var iy = Math.round(y);
    var h = grid.length;
    var w = grid[0].length;
    for (var r = 0; r < h; r++) {
      var row = grid[r];
      for (var c = 0; c < row.length; c++) {
        var ch = row.charAt(c);
        if (ch === ' ' || ch === '.') continue;
        var col = colorMap && colorMap[ch];
        if (!col) continue;
        ctx.fillStyle = col;
        var dx = flipX ? ix + (w - 1 - c) : ix + c;
        ctx.fillRect(dx, iy + r, 1, 1);
      }
    }
  }

  function drawSpriteSafe(ctx, externalSprite, fallbackSprite, x, y, colorMap, opts) {
    var S = window.WorldSprites;
    var o = opts || {};
    var flipX = !!o.flipX;
    var alpha = o.alpha !== undefined ? o.alpha : 1;
    var prevAlpha = ctx.globalAlpha;

    if (S && externalSprite && typeof S.drawSprite === 'function' && Array.isArray(externalSprite)) {
      S.drawSprite(ctx, externalSprite, colorMap, Math.round(x), Math.round(y), o);
      return;
    }

    if (alpha !== 1) ctx.globalAlpha = prevAlpha * alpha;
    if (externalSprite && Array.isArray(externalSprite) && externalSprite.length > 0 && colorMap) {
      drawGrid(ctx, externalSprite, colorMap, x, y, flipX);
    } else if (fallbackSprite) {
      drawGrid(ctx, fallbackSprite, colorMap, x, y, flipX);
    }
    if (alpha !== 1) ctx.globalAlpha = prevAlpha;
  }

  function getSpriteSize(externalSprite, fallbackSprite) {
    var sp = (externalSprite && Array.isArray(externalSprite) && externalSprite.length > 0)
      ? externalSprite
      : fallbackSprite;
    if (!sp || !sp.length) return { w: 8, h: 8 };
    return { w: sp[0].length, h: sp.length };
  }

  function drawPixelText(ctx, text, x, y, color, alignCenter) {
    var str = String(text || '').toUpperCase();
    var totalW = str.length * 4 - 1;
    var startX = Math.round(alignCenter ? x - totalW / 2 : x);
    var startY = Math.round(y);
    ctx.fillStyle = color;
    for (var i = 0; i < str.length; i++) {
      var glyph = PIXEL_FONT[str.charAt(i)];
      if (!glyph) continue;
      for (var r = 0; r < glyph.length; r++) {
        var row = glyph[r];
        for (var c = 0; c < row.length; c++) {
          if (row.charAt(c) === '1') {
            ctx.fillRect(startX + i * 4 + c, startY + r, 1, 1);
          }
        }
      }
    }
  }

  function isDarkTime(st) {
    if (!st) return false;
    return st.time === 'sunset' || st.time === 'night' || st.time === 'midnight' || !!st.isAI;
  }

  function isNightTime(st) {
    if (!st) return false;
    return st.time === 'night' || st.time === 'midnight' || !!st.isAI;
  }

  function normHoliday(h) {
    if (!h) return null;
    if (h === 'new-year' || h === 'nye') return 'new-years';
    if (h === 'fourth-of-july' || h === '4th-of-july' || h === 'july4') return 'july-4th';
    if (h === 'valentine') return 'valentines';
    if (h === 'st-patrick' || h === 'st-patricks-day') return 'st-patricks';
    if (h === 'april-fool') return 'april-fools';
    return h;
  }

  // ---- Factory ----

  function create(host) {
    var logicalW = 320;
    var logicalH = 200;
    var horizonY = 172;
    var waterH = 12;
    var grassY = 184;

    var activeHoliday = null;
    var timeAcc = 0;

    // Shared transient FX
    var rockets = [];
    var fwSparks = [];
    var confetti = [];
    var bubbles = [];

    // Christmas state
    var treePos = { x: 24, y: 168, w: 13, h: 17 };
    var treeLightIdx = 0;
    var presents = [];
    var presentToastIdx = 0;
    var santa = null;
    var santaTimer = 14;
    var chutes = [];

    // New Year's state
    var nyeTower = { x: 286, topY: 134, bottomY: 185, ballY: 134 };
    var ballState = 'idle'; // 'idle' | 'dropping' | 'dropped'
    var ballDropProgress = 0;
    var ballDropYear = new Date().getFullYear();
    var lastMidnightYear = -1;
    var nyeRocketTimer = 1.6;
    var nyeBubbleTimer = 0.25;
    var nyeBannerTimer = 0;

    // 4th of July state
    var julyRocketTimer = 1.4;
    var julyDayPopTimer = 3.5;

    // Halloween state
    var pumpkins = [];
    var ghosts = [];
    var bats = [];
    var witch = null;
    var witchTimer = 12;
    var ghostRespawnTimer = 4;

    // Thanksgiving state
    var turkey = {
      x: 56, y: 178, w: 10, h: 7,
      dir: 1, speed: 12,
      puffTimer: 0, hopY: 0, hopVy: 0,
      stepPhase: 0,
      chatCooldown: 0,
      pauseTimer: 0
    };
    var hayPos = { x: 274, y: 179 };
    var miniPumpkinPos = [
      { x: 286, y: 181 },
      { x: 266, y: 182 }
    ];
    var campfire = { x: 28, y: 180, w: 7, h: 6, stokeTimer: 0 };
    var embers = [];
    var emberTimer = 0.15;

    // Valentine's state
    var hearts = [];
    var heartTimer = 0.6;

    // St. Patrick's state
    var potPos = { x: 284, y: 179, w: 9, h: 6 };
    var potGleamTimer = 0.5;

    // Pointer tracking
    var pointerX = -999;
    var pointerY = -999;

    function getState() {
      if (host && typeof host.getState === 'function') {
        return host.getState() || {};
      }
      return {
        logicalW: logicalW, logicalH: logicalH,
        horizonY: horizonY, waterH: waterH, grassY: grassY,
        time: 'day', season: 'spring', weather: 'clear',
        holiday: activeHoliday, isAI: false, elapsed: timeAcc,
        reducedMotion: false
      };
    }

    function addParticle(p) {
      if (host && typeof host.addParticle === 'function') {
        host.addParticle(p);
      }
    }

    function addPopup(x, y, text, maxLife) {
      if (host && typeof host.addPopup === 'function') {
        host.addPopup(Math.round(x), Math.round(y), text, maxLife || 1.1);
      }
    }

    function showToast(msg, ms) {
      if (host && typeof host.showToast === 'function') {
        host.showToast(msg, ms || 2400);
      }
    }

    function playSound(name) {
      if (host && typeof host.playSound === 'function') {
        host.playSound(name);
      }
    }

    function getDuckMetrics() {
      if (host && typeof host.getDuckMetrics === 'function') {
        return host.getDuckMetrics();
      }
      return null;
    }

    function getExternalSprites() {
      return window.WorldSprites || null;
    }

    function computeTargetYear() {
      var now = new Date();
      var m = now.getMonth();
      var d = now.getDate();
      var y = now.getFullYear();
      if (m === 11 && d >= 15) return y + 1;
      return y;
    }

    function layoutProps() {
      var S = getExternalSprites();

      // Christmas tree + presents on safe RIGHT background margin (never hidden behind David's tent!)
      var treeSz = getSpriteSize(S && S.CHRISTMAS_TREE, FB_CHRISTMAS_TREE);
      treePos.w = treeSz.w;
      treePos.h = treeSz.h;
      treePos.x = Math.round(clamp(logicalW * 0.855, logicalW - 58, logicalW - 22));
      treePos.y = grassY + 2 - treeSz.h;

      var presSz = getSpriteSize(S && S.PRESENT, FB_PRESENT);
      var basePresentX = treePos.x - 4;
      var offsets = [
        { dx: -2, dy: 1 },
        { dx: 6, dy: 2 },
        { dx: 13, dy: 1 }
      ];
      if (presents.length !== 3) {
        presents = [
          { x: 0, y: 0, w: presSz.w, h: presSz.h, palIdx: 0, opened: false, openTimer: 0, bounce: 0 },
          { x: 0, y: 0, w: presSz.w, h: presSz.h, palIdx: 1, opened: false, openTimer: 0, bounce: 0 },
          { x: 0, y: 0, w: presSz.w, h: presSz.h, palIdx: 2, opened: false, openTimer: 0, bounce: 0 }
        ];
      }
      for (var i = 0; i < presents.length; i++) {
        presents[i].w = presSz.w;
        presents[i].h = presSz.h;
        presents[i].x = Math.round(clamp(basePresentX + offsets[i].dx, 2, logicalW - presSz.w - 2));
        presents[i].y = Math.round(grassY + offsets[i].dy - presSz.h + 1);
      }

      // New Year's tower on safe right margin (84%-93%)
      var mastH = Math.round(clamp(logicalH * 0.24, 34, 52));
      nyeTower.x = Math.round(clamp(logicalW * 0.89, logicalW - 44, logicalW - 14));
      nyeTower.bottomY = grassY + 2;
      nyeTower.topY = Math.max(18, nyeTower.bottomY - mastH);
      nyeTower.ballY = nyeTower.topY + Math.round((nyeTower.bottomY - nyeTower.topY - 12) * ballDropProgress);

      // Halloween pumpkins framing the bottom-left camp & right margin
      var pkSz = getSpriteSize(S && S.PUMPKIN_FACES && S.PUMPKIN_FACES[0], FB_PUMPKIN_FACES[0]);
      var leftX1 = Math.round(logicalW * 0.015);
      var leftX2 = Math.round(logicalW * 0.255);
      var rightX1 = Math.round(logicalW * 0.885);
      if (pumpkins.length !== 3) {
        pumpkins = [
          { x: leftX1, y: grassY + 2 - pkSz.h, w: pkSz.w, h: pkSz.h, face: 0, flicker: rand(0, 6.28), bounce: 0 },
          { x: leftX2, y: grassY + 1 - pkSz.h, w: pkSz.w, h: pkSz.h, face: 1, flicker: rand(0, 6.28), bounce: 0 },
          { x: rightX1, y: grassY + 2 - pkSz.h, w: pkSz.w, h: pkSz.h, face: 3, flicker: rand(0, 6.28), bounce: 0 }
        ];
      } else {
        pumpkins[0].x = leftX1; pumpkins[0].y = grassY + 2 - pkSz.h;
        pumpkins[1].x = leftX2; pumpkins[1].y = grassY + 1 - pkSz.h;
        pumpkins[2].x = rightX1; pumpkins[2].y = grassY + 2 - pkSz.h;
        for (var p = 0; p < pumpkins.length; p++) {
          pumpkins[p].w = pkSz.w;
          pumpkins[p].h = pkSz.h;
        }
      }

      // Thanksgiving props
      var tkSz = getSpriteSize(S && S.TURKEY_FRAMES && S.TURKEY_FRAMES[0], FB_TURKEY_FRAMES[0]);
      turkey.w = tkSz.w;
      turkey.h = tkSz.h;
      turkey.y = grassY + 2 - tkSz.h;
      turkey.x = clamp(turkey.x, Math.round(logicalW * 0.06), Math.max(Math.round(logicalW * 0.18), Math.round(logicalW * 0.88 - tkSz.w)));

      var haySz = getSpriteSize(S && S.HAY_BALE, FB_HAY_BALE);
      hayPos.x = Math.round(logicalW * 0.885);
      hayPos.y = grassY + 2 - haySz.h;
      var mpSz = getSpriteSize(S && S.MINI_PUMPKIN, FB_MINI_PUMPKIN);
      miniPumpkinPos[0].x = hayPos.x - mpSz.w - 1;
      miniPumpkinPos[0].y = grassY + 2 - mpSz.h;
      miniPumpkinPos[1].x = clamp(hayPos.x + haySz.w - 2, 0, logicalW - mpSz.w - 1);
      miniPumpkinPos[1].y = grassY + 2 - mpSz.h;

      var cfSz = getSpriteSize(S && S.CAMPFIRE_FRAMES && S.CAMPFIRE_FRAMES[0], FB_CAMPFIRE_FRAMES[0]);
      campfire.w = cfSz.w;
      campfire.h = cfSz.h;
      campfire.x = Math.round(logicalW * 0.085);
      campfire.y = grassY + 2 - cfSz.h;

      // St. Patrick's pot of gold on safe right margin
      var potSz = getSpriteSize(S && S.POT_OF_GOLD, FB_POT_OF_GOLD);
      potPos.w = potSz.w;
      potPos.h = potSz.h;
      potPos.x = Math.round(logicalW * 0.885);
      potPos.y = grassY + 2 - potSz.h;
    }

    function clearTransients() {
      rockets = [];
      fwSparks = [];
      confetti = [];
      bubbles = [];
      chutes = [];
      santa = null;
      ghosts = [];
      bats = [];
      witch = null;
      embers = [];
      hearts = [];
    }

    function seedHolidayEntities() {
      var st = getState();
      if (activeHoliday === 'halloween') {
        ghosts = [];
        for (var g = 0; g < 3; g++) {
          spawnGhost(true);
        }
        bats = [];
        for (var b = 0; b < 5; b++) {
          spawnBat(rand(10, logicalW - 10), rand(18, Math.max(40, horizonY * 0.6)));
        }
        witchTimer = rand(8, 16);
      } else if (activeHoliday === 'valentines') {
        hearts = [];
        for (var h = 0; h < 10; h++) {
          spawnHeart(rand(12, logicalW - 12), rand(20, horizonY - 6));
        }
      } else if (activeHoliday === 'christmas') {
        santaTimer = isDarkTime(st) ? rand(6, 12) : rand(14, 24);
        for (var i = 0; i < presents.length; i++) {
          presents[i].opened = false;
          presents[i].openTimer = 0;
          presents[i].bounce = 0;
        }
      } else if (activeHoliday === 'new-years') {
        ballState = 'idle';
        ballDropProgress = 0;
        ballDropYear = computeTargetYear();
        nyeBannerTimer = 0;
        nyeRocketTimer = isDarkTime(st) ? rand(0.6, 1.4) : 3.2;
        nyeBubbleTimer = 0.25;
        layoutProps();
      } else if (activeHoliday === 'july-4th') {
        julyRocketTimer = isDarkTime(st) ? rand(0.6, 1.5) : 3.0;
        julyDayPopTimer = 2.5;
      } else if (activeHoliday === 'thanksgiving') {
        turkey.x = Math.round(logicalW * 0.16);
        turkey.dir = 1;
        turkey.puffTimer = 0;
        turkey.hopY = 0;
        turkey.hopVy = 0;
        turkey.chatCooldown = 0;
        turkey.pauseTimer = 0;
      }
    }

    // ---- Spawners ----

    function spawnRocket(targetX, targetY, colors, style) {
      if (rockets.length >= MAX_ROCKETS) rockets.shift();
      var tx = targetX !== undefined ? targetX : rand(logicalW * 0.16, logicalW * 0.84);
      var ty = targetY !== undefined ? targetY : rand(Math.max(18, horizonY * 0.14), Math.max(48, horizonY * 0.56));
      var sx = tx + rand(-18, 18);
      var sy = horizonY + 1;
      var dy = ty - sy;
      var flightT = clamp(Math.abs(dy) / 115, 0.45, 0.95);
      var g = 55;
      var vy = (dy - 0.5 * g * flightT * flightT) / flightT;
      var vx = (tx - sx) / flightT;
      rockets.push({
        x: sx, y: sy,
        vx: vx, vy: vy, g: g,
        tx: tx, ty: ty,
        life: 0, maxLife: flightT,
        color: pick(colors),
        colors: colors,
        style: style || pick(['burst', 'ring', 'willow', 'star']),
        trailTimer: 0
      });
    }

    function explodeFirework(x, y, colors, style, quiet) {
      var st = getState();
      var palette = colors && colors.length ? colors : NYE_COLORS;
      var mainCol = pick(palette);
      var altCol = pick(palette);
      var count = st.reducedMotion ? 14 : (style === 'willow' ? 34 : (style === 'star' ? 30 : 28));
      var i;
      for (i = 0; i < count; i++) {
        if (fwSparks.length >= MAX_FW_SPARKS) fwSparks.shift();
        var angle;
        var speed;
        var gravity = 28;
        var maxLife = rand(0.75, 1.35);
        var size = 1;

        if (style === 'ring') {
          angle = (i / count) * Math.PI * 2;
          speed = rand(28, 34);
          gravity = 18;
        } else if (style === 'willow') {
          angle = (i / count) * Math.PI * 2 + rand(-0.15, 0.15);
          speed = rand(18, 42);
          gravity = 42;
          maxLife = rand(1.1, 1.75);
        } else if (style === 'star') {
          var arm = i % 5;
          var armFrac = Math.floor(i / 5) / Math.max(1, Math.floor(count / 5));
          angle = (arm / 5) * Math.PI * 2 - Math.PI / 2 + rand(-0.08, 0.08);
          speed = 14 + armFrac * 34;
          gravity = 22;
        } else {
          angle = Math.random() * Math.PI * 2;
          speed = rand(14, 48);
          gravity = 30;
        }

        var sparkCol = (i % 3 === 0) ? '#ffffff' : ((i % 2 === 0) ? mainCol : altCol);
        if (style === 'willow') sparkCol = i % 4 === 0 ? '#ffffff' : '#fde047';

        fwSparks.push({
          x: x, y: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          g: gravity,
          drag: style === 'willow' ? 0.94 : 0.96,
          life: 0, maxLife: maxLife,
          color: sparkCol,
          size: size
        });
      }

      if (!quiet) playSound('fireworkPop');
    }

    function spawnSparklerBurst(x, y, colors, count) {
      var n = count || 18;
      for (var i = 0; i < n; i++) {
        var a = Math.random() * Math.PI * 2;
        var sp = rand(16, 48);
        addParticle({
          x: x, y: y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 8,
          gravity: 38,
          life: 0,
          maxLife: rand(0.35, 0.75),
          size: 1,
          color: pick(colors)
        });
      }
    }

    function spawnConfettiBurst(x, y, count, colors) {
      var pal = colors || NYE_COLORS;
      for (var i = 0; i < count; i++) {
        if (confetti.length >= MAX_CONFETTI) confetti.shift();
        confetti.push({
          x: x + rand(-10, 10),
          y: y + rand(-6, 4),
          vx: rand(-34, 34),
          vy: rand(-55, -12),
          life: 0,
          maxLife: rand(2.2, 4.4),
          color: pick(pal),
          phase: rand(0, 6.28),
          size: Math.random() < 0.3 ? 2 : 1
        });
      }
    }

    function spawnSanta() {
      var dir = Math.random() < 0.5 ? 1 : -1;
      var S = getExternalSprites();
      var sz = getSpriteSize(S && S.SANTA_SLEIGH, FB_SANTA_SLEIGH);
      santa = {
        x: dir === 1 ? -sz.w - 6 : logicalW + 6,
        y: Math.round(rand(14, Math.max(26, horizonY * 0.24))),
        w: sz.w, h: sz.h,
        dir: dir,
        speed: rand(22, 30),
        bobPhase: rand(0, 6.28),
        dropTimer: rand(2.4, 4.6),
        sparkTimer: 0
      };
    }

    function spawnParachutePresent(x, y) {
      if (chutes.length >= MAX_CHUTES) chutes.shift();
      chutes.push({
        x: clamp(x, 12, logicalW - 16),
        y: y,
        vy: rand(12, 16),
        swayPhase: rand(0, 6.28),
        palIdx: randInt(0, 2),
        landed: false,
        landTimer: 0
      });
    }

    function spawnGhost(randomPos) {
      if (ghosts.length >= MAX_GHOSTS) return;
      var S = getExternalSprites();
      var sz = getSpriteSize(S && S.GHOST_FRAMES && S.GHOST_FRAMES[0], FB_GHOST_FRAMES[0]);
      var fromLeft = Math.random() < 0.5;
      ghosts.push({
        x: randomPos ? rand(24, logicalW - 28) : (fromLeft ? -sz.w - 4 : logicalW + 4),
        y: rand(24, Math.max(48, horizonY - 26)),
        w: sz.w, h: sz.h,
        vx: (fromLeft ? 1 : -1) * rand(6, 12),
        baseY: rand(26, Math.max(50, horizonY - 28)),
        phase: rand(0, 6.28),
        shy: 0,
        booCooldown: 0,
        frame: 0
      });
    }

    function spawnBat(x, y) {
      if (bats.length >= MAX_BATS) bats.shift();
      var S = getExternalSprites();
      var sz = getSpriteSize(S && S.BAT_FRAMES && S.BAT_FRAMES[0], FB_BAT_FRAMES[0]);
      var dir = Math.random() < 0.5 ? 1 : -1;
      bats.push({
        x: x !== undefined ? x : (dir === 1 ? -sz.w : logicalW + sz.w),
        y: y !== undefined ? y : rand(14, Math.max(42, horizonY * 0.55)),
        w: sz.w, h: sz.h,
        vx: dir * rand(22, 42),
        vy: rand(-8, 8),
        phase: rand(0, 6.28),
        flapTimer: rand(0, 0.25),
        frame: 0
      });
    }

    function spawnWitch() {
      var S = getExternalSprites();
      var sz = getSpriteSize(S && S.WITCH_BROOM, FB_WITCH_BROOM);
      var dir = Math.random() < 0.5 ? 1 : -1;
      witch = {
        x: dir === 1 ? -sz.w - 4 : logicalW + 4,
        y: rand(16, Math.max(30, horizonY * 0.28)),
        w: sz.w, h: sz.h,
        dir: dir,
        speed: rand(24, 34),
        phase: rand(0, 6.28),
        trailTimer: 0
      };
    }

    function spawnHeart(x, y) {
      if (hearts.length >= MAX_HEARTS) hearts.shift();
      var S = getExternalSprites();
      var sz = getSpriteSize(S && S.HEART, FB_HEART);
      hearts.push({
        x: x !== undefined ? x : rand(10, logicalW - 14),
        y: y !== undefined ? y : horizonY - 2,
        w: sz.w, h: sz.h,
        vy: -rand(8, 16),
        vx: rand(-3, 3),
        phase: rand(0, 6.28),
        color: pick(HEART_COLORS),
        life: 0,
        maxLife: rand(6, 12),
        mini: Math.random() < 0.45
      });
    }

    function spawnEmber(x, y, burst) {
      if (embers.length >= MAX_EMBERS) embers.shift();
      embers.push({
        x: x + rand(-2.5, 2.5),
        y: y + rand(-1, 1),
        vx: rand(burst ? -16 : -5, burst ? 16 : 5),
        vy: -rand(burst ? 18 : 10, burst ? 42 : 22),
        life: 0,
        maxLife: rand(0.55, 1.35),
        color: pick(['#fde047', '#fb923c', '#f97316', '#ef4444'])
      });
    }

    function triggerNYEDrop(isAutoMidnight) {
      ballState = 'dropping';
      ballDropProgress = 0;
      ballDropYear = isAutoMidnight ? new Date().getFullYear() : computeTargetYear();
      nyeBannerTimer = 10;
      playSound('partyHorn');
      addPopup(nyeTower.x, nyeTower.topY - 6, String(ballDropYear) + '!', 2.2);
      if (isAutoMidnight) {
        showToast('Happy New Year ' + ballDropYear + '!', 4000);
      } else {
        showToast('Happy New Year ' + ballDropYear + '!', 2800);
      }
      spawnConfettiBurst(nyeTower.x, nyeTower.topY + 4, 38, NYE_COLORS);
      spawnConfettiBurst(logicalW * 0.5, horizonY * 0.25, 28, NYE_COLORS);
      for (var i = 0; i < (isAutoMidnight ? 5 : 3); i++) {
        spawnRocket(rand(logicalW * 0.14, logicalW * 0.86), rand(22, horizonY * 0.48), NYE_COLORS);
      }
    }

    function burstPresent(pr, toastMsg) {
      pr.opened = true;
      pr.openTimer = 26;
      pr.bounce = 1;
      var msg = toastMsg || PRESENT_TOASTS[presentToastIdx % PRESENT_TOASTS.length];
      presentToastIdx++;
      playSound('chime');
      showToast(msg, 2800);
      spawnSparklerBurst(pr.x + pr.w * 0.5, pr.y + 1, ['#fde047', '#ffffff', '#fb7185', '#4ade80', '#60a5fa'], 20);
      addPopup(pr.x + pr.w * 0.5, pr.y - 4, 'GIFT!', 1.2);
    }

    // ---- Interface Methods ----

    function resize(w, h, hY, wH, gY) {
      logicalW = w || 320;
      logicalH = h || 200;
      horizonY = (hY !== undefined) ? hY : logicalH - 28;
      waterH = (wH !== undefined) ? wH : 12;
      grassY = (gY !== undefined) ? gY : horizonY + waterH;
      layoutProps();
    }

    function onHolidayChange(holiday) {
      var next = normHoliday(holiday);
      if (next === activeHoliday) return;
      activeHoliday = next;
      clearTransients();
      layoutProps();
      seedHolidayEntities();
    }

    function getDuckCostume() {
      if (activeHoliday === 'christmas') return 'santa';
      if (activeHoliday === 'new-years') return 'party';
      if (activeHoliday === 'halloween') return 'witch';
      if (activeHoliday === 'thanksgiving') return 'pilgrim';
      if (activeHoliday === 'st-patricks') return 'leprechaun';
      return null;
    }

    function hasCompanionDuck() {
      return activeHoliday === 'valentines';
    }

    function isAprilFools() {
      return activeHoliday === 'april-fools';
    }

    function update(dt) {
      var d = Math.min(0.1, Math.max(0, dt || 0));
      timeAcc += d;
      var st = getState();
      var rm = !!st.reducedMotion;
      var dark = isDarkTime(st);
      var night = isNightTime(st);
      var i;

      // Update rockets
      for (i = rockets.length - 1; i >= 0; i--) {
        var r = rockets[i];
        r.life += d;
        r.x += r.vx * d;
        r.y += r.vy * d;
        r.vy += r.g * d;
        r.trailTimer -= d;
        if (r.trailTimer <= 0) {
          r.trailTimer = 0.035;
          addParticle({
            x: r.x, y: r.y,
            vx: rand(-4, 4), vy: rand(2, 10),
            gravity: 10, life: 0, maxLife: rand(0.22, 0.38),
            size: 1, color: r.color
          });
        }
        if (r.life >= r.maxLife || r.y <= 10) {
          explodeFirework(r.x, r.y, r.colors, r.style, false);
          rockets.splice(i, 1);
        }
      }

      // Update firework sparks
      for (i = fwSparks.length - 1; i >= 0; i--) {
        var sp = fwSparks[i];
        sp.life += d;
        var dragPow = Math.pow(sp.drag, d * 60);
        sp.vx *= dragPow;
        sp.vy *= dragPow;
        sp.vy += sp.g * d;
        sp.x += sp.vx * d;
        sp.y += sp.vy * d;
        if (sp.life >= sp.maxLife || sp.y > grassY + 4) {
          fwSparks.splice(i, 1);
        }
      }

      // Update confetti
      for (i = confetti.length - 1; i >= 0; i--) {
        var cf = confetti[i];
        cf.life += d;
        cf.x += (cf.vx + Math.sin(timeAcc * 4 + cf.phase) * 14) * d;
        cf.vy += 26 * d;
        if (cf.vy > 22) cf.vy = 22;
        cf.vx *= Math.pow(0.95, d * 60);
        cf.y += cf.vy * d;
        if (cf.life >= cf.maxLife || cf.y > grassY + 5) {
          confetti.splice(i, 1);
        }
      }

      // Update holiday-specific logic
      if (activeHoliday === 'christmas') {
        for (i = 0; i < presents.length; i++) {
          var pr = presents[i];
          if (pr.bounce > 0) pr.bounce = Math.max(0, pr.bounce - d * 3.5);
          if (pr.opened && pr.openTimer > 0) {
            pr.openTimer -= d;
            if (pr.openTimer <= 0) pr.opened = false;
          }
        }

        if (dark && !rm) {
          santaTimer -= d;
          if (!santa && santaTimer <= 0) {
            spawnSanta();
          }
        }

        if (santa) {
          santa.x += santa.dir * santa.speed * d;
          santa.bobPhase += d * 3.2;
          santa.sparkTimer -= d;
          if (santa.sparkTimer <= 0) {
            santa.sparkTimer = 0.1;
            addParticle({
              x: santa.dir === 1 ? santa.x + 2 : santa.x + santa.w - 2,
              y: santa.y + santa.h - 1,
              vx: rand(-5, 5), vy: rand(4, 10),
              gravity: 4, life: 0, maxLife: 0.65,
              size: 1, color: pick(['#fde047', '#ffffff', '#fef08a'])
            });
          }
          santa.dropTimer -= d;
          if (santa.dropTimer <= 0 && santa.x > 24 && santa.x < logicalW - 28) {
            santa.dropTimer = rand(3.5, 6.0);
            spawnParachutePresent(santa.x + santa.w * 0.4, santa.y + santa.h);
          }
          if (santa.dir === 1 && santa.x > logicalW + 16) {
            santa = null;
            santaTimer = rand(18, 34);
          } else if (santa.dir === -1 && santa.x < -santa.w - 16) {
            santa = null;
            santaTimer = rand(18, 34);
          }
        }

        for (i = chutes.length - 1; i >= 0; i--) {
          var ch = chutes[i];
          if (!ch.landed) {
            ch.swayPhase += d * 2.8;
            ch.x += Math.sin(ch.swayPhase) * 9 * d;
            ch.y += ch.vy * d;
            if (ch.y >= grassY - 4) {
              ch.y = grassY - 4;
              ch.landed = true;
              ch.landTimer = 4.0;
              spawnSparklerBurst(ch.x + 2, ch.y, ['#fde047', '#ffffff', '#4ade80'], 8);
              addPopup(ch.x + 2, ch.y - 6, 'GIFT!', 1.0);
            }
          } else {
            ch.landTimer -= d;
            if (ch.landTimer <= 0) chutes.splice(i, 1);
          }
        }
      } else if (activeHoliday === 'new-years') {
        if (ballState === 'dropping') {
          ballDropProgress += d * 0.38;
          if (ballDropProgress >= 1) {
            ballDropProgress = 1;
            ballState = 'dropped';
            explodeFirework(nyeTower.x, nyeTower.topY + 10, NYE_COLORS, 'star', false);
            spawnConfettiBurst(nyeTower.x, nyeTower.bottomY - 12, 26, NYE_COLORS);
          }
          nyeTower.ballY = nyeTower.topY + Math.round((nyeTower.bottomY - nyeTower.topY - 12) * ballDropProgress);
        }
        if (nyeBannerTimer > 0) nyeBannerTimer = Math.max(0, nyeBannerTimer - d);

        // Auto midnight drop check
        var now = new Date();
        if (now.getMonth() === 0 && now.getDate() === 1 && now.getHours() === 0 && now.getMinutes() === 0 && now.getSeconds() <= 5) {
          if (lastMidnightYear !== now.getFullYear()) {
            lastMidnightYear = now.getFullYear();
            triggerNYEDrop(true);
          }
        }

        // Ambient bubbles rising from horizon at dark times
        if (dark && !rm) {
          nyeBubbleTimer -= d;
          if (nyeBubbleTimer <= 0 && bubbles.length < MAX_BUBBLES) {
            nyeBubbleTimer = rand(0.18, 0.42);
            bubbles.push({
              x: rand(8, logicalW - 8),
              y: horizonY - 1,
              vy: -rand(6, 14),
              phase: rand(0, 6.28),
              life: 0,
              maxLife: rand(3.5, 6.5),
              color: pick(['#fef08a', '#fde047', '#f8fafc', '#fbbf24'])
            });
          }
          nyeRocketTimer -= d;
          if (nyeRocketTimer <= 0) {
            nyeRocketTimer = rand(1.1, 2.5);
            spawnRocket(undefined, undefined, NYE_COLORS);
          }
        }

        for (i = bubbles.length - 1; i >= 0; i--) {
          var bu = bubbles[i];
          bu.life += d;
          bu.y += bu.vy * d;
          bu.x += Math.sin(timeAcc * 2.2 + bu.phase) * 3.5 * d;
          if (bu.life >= bu.maxLife || bu.y < 6) bubbles.splice(i, 1);
        }
      } else if (activeHoliday === 'july-4th') {
        if (dark && !rm) {
          julyRocketTimer -= d;
          if (julyRocketTimer <= 0) {
            julyRocketTimer = rand(0.85, 2.1);
            spawnRocket(undefined, undefined, JULY4_COLORS);
          }
        } else if (!rm) {
          julyDayPopTimer -= d;
          if (julyDayPopTimer <= 0) {
            julyDayPopTimer = rand(2.8, 5.2);
            var px = rand(logicalW * 0.14, logicalW * 0.86);
            var py = rand(22, Math.max(46, horizonY * 0.55));
            spawnSparklerBurst(px, py, JULY4_COLORS, 10);
            spawnConfettiBurst(px, py, 8, JULY4_COLORS);
          }
        }
      } else if (activeHoliday === 'halloween') {
        for (i = 0; i < pumpkins.length; i++) {
          if (pumpkins[i].bounce > 0) {
            pumpkins[i].bounce = Math.max(0, pumpkins[i].bounce - d * 4);
          }
        }

        if (ghosts.length < 3) {
          ghostRespawnTimer -= d;
          if (ghostRespawnTimer <= 0) {
            ghostRespawnTimer = rand(4, 7);
            spawnGhost(false);
          }
        }

        for (i = ghosts.length - 1; i >= 0; i--) {
          var gh = ghosts[i];
          gh.phase += d * 2.2;
          if (!rm) {
            gh.x += gh.vx * d;
            gh.y = gh.baseY + Math.sin(gh.phase) * 5;
          }
          if (gh.shy > 0) gh.shy = Math.max(0, gh.shy - d * 1.4);
          if (gh.booCooldown > 0) gh.booCooldown = Math.max(0, gh.booCooldown - d);
          gh.frame = Math.floor(timeAcc * 2 + i) % 2;
          if (gh.x > logicalW + 18) gh.x = -gh.w - 6;
          else if (gh.x < -gh.w - 18) gh.x = logicalW + 6;
        }

        for (i = bats.length - 1; i >= 0; i--) {
          var bt = bats[i];
          bt.phase += d * 4.5;
          bt.flapTimer += d;
          if (bt.flapTimer >= 0.14) {
            bt.flapTimer = 0;
            bt.frame = bt.frame === 0 ? 1 : 0;
          }
          if (!rm) {
            bt.x += bt.vx * d;
            bt.y += (bt.vy + Math.sin(bt.phase) * 14) * d;
            if (bt.y < 10) { bt.y = 10; bt.vy = Math.abs(bt.vy); }
            if (bt.y > horizonY - 12) { bt.y = horizonY - 12; bt.vy = -Math.abs(bt.vy); }
          }
          if (bt.x > logicalW + 22) {
            if (bats.length > 5) bats.splice(i, 1);
            else bt.x = -bt.w - 8;
          } else if (bt.x < -bt.w - 22) {
            if (bats.length > 5) bats.splice(i, 1);
            else bt.x = logicalW + 8;
          }
        }

        if (night && !rm) {
          witchTimer -= d;
          if (!witch && witchTimer <= 0) {
            spawnWitch();
          }
        }
        if (witch) {
          witch.phase += d * 2.4;
          witch.x += witch.dir * witch.speed * d;
          witch.y += Math.sin(witch.phase) * 4 * d;
          witch.trailTimer -= d;
          if (witch.trailTimer <= 0) {
            witch.trailTimer = 0.09;
            addParticle({
              x: witch.dir === 1 ? witch.x : witch.x + witch.w,
              y: witch.y + 4,
              vx: rand(-5, 5), vy: rand(-4, 6),
              gravity: 2, life: 0, maxLife: 0.6,
              size: 1, color: pick(['#c084fc', '#a855f7', '#fde047'])
            });
          }
          if (witch.x > logicalW + 24 || witch.x < -witch.w - 24) {
            witch = null;
            witchTimer = rand(18, 30);
          }
        }
      } else if (activeHoliday === 'thanksgiving') {
        if (turkey.puffTimer > 0) turkey.puffTimer = Math.max(0, turkey.puffTimer - d);
        if (turkey.chatCooldown > 0) turkey.chatCooldown = Math.max(0, turkey.chatCooldown - d);

        if (turkey.hopY < 0 || turkey.hopVy !== 0) {
          turkey.hopY += turkey.hopVy * d;
          turkey.hopVy += 110 * d;
          if (turkey.hopY >= 0) {
            turkey.hopY = 0;
            turkey.hopVy = 0;
          }
        }

        if (!rm) {
          if (turkey.pauseTimer > 0) {
            turkey.pauseTimer -= d;
          } else {
            turkey.stepPhase += d * 6.2;
            var walkSpd = turkey.puffTimer > 0 ? turkey.speed * 0.45 : turkey.speed;
            turkey.x += turkey.dir * walkSpd * d;
            var minX = Math.round(logicalW * 0.06);
            var maxX = Math.max(minX + 18, Math.round(logicalW * 0.84 - turkey.w));
            if (turkey.x >= maxX) {
              turkey.x = maxX;
              turkey.dir = -1;
              turkey.pauseTimer = rand(0.6, 1.4);
            } else if (turkey.x <= minX) {
              turkey.x = minX;
              turkey.dir = 1;
              turkey.pauseTimer = rand(0.6, 1.4);
            }
          }
        }

        // Duck & turkey chat exchange when swimming directly past
        var dm = getDuckMetrics();
        if (dm && turkey.chatCooldown <= 0) {
          var duckCX = dm.x + dm.w * 0.5;
          var tkCX = turkey.x + turkey.w * 0.5;
          if (Math.abs(duckCX - tkCX) < 16) {
            turkey.chatCooldown = 11;
            turkey.puffTimer = 1.6;
            addPopup(duckCX, dm.y - 4, 'quack', 1.2);
            addPopup(tkCX, turkey.y - 5, 'gobble', 1.3);
          }
        }

        // Campfire embers
        if (campfire.stokeTimer > 0) campfire.stokeTimer = Math.max(0, campfire.stokeTimer - d);
        if (dark || campfire.stokeTimer > 0) {
          emberTimer -= d;
          if (emberTimer <= 0) {
            emberTimer = campfire.stokeTimer > 0 ? 0.07 : rand(0.18, 0.36);
            spawnEmber(campfire.x + campfire.w * 0.5, campfire.y + 1, campfire.stokeTimer > 0);
          }
        }
        for (i = embers.length - 1; i >= 0; i--) {
          var em = embers[i];
          em.life += d;
          em.x += (em.vx + Math.sin(timeAcc * 5 + i) * 5) * d;
          em.y += em.vy * d;
          if (em.life >= em.maxLife) embers.splice(i, 1);
        }
      } else if (activeHoliday === 'valentines') {
        if (!rm) {
          heartTimer -= d;
          if (heartTimer <= 0 && hearts.length < 16) {
            heartTimer = rand(0.65, 1.35);
            spawnHeart();
          }
        }
        for (i = hearts.length - 1; i >= 0; i--) {
          var ht = hearts[i];
          ht.life += d;
          ht.y += ht.vy * d;
          ht.x += (ht.vx + Math.sin(timeAcc * 2.1 + ht.phase) * 5) * d;
          if (ht.life >= ht.maxLife || ht.y < -8) {
            hearts.splice(i, 1);
          }
        }
      } else if (activeHoliday === 'st-patricks') {
        if (!rm) {
          potGleamTimer -= d;
          if (potGleamTimer <= 0) {
            potGleamTimer = rand(0.55, 1.2);
            addParticle({
              x: potPos.x + rand(1, potPos.w - 2),
              y: potPos.y + rand(0, 2),
              vx: rand(-2, 2),
              vy: -rand(6, 12),
              gravity: 0,
              life: 0,
              maxLife: rand(0.45, 0.8),
              size: 1,
              color: pick(['#fde047', '#ffffff', '#fbbf24'])
            });
          }
        }
      }
    }

    function drawSkyLayer(ctx, pal) {
      var st = getState();
      var S = getExternalSprites();
      var i;

      // Ambient NYE bubbles
      if (activeHoliday === 'new-years' && bubbles.length) {
        for (i = 0; i < bubbles.length; i++) {
          var bu = bubbles[i];
          var ba = 0.65 * (1 - bu.life / bu.maxLife);
          ctx.globalAlpha = clamp(ba, 0, 1);
          ctx.fillStyle = bu.color;
          ctx.fillRect(Math.round(bu.x), Math.round(bu.y), 1, 1);
        }
        ctx.globalAlpha = 1;
      }

      // Christmas Santa sleigh & parachute presents
      if (activeHoliday === 'christmas') {
        var WSI = window.WorldSpriteImages;
        if (santa && !(WSI && WSI.get('santa_sleigh'))) {
          var sy = Math.round(santa.y + Math.sin(santa.bobPhase) * 1.5);
          var sleighPal = {
            W: '#ffffff',
            R: '#dc2626',
            F: '#fde68a',
            S: '#b91c1c',
            G: '#fbbf24',
            B: '#854d0e',
            N: '#ef4444',
            E: '#1f2937',
            '-': '#fde047'
          };
          drawSpriteSafe(ctx, S && S.SANTA_SLEIGH, FB_SANTA_SLEIGH, santa.x, sy, sleighPal, { flipX: santa.dir === -1 });
          // Warm Rudolph nose glow
          var noseX = santa.dir === 1 ? Math.round(santa.x + santa.w - 1) : Math.round(santa.x);
          var noseY = sy + 2;
          ctx.fillStyle = 'rgba(239, 68, 68, 0.42)';
          ctx.fillRect(noseX - 1, noseY - 1, 3, 3);
          ctx.fillStyle = '#fca5a5';
          ctx.fillRect(noseX, noseY, 1, 1);
        }
        for (i = 0; i < chutes.length; i++) {
          var ch = chutes[i];
          var cx = Math.round(ch.x);
          var cy = Math.round(ch.y);
          if (!ch.landed) {
            // Silk parachute canopy
            ctx.fillStyle = '#fef3c7';
            ctx.fillRect(cx - 1, cy - 8, 7, 2);
            ctx.fillRect(cx, cy - 9, 5, 1);
            ctx.fillStyle = '#ef4444';
            ctx.fillRect(cx + 2, cy - 9, 1, 3);
            ctx.fillStyle = 'rgba(255,255,255,0.6)';
            ctx.fillRect(cx, cy - 6, 1, 5);
            ctx.fillRect(cx + 4, cy - 6, 1, 5);
          }
          var pPal = (S && S.PRESENT_PALETTES && S.PRESENT_PALETTES[ch.palIdx]) || FB_PRESENT_PALETTES[ch.palIdx];
          drawSpriteSafe(ctx, S && S.PRESENT, FB_PRESENT, cx, cy, pPal);
        }
      }

      // Halloween sky creatures
      if (activeHoliday === 'halloween') {
        var WSIh = window.WorldSpriteImages;
        var hasGhostImg = !!(WSIh && WSIh.get('ghost'));
        var hasBatImg = !!(WSIh && WSIh.get('bat_0'));
        var hasWitchImg = !!(WSIh && WSIh.get('witch_broom'));
        var ghostNormalPal = { W: '#f1f5f9', w: '#cbd5e1', S: '#cbd5e1', E: '#0f172a', K: '#0f172a', R: '#f1f5f9' };
        var ghostShyPal = { W: '#e0f2fe', w: '#bae6fd', S: '#bae6fd', E: '#1e293b', K: '#1e293b', R: '#fb7185' };
        for (i = 0; !hasGhostImg && i < ghosts.length; i++) {
          var gh = ghosts[i];
          var gExt = S && S.GHOST_FRAMES ? S.GHOST_FRAMES[gh.frame % S.GHOST_FRAMES.length] : null;
          var gFb = FB_GHOST_FRAMES[gh.frame % FB_GHOST_FRAMES.length];
          var alpha = gh.shy > 0 ? 0.42 + 0.2 * (1 - gh.shy) : 0.8;
          var usePal = gh.shy > 0 ? ghostShyPal : ghostNormalPal;
          drawSpriteSafe(ctx, gExt, gFb, gh.x, gh.y, usePal, { flipX: gh.vx < 0, alpha: alpha });
          if (gh.shy > 0) {
            ctx.globalAlpha = Math.min(1, alpha + 0.15);
            ctx.fillStyle = '#fb7185';
            ctx.fillRect(Math.round(gh.x + 2), Math.round(gh.y + 5), 1, 1);
            ctx.fillRect(Math.round(gh.x + gh.w - 3), Math.round(gh.y + 5), 1, 1);
            ctx.globalAlpha = 1;
          }
        }

        var batPal = { B: '#1e1b2e', E: '#fbbf24', K: '#fbbf24' };
        for (i = 0; !hasBatImg && i < bats.length; i++) {
          var bt = bats[i];
          var bExt = S && S.BAT_FRAMES ? S.BAT_FRAMES[bt.frame % S.BAT_FRAMES.length] : null;
          var bFb = FB_BAT_FRAMES[bt.frame % FB_BAT_FRAMES.length];
          drawSpriteSafe(ctx, bExt, bFb, bt.x, bt.y, batPal, { flipX: bt.vx < 0 });
        }

        if (witch && !hasWitchImg) {
          var wPal = {
            K: '#1e1b2e', P: '#581c87', G: '#84cc16',
            B: '#92400e', S: '#92400e', Y: '#d97706'
          };
          drawSpriteSafe(ctx, S && S.WITCH_BROOM, FB_WITCH_BROOM, witch.x, witch.y, wPal, { flipX: witch.dir === -1 });
        }
      }

      // Valentine's rising pixel hearts
      if (activeHoliday === 'valentines') {
        for (i = 0; i < hearts.length; i++) {
          var ht = hearts[i];
          var ha = ht.life > ht.maxLife - 1.5 ? clamp((ht.maxLife - ht.life) / 1.5, 0, 1) : 0.92;
          if (ht.mini) {
            ctx.globalAlpha = ha;
            ctx.fillStyle = ht.color;
            var hx = Math.round(ht.x);
            var hy = Math.round(ht.y);
            ctx.fillRect(hx, hy, 1, 1);
            ctx.fillRect(hx + 2, hy, 1, 1);
            ctx.fillRect(hx, hy + 1, 3, 1);
            ctx.fillRect(hx + 1, hy + 2, 1, 1);
            ctx.globalAlpha = 1;
          } else if (!(window.WorldSpriteImages && window.WorldSpriteImages.get('val_heart'))) {
            drawSpriteSafe(ctx, S && S.HEART, FB_HEART, ht.x, ht.y, { R: ht.color, W: '#ffffff', P: '#ffffff' }, { alpha: ha });
          }
        }
      }

      // Ascending rockets
      for (i = 0; i < rockets.length; i++) {
        var r = rockets[i];
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(Math.round(r.x), Math.round(r.y), 1, 2);
        ctx.fillStyle = r.color;
        ctx.fillRect(Math.round(r.x), Math.round(r.y + 2), 1, 1);
      }

      // Firework sparks
      for (i = 0; i < fwSparks.length; i++) {
        var sp = fwSparks[i];
        var t = sp.life / sp.maxLife;
        var sa = t < 0.7 ? 1 : (1 - (t - 0.7) / 0.3);
        ctx.globalAlpha = clamp(sa, 0, 1);
        ctx.fillStyle = sp.color;
        ctx.fillRect(Math.round(sp.x), Math.round(sp.y), sp.size, sp.size);
      }
      ctx.globalAlpha = 1;

      // Confetti
      for (i = 0; i < confetti.length; i++) {
        var cf = confetti[i];
        var ca = cf.life > cf.maxLife - 0.8 ? clamp((cf.maxLife - cf.life) / 0.8, 0, 1) : 1;
        ctx.globalAlpha = ca;
        ctx.fillStyle = cf.color;
        var w = Math.sin(timeAcc * 9 + cf.phase) > 0 ? cf.size : 1;
        ctx.fillRect(Math.round(cf.x), Math.round(cf.y), w, 1);
      }
      ctx.globalAlpha = 1;

      // Unused pal warning guard (no-op reference for clarity)
      void pal;
      void st;
    }

    function drawWaterReflections(ctx, pal) {
      var st = getState();
      var dark = isDarkTime(st);
      var i;

      // Warm gold water shimmer on New Year's dark times
      if (activeHoliday === 'new-years' && dark) {
        var shimmerCount = Math.max(6, Math.floor(logicalW / 26));
        for (i = 0; i < shimmerCount; i++) {
          var sx = Math.round(((i * 31 + Math.floor(timeAcc * 6)) % logicalW));
          var row = i % Math.max(1, waterH - 2);
          var len = 3 + (i % 4);
          var a = 0.14 + 0.18 * Math.max(0, Math.sin(timeAcc * 2.5 + i * 1.3));
          ctx.globalAlpha = a;
          ctx.fillStyle = i % 3 === 0 ? '#fef08a' : '#fbbf24';
          ctx.fillRect(sx, horizonY + 1 + row, len, 1);
        }
        ctx.globalAlpha = 1;
      }

      // Subtle, calm horizontal reflections below active fireworks & sparks
      if (fwSparks.length > 0) {
        var step = Math.max(1, Math.floor(fwSparks.length / 42));
        for (i = 0; i < fwSparks.length; i += step) {
          var sp = fwSparks[i];
          if (sp.y >= horizonY || sp.y < -10) continue;
          var frac = 1 - sp.life / sp.maxLife;
          if (frac <= 0.05) continue;
          var dist = Math.max(0, horizonY - sp.y);
          var ry = horizonY + 1 + Math.min(Math.max(0, waterH - 2), Math.floor(dist * 0.06));
          var jitterX = Math.round(Math.sin(timeAcc * 4 + i * 1.7));
          ctx.globalAlpha = frac * 0.22;
          ctx.fillStyle = sp.color;
          ctx.fillRect(Math.round(sp.x) + jitterX, ry, 2, 1);
        }
        ctx.globalAlpha = 1;
      }

      // Subtle glow reflection below rockets
      if (rockets.length > 0) {
        for (i = 0; i < rockets.length; i++) {
          var r = rockets[i];
          ctx.globalAlpha = 0.25;
          ctx.fillStyle = r.color;
          ctx.fillRect(Math.round(r.x - 1), horizonY + 1, 3, 2);
        }
        ctx.globalAlpha = 1;
      }

      void pal;
    }

    function treeBulbColor(slotIdx, mode, dark) {
      var base = pickBulbClassic(slotIdx);
      if (mode === 'twinkle') {
        var tw = Math.sin(timeAcc * 3.8 + slotIdx * 2.1);
        return tw > -0.2 ? base : (dark ? '#14532d' : '#1f7a3e');
      }
      if (mode === 'chase') {
        var chIdx = Math.floor(timeAcc * 5.5) % 4;
        return (slotIdx === chIdx) ? base : (dark ? '#14532d' : '#1f7a3e');
      }
      if (mode === 'warm-gold') {
        var gw = Math.sin(timeAcc * 2.4 + slotIdx * 1.4);
        return gw > -0.35 ? (slotIdx % 2 === 0 ? '#fef08a' : '#fbbf24') : '#a16207';
      }
      // rainbow
      return RAINBOW_COLORS[(slotIdx + Math.floor(timeAcc * 4)) % RAINBOW_COLORS.length];
    }

    function drawChristmasGround(ctx, dark) {
      var S = getExternalSprites();
      var tx = treePos.x;
      var ty = treePos.y;
      var mode = TREE_LIGHT_MODES[treeLightIdx];
      var starColor = (Math.sin(timeAcc * 4) > 0.3 || !dark) ? '#fef08a' : '#fbbf24';
      var hasExtTree = !!(S && Array.isArray(S.CHRISTMAS_TREE));

      // Ground shadow under tree
      ctx.fillStyle = 'rgba(0,0,0,0.2)';
      ctx.fillRect(tx + 1, grassY + 1, treePos.w - 2, 2);

      // Soft star halo at dark times
      if (dark) {
        ctx.fillStyle = 'rgba(254, 240, 138, 0.25)';
        ctx.fillRect(tx + Math.floor(treePos.w / 2) - 3, ty - 1, 7, 5);
      }

      var c1 = treeBulbColor(0, mode, dark);
      var c2 = treeBulbColor(1, mode, dark);
      var c3 = treeBulbColor(2, mode, dark);
      var c4 = treeBulbColor(3, mode, dark);

      var treePal = {
        T: starColor,
        S: starColor,
        G: '#1f7a3e',
        g: '#165b2e',
        B: '#6b3e26',
        t: '#4a2918',
        L: c1,
        O: c2,
        R: c3,
        '1': c1,
        '2': c2,
        '3': c3,
        '4': c4
      };

      drawSpriteSafe(ctx, hasExtTree ? S.CHRISTMAS_TREE : null, FB_CHRISTMAS_TREE, tx, ty, treePal);

      // Extra soft glow halos on lit ornament slots of real CHRISTMAS_TREE at dark times
      if (dark && hasExtTree) {
        var rows = S.CHRISTMAS_TREE;
        for (var r = 0; r < rows.length; r++) {
          var row = rows[r];
          for (var c = 0; c < row.length; c++) {
            var ch = row.charAt(c);
            if (ch === '1' || ch === '2' || ch === '3' || ch === '4') {
              var gc = treePal[ch];
              if (gc !== '#14532d') {
                ctx.globalAlpha = 0.28;
                ctx.fillStyle = gc;
                ctx.fillRect(tx + c - 1, ty + r, 3, 1);
                ctx.fillRect(tx + c, ty + r - 1, 1, 3);
                ctx.globalAlpha = 1;
                ctx.fillRect(tx + c, ty + r, 1, 1);
              }
            }
          }
        }
      } else if (!hasExtTree) {
        for (var b = 0; b < TREE_BULB_OFFSETS.length; b++) {
          var bo = TREE_BULB_OFFSETS[b];
          var col = treeBulbColor(b % 4, mode, dark);
          if (col === '#14532d') continue;
          ctx.fillStyle = col;
          ctx.fillRect(tx + bo.x, ty + bo.y, 1, 1);
        }
      }

      // 3 wrapped presents underneath
      for (var i = 0; i < presents.length; i++) {
        var pr = presents[i];
        var by = Math.round(pr.y - Math.sin(pr.bounce * Math.PI) * 3);
        var pPal = (S && S.PRESENT_PALETTES && S.PRESENT_PALETTES[pr.palIdx]) || FB_PRESENT_PALETTES[pr.palIdx];
        if (!pr.opened) {
          drawSpriteSafe(ctx, S && S.PRESENT, FB_PRESENT, pr.x, by, pPal);
        } else {
          // Open box base + tilted lid + celebratory sparkle
          var boxCol = pPal.B || pPal.M || '#dc2626';
          var ribCol = pPal.R || '#fde047';
          ctx.fillStyle = boxCol;
          ctx.fillRect(pr.x, by + 2, pr.w, pr.h - 2);
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(pr.x + 1, by + 2, pr.w - 2, 1);
          ctx.fillStyle = ribCol;
          ctx.fillRect(pr.x + Math.floor(pr.w / 2), by + 2, 1, pr.h - 2);
          // Popped lid tilted to the side
          ctx.fillStyle = boxCol;
          ctx.fillRect(pr.x - 2, by, pr.w - 1, 2);
          if (Math.sin(timeAcc * 7 + i) > 0) {
            ctx.fillStyle = '#fef08a';
            ctx.fillRect(pr.x + Math.floor(pr.w / 2), by - 1, 1, 1);
          }
        }
      }
    }

    function pickBulbClassic(i) {
      var cols = ['#ef4444', '#fde047', '#60a5fa', '#4ade80'];
      return cols[i % cols.length];
    }

    function drawNewYearsGround(ctx, dark) {
      var S = getExternalSprites();
      var tx = nyeTower.x;
      var topY = nyeTower.topY;
      var botY = nyeTower.bottomY;

      // Base platform
      ctx.fillStyle = '#334155';
      ctx.fillRect(tx - 6, botY - 3, 13, 3);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(tx - 5, botY - 4, 11, 1);

      // Slim steel mast
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(tx, topY - 4, 1, botY - topY + 1);
      ctx.fillStyle = '#475569';
      ctx.fillRect(tx - 1, topY, 1, botY - topY - 3);
      ctx.fillRect(tx + 1, topY, 1, botY - topY - 3);

      // Glowing spire tip
      ctx.fillStyle = Math.sin(timeAcc * 5) > 0 ? '#ffffff' : '#fde047';
      ctx.fillRect(tx, topY - 5, 1, 1);

      // Crystal ball on mast
      var bSz = getSpriteSize(S && S.NYE_BALL, FB_NYE_BALL);
      var bx = tx - Math.floor(bSz.w / 2);
      var by = Math.round(nyeTower.ballY - Math.floor(bSz.h / 2) + 2);
      if (dark) {
        ctx.fillStyle = 'rgba(253, 224, 71, 0.22)';
        ctx.fillRect(bx - 2, by - 2, bSz.w + 4, bSz.h + 4);
      }
      var ballPal = {
        C: Math.sin(timeAcc * 5) > 0 ? '#e0f2fe' : '#bae6fd',
        W: '#ffffff',
        Y: Math.sin(timeAcc * 6) > 0 ? '#fef08a' : '#fde047',
        G: Math.sin(timeAcc * 4 + 1) > 0 ? '#fde047' : '#38f2c8'
      };
      drawSpriteSafe(ctx, S && S.NYE_BALL, FB_NYE_BALL, bx, by, ballPal);

      // Crisp pixel countdown on Dec 31 evening OR year banner after drop / subtle NYE sign
      var now = new Date();
      var m = now.getMonth();
      var d = now.getDate();
      var hr = now.getHours();
      var label = '';
      var labelColor = '#fef08a';

      if (ballState === 'dropped' || nyeBannerTimer > 0) {
        label = String(ballDropYear);
        labelColor = Math.sin(timeAcc * 6) > 0 ? '#ffffff' : '#fde047';
      } else if (m === 11 && d === 31 && hr >= 16) {
        var secsLeft = Math.max(0, (23 - hr) * 3600 + (59 - now.getMinutes()) * 60 + (59 - now.getSeconds()));
        var hh = Math.floor(secsLeft / 3600);
        var mm = Math.floor((secsLeft % 3600) / 60);
        var ss = secsLeft % 60;
        label = (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss;
        labelColor = secsLeft <= 60 ? '#fb7185' : '#fef08a';
      } else {
        label = 'NYE';
        labelColor = dark ? '#fde047' : '#fef9c3';
      }

      // Sign plaque at mast base
      var plaqueW = label.length * 4 + 3;
      var px = Math.round(clamp(tx - plaqueW / 2, 2, logicalW - plaqueW - 2));
      var py = botY - 12;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.fillRect(px, py, plaqueW, 7);
      ctx.fillStyle = '#eab308';
      ctx.fillRect(px, py, plaqueW, 1);
      ctx.fillRect(px, py + 6, plaqueW, 1);
      drawPixelText(ctx, label, px + 2, py + 1, labelColor, false);
    }

    function drawHalloweenGround(ctx, isAI) {
      var S = getExternalSprites();
      for (var i = 0; i < pumpkins.length; i++) {
        var pk = pumpkins[i];
        var by = Math.round(pk.y - Math.sin(pk.bounce * Math.PI) * 2);
        var useCyan = pk.face === 3 || !!isAI;
        var flick = 0.72 + 0.28 * Math.sin(timeAcc * 9 + pk.flicker);

        // Warm flickering candlelight halo (or cyan for face 3 / AI mode)
        ctx.globalAlpha = flick * 0.35;
        ctx.fillStyle = useCyan ? '#38f2c8' : '#fbbf24';
        ctx.fillRect(pk.x - 1, by, pk.w + 2, pk.h + 1);
        ctx.globalAlpha = 1;

        var pkExt = (S && S.PUMPKIN_FACES && S.PUMPKIN_FACES[pk.face]) || null;
        var pkFb = FB_PUMPKIN_FACES[pk.face % FB_PUMPKIN_FACES.length];
        var glowCol = useCyan ? (flick > 0.85 ? '#a7f3d0' : '#38f2c8') : (flick > 0.85 ? '#fef08a' : '#facc15');
        var pkPal = {
          G: '#365314',
          D: '#c2410c',
          O: '#f97316',
          o: '#c2410c',
          Y: glowCol,
          B: glowCol,
          C: glowCol
        };
        drawSpriteSafe(ctx, pkExt, pkFb, pk.x, by, pkPal);
      }
    }

    function drawThanksgivingGround(ctx, dark) {
      var S = getExternalSprites();

      // Cozy hay bale + mini pumpkins at right edge
      var hayPal = { Y: '#fde047', G: '#eab308', D: '#ca8a04', T: '#92400e', y: '#ca8a04', R: '#b45309' };
      drawSpriteSafe(ctx, S && S.HAY_BALE, FB_HAY_BALE, hayPos.x, hayPos.y, hayPal);
      var mpPal = { G: '#365314', O: '#f97316', D: '#c2410c', o: '#ea580c' };
      for (var m = 0; m < miniPumpkinPos.length; m++) {
        drawSpriteSafe(ctx, S && S.MINI_PUMPKIN, FB_MINI_PUMPKIN, miniPumpkinPos[m].x, miniPumpkinPos[m].y, mpPal);
      }

      // Campfire on left edge
      var cfFrame = Math.floor(timeAcc * 6) % 2;
      var cfActive = dark || campfire.stokeTimer > 0;
      if (cfActive) {
        ctx.globalAlpha = 0.25 + 0.1 * Math.sin(timeAcc * 8);
        ctx.fillStyle = '#fb923c';
        ctx.fillRect(campfire.x - 3, campfire.y - 2, campfire.w + 6, campfire.h + 4);
        ctx.globalAlpha = 1;
      }
      var cfExt = S && S.CAMPFIRE_FRAMES ? S.CAMPFIRE_FRAMES[cfFrame % S.CAMPFIRE_FRAMES.length] : null;
      var cfFb = FB_CAMPFIRE_FRAMES[cfFrame % FB_CAMPFIRE_FRAMES.length];
      var cfPal = cfActive
        ? { Y: '#fef08a', O: '#fb923c', R: '#ef4444', B: '#78350f', W: '#78350f', w: '#451a03' }
        : { Y: '#78350f', O: '#92400e', R: '#57534e', B: '#57534e', W: '#78350f', w: '#451a03' };
      drawSpriteSafe(ctx, cfExt, cfFb, campfire.x, campfire.y, cfPal);

      // Rising campfire embers
      for (var e = 0; e < embers.length; e++) {
        var em = embers[e];
        ctx.globalAlpha = clamp(1 - em.life / em.maxLife, 0, 1);
        ctx.fillStyle = em.color;
        ctx.fillRect(Math.round(em.x), Math.round(em.y), 1, 1);
      }
      ctx.globalAlpha = 1;

      // Strutting pixel turkey
      var tkFrameIdx = turkey.puffTimer > 0 ? 2 : (Math.floor(turkey.stepPhase) % 2);
      var tkExt = S && S.TURKEY_FRAMES ? S.TURKEY_FRAMES[tkFrameIdx % S.TURKEY_FRAMES.length] : null;
      var tkFb = FB_TURKEY_FRAMES[tkFrameIdx % FB_TURKEY_FRAMES.length];
      var tkBob = turkey.pauseTimer > 0 ? 0 : (Math.sin(turkey.stepPhase * 2) > 0.6 ? -1 : 0);
      var tkPal = {
        F: '#dc2626', O: '#f97316', Y: '#fde047',
        B: '#78350f', D: '#451a03', R: '#ef4444',
        K: '#0f172a', L: '#eab308'
      };
      drawSpriteSafe(ctx, tkExt, tkFb, turkey.x, turkey.y + turkey.hopY + tkBob, tkPal, { flipX: turkey.dir === -1 });
    }

    function drawStPatricksGround(ctx, dark) {
      var S = getExternalSprites();
      if (dark) {
        ctx.fillStyle = 'rgba(253, 224, 71, 0.22)';
        ctx.fillRect(potPos.x - 1, potPos.y - 2, potPos.w + 2, 5);
      }
      var potPal = {
        K: '#1f2937', k: '#4b5563', S: '#64748b',
        Y: '#fde047', G: '#eab308'
      };
      drawSpriteSafe(ctx, S && S.POT_OF_GOLD, FB_POT_OF_GOLD, potPos.x, potPos.y, potPal);
      // Twinkling gleam pixel
      if (Math.sin(timeAcc * 6) > 0.35) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(potPos.x + 3 + (Math.floor(timeAcc * 2) % 3), potPos.y, 1, 1);
      }
    }

    function drawGroundLayer(ctx, pal) {
      var st = getState();
      var dark = isDarkTime(st);
      var WSI = window.WorldSpriteImages;
      if (activeHoliday === 'christmas' && !(WSI && WSI.get('christmas_tree'))) drawChristmasGround(ctx, dark);
      else if (activeHoliday === 'new-years' && !(WSI && WSI.get('nye_tower'))) drawNewYearsGround(ctx, dark);
      else if (activeHoliday === 'halloween' && !(WSI && WSI.get('pumpkin_0'))) drawHalloweenGround(ctx, st.isAI);
      else if (activeHoliday === 'thanksgiving' && !(WSI && WSI.get('turkey_0'))) drawThanksgivingGround(ctx, dark);
      else if (activeHoliday === 'st-patricks' && !(WSI && WSI.get('pot_of_gold'))) drawStPatricksGround(ctx, dark);
      void pal;
    }

    function drawSkyHiRes(ctx) {
      var WSI = window.WorldSpriteImages;
      if (!WSI) return;
      var i;
      ctx.save();
      ctx.imageSmoothingEnabled = false;

      if (activeHoliday === 'christmas' && santa) {
        var sImg = WSI.get('santa_sleigh');
        if (sImg) {
          var sy = Math.round(santa.y + Math.sin(santa.bobPhase) * 1.5) * 2;
          var sx = Math.round(santa.x * 2 + santa.w - sImg.naturalWidth * 0.5);
          WSI.draw(ctx, 'santa_sleigh', sx, sy - 8, { flipX: santa.dir === -1 });
        }
      } else if (activeHoliday === 'halloween') {
        for (i = 0; i < ghosts.length; i++) {
          var gh = ghosts[i];
          var gImg = WSI.get('ghost');
          if (gImg) {
            WSI.draw(ctx, 'ghost', gh.x * 2 - 4, gh.y * 2 - 4, { flipX: gh.vx < 0, alpha: gh.shy > 0 ? 0.45 : 0.88 });
          }
        }
        for (i = 0; i < bats.length; i++) {
          var bt = bats[i];
          var bKey = bt.frame === 0 ? 'bat_0' : 'bat_1';
          if (WSI.get(bKey)) {
            WSI.draw(ctx, bKey, bt.x * 2 - 4, bt.y * 2 - 4, { flipX: bt.vx < 0 });
          }
        }
        if (witch && WSI.get('witch_broom')) {
          WSI.draw(ctx, 'witch_broom', witch.x * 2 - 4, witch.y * 2 - 8, { flipX: witch.dir === -1 });
        }
      } else if (activeHoliday === 'valentines') {
        for (i = 0; i < hearts.length; i++) {
          var ht = hearts[i];
          if (ht.mini) continue;
          var ha = ht.life > ht.maxLife - 1.5 ? clamp((ht.maxLife - ht.life) / 1.5, 0, 1) : 0.92;
          if (WSI.get('val_heart')) {
            WSI.draw(ctx, 'val_heart', ht.x * 2 - 2, ht.y * 2 - 2, { alpha: ha });
          }
        }
      }

      ctx.restore();
    }

    function drawGroundHiRes(ctx) {
      var WSI = window.WorldSpriteImages;
      if (!WSI) return;
      var st = getState();
      var dark = isDarkTime(st);
      var i;
      ctx.save();
      ctx.imageSmoothingEnabled = false;

      if (activeHoliday === 'christmas') {
        var tImg = WSI.get('christmas_tree');
        if (tImg) {
          var tcx = treePos.x * 2 + treePos.w;
          var gy2 = grassY * 2 + 8;
          // Soft grounded shadow under tree
          ctx.fillStyle = 'rgba(0,0,0,0.22)';
          ctx.fillRect(Math.round(tcx - tImg.naturalWidth * 0.36), gy2 - 3, Math.round(tImg.naturalWidth * 0.72), 4);
          var tx2 = Math.round(tcx - tImg.naturalWidth / 2);
          var ty2 = Math.round(gy2 - tImg.naturalHeight);
          if (dark) {
            ctx.globalAlpha = 0.22;
            ctx.fillStyle = '#fef08a';
            ctx.beginPath();
            ctx.arc(Math.round(tcx), Math.round(ty2 + 5), 11, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
          }
          WSI.draw(ctx, 'christmas_tree', tx2, ty2);
          // Animated twinkle light dots over ornaments matching TREE_LIGHT_MODES
          var mode = TREE_LIGHT_MODES[treeLightIdx];
          var bulbCoords = [
            [-6, 26], [6, 32], [-10, 44], [2, 42], [12, 48],
            [-14, 58], [-2, 60], [10, 62], [-18, 70], [4, 72], [18, 70]
          ];
          for (i = 0; i < bulbCoords.length; i++) {
            var bc = bulbCoords[i];
            var col = treeBulbColor(i % 4, mode, dark);
            if (col === '#14532d') continue;
            ctx.globalAlpha = dark ? 0.36 : 0.2;
            ctx.fillStyle = col;
            ctx.fillRect(Math.round(tcx + bc[0] - 2), Math.round(ty2 + bc[1] - 2), 6, 6);
            ctx.globalAlpha = 1;
            ctx.fillRect(Math.round(tcx + bc[0]), Math.round(ty2 + bc[1]), 2, 2);
          }
          var pImg = WSI.get('christmas_presents');
          if (pImg) {
            WSI.draw(ctx, 'christmas_presents', Math.round(tcx - pImg.naturalWidth / 2 - 4), gy2 - pImg.naturalHeight + 4);
          }
        }
      } else if (activeHoliday === 'new-years') {
        var nImg = WSI.get('nye_tower');
        if (nImg) {
          var nx = Math.round(nyeTower.x * 2 - nImg.naturalWidth / 2);
          var ny = Math.round(nyeTower.bottomY * 2 + 4 - nImg.naturalHeight);
          WSI.draw(ctx, 'nye_tower', nx, ny);
          // Sparkle glint on crystal ball
          var ballY2 = Math.round(nyeTower.ballY * 2 - 4);
          if (dark) {
            ctx.globalAlpha = 0.22 + 0.08 * Math.sin(timeAcc * 6);
            ctx.fillStyle = '#fde047';
            ctx.beginPath();
            ctx.arc(Math.round(nyeTower.x * 2), Math.min(ballY2 + 8, ny + 18), 16, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
          }
        }
      } else if (activeHoliday === 'halloween') {
        for (i = 0; i < pumpkins.length; i++) {
          var pk = pumpkins[i];
          var pKey = 'pumpkin_' + (pk.face % 3);
          var pkImg = WSI.get(pKey);
          if (pkImg) {
            var pby = Math.round((pk.y - Math.sin(pk.bounce * Math.PI) * 2) * 2);
            var flick = 0.68 + 0.32 * Math.sin(timeAcc * 9 + pk.flicker);
            ctx.globalAlpha = flick * 0.22;
            ctx.fillStyle = (pk.face === 3 || st.isAI) ? '#38f2c8' : '#fbbf24';
            ctx.beginPath();
            ctx.arc(Math.round(pk.x * 2 + pkImg.naturalWidth * 0.5), Math.round(pby + pkImg.naturalHeight * 0.55), pkImg.naturalWidth * 0.65, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
            WSI.draw(ctx, pKey, Math.round(pk.x * 2), pby);
          }
        }
      } else if (activeHoliday === 'thanksgiving') {
        var hImg = WSI.get('hay_bale');
        if (hImg) {
          WSI.draw(ctx, 'hay_bale', Math.round(hayPos.x * 2 - 8), Math.round(grassY * 2 + 6 - hImg.naturalHeight));
        }
        var tkKey = turkey.puffTimer > 0 ? 'turkey_1' : (Math.floor(turkey.stepPhase) % 2 === 0 ? 'turkey_0' : 'turkey_1');
        var tkImg = WSI.get(tkKey);
        if (tkImg) {
          var tkBob = turkey.pauseTimer > 0 ? 0 : (Math.sin(turkey.stepPhase * 2) > 0.6 ? -2 : 0);
          WSI.draw(ctx, tkKey, Math.round(turkey.x * 2), Math.round(grassY * 2 + 6 - tkImg.naturalHeight + turkey.hopY * 2 + tkBob), { flipX: turkey.dir === -1 });
        }
        // Rising embers from David's campfire (skipping duplicate tiny campfire!)
        for (i = 0; i < embers.length; i++) {
          var em = embers[i];
          ctx.globalAlpha = clamp(1 - em.life / em.maxLife, 0, 1);
          ctx.fillStyle = em.color;
          ctx.fillRect(Math.round(em.x * 2), Math.round(em.y * 2), 2, 2);
        }
        ctx.globalAlpha = 1;
      } else if (activeHoliday === 'st-patricks') {
        var pgImg = WSI.get('pot_of_gold');
        if (pgImg) {
          var gx = Math.round(potPos.x * 2 - 6);
          var gy = Math.round(grassY * 2 + 6 - pgImg.naturalHeight);
          ctx.globalAlpha = dark ? 0.24 : 0.14;
          ctx.fillStyle = '#fde047';
          ctx.beginPath();
          ctx.arc(Math.round(gx + pgImg.naturalWidth * 0.5), Math.round(gy + pgImg.naturalHeight * 0.45), pgImg.naturalWidth * 0.62, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
          WSI.draw(ctx, 'pot_of_gold', gx, gy);
        }
      }

      ctx.restore();
    }

    function onPointerMove(lx, ly) {
      pointerX = lx;
      pointerY = ly;

      if (activeHoliday === 'halloween') {
        for (var i = 0; i < ghosts.length; i++) {
          var gh = ghosts[i];
          var cx = gh.x + gh.w * 0.5;
          var cy = gh.y + gh.h * 0.5;
          var dx = lx - cx;
          var dy = ly - cy;
          if (dx * dx + dy * dy < 32 * 32) {
            gh.shy = 1.0;
            if (gh.booCooldown <= 0) {
              gh.booCooldown = 6.5;
              if (Math.random() < 0.45) {
                addPopup(cx, gh.y - 3, 'boo!', 1.0);
              }
            }
          }
        }
      } else if (activeHoliday === 'thanksgiving') {
        var tx = turkey.x + turkey.w * 0.5;
        var ty = turkey.y + turkey.h * 0.5;
        var tdx = lx - tx;
        var tdy = ly - ty;
        if (tdx * tdx + tdy * tdy < 26 * 26) {
          turkey.puffTimer = Math.max(turkey.puffTimer, 0.8);
        }
      }
    }

    function hitRect(lx, ly, x, y, w, h, pad) {
      var p = pad || 0;
      return lx >= x - p && lx <= x + w + p && ly >= y - p && ly <= y + h + p;
    }

    function onClick(lx, ly) {
      var st = getState();
      var dark = isDarkTime(st);
      var i;

      if (activeHoliday === 'christmas') {
        // Click falling parachute presents
        for (i = chutes.length - 1; i >= 0; i--) {
          var ch = chutes[i];
          if (hitRect(lx, ly, ch.x, ch.y - 9, 6, 15, 4)) {
            chutes.splice(i, 1);
            var msg = PRESENT_TOASTS[presentToastIdx % PRESENT_TOASTS.length];
            presentToastIdx++;
            playSound('chime');
            showToast(msg, 2800);
            spawnSparklerBurst(ch.x + 2, ch.y + 2, ['#fde047', '#ffffff', '#ef4444', '#4ade80'], 18);
            addPopup(ch.x + 2, ch.y - 4, 'GIFT!', 1.1);
            return true;
          }
        }
        // Click Santa sleigh
        if (santa && hitRect(lx, ly, santa.x, santa.y, santa.w, santa.h, 5)) {
          spawnParachutePresent(santa.x + santa.w * 0.4, santa.y + santa.h);
          playSound('jingle');
          addPopup(santa.x + santa.w * 0.5, santa.y - 4, 'Ho ho ho!', 1.4);
          return true;
        }
        // Click presents under tree
        for (i = presents.length - 1; i >= 0; i--) {
          var pr = presents[i];
          if (hitRect(lx, ly, pr.x, pr.y, pr.w, pr.h, 3)) {
            burstPresent(pr);
            return true;
          }
        }
        // Click Christmas tree
        if (hitRect(lx, ly, treePos.x, treePos.y, treePos.w, treePos.h, 3)) {
          treeLightIdx = (treeLightIdx + 1) % TREE_LIGHT_MODES.length;
          playSound('jingle');
          var modeName = TREE_LIGHT_LABELS[TREE_LIGHT_MODES[treeLightIdx]];
          showToast('Tree lights: ' + modeName + '!', 2000);
          spawnSparklerBurst(treePos.x + treePos.w * 0.5, treePos.y + treePos.h * 0.45, RAINBOW_COLORS, 14);
          return true;
        }
        return false;
      }

      if (activeHoliday === 'new-years') {
        // Click crystal ball tower
        if (hitRect(lx, ly, nyeTower.x - 10, nyeTower.topY - 8, 21, nyeTower.bottomY - nyeTower.topY + 10, 4)) {
          triggerNYEDrop(false);
          return true;
        }
        // Click sky -> gold/silver sparkler burst (+ rocket if dark)
        if (ly < horizonY - 2) {
          if (dark) {
            spawnRocket(lx, ly, NYE_COLORS);
          } else {
            spawnSparklerBurst(lx, ly, NYE_COLORS, 20);
            playSound('pop');
          }
          return true;
        }
        return false;
      }

      if (activeHoliday === 'july-4th') {
        if (ly < horizonY - 2) {
          if (dark) {
            spawnRocket(lx, ly, JULY4_COLORS);
            playSound('fireworkPop');
          } else {
            spawnSparklerBurst(lx, ly, JULY4_COLORS, 22);
            spawnConfettiBurst(lx, ly, 12, JULY4_COLORS);
            playSound('pop');
          }
          return true;
        }
        return false;
      }

      if (activeHoliday === 'halloween') {
        // Click witch
        if (witch && hitRect(lx, ly, witch.x, witch.y, witch.w, witch.h, 5)) {
          spawnSparklerBurst(witch.x + witch.w * 0.5, witch.y + witch.h * 0.5, ['#c084fc', '#a855f7', '#fde047', '#ffffff'], 22);
          playSound('chime');
          addPopup(witch.x + witch.w * 0.5, witch.y - 4, 'hehe!', 1.1);
          return true;
        }
        // Click ghost
        for (i = ghosts.length - 1; i >= 0; i--) {
          var gh = ghosts[i];
          if (hitRect(lx, ly, gh.x, gh.y, gh.w, gh.h, 5)) {
            spawnSparklerBurst(gh.x + gh.w * 0.5, gh.y + gh.h * 0.5, ['#a7f3d0', '#38f2c8', '#e0f2fe', '#ffffff'], 18);
            addPopup(gh.x + gh.w * 0.5, gh.y - 3, 'boo!', 1.2);
            playSound('chime');
            ghosts.splice(i, 1);
            ghostRespawnTimer = rand(4, 7);
            return true;
          }
        }
        // Click pumpkins
        for (i = 0; i < pumpkins.length; i++) {
          var pk = pumpkins[i];
          if (hitRect(lx, ly, pk.x, pk.y, pk.w, pk.h, 3)) {
            pk.face = (pk.face + 1) % 4;
            pk.bounce = 1;
            var sc = (pk.face === 3 || st.isAI) ? ['#38f2c8', '#a7f3d0'] : ['#fde047', '#fb923c'];
            spawnSparklerBurst(pk.x + pk.w * 0.5, pk.y + 3, sc, 10);
            playSound('pop');
            return true;
          }
        }
        // Click sky -> summon fluttering cluster of bats
        if (ly < horizonY - 4) {
          for (i = 0; i < 3; i++) {
            spawnBat(lx + rand(-6, 6), ly + rand(-5, 5));
          }
          playSound('pop');
          return true;
        }
        return false;
      }

      if (activeHoliday === 'thanksgiving') {
        // Click turkey
        if (hitRect(lx, ly, turkey.x, turkey.y + turkey.hopY, turkey.w, turkey.h, 4)) {
          turkey.puffTimer = 2.6;
          turkey.hopVy = -38;
          playSound('gobble');
          addPopup(turkey.x + turkey.w * 0.5, turkey.y - 6, 'gobble', 1.3);
          for (i = 0; i < 10; i++) {
            addParticle({
              x: turkey.x + turkey.w * 0.5 + rand(-3, 3),
              y: turkey.y + 2,
              vx: rand(-22, 22),
              vy: rand(-30, -10),
              gravity: 22,
              life: 0,
              maxLife: rand(0.9, 1.5),
              size: 1,
              color: pick(FEATHER_COLORS)
            });
          }
          return true;
        }
        // Click campfire
        if (hitRect(lx, ly, campfire.x, campfire.y, campfire.w, campfire.h, 5)) {
          campfire.stokeTimer = 3.5;
          playSound('pop');
          for (i = 0; i < 12; i++) {
            spawnEmber(campfire.x + campfire.w * 0.5, campfire.y + 1, true);
          }
          return true;
        }
        return false;
      }

      if (activeHoliday === 'valentines') {
        if (ly < grassY + 2) {
          for (i = 0; i < 9; i++) {
            spawnHeart(lx + rand(-10, 10), ly + rand(-6, 6));
          }
          spawnSparklerBurst(lx, ly, HEART_COLORS, 10);
          playSound('chime');
          return true;
        }
        return false;
      }

      if (activeHoliday === 'st-patricks') {
        if (hitRect(lx, ly, potPos.x, potPos.y, potPos.w, potPos.h, 6)) {
          playSound('coin');
          showToast('Lucky!', 2000);
          addPopup(potPos.x + potPos.w * 0.5, potPos.y - 5, 'Lucky!', 1.3);
          for (i = 0; i < 20; i++) {
            addParticle({
              x: potPos.x + potPos.w * 0.5 + rand(-2, 2),
              y: potPos.y + 1,
              vx: rand(-24, 24),
              vy: rand(-62, -26),
              gravity: 85,
              life: 0,
              maxLife: rand(0.7, 1.3),
              size: i % 3 === 0 ? 2 : 1,
              color: pick(['#fde047', '#eab308', '#fef08a', '#f59e0b'])
            });
          }
          return true;
        }
        return false;
      }

      return false;
    }

    function onLaserSegment(x1, y1, x2, y2) {
      var i;
      // Blast Halloween ghosts or bats
      if (activeHoliday === 'halloween') {
        for (i = ghosts.length - 1; i >= 0; i--) {
          var gh = ghosts[i];
          var gcx = gh.x + gh.w * 0.5;
          var gcy = gh.y + gh.h * 0.5;
          if (distSqToSegment(gcx, gcy, x1, y1, x2, y2) <= 49) {
            spawnSparklerBurst(gcx, gcy, ['#38f2c8', '#a7f3d0', '#ffffff'], 20);
            addPopup(gcx, gcy - 4, 'BUSTED!', 1.2);
            playSound('bonk');
            ghosts.splice(i, 1);
            ghostRespawnTimer = rand(4, 7);
            return true;
          }
        }
        for (i = bats.length - 1; i >= 0; i--) {
          var bt = bats[i];
          var bcx = bt.x + bt.w * 0.5;
          var bcy = bt.y + bt.h * 0.5;
          if (distSqToSegment(bcx, bcy, x1, y1, x2, y2) <= 36) {
            spawnSparklerBurst(bcx, bcy, ['#fbbf24', '#c084fc', '#f8fafc'], 14);
            addPopup(bcx, bcy - 4, '+50', 1.0);
            playSound('pop');
            bats.splice(i, 1);
            return true;
          }
        }
      }

      // Ignite 4th of July / NYE ascending rockets
      if (activeHoliday === 'july-4th' || activeHoliday === 'new-years') {
        for (i = rockets.length - 1; i >= 0; i--) {
          var r = rockets[i];
          if (distSqToSegment(r.x, r.y, x1, y1, x2, y2) <= 64) {
            explodeFirework(r.x, r.y, r.colors, r.style, false);
            addPopup(r.x, r.y - 4, '+50', 1.0);
            rockets.splice(i, 1);
            return true;
          }
        }
      }

      return false;
    }

    // Initial layout & sync with host state
    var initSt = getState();
    resize(initSt.logicalW, initSt.logicalH, initSt.horizonY, initSt.waterH, initSt.grassY);
    onHolidayChange(initSt.holiday);

    return {
      resize: resize,
      onHolidayChange: onHolidayChange,
      getDuckCostume: getDuckCostume,
      hasCompanionDuck: hasCompanionDuck,
      isAprilFools: isAprilFools,
      update: update,
      drawSkyLayer: drawSkyLayer,
      drawSkyHiRes: drawSkyHiRes,
      drawWaterReflections: drawWaterReflections,
      drawGroundLayer: drawGroundLayer,
      drawGroundHiRes: drawGroundHiRes,
      onPointerMove: onPointerMove,
      onClick: onClick,
      onLaserSegment: onLaserSegment
    };
  }

  window.WorldHolidays = { create: create };
})();
