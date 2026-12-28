(function () {
  'use strict';

  /**
   * Crisp pixel sprite blitter.
   * Supports opts = { flipX, flipY, scale, alpha }.
   * Treats ' ' and '.' as transparent.
   * Supports colorMap[ch] as either a CSS color string or function(ch, col, row) => color.
   */
  function drawSprite(ctx, rows, colorMap, x, y, opts) {
    if (!rows || !rows.length || !colorMap) return;
    var o = opts || {};
    var flipX = !!o.flipX;
    var flipY = !!o.flipY;
    var scale = o.scale !== undefined ? o.scale : 1;
    var hasAlpha = o.alpha !== undefined && o.alpha !== 1;
    var prevAlpha = 1;
    var x0 = Math.floor(x);
    var y0 = Math.floor(y);
    var h = rows.length;
    var w = rows[0].length;
    var lastColor = null;

    if (hasAlpha) {
      prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * o.alpha;
    }

    for (var r = 0; r < h; r++) {
      var row = rows[r];
      var dr = flipY ? (h - 1 - r) : r;
      var py = y0 + dr * scale;
      for (var c = 0; c < row.length; c++) {
        var ch = row.charAt(c);
        if (ch === ' ' || ch === '.') continue;
        var entry = colorMap[ch];
        if (!entry) continue;
        var color = typeof entry === 'function' ? entry(ch, c, r) : entry;
        if (!color) continue;
        if (color !== lastColor) {
          ctx.fillStyle = color;
          lastColor = color;
        }
        var dc = flipX ? (w - 1 - c) : c;
        ctx.fillRect(x0 + dc * scale, py, scale, scale);
      }
    }

    if (hasAlpha) {
      ctx.globalAlpha = prevAlpha;
    }
  }

  /* ------------------------------------------------------------------
   * Core sprites (preserved verbatim from scene.js)
   * ------------------------------------------------------------------ */

  var CLOUD_SHAPES = [
    [
      '   XXXX     ',
      '  XXXXXX XX ',
      'XXXXXXXXXXXX',
      ' XXXXXXXXXX '
    ],
    [
      '    XXXX      ',
      '  XXXXXXXXX   ',
      ' XXXXXXXXXXXX ',
      'XXXXXXXXXXXXXX',
      ' XXXXXXXXXXXX '
    ],
    [
      '  XXX  ',
      'XXXXXXX',
      ' XXXXX '
    ]
  ];

  var DUCK = [
    '   YYY   ',
    '  YYEYYOO',
    '  YYYYY  ',
    ' YYYYYYY ',
    'YYYYYYYY ',
    ' SSSSSSS '
  ];

  // 5x4 cute mini duckling facing right
  var DUCKLING = [
    '  YY ',
    ' YEYO',
    'YYYY ',
    ' SSS '
  ];

  var BALLOON = [
    '  MMM  ',
    ' MSMMS ',
    'MMSMSMM',
    'MMSMSMM',
    ' MSMSM ',
    '  DDD  ',
    '  R R  ',
    '  BBB  ',
    '  bbb  '
  ];

  var BALLOON_PALETTES = [
    { main: '#fb7185', stripe: '#fbbf24', dark: '#be123c', rope: '#e5d4c0', basket: '#92400e', basketShade: '#713f12' },
    { main: '#f97316', stripe: '#fef3c7', dark: '#c2410c', rope: '#e5d4c0', basket: '#92400e', basketShade: '#713f12' },
    { main: '#a78bfa', stripe: '#fbbf24', dark: '#6d28d9', rope: '#e5d4c0', basket: '#78350f', basketShade: '#451a03' }
  ];

  var OWL_FRAMES = [
    [
      ' W   B B ',
      ' WW BBBEK',
      '  WWBBBB ',
      ' TTBBLL  ',
      '   BBBB  ',
      '         '
    ],
    [
      '     B B ',
      '    BBBEK',
      '  BBBBBB ',
      ' TTWBBLL ',
      '  WWBB   ',
      '  W      '
    ]
  ];

  var UFO = [
    '   GGGGG   ',
    '  GDDDDDG  ',
    ' MMMMMMMMM ',
    'MLMLMLMLMLM',
    '  SSSSSSS  '
  ];

  /* ------------------------------------------------------------------
   * Duck accessories relative to top-left of DUCK (9x6) facing right.
   * When facing left (dir === -1), draw with:
   *   flipX: true, x: duckX + (9 - hat.rows[0].length - hat.dx), y: duckY + hat.dy
   * ------------------------------------------------------------------ */

  var DUCK_HATS = {
    scarf: {
      rows: [
        '  RWRWR',
        ' RW    ',
        ' W     '
      ],
      colors: { R: '#dc2626', W: '#fef2f2' },
      dx: 0,
      dy: 2
    },
    sunglasses: {
      rows: [
        'KKKSK',
        '  KK '
      ],
      colors: { K: '#0f172a', S: '#38bdf8' },
      dx: 2,
      dy: 1
    },
    raincoat: {
      rows: [
        '  HHHL ',
        '  Hh   ',
        ' HH    ',
        ' HHhHH ',
        ' HHHhH ',
        ' hhhhh '
      ],
      colors: { H: '#facc15', h: '#a16207', L: '#fef08a' },
      dx: 0,
      dy: -1
    },
    santa: {
      rows: [
        '  RRR ',
        ' PRRr ',
        '  RRr ',
        ' WWWWW'
      ],
      colors: { R: '#dc2626', r: '#991b1b', W: '#fef2f2', P: '#ffffff' },
      dx: 1,
      dy: -3
    },
    party: {
      rows: [
        '  P  ',
        '  G  ',
        ' MCM ',
        'GYCGY'
      ],
      colors: { P: '#fef08a', G: '#fbbf24', M: '#ec4899', C: '#22d3ee', Y: '#fde047' },
      dx: 2,
      dy: -3
    },
    witch: {
      rows: [
        ' K     ',
        ' KK    ',
        '  KKK  ',
        '  PBP  ',
        'KKKKKKK'
      ],
      colors: { K: '#1e1b4b', P: '#a855f7', B: '#fbbf24' },
      dx: 1,
      dy: -4
    },
    pilgrim: {
      rows: [
        '  KKK  ',
        '  KKK  ',
        '  GBG  ',
        ' KKKKK '
      ],
      colors: { K: '#292524', G: '#a16207', B: '#fbbf24' },
      dx: 1,
      dy: -3
    }
  };

  /* ------------------------------------------------------------------
   * Celestial sprites
   * ------------------------------------------------------------------ */

  // 9x9 charming pixel sun with radial rays
  var SUN = [
    '    R    ',
    ' R     R ',
    '   YYY   ',
    '  YLLYY  ',
    'R LYYYY R',
    '  YYYYY  ',
    '   YYY   ',
    ' R     R ',
    '    R    '
  ];

  // 4 phases of 11x11 moons: 0=crescent, 1=half, 2=full, 3=crescent+star
  // Keys: H=bright rim highlight, M=silver-ivory body, S=subtle shade/maria, A=star accent
  var MOON_PHASES = [
    [
      '    HHHH   ',
      '  HHMMMS   ',
      ' HMMMS     ',
      ' HMMM      ',
      'MMMM       ',
      'MMMM       ',
      'MMMM       ',
      ' HMMM      ',
      ' HMMMS     ',
      '  SMMMMS   ',
      '    SSSS   '
    ],
    [
      '    HH     ',
      '  HHMM     ',
      ' HMMMS     ',
      ' HMMMS     ',
      'MMMMMS     ',
      'MMMMMS     ',
      'MMMMMS     ',
      ' HMMMS     ',
      ' HMMMS     ',
      '  SMMS     ',
      '    SS     '
    ],
    [
      '   HHHHH   ',
      '  HMMMMMH  ',
      ' HMMMSMMMH ',
      ' HMMSSMMMM ',
      'MMMMMMMMMMM',
      'MMMMMMMSMMM',
      'MMMMMMSSSMM',
      ' MMMMMMSSM ',
      ' MMMSMMMMM ',
      '  SMMMMMS  ',
      '   SSSSS   '
    ],
    [
      '    HHHH   ',
      '  HHMMMS   ',
      ' HMMMS     ',
      ' HMMM   A  ',
      'MMMM   AAA ',
      'MMMM    A  ',
      'MMMM       ',
      ' HMMM      ',
      ' HMMMS     ',
      '  SMMMMS   ',
      '    SSSS   '
    ]
  ];

  /* ------------------------------------------------------------------
   * Seasonal ambient sprites
   * ------------------------------------------------------------------ */

  // 5x3 dragonfly facing right (W=wings, B=body, H=head)
  var DRAGONFLY = [
    'WW W ',
    'BBBBH',
    'WW W '
  ];

  // 2 frames of 5x3 migrating geese facing right (B=body/wings, W=cheek patch)
  var GOOSE_FRAMES = [
    [
      ' BB  ',
      'BBBWB',
      '     '
    ],
    [
      '     ',
      'BBBWB',
      ' BB  '
    ]
  ];

  /* ------------------------------------------------------------------
   * Snowman sprites
   * ------------------------------------------------------------------ */

  // 7x5 jaunty top hat (K=felt, L=highlight, R=ribbon)
  var SNOWMAN_TOPHAT = [
    ' KKKKK ',
    ' KLKKK ',
    ' KLKKK ',
    ' RRRRR ',
    'KKKKKKK'
  ];

  // 7x3 striped scarf (R=red, W=white)
  var SNOWMAN_SCARF = [
    ' RWRWR ',
    '    RW ',
    '    WR '
  ];

  // 15x5 stick arms (shoulders anchored at cols 4..5 and 9..10 on row 4)
  var SNOWMAN_ARMS_IDLE = [
    '               ',
    ' B           B ',
    '  B         B  ',
    ' BBB       BBB ',
    '    BB   BB    '
  ];

  var SNOWMAN_ARMS_WAVE = [
    '            B B',
    '             B ',
    '  B         B  ',
    ' BBB       B   ',
    '    BB   BB    '
  ];

  /* ------------------------------------------------------------------
   * Holiday & seasonal prop sprites
   * ------------------------------------------------------------------ */

  // 15x22 Christmas tree (T=star, G/g=foliage, B=trunk, 1-4=ornament light slots)
  var CHRISTMAS_TREE = [
    '       T       ',
    '     TTTTT     ',
    '      TTT      ',
    '       G       ',
    '      GgG      ',
    '     G1GGG     ',
    '    GGGg2GG    ',
    '   GgG3GGG4G   ',
    '     gGGGg     ',
    '    GG1GGGg    ',
    '   GgGGGGG2G   ',
    '  G3GGGgGGG4G  ',
    ' GGGGg1GGG2GGG ',
    '    gGGGGGg    ',
    '   GG3GGGG4G   ',
    '  GgGGG1GGGGg  ',
    ' G2GGgGGGG3GGG ',
    'GGGG4GGGgGG1GGG',
    ' gGgGgGgGgGgGg ',
    '      BBB      ',
    '      BBB      ',
    '     BBBBB     '
  ];

  // 5x5 gift box (B=box, R=ribbon/bow)
  var PRESENT = [
    ' R R ',
    'BBRBB',
    'RRRRR',
    'BBRBB',
    'BBRBB'
  ];

  var PRESENT_PALETTES = [
    { B: '#dc2626', R: '#fbbf24' },
    { B: '#16a34a', R: '#ef4444' },
    { B: '#2563eb', R: '#f8fafc' }
  ];

  // 23x8 Santa sleigh + Santa + 2 reindeer + Rudolph red nose ('N')
  var SANTA_SLEIGH = [
    '  WRR        B      B  ',
    '   WWW      BB     BB  ',
    '   FWW       BBB    BBN',
    'S RRRRGGGGBBBBBGGBBBBB ',
    'SSSSSSSS   BBB    BBB  ',
    ' SSSSSS   B   B  B   B ',
    '  G  G  G              ',
    'GGGGGGGG               '
  ];

  // 7x7 faceted crystal/disco NYE ball (C=crystal, W=white glint, G=gold facet)
  var NYE_BALL = [
    '  CCC  ',
    ' CWCGC ',
    'CGCWCGC',
    'CWCGWGC',
    'CGCWCGC',
    ' CWCGC ',
    '  CCC  '
  ];

  // 4 variants of 9x8 jack-o'-lanterns: classic, shocked, cat, spooky-cyan
  var PUMPKIN_FACES = [
    // classic
    [
      '    G    ',
      '   GG    ',
      ' DDOOODD ',
      'DOYOOOYOD',
      'DOOOYOOOD',
      'DOYOYOYOD',
      'DOYYYYYOD',
      ' DDOOODD '
    ],
    // shocked
    [
      '    G    ',
      '   GG    ',
      ' DDOOODD ',
      'DOYOOOYOD',
      'DOOYYYOOD',
      'DOOYOYOOD',
      'DOOYYYOOD',
      ' DDOOODD '
    ],
    // cat
    [
      '    G    ',
      '   GG    ',
      ' DDOOODD ',
      'DOYOOOYOD',
      'DOOYOYOOD',
      'DOOOYOOOD',
      'DOYOYOYOD',
      ' DDOOODD '
    ],
    // spooky-cyan
    [
      '    G    ',
      '   GG    ',
      ' DDOOODD ',
      'DOCOOOCOD',
      'DOCCOCCOD',
      'DOCOOOCOD',
      'DOCCOCCOD',
      ' DDOOODD '
    ]
  ];

  // 2 frames of 8x9 cute pixel ghost (W=body, S=shade, E=eyes)
  var GHOST_FRAMES = [
    [
      '  WWWW  ',
      ' WWWWWW ',
      'WWWWWWWW',
      'WWEWWEWW',
      'WWEWWEWW',
      'WWWWWWWW',
      'WWWWWWWS',
      'WW WW WW',
      'S  S  S '
    ],
    [
      '  WWWW  ',
      ' WWWWWW ',
      'WWWWWWWW',
      'WWEWWEWW',
      'WWEWWEWW',
      'WWWWWWWW',
      'SWWWWWWW',
      'WW WW WW',
      ' S  S  S'
    ]
  ];

  // 2 frames of 7x4 bats (B=body/wings, E=eyes)
  var BAT_FRAMES = [
    [
      'B     B',
      'BB   BB',
      'BBEBEBB',
      '  BBB  '
    ],
    [
      '  B B  ',
      ' BBBBB ',
      'BBEBEBB',
      'B     B'
    ]
  ];

  // 15x8 witch on broomstick silhouette flying right (K=witch, B=broom)
  var WITCH_BROOM = [
    '      K        ',
    '      KK       ',
    '    KKKKKK     ',
    '      KKKK     ',
    'B   KKKKKKK    ',
    'BBBBBBBBBBBBBBB',
    'BBB  KKKK      ',
    'B     KK       '
  ];

  // 3 frames of 11x10 turkey: [walk0, walk1, gobble]
  // F=red tail, O=orange tail, Y=yellow tail tip, B=body, D=shade, R=wattle, K=eye, L=legs/beak
  var TURKEY_FRAMES = [
    // walk0
    [
      '           ',
      '  Y    BB  ',
      ' FOY  BBKB ',
      'FOFOB  BBBL',
      'FOFOB  BBR ',
      ' OBBBBBBBB ',
      '  BBDBBBBB ',
      '   DDDDDD  ',
      '    L  L   ',
      '   LL  LL  '
    ],
    // walk1
    [
      '           ',
      '           ',
      '  Y    BB  ',
      ' FOY  BBKB ',
      'FOFOB  BBBL',
      'FOFOBBBBBR ',
      '  BBDBBBBB ',
      '   DDDDDD  ',
      '   L    L  ',
      '   LL  LL  '
    ],
    // gobble (puffed tail fan)
    [
      ' YFYOY     ',
      'YFOFOFY BB ',
      'FOFOFOFBKB ',
      'FOFOBOFBBBL',
      'FOFOBBBBBRL',
      ' OBBBBBBBR ',
      '  BBDBBBBB ',
      '   DDDDDD  ',
      '    L  L   ',
      '   LL  LL  '
    ]
  ];

  // 2 flickering frames of 7x7 campfire (R=red, O=orange, Y=yellow core, B=logs)
  var CAMPFIRE_FRAMES = [
    [
      '    R  ',
      '   OR  ',
      '  OYRO ',
      ' ORYYO ',
      'ROYYYOR',
      ' BBBBB ',
      'B BBB B'
    ],
    [
      '  R    ',
      '  RO   ',
      ' ORYO  ',
      ' OYYRO ',
      'ROYYYOR',
      ' BBBBB ',
      'B BBB B'
    ]
  ];

  // 9x6 golden hay bale (Y=bright top, G=straw, D=shade, T=twine)
  var HAY_BALE = [
    ' YTYGYTY ',
    'YGTGGGTGY',
    'GGTGGGTGG',
    'GGTGGGTGG',
    'DDTDDDTDD',
    ' DDDDDDD '
  ];

  // 5x4 mini garden pumpkin (G=stem, O=orange, D=shade)
  var MINI_PUMPKIN = [
    '  G  ',
    ' OOO ',
    'DOOOD',
    ' DOD '
  ];

  // 7x6 St. Patrick's pot of gold (Y=bright gold, G=gold shade, K=cauldron, S=shine)
  var POT_OF_GOLD = [
    '  YYY  ',
    ' YGYYG ',
    ' KKKKK ',
    'KSKKKKK',
    ' KKKKK ',
    '  KKK  '
  ];

  // 5x5 Valentine pixel heart (R=red, W=highlight)
  var HEART = [
    ' R R ',
    'RWRRR',
    'RRRRR',
    ' RRR ',
    '  R  '
  ];

  /* ------------------------------------------------------------------
   * High-craft 16-bit PNG preloader (./assets/world/*.png)
   * ------------------------------------------------------------------ */

  var WORLD_PNG_KEYS = [
    'duck_classic', 'duckling', 'duck_scarf', 'duck_sunglasses',
    'duck_raincoat', 'duck_santa', 'duck_pink', 'duck_ai',
    'duck_party', 'duck_witch', 'duck_pilgrim', 'duck_leprechaun',
    'christmas_tree', 'christmas_presents', 'santa_sleigh',
    'nye_tower', 'pot_of_gold', 'val_heart',
    'pumpkin_0', 'pumpkin_1', 'pumpkin_2', 'ghost', 'witch_broom',
    'turkey_0', 'turkey_1', 'hay_bale',
    'balloon', 'owl_0', 'owl_1', 'ufo', 'bat_0', 'bat_1', 'sun', 'moon',
    'moon_0', 'moon_1', 'moon_2', 'moon_3',
    'moon_harvest_0', 'moon_harvest_1', 'moon_harvest_2', 'moon_harvest_3'
  ];

  var worldImgMap = {};
  for (var wi = 0; wi < WORLD_PNG_KEYS.length; wi++) {
    (function (k) {
      var img = new Image();
      img.decoding = 'async';
      img.src = './assets/world/' + k + '.png?v=2';
      worldImgMap[k] = img;
    })(WORLD_PNG_KEYS[wi]);
  }

  function getImg(key) {
    var img = worldImgMap[key];
    return (img && img.complete && img.naturalWidth > 0) ? img : null;
  }

  function drawImg(ctx, key, x, y, opts) {
    var img = getImg(key);
    if (!img || !ctx) return false;
    var o = opts || {};
    var w = o.w || img.naturalWidth;
    var h = o.h || img.naturalHeight;
    var ix = Math.round(x);
    var iy = Math.round(y);
    var prevA = ctx.globalAlpha;
    if (o.alpha !== undefined && o.alpha !== 1) ctx.globalAlpha = prevA * o.alpha;
    if (o.flipX || o.flipY) {
      ctx.save();
      ctx.translate(ix + (o.flipX ? w : 0), iy + (o.flipY ? h : 0));
      ctx.scale(o.flipX ? -1 : 1, o.flipY ? -1 : 1);
      ctx.drawImage(img, 0, 0, w, h);
      ctx.restore();
    } else {
      ctx.drawImage(img, ix, iy, w, h);
    }
    ctx.globalAlpha = prevA;
    return true;
  }

  window.WorldSpriteImages = {
    get: getImg,
    draw: drawImg
  };

  window.WorldSprites = {
    drawSprite: drawSprite,
    CLOUD_SHAPES: CLOUD_SHAPES,
    DUCK: DUCK,
    DUCKLING: DUCKLING,
    BALLOON: BALLOON,
    BALLOON_PALETTES: BALLOON_PALETTES,
    OWL_FRAMES: OWL_FRAMES,
    UFO: UFO,
    DUCK_HATS: DUCK_HATS,
    SUN: SUN,
    MOON_PHASES: MOON_PHASES,
    DRAGONFLY: DRAGONFLY,
    GOOSE_FRAMES: GOOSE_FRAMES,
    SNOWMAN_TOPHAT: SNOWMAN_TOPHAT,
    SNOWMAN_SCARF: SNOWMAN_SCARF,
    SNOWMAN_ARMS_IDLE: SNOWMAN_ARMS_IDLE,
    SNOWMAN_ARMS_WAVE: SNOWMAN_ARMS_WAVE,
    CHRISTMAS_TREE: CHRISTMAS_TREE,
    PRESENT: PRESENT,
    PRESENT_PALETTES: PRESENT_PALETTES,
    SANTA_SLEIGH: SANTA_SLEIGH,
    NYE_BALL: NYE_BALL,
    PUMPKIN_FACES: PUMPKIN_FACES,
    GHOST_FRAMES: GHOST_FRAMES,
    BAT_FRAMES: BAT_FRAMES,
    WITCH_BROOM: WITCH_BROOM,
    TURKEY_FRAMES: TURKEY_FRAMES,
    CAMPFIRE_FRAMES: CAMPFIRE_FRAMES,
    HAY_BALE: HAY_BALE,
    MINI_PUMPKIN: MINI_PUMPKIN,
    POT_OF_GOLD: POT_OF_GOLD,
    HEART: HEART
  };
})();
