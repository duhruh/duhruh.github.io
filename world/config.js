(function () {
  'use strict';

  var TIMES = [
    'early-morning',
    'morning',
    'mid-day',
    'afternoon',
    'sunset',
    'night',
    'midnight'
  ];

  var TIME_LABELS = {
    'early-morning': 'Early AM',
    morning: 'Morning',
    'mid-day': 'Mid-Day',
    afternoon: 'Afternoon',
    sunset: 'Sunset',
    night: 'Night',
    midnight: 'Midnight'
  };

  var SEASONS = ['spring', 'summer', 'fall', 'winter'];

  var SEASON_LABELS = {
    spring: 'Spring',
    summer: 'Summer',
    fall: 'Fall',
    winter: 'Winter'
  };

  var WEATHERS = [
    'clear',
    'partly-cloudy',
    'rain',
    'storm',
    'fog',
    'snow'
  ];

  var WEATHER_LABELS = {
    clear: 'Clear',
    'partly-cloudy': 'Cloudy',
    rain: 'Rain',
    storm: 'Storm',
    fog: 'Fog',
    snow: 'Snow'
  };

  var HOLIDAYS = [
    'none',
    'christmas',
    'new-years',
    'july-4th',
    'halloween',
    'thanksgiving',
    'valentines',
    'st-patricks',
    'april-fools'
  ];

  var HOLIDAY_LABELS = {
    none: 'None',
    christmas: 'Christmas',
    'new-years': "New Year's",
    'july-4th': '4th of July',
    halloween: 'Halloween',
    thanksgiving: 'Thanksgiving',
    valentines: "Valentine's",
    'st-patricks': "St. Patrick's",
    'april-fools': "April Fools'"
  };

  var ACTIVITIES = [
    'coffee',
    'fishing',
    'coding',
    'hammock',
    'campfire',
    'fire_coffee',
    'fireworks',
    'sleep'
  ];

  var ACTIVITY_LABELS = {
    coffee: 'Coffee',
    fishing: 'Fishing',
    coding: 'Coding',
    hammock: 'Hammock',
    campfire: 'Campfire',
    fire_coffee: 'Night Fire',
    stargazing: 'Night Fire',
    fireworks: 'Fireworks',
    sleep: 'Sleep'
  };

  var SEASON_WEATHER_WEIGHTS = {
    winter: { snow: 50, clear: 20, 'partly-cloudy': 15, rain: 10, fog: 5 },
    spring: { rain: 30, 'partly-cloudy': 25, clear: 25, storm: 10, fog: 10 },
    summer: { clear: 45, 'partly-cloudy': 25, storm: 15, rain: 10, fog: 5 },
    fall: { 'partly-cloudy': 30, rain: 25, fog: 25, clear: 15, storm: 5 }
  };

  var TIME_PALETTES = {
    'early-morning': {
      sky: ['#435585', '#68719c', '#9c83a6', '#d198a3', '#efb89e', '#fce0bb'],
      cloud: '#fde8d8',
      cloudShade: '#d9b5b4',
      horizon: '#ffebd0',
      water: ['#3d5c8c', '#5875a3', '#7f8fb3'],
      glint: '#ffe9c4',
      grassTop: '#64a15d',
      grassMid: '#518b4e',
      grassBody: '#3f7041',
      grassDark: '#315935',
      blade: '#7cb870',
      starAlpha: 0.16,
      shootingStarChance: 0,
      celestial: {
        type: 'sun',
        xFrac: 0.16,
        yFrac: 0.72,
        color: '#ffd89c',
        glow: 'rgba(255, 212, 148, 0.36)'
      },
      duckBody: '#f8d25a',
      duckShade: '#d9a633',
      duckBill: '#f26a1b',
      duckEye: '#1d2233',
      duckVisor: null,
      bird: '#364166',
      popupText: '#fff3d6'
    },
    morning: {
      sky: ['#60aef3', '#7abef7', '#98cef9', '#b6ddf9', '#d2ebfb', '#eaf5fd'],
      cloud: '#fdfefe',
      cloudShade: '#d4e8fa',
      horizon: '#f7fbff',
      water: ['#437ee0', '#548ee8', '#6da3f0'],
      glint: '#e1f2ff',
      grassTop: '#76c55b',
      grassMid: '#62ae4a',
      grassBody: '#508941',
      grassDark: '#417435',
      blade: '#8ad46d',
      starAlpha: 0,
      shootingStarChance: 0,
      celestial: {
        type: 'sun',
        xFrac: 0.24,
        yFrac: 0.34,
        color: '#fff2a6',
        glow: 'rgba(255, 240, 158, 0.30)'
      },
      duckBody: '#ffd93d',
      duckShade: '#e8b61e',
      duckBill: '#f97316',
      duckEye: '#1c2a3a',
      duckVisor: null,
      bird: '#345882',
      popupText: '#1c3554'
    },
    'mid-day': {
      sky: ['#78bdf6', '#8dc9f9', '#a6d6fb', '#c0e3fc', '#d8eefc', '#edf7fe'],
      cloud: '#ffffff',
      cloudShade: '#d9ecfc',
      horizon: '#f7fcff',
      water: ['#4b86e8', '#5b95ee', '#72a7f3'],
      glint: '#d8f0ff',
      grassTop: '#7cc95c',
      grassMid: '#68b34b',
      grassBody: '#558f43',
      grassDark: '#477b38',
      blade: '#90d86e',
      starAlpha: 0,
      shootingStarChance: 0,
      celestial: {
        type: 'sun',
        xFrac: 0.52,
        yFrac: 0.14,
        color: '#fff5b0',
        glow: 'rgba(255, 242, 160, 0.32)'
      },
      duckBody: '#ffd93d',
      duckShade: '#e8b61e',
      duckBill: '#f97316',
      duckEye: '#1c2a3a',
      duckVisor: null,
      bird: '#365b85',
      popupText: '#173252'
    },
    afternoon: {
      sky: ['#5c9fe8', '#77b3ef', '#97c7f5', '#b8d7f6', '#d9e7f4', '#f4ecd9'],
      cloud: '#fffaf0',
      cloudShade: '#dfd9cf',
      horizon: '#fff3da',
      water: ['#4478d6', '#5689e0', '#709eea'],
      glint: '#fff0c7',
      grassTop: '#76bd52',
      grassMid: '#62a643',
      grassBody: '#4f853b',
      grassDark: '#3f6f30',
      blade: '#8ad064',
      starAlpha: 0,
      shootingStarChance: 0,
      celestial: {
        type: 'sun',
        xFrac: 0.78,
        yFrac: 0.34,
        color: '#ffea94',
        glow: 'rgba(255, 224, 128, 0.34)'
      },
      duckBody: '#ffd43b',
      duckShade: '#e0ab1c',
      duckBill: '#f97316',
      duckEye: '#1f2937',
      duckVisor: null,
      bird: '#354f78',
      popupText: '#2c344a'
    },
    sunset: {
      sky: ['#1c1836', '#31234a', '#4f2e58', '#75395d', '#a14b5d', '#c76859'],
      cloud: '#f6c7b6',
      cloudShade: '#c67d7b',
      horizon: '#ffd8b0',
      water: ['#36305e', '#503d6e', '#7c4c6f'],
      glint: '#ffd59c',
      grassTop: '#567a4e',
      grassMid: '#3f5f42',
      grassBody: '#2d4736',
      grassDark: '#23382b',
      blade: '#6d965f',
      starAlpha: 0.45,
      shootingStarChance: 0,
      celestial: {
        type: 'sun',
        xFrac: 0.84,
        yFrac: 0.74,
        color: '#ffb06b',
        glow: 'rgba(255, 160, 92, 0.38)'
      },
      duckBody: '#f5cb5c',
      duckShade: '#cf9938',
      duckBill: '#ea580c',
      duckEye: '#1c1528',
      duckVisor: null,
      bird: '#241a35',
      popupText: '#ffecd1'
    },
    night: {
      sky: ['#070d1a', '#0c1528', '#12203a', '#192c4e', '#223a61', '#2d4973'],
      cloud: '#2e456b',
      cloudShade: '#203252',
      horizon: '#5579a8',
      water: ['#0f2140', '#162f58', '#1f3f6e'],
      glint: '#8ec0f8',
      grassTop: '#24453a',
      grassMid: '#1b362f',
      grassBody: '#142925',
      grassDark: '#0f201d',
      blade: '#336150',
      starAlpha: 0.95,
      shootingStarChance: 0.015,
      celestial: {
        type: 'moon',
        xFrac: 0.78,
        yFrac: 0.18,
        color: '#f2efd8',
        glow: 'rgba(210, 226, 255, 0.28)'
      },
      duckBody: '#d9bd6a',
      duckShade: '#a38945',
      duckBill: '#c25e2a',
      duckEye: '#0d1526',
      duckVisor: null,
      bird: '#7aa4d6',
      popupText: '#dbeafe'
    },
    midnight: {
      sky: ['#03060f', '#060b19', '#091125', '#0e1a35', '#142447', '#1c315a'],
      cloud: '#1d2d4b',
      cloudShade: '#131f36',
      horizon: '#344f7a',
      water: ['#081226', '#0c1a36', '#12264b'],
      glint: '#7aa8e8',
      grassTop: '#172e29',
      grassMid: '#112422',
      grassBody: '#0c1a1a',
      grassDark: '#081314',
      blade: '#23453c',
      starAlpha: 1,
      shootingStarChance: 0.08,
      celestial: {
        type: 'moon',
        xFrac: 0.50,
        yFrac: 0.14,
        color: '#f6f4e6',
        glow: 'rgba(200, 220, 255, 0.34)'
      },
      duckBody: '#c9ae60',
      duckShade: '#917a3d',
      duckBill: '#b35524',
      duckEye: '#090e1a',
      duckVisor: null,
      bird: '#6b94c9',
      popupText: '#e0ecff'
    },
    ai: {
      sky: ['#040a12', '#071220', '#0b1b2f', '#10243d', '#142e4b', '#183755'],
      cloud: 'rgba(56, 242, 200, 0.14)',
      cloudShade: 'rgba(56, 242, 200, 0.06)',
      horizon: '#38f2c8',
      water: ['#071929', '#0a2338', '#0d2e47'],
      glint: '#38f2c8',
      grassTop: '#163547',
      grassMid: '#112a3a',
      grassBody: '#0c202d',
      grassDark: '#091822',
      blade: '#266b78',
      starAlpha: 0.85,
      shootingStarChance: 0,
      celestial: {
        type: 'none',
        xFrac: 0.50,
        yFrac: 0.18,
        color: null,
        glow: null
      },
      duckBody: '#7ba7cc',
      duckShade: '#4a7296',
      duckBill: '#e84855',
      duckEye: '#08111e',
      duckVisor: '#38f2c8',
      bird: '#38f2c8',
      popupText: '#7bfbe0'
    }
  };

  var SEASON_TERRAIN = {
    spring: {
      dawn: {
        grassTop: '#78b86a',
        grassMid: '#62a057',
        grassBody: '#4c8347',
        grassDark: '#3b6a39',
        blade: '#96d083',
        water: ['#42699c', '#5a82b2', '#829ec0'],
        glint: '#ffe8d6'
      },
      day: {
        grassTop: '#8ad468',
        grassMid: '#73bc55',
        grassBody: '#5d9b48',
        grassDark: '#4b823c',
        blade: '#a4e380',
        water: ['#4488e8', '#5698ee', '#72adf5'],
        glint: '#e3f5ff'
      },
      sunset: {
        grassTop: '#648957',
        grassMid: '#4c6d49',
        grassBody: '#38543d',
        grassDark: '#2b4230',
        blade: '#7ea66c',
        water: ['#383868', '#534579', '#815678'],
        glint: '#ffdcb0'
      },
      night: {
        grassTop: '#285240',
        grassMid: '#1f4135',
        grassBody: '#16312a',
        grassDark: '#102521',
        blade: '#3b7058',
        water: ['#102546', '#183460', '#214576'],
        glint: '#96ccfa'
      }
    },
    summer: {
      dawn: {
        grassTop: '#5c9f52',
        grassMid: '#4a8843',
        grassBody: '#386c36',
        grassDark: '#2c562c',
        blade: '#74b767',
        water: ['#386299', '#4f7cb0', '#7395bb'],
        glint: '#ffebc7'
      },
      day: {
        grassTop: '#62ba4c',
        grassMid: '#4ea33b',
        grassBody: '#3e8433',
        grassDark: '#316d2a',
        blade: '#78cf5e',
        water: ['#347ce6', '#4690ee', '#62a6f6'],
        glint: '#d6f2ff'
      },
      sunset: {
        grassTop: '#4c7544',
        grassMid: '#395c38',
        grassBody: '#28452e',
        grassDark: '#1e3524',
        blade: '#639156',
        water: ['#2f3366', '#473e75', '#734d73'],
        glint: '#ffd394'
      },
      night: {
        grassTop: '#1f4534',
        grassMid: '#173629',
        grassBody: '#102821',
        grassDark: '#0b1e19',
        blade: '#2f6148',
        water: ['#0c2244', '#13305c', '#1c4074'],
        glint: '#84bbf8'
      }
    },
    fall: {
      dawn: {
        grassTop: '#a68249',
        grassMid: '#8d693c',
        grassBody: '#705131',
        grassDark: '#593f27',
        blade: '#bf9b5c',
        water: ['#4b5882', '#646d94', '#8b83a0'],
        glint: '#ffe0b3'
      },
      day: {
        grassTop: '#c48f42',
        grassMid: '#ad7835',
        grassBody: '#8d5f2d',
        grassDark: '#734b24',
        blade: '#dba655',
        water: ['#4574be', '#5885ca', '#749ad6'],
        glint: '#ffe8bf'
      },
      sunset: {
        grassTop: '#7d5336',
        grassMid: '#63402c',
        grassBody: '#4b2f23',
        grassDark: '#3b241b',
        blade: '#9a6842',
        water: ['#3a2c54', '#583962', '#874962'],
        glint: '#ffcb8c'
      },
      night: {
        grassTop: '#3a2d24',
        grassMid: '#2d231e',
        grassBody: '#211917',
        grassDark: '#191312',
        blade: '#524031',
        water: ['#131f3a', '#1b2b4e', '#263b64'],
        glint: '#d9b589'
      }
    },
    winter: {
      dawn: {
        grassTop: '#b7c7d6',
        grassMid: '#96aac0',
        grassBody: '#687e99',
        grassDark: '#51657d',
        blade: '#d4e1ed',
        water: ['#46658c', '#5f7ea3', '#849cb8'],
        glint: '#f7ece6'
      },
      day: {
        grassTop: '#dceaf5',
        grassMid: '#b9cee0',
        grassBody: '#7b99b5',
        grassDark: '#5f7b96',
        blade: '#eef6fc',
        water: ['#4e82c4', '#6395d1', '#82aee0'],
        glint: '#f0f8ff'
      },
      sunset: {
        grassTop: '#9c9ab5',
        grassMid: '#7d7a99',
        grassBody: '#555473',
        grassDark: '#41405b',
        blade: '#bfb9d1',
        water: ['#3c3d69', '#564d7d', '#826387'],
        glint: '#ffdfcc'
      },
      night: {
        grassTop: '#4e6685',
        grassMid: '#3a506d',
        grassBody: '#253852',
        grassDark: '#1a2a40',
        blade: '#6d88ab',
        water: ['#132440', '#1b3154', '#26426d'],
        glint: '#b8d8ff'
      }
    }
  };

  var SNOW_COLORS = {
    dawn: { snowTop: '#f5e8ea', snowShade: '#c7b8c9' },
    day: { snowTop: '#f4f9ff', snowShade: '#c2d6ea' },
    sunset: { snowTop: '#e8ced1', snowShade: '#9d88a8' },
    night: { snowTop: '#9cb6d4', snowShade: '#567091' }
  };

  var FOG_COLORS = {
    dawn: '#dec8cf',
    day: '#d9e3eb',
    sunset: '#947380',
    night: '#283852'
  };

  var FLOWER_COLORS = ['#f9a8d4', '#fde68a', '#bae6fd', '#ddd6fe', '#fff7ed'];
  var LEAF_COLORS = ['#dc2626', '#ea580c', '#f59e0b', '#eab308', '#b45309'];

  var ENCOUNTERS_HUMAN = [
    'A wild side-project appeared!',
    'Found a Rare Candy!',
    'A wild segfault fled!',
    'Caught a Shiny goroutine!',
    'You found a stray semicolon.'
  ];

  var ENCOUNTERS_AI = [
    'Wild hallucination neutralized!',
    'Auto-merged on Friday!',
    'Tests passed on the first try.',
    'Co-authored a suspicious diff!',
    'Context window refreshed.'
  ];

  var SEASON_ENCOUNTERS = {
    spring: [
      'A wild pollen cloud appeared!',
      'Found a freshly sprouted commit!',
      'Spring-cleaned 400 lines of legacy code.'
    ],
    summer: [
      'A wild cicada began humming!',
      'Shipped before the ice cream melted!',
      'CPU fan entered jet-engine mode.'
    ],
    fall: [
      'A wild pumpkin spice latt\u00e9 appeared!',
      'Swept up some fallen dependencies.',
      'Found a crisp autumn stack trace.'
    ],
    winter: [
      'A wild snowflake landed on the bill!',
      'Compiled faster to stay warm.',
      'Cache hit rate dropped to freezing.'
    ]
  };

  var HOLIDAY_ENCOUNTERS = {
    christmas: [
      'Santa pushed straight to main!',
      'Found a wrapped pull request!',
      'A wild candy cane appeared!'
    ],
    'new-years': [
      'Time to bump the copyright year!',
      'Resolved a merge conflict with 2025.',
      'A wild confetti burst appeared!'
    ],
    'july-4th': [
      'A wild sparkler fizzed overhead!',
      'Declared independence from node_modules!',
      'Launched fireworks into prod.'
    ],
    halloween: [
      'A wild ghost process appeared!',
      'Found a spooky undefined reference!',
      'Trick or treat: 0 warnings!'
    ],
    thanksgiving: [
      'Grateful for green CI checks!',
      'A wild gravy train rolled by!',
      'Second helpings of RAM discovered.'
    ],
    valentines: [
      'A wild heart-shaped commit appeared!',
      'Left a sweet note in CHANGELOG.md.',
      'Paired programming date unlocked!'
    ],
    'st-patricks': [
      'Found a four-leaf clover in git bisect!',
      'Lucky build passed without retries!',
      'Chasing a rainbow gradient.'
    ],
    'april-fools': [
      'Replaced all spaces with tabs (jk)!',
      'A wild rubber duck took over prod!',
      'Error 418: I am a teapot.'
    ]
  };

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function imul32(a, b) {
    if (typeof Math.imul === 'function') {
      return Math.imul(a, b);
    }
    var ah = (a >>> 16) & 0xffff;
    var al = a & 0xffff;
    var bh = (b >>> 16) & 0xffff;
    var bl = b & 0xffff;
    return ((al * bl) + (((ah * bl + al * bh) << 16) >>> 0)) | 0;
  }

  function hashString(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = imul32(h, 16777619);
    }
    // Murmur3-style avalanche finalizer for even distribution across adjacent keys
    h ^= h >>> 16;
    h = imul32(h, 0x85ebca6b);
    h ^= h >>> 13;
    h = imul32(h, 0xc2b2ae35);
    h ^= h >>> 16;
    return h >>> 0;
  }

  function isHexColor(c) {
    return typeof c === 'string' && /^#[0-9a-fA-F]{6}$/.test(c);
  }

  function hexToRgb(hex) {
    var n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function clampByte(v) {
    return v < 0 ? 0 : (v > 255 ? 255 : Math.round(v));
  }

  function rgbToHex(r, g, b) {
    return (
      '#' +
      ((1 << 24) + (clampByte(r) << 16) + (clampByte(g) << 8) + clampByte(b))
        .toString(16)
        .slice(1)
    );
  }

  function mixColor(a, b, t) {
    if (!isHexColor(a) || !isHexColor(b)) return a;
    var ca = hexToRgb(a);
    var cb = hexToRgb(b);
    return rgbToHex(
      ca[0] + (cb[0] - ca[0]) * t,
      ca[1] + (cb[1] - ca[1]) * t,
      ca[2] + (cb[2] - ca[2]) * t
    );
  }

  function desaturateColor(color, amount) {
    if (!isHexColor(color)) return color;
    var rgb = hexToRgb(color);
    var gray = rgb[0] * 0.299 + rgb[1] * 0.587 + rgb[2] * 0.114;
    return rgbToHex(
      rgb[0] + (gray - rgb[0]) * amount,
      rgb[1] + (gray - rgb[1]) * amount,
      rgb[2] + (gray - rgb[2]) * amount
    );
  }

  function darkenColor(color, amount) {
    return mixColor(color, '#0d131d', amount);
  }

  function brightenColor(color, amount) {
    return mixColor(color, '#ffffff', amount);
  }

  function shiftSkyList(list, fn) {
    var out = new Array(list.length);
    for (var i = 0; i < list.length; i++) {
      out[i] = fn(list[i], i, list.length);
    }
    return out;
  }

  function getTimeOfDay(date) {
    var d = date || new Date();
    var hm = d.getHours() + d.getMinutes() / 60;
    if (hm >= 5.0 && hm < 7.0) return 'early-morning';
    if (hm >= 7.0 && hm < 11.0) return 'morning';
    if (hm >= 11.0 && hm < 15.0) return 'mid-day';
    if (hm >= 15.0 && hm < 17.5) return 'afternoon';
    if (hm >= 17.5 && hm < 20.0) return 'sunset';
    if (hm >= 20.0 && hm < 23.5) return 'night';
    return 'midnight';
  }

  function getSeason(date) {
    var d = date || new Date();
    var m = d.getMonth();
    if (m >= 2 && m <= 4) return 'spring';
    if (m >= 5 && m <= 7) return 'summer';
    if (m >= 8 && m <= 10) return 'fall';
    return 'winter';
  }

  function getHoliday(date) {
    var dt = date || new Date();
    var y = dt.getFullYear();
    var m = dt.getMonth() + 1;
    var d = dt.getDate();

    if (m === 12 && d >= 19 && d <= 26) return 'christmas';
    if ((m === 12 && d >= 28) || (m === 1 && d <= 2)) return 'new-years';
    if (m === 7 && d >= 3 && d <= 5) return 'july-4th';
    if ((m === 10 && d >= 24) || (m === 11 && d === 1)) return 'halloween';

    var nov1Dow = new Date(y, 10, 1).getDay();
    var firstThu = 1 + ((4 - nov1Dow + 7) % 7);
    var tgDay = firstThu + 21;
    if (m === 11 && d >= tgDay - 3 && d <= tgDay + 3) return 'thanksgiving';

    if (m === 2 && d === 14) return 'valentines';
    if (m === 3 && d === 17) return 'st-patricks';
    if (m === 4 && d === 1) return 'april-fools';
    return 'none';
  }

  function getSeededWeather(season, date) {
    var dt = date || new Date();
    var s = SEASON_WEATHER_WEIGHTS[season] ? season : getSeason(dt);
    var weights = SEASON_WEATHER_WEIGHTS[s];
    var block = Math.floor(dt.getHours() / 3);
    var seed =
      dt.getFullYear() + '-' +
      pad2(dt.getMonth() + 1) + '-' +
      pad2(dt.getDate()) + '-' +
      block + '-' + s;

    var total = 0;
    var i;
    for (i = 0; i < WEATHERS.length; i++) {
      total += weights[WEATHERS[i]] || 0;
    }
    if (total <= 0) return 'clear';

    var target = (hashString(seed) / 4294967296) * total;
    var acc = 0;
    for (i = 0; i < WEATHERS.length; i++) {
      var w = WEATHERS[i];
      var weight = weights[w] || 0;
      if (weight <= 0) continue;
      acc += weight;
      if (target < acc) return w;
    }
    return 'clear';
  }

  function isDarkTime(time) {
    return time === 'sunset' || time === 'night' || time === 'midnight';
  }

  function isNightTime(time) {
    return time === 'night' || time === 'midnight';
  }

  function getBrightnessBucket(time) {
    if (time === 'early-morning') return 'dawn';
    if (time === 'sunset') return 'sunset';
    if (time === 'night' || time === 'midnight') return 'night';
    return 'day';
  }

  function cloneCelestial(c) {
    if (!c) {
      return { type: 'none', xFrac: 0.5, yFrac: 0.2, color: null, glow: null };
    }
    var out = {
      type: c.type,
      xFrac: c.xFrac,
      yFrac: c.yFrac,
      color: c.color,
      glow: c.glow
    };
    if (c.size) out.size = c.size;
    return out;
  }

  function getComposedPalette(time, season, weather, holiday, isAI) {
    var tKey = TIME_PALETTES[time] && time !== 'ai' ? time : 'mid-day';
    var sKey = SEASON_TERRAIN[season] ? season : 'summer';
    var wKey = weather || 'clear';
    var hKey = holiday || 'none';
    var bucket = getBrightnessBucket(tKey);

    var base = isAI ? TIME_PALETTES.ai : TIME_PALETTES[tKey];
    var p = {
      sky: base.sky.slice(),
      cloud: base.cloud,
      cloudShade: base.cloudShade,
      horizon: base.horizon,
      water: base.water.slice(),
      glint: base.glint,
      grassTop: base.grassTop,
      grassMid: base.grassMid,
      grassBody: base.grassBody,
      grassDark: base.grassDark,
      blade: base.blade,
      starAlpha: base.starAlpha,
      shootingStarChance: base.shootingStarChance || 0,
      celestial: cloneCelestial(base.celestial),
      duckBody: base.duckBody,
      duckShade: base.duckShade,
      duckBill: base.duckBill,
      duckEye: base.duckEye,
      duckVisor: base.duckVisor,
      bird: base.bird,
      popupText: base.popupText,
      snowTop: SNOW_COLORS[bucket].snowTop,
      snowShade: SNOW_COLORS[bucket].snowShade,
      flowerColors: sKey === 'spring' ? FLOWER_COLORS.slice() : [],
      leafColors: sKey === 'fall' ? LEAF_COLORS.slice() : [],
      auroraAlpha: sKey === 'winter'
        ? (tKey === 'midnight' ? 0.55 : (tKey === 'night' ? 0.38 : 0))
        : 0,
      fogColor: isAI ? '#0f2b3d' : FOG_COLORS[bucket]
    };

    // Seasonal terrain & water palettes
    if (!isAI) {
      var st = SEASON_TERRAIN[sKey][bucket];
      p.grassTop = st.grassTop;
      p.grassMid = st.grassMid;
      p.grassBody = st.grassBody;
      p.grassDark = st.grassDark;
      p.blade = st.blade;
      p.water = st.water.slice();
      p.glint = st.glint;

      if (sKey === 'winter') {
        p.sky = shiftSkyList(p.sky, function (c) {
          return mixColor(c, bucket === 'night' ? '#1c3252' : '#d6e6f5', bucket === 'night' ? 0.14 : 0.18);
        });
        p.horizon = mixColor(p.horizon, bucket === 'night' ? '#4d6f99' : '#edf6ff', 0.22);
      }
    }

    // Weather atmospheric shifts
    if (wKey === 'rain') {
      if (!isAI) {
        p.sky = shiftSkyList(p.sky, function (c) {
          return darkenColor(desaturateColor(c, 0.36), bucket === 'night' ? 0.14 : 0.16);
        });
        p.water = shiftSkyList(p.water, function (c) {
          return darkenColor(desaturateColor(c, 0.30), 0.10);
        });
        p.cloud = darkenColor(desaturateColor(p.cloud, 0.30), 0.24);
        p.cloudShade = darkenColor(desaturateColor(p.cloudShade, 0.30), 0.28);
        p.horizon = mixColor(desaturateColor(p.horizon, 0.35), p.fogColor, 0.25);
        p.glint = desaturateColor(p.glint, 0.25);
      }
      p.starAlpha *= 0.25;
      p.shootingStarChance = 0;
    } else if (wKey === 'storm') {
      if (!isAI) {
        p.sky = shiftSkyList(p.sky, function (c) {
          return darkenColor(desaturateColor(c, 0.55), bucket === 'night' ? 0.28 : 0.36);
        });
        p.water = shiftSkyList(p.water, function (c) {
          return darkenColor(desaturateColor(c, 0.45), 0.24);
        });
        p.cloud = darkenColor(desaturateColor(p.cloud, 0.40), 0.42);
        p.cloudShade = darkenColor(desaturateColor(p.cloudShade, 0.40), 0.48);
        p.horizon = darkenColor(desaturateColor(p.horizon, 0.50), 0.30);
        p.glint = desaturateColor(p.glint, 0.45);
      }
      p.starAlpha *= 0.08;
      p.shootingStarChance = 0;
      p.auroraAlpha *= 0.25;
    } else if (wKey === 'fog') {
      if (!isAI) {
        p.sky = shiftSkyList(p.sky, function (c, idx, len) {
          var t = 0.22 + (idx / (len - 1)) * 0.42;
          return mixColor(desaturateColor(c, 0.25), p.fogColor, t);
        });
        p.horizon = mixColor(p.horizon, p.fogColor, 0.65);
        p.cloud = mixColor(p.cloud, p.fogColor, 0.45);
        p.cloudShade = mixColor(p.cloudShade, p.fogColor, 0.35);
        p.water = shiftSkyList(p.water, function (c) {
          return mixColor(desaturateColor(c, 0.20), p.fogColor, 0.28);
        });
      }
      p.starAlpha *= 0.20;
      p.shootingStarChance = 0;
      p.auroraAlpha *= 0.35;
    } else if (wKey === 'snow') {
      if (!isAI) {
        var winterTint = bucket === 'night' ? '#3d587a' : (bucket === 'sunset' ? '#c8b8cc' : '#e6f1fa');
        p.sky = shiftSkyList(p.sky, function (c) {
          return mixColor(desaturateColor(c, 0.22), winterTint, 0.28);
        });
        p.horizon = mixColor(p.horizon, winterTint, 0.38);
        p.cloud = mixColor(p.cloud, '#eef5fc', 0.30);
        p.cloudShade = mixColor(p.cloudShade, '#c2d3e6', 0.25);
        p.water = shiftSkyList(p.water, function (c) {
          return mixColor(c, winterTint, 0.16);
        });
        p.snowTop = brightenColor(SNOW_COLORS[bucket].snowTop, 0.12);
        p.snowShade = mixColor(SNOW_COLORS[bucket].snowShade, winterTint, 0.20);
      }
      p.starAlpha *= 0.45;
      p.shootingStarChance *= 0.35;
    } else if (wKey === 'partly-cloudy') {
      p.starAlpha *= 0.65;
    }

    // Holiday tweaks
    if (!isAI) {
      if (hKey === 'halloween' && isDarkTime(tKey)) {
        p.celestial.type = 'moon';
        p.celestial.color = '#fb923c';
        p.celestial.glow = 'rgba(251, 146, 60, 0.46)';
        p.celestial.size = 'large';
        if (tKey === 'sunset') {
          p.celestial.xFrac = 0.78;
          p.celestial.yFrac = 0.28;
        }
        p.horizon = mixColor(p.horizon, '#7e48b8', 0.34);
        p.glint = mixColor(p.glint, '#fb923c', 0.28);
      } else if (hKey === 'new-years' && isNightTime(tKey)) {
        p.glint = '#fde68a';
      } else if (hKey === 'st-patricks') {
        p.grassTop = mixColor(p.grassTop, '#34d399', 0.22);
        p.grassMid = mixColor(p.grassMid, '#22c55e', 0.18);
        p.blade = mixColor(p.blade, '#6ee7b7', 0.22);
      } else if (hKey === 'valentines') {
        p.horizon = mixColor(p.horizon, '#f9a8d4', 0.14);
        p.glint = mixColor(p.glint, '#fbcfe8', 0.20);
      } else if (hKey === 'july-4th' && isNightTime(tKey)) {
        p.glint = mixColor(p.glint, '#fef08a', 0.25);
      }
    } else if (hKey === 'new-years' && isNightTime(tKey)) {
      p.glint = '#fde68a';
    } else if (hKey === 'halloween' && isDarkTime(tKey)) {
      p.horizon = mixColor(p.horizon, '#a855f7', 0.24);
    }

    return p;
  }

  function getEncounterPool(season, holiday, isAI) {
    var pool = [];
    if (holiday && holiday !== 'none' && HOLIDAY_ENCOUNTERS[holiday]) {
      pool = pool.concat(HOLIDAY_ENCOUNTERS[holiday]);
    }
    if (season && SEASON_ENCOUNTERS[season]) {
      pool = pool.concat(SEASON_ENCOUNTERS[season]);
    }
    pool = pool.concat(isAI ? ENCOUNTERS_AI : ENCOUNTERS_HUMAN);
    return pool;
  }

  var WorldConfig = {
    TIMES: TIMES,
    TIME_LABELS: TIME_LABELS,
    SEASONS: SEASONS,
    SEASON_LABELS: SEASON_LABELS,
    WEATHERS: WEATHERS,
    WEATHER_LABELS: WEATHER_LABELS,
    HOLIDAYS: HOLIDAYS,
    HOLIDAY_LABELS: HOLIDAY_LABELS,
    ACTIVITIES: ACTIVITIES,
    ACTIVITY_LABELS: ACTIVITY_LABELS,
    SEASON_WEATHER_WEIGHTS: SEASON_WEATHER_WEIGHTS,
    TIME_PALETTES: TIME_PALETTES,
    getTimeOfDay: getTimeOfDay,
    getSeason: getSeason,
    getHoliday: getHoliday,
    getSeededWeather: getSeededWeather,
    isDarkTime: isDarkTime,
    isNightTime: isNightTime,
    getBrightnessBucket: getBrightnessBucket,
    getComposedPalette: getComposedPalette,
    getEncounterPool: getEncounterPool
  };

  if (typeof window !== 'undefined') {
    window.WorldConfig = WorldConfig;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = WorldConfig;
  }
})();
