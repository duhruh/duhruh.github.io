(function () {
  'use strict';

  var PIXEL = 4;
  var SKY_CYCLE = ['day', 'sunset', 'night'];
  var KONAMI = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'b', 'a'
  ];

  var BIO_HUMAN = 'Senior Software Engineer. I make things and hack on open source \u2014 currently building at Google.';
  var BIO_AI = 'Professional Prompt Engineer. Simultaneously reviewing code, drafting docs, triaging email, and shipping software \u2014 all without drinking coffee.';
  var SUPPORT_SUB_HUMAN = 'If my open-source projects, tools, or notes saved you time, a small tip helps keep the late-night builds going.';
  var SUPPORT_SUB_AI = 'Buy human David a coffee \u2014 the commit bot runs on tokens, not caffeine.';

  var PGP_FP_HEX = '60F4A2597C4CA693634AD8514168B590F23D8236';
  var PGP_FP_FORMATTED = '60F4 A259 7C4C A693 634A D851 4168 B590 F23D 8236';
  var PGP_CURL_CMD = 'curl -sL https://duhruh.me/me.pub | gpg --import';
  var KOFI_URL = 'https://ko-fi.com/duhruh';

  var PALETTES = {
    day: {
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
      duckBody: '#ffd93d',
      duckShade: '#e8b61e',
      duckBill: '#f97316',
      duckEye: '#1c2a3a',
      duckVisor: null,
      bird: '#365b85',
      meteor: '#ffffff'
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
      duckBody: '#f5cb5c',
      duckShade: '#cf9938',
      duckBill: '#ea580c',
      duckEye: '#1c1528',
      duckVisor: null,
      bird: '#241a35',
      meteor: '#ffe3a8'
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
      duckBody: '#d9bd6a',
      duckShade: '#a38945',
      duckBill: '#c25e2a',
      duckEye: '#0d1526',
      duckVisor: null,
      bird: '#7aa4d6',
      meteor: '#d6e9ff'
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
      duckBody: '#7ba7cc',
      duckShade: '#4a7296',
      duckBill: '#e84855',
      duckEye: '#08111e',
      duckVisor: '#38f2c8',
      bird: '#38f2c8',
      meteor: '#38f2c8'
    }
  };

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

  var DUCK_SPRITE = [
    '   YYY   ',
    '  YYEYYOO',
    '  YYYYY  ',
    ' YYYYYYY ',
    'YYYYYYYY ',
    ' SSSSSSS '
  ];

  var canvas = document.getElementById('world');
  var ctx = canvas.getContext('2d');
  var stageEl = document.querySelector('.stage');
  var skyToggle = document.getElementById('skyToggle');
  var avatarFlip = document.getElementById('avatarFlip');
  var modeBadge = document.getElementById('modeBadge');
  var bioText = document.getElementById('bioText');
  var bioHint = document.getElementById('bioHint');
  var toastEl = document.getElementById('toast');
  var ultBadge = document.getElementById('ultBadge');

  var viewHome = document.getElementById('view-home');
  var viewBlog = document.getElementById('view-blog');
  var viewPost = document.getElementById('view-post');
  var viewResume = document.getElementById('view-resume');
  var viewPgp = document.getElementById('view-pgp');
  var viewSupport = document.getElementById('view-support');

  var supportSubEl = document.getElementById('supportSub');
  var copyKofiBtn = document.getElementById('copyKofiBtn');

  var blogListEl = document.getElementById('blogList');
  var postHeaderEl = document.getElementById('postHeader');
  var postBodyEl = document.getElementById('postBody');
  var postSourceLink = document.getElementById('postSourceLink');
  var printResumeBtn = document.getElementById('printResumeBtn');

  var pgpIdenticon = document.getElementById('pgpIdenticon');
  var pgpFpButton = document.getElementById('pgpFpButton');
  var copyPgpKeyBtn = document.getElementById('copyPgpKeyBtn');
  var copyPgpFpBtn = document.getElementById('copyPgpFpBtn');
  var copyPgpCurlBtn = document.getElementById('copyPgpCurlBtn');
  var pgpRawDetails = document.getElementById('pgpRawDetails');
  var pgpRawBlock = document.getElementById('pgpRawBlock');

  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var logicalW = 320;
  var logicalH = 200;
  var horizonY = 172;
  var waterH = 12;
  var grassY = 184;

  var currentTheme = document.documentElement.getAttribute('data-theme') || 'day';
  var savedSkyTheme = SKY_CYCLE.indexOf(currentTheme) !== -1 ? currentTheme : 'day';
  var isAI = currentTheme === 'ai';
  var activeRoute = 'home';

  var clouds = [];
  var stars = [];
  var birds = [];
  var meteors = [];
  var particles = [];
  var popups = [];
  var grassBlades = [];
  var glints = [];

  var duck = {
    x: 40,
    dir: 1,
    speed: 6.5,
    boostTimer: 0,
    hopTime: 0,
    bobPhase: 0,
    hoverCooldown: 0
  };

  var rustleCount = 0;
  var lastRustleTile = -1;
  var encounterCooldown = 0;
  var encounterIndex = 0;
  var encounterAlert = null;

  var konamiIdx = 0;
  var ultReady = false;
  var toastTimer = null;
  var audioCtx = null;

  var bioAnimId = 0;
  var cachedPgpKey = null;
  var identiconAnimId = 0;
  var cachedPostsIndex = null;
  var postsIndexPromise = null;
  var cachedPostContent = {};
  var postLoadToken = 0;

  var rafId = null;
  var lastTs = 0;
  var elapsed = 0;
  var gridOffset = 0;
  var paused = false;

  // --- Utilities ---
  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function copyToClipboard(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(okMsg || 'Copied!', 2000);
      }).catch(function () {
        fallbackCopy(text, okMsg);
      });
    } else {
      fallbackCopy(text, okMsg);
    }
  }

  function fallbackCopy(text, okMsg) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(okMsg || 'Copied!', 2000);
    } catch (e) {
      showToast('Copy failed', 1800);
    }
  }

  // --- Tiny Web Audio retro helper (lazy, user-gesture safe) ---
  function getAudioCtx() {
    if (audioCtx) return audioCtx;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
      return audioCtx;
    } catch (e) {
      return null;
    }
  }

  function playTone(freqStart, freqEnd, duration, type, gainPeak) {
    try {
      var ac = getAudioCtx();
      if (!ac) return;
      if (ac.state === 'suspended') {
        ac.resume().catch(function () {});
      }
      var now = ac.currentTime;
      var osc = ac.createOscillator();
      var gain = ac.createGain();
      osc.type = type || 'square';
      osc.frequency.setValueAtTime(freqStart, now);
      if (freqEnd && freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(freqEnd, now + duration);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainPeak || 0.035, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (e) {
      // Ignore audio errors
    }
  }

  function playQuack() {
    playTone(540, 310, 0.09, 'square', 0.03);
    setTimeout(function () {
      playTone(480, 260, 0.11, 'square', 0.025);
    }, 85);
  }

  function playFlipChime(toAI) {
    if (toAI) {
      playTone(392, 392, 0.08, 'triangle', 0.035);
      setTimeout(function () { playTone(587.33, 587.33, 0.14, 'triangle', 0.035); }, 70);
    } else {
      playTone(523.25, 523.25, 0.08, 'triangle', 0.03);
      setTimeout(function () { playTone(392, 392, 0.13, 'triangle', 0.03); }, 70);
    }
  }

  function playUltArpeggio() {
    var notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach(function (n, i) {
      setTimeout(function () {
        playTone(n, n * 1.01, 0.14, 'square', 0.028);
      }, i * 65);
    });
  }

  // --- Toast ---
  function showToast(msg, ms) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, ms || 2600);
  }

  // --- Binary -> English Bio Typewriter / Decode Animation ---
  function buildBinaryMask(text) {
    var bits = [];
    for (var i = 0; i < text.length; i++) {
      var code = text.charCodeAt(i);
      if (text[i] === ' ') {
        bits.push(' ');
      } else {
        bits.push((code & 1) ? '1' : '0');
      }
    }
    return bits.join('');
  }

  function randomBitsFrom(target, count) {
    var out = '';
    for (var i = 0; i < count; i++) {
      var ch = target[i];
      if (ch === ' ') out += ' ';
      else out += Math.random() > 0.5 ? '1' : '0';
    }
    return out;
  }

  function animateBioToAI() {
    if (!bioText) return;
    var myId = ++bioAnimId;
    var target = BIO_AI;
    if (reducedMotion) {
      bioText.textContent = target;
      return;
    }

    var phase1Ms = 420;
    var phase2Ms = 820;
    var start = performance.now();
    var bitSeed = buildBinaryMask(target);

    function frame(now) {
      if (myId !== bioAnimId) return;
      var t = now - start;

      if (t < phase1Ms) {
        var frac = Math.min(1, t / phase1Ms);
        var shown = Math.max(4, Math.floor(target.length * frac));
        var stream = '';
        for (var i = 0; i < shown; i++) {
          if (target[i] === ' ') stream += ' ';
          else stream += (Math.random() > 0.35 ? bitSeed[i] : (Math.random() > 0.5 ? '1' : '0'));
        }
        bioText.innerHTML = '<span class="bio-binary">' + escapeHtml(stream) + '</span><span class="bio-cursor"></span>';
        requestAnimationFrame(frame);
        return;
      }

      var p2 = Math.min(1, (t - phase1Ms) / phase2Ms);
      var decodedCount = Math.floor(target.length * p2);
      var frontierEnd = Math.min(target.length, decodedCount + 9);

      if (p2 >= 1) {
        bioText.textContent = target;
        return;
      }

      var decoded = target.slice(0, decodedCount);
      var frontier = '';
      for (var j = decodedCount; j < frontierEnd; j++) {
        frontier += target[j] === ' ' ? ' ' : (Math.random() > 0.5 ? '1' : '0');
      }
      var remaining = bitSeed.slice(frontierEnd);

      bioText.innerHTML =
        '<span class="bio-decoded">' + escapeHtml(decoded) + '</span>' +
        '<span class="bio-binary">' + escapeHtml(frontier) + '</span>' +
        '<span class="bio-binary-dim">' + escapeHtml(remaining) + '</span>' +
        '<span class="bio-cursor"></span>';

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  function animateBioToHuman() {
    if (!bioText) return;
    var myId = ++bioAnimId;
    var target = BIO_HUMAN;
    if (reducedMotion) {
      bioText.textContent = target;
      return;
    }

    var duration = 300;
    var start = performance.now();

    function frame(now) {
      if (myId !== bioAnimId) return;
      var p = Math.min(1, (now - start) / duration);
      if (p >= 1) {
        bioText.textContent = target;
        return;
      }
      var n = Math.floor(target.length * p);
      bioText.innerHTML = escapeHtml(target.slice(0, n)) + '<span class="bio-cursor"></span>';
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  // --- Theme & AI persona ---
  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    if (activeRoute === 'pgp') drawPgpIdenticon(false);
    if (reducedMotion) render();
  }

  function cycleSky() {
    if (isAI) {
      var nextFromSaved = SKY_CYCLE[(SKY_CYCLE.indexOf(savedSkyTheme) + 1) % SKY_CYCLE.length];
      savedSkyTheme = nextFromSaved;
      isAI = false;
      updatePersonaUI(false, false);
      applyTheme(savedSkyTheme);
      showToast('sky: ' + savedSkyTheme, 1400);
      return;
    }
    var idx = SKY_CYCLE.indexOf(currentTheme);
    var next = SKY_CYCLE[(idx + 1) % SKY_CYCLE.length];
    savedSkyTheme = next;
    applyTheme(next);
  }

  function updatePersonaUI(aiOn, animate) {
    if (avatarFlip) {
      avatarFlip.classList.toggle('is-ai', aiOn);
      avatarFlip.setAttribute('aria-pressed', String(aiOn));
    }
    if (modeBadge) {
      modeBadge.textContent = aiOn ? 'AI BOT' : 'HUMAN';
      modeBadge.setAttribute('aria-pressed', String(aiOn));
    }
    if (bioText) {
      if (animate) {
        if (aiOn) animateBioToAI();
        else animateBioToHuman();
      } else {
        bioAnimId += 1;
        bioText.textContent = aiOn ? BIO_AI : BIO_HUMAN;
      }
    }
    if (bioHint) {
      bioHint.textContent = aiOn
        ? 'co-authored-by: ai-david \u00b7 click to return'
        : 'click portrait to summon commit bot';
    }
    if (supportSubEl) {
      supportSubEl.textContent = aiOn ? SUPPORT_SUB_AI : SUPPORT_SUB_HUMAN;
    }
  }

  function toggleAI() {
    isAI = !isAI;
    updatePersonaUI(isAI, true);
    if (isAI) {
      if (SKY_CYCLE.indexOf(currentTheme) !== -1) {
        savedSkyTheme = currentTheme;
      }
      applyTheme('ai');
    } else {
      applyTheme(savedSkyTheme);
    }
    playFlipChime(isAI);
  }

  // --- Blog Renderer ---
  function loadPostsIndex() {
    if (cachedPostsIndex) return Promise.resolve(cachedPostsIndex);
    if (postsIndexPromise) return postsIndexPromise;
    postsIndexPromise = fetch('./posts/index.json')
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (data) {
        if (!Array.isArray(data)) throw new Error('Invalid posts manifest');
        cachedPostsIndex = data;
        return data;
      })
      .catch(function (err) {
        postsIndexPromise = null;
        throw err;
      });
    return postsIndexPromise;
  }

  function stripFrontmatter(text) {
    return String(text || '').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
  }

  function renderMarkdown(md) {
    var body = stripFrontmatter(md);
    if (window.marked && typeof window.marked.parse === 'function') {
      return window.marked.parse(body, { gfm: true, breaks: false });
    }
    return body
      .split(/\r?\n\r?\n+/)
      .map(function (block) {
        return '<p>' + escapeHtml(block).replace(/\r?\n/g, '<br>') + '</p>';
      })
      .join('');
  }

  function enhancePostBody(container) {
    // Wrap standalone image paragraphs in <figure>
    var paragraphs = container.querySelectorAll('p');
    paragraphs.forEach(function (p) {
      var meaningful = [];
      for (var i = 0; i < p.childNodes.length; i++) {
        var node = p.childNodes[i];
        if (node.nodeType === 3 && !node.nodeValue.trim()) continue;
        meaningful.push(node);
      }
      if (meaningful.length === 1 && meaningful[0].nodeType === 1 && meaningful[0].tagName === 'IMG') {
        var fig = document.createElement('figure');
        p.parentNode.insertBefore(fig, p);
        fig.appendChild(meaningful[0]);
        p.parentNode.removeChild(p);
      }
    });

    // Lazy-load all images
    var imgs = container.querySelectorAll('img');
    imgs.forEach(function (img) {
      if (!img.getAttribute('loading')) img.setAttribute('loading', 'lazy');
    });

    // Open external links safely in a new tab
    var links = container.querySelectorAll('a[href]');
    links.forEach(function (a) {
      if (/^https?:\/\//i.test(a.getAttribute('href') || '')) {
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener noreferrer');
      }
    });

    // Enhance every <pre> with a crisp Copy button
    var pres = container.querySelectorAll('pre');
    pres.forEach(function (pre) {
      var wrap = document.createElement('div');
      wrap.className = 'code-block-wrap';
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(pre);

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'code-copy-btn';
      btn.textContent = 'Copy';
      btn.addEventListener('click', function () {
        var codeText = pre.innerText || pre.textContent || '';
        copyToClipboard(codeText, 'Code copied!');
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = 'Copy'; }, 1400);
      });
      wrap.appendChild(btn);
    });
  }

  function paintBlogList(posts) {
    if (!blogListEl) return;
    blogListEl.innerHTML = '';
    if (!posts.length) {
      blogListEl.innerHTML = '<p class="blog-status">No posts yet.</p>';
      return;
    }
    posts.forEach(function (post) {
      var a = document.createElement('a');
      a.className = 'blog-card';
      a.href = '#blog/' + encodeURIComponent(post.slug);

      var tagsHtml = (post.tags || []).map(function (t) {
        return '<span class="tag-pill">' + escapeHtml(t) + '</span>';
      }).join('');

      a.innerHTML =
        '<div class="blog-card-meta"><span>' + escapeHtml(post.date) + '</span><span>&middot;</span><span>' + escapeHtml(post.readTime) + '</span></div>' +
        '<h3>' + escapeHtml(post.title) + '</h3>' +
        '<p>' + escapeHtml(post.summary) + '</p>' +
        '<div class="tag-row">' + tagsHtml + '</div>';

      blogListEl.appendChild(a);
    });
  }

  function renderBlogList() {
    if (!blogListEl) return;
    if (cachedPostsIndex) {
      paintBlogList(cachedPostsIndex);
      return;
    }
    blogListEl.innerHTML = '<p class="blog-status">Loading posts&hellip;</p>';
    loadPostsIndex()
      .then(function (posts) {
        if (activeRoute !== 'blog') return;
        paintBlogList(posts);
      })
      .catch(function () {
        if (activeRoute !== 'blog') return;
        blogListEl.innerHTML = '<p class="blog-status">Unable to load posts. If previewing locally, serve this site over HTTP.</p>';
      });
  }

  function renderBlogPost(slug) {
    if (!postHeaderEl || !postBodyEl) return;
    var token = ++postLoadToken;

    postHeaderEl.innerHTML = '';
    postBodyEl.innerHTML = '<p class="blog-status">Loading post&hellip;</p>';
    if (postSourceLink) postSourceLink.hidden = true;

    loadPostsIndex()
      .then(function (posts) {
        if (token !== postLoadToken || activeRoute !== 'post') return;
        var post = posts.find(function (p) { return p.slug === slug; }) || posts[0];
        if (!post) {
          postHeaderEl.innerHTML = '<h2>Post not found</h2>';
          postBodyEl.innerHTML = '<p class="blog-status">That post does not exist.</p>';
          if (postSourceLink) postSourceLink.hidden = true;
          return;
        }

        var tagsHtml = (post.tags || []).map(function (t) {
          return '<span class="tag-pill">' + escapeHtml(t) + '</span>';
        }).join('');

        postHeaderEl.innerHTML =
          '<div class="post-meta"><span>' + escapeHtml(post.date) + '</span><span>&middot;</span><span>' + escapeHtml(post.readTime) + '</span></div>' +
          '<h2>' + escapeHtml(post.title) + '</h2>' +
          '<div class="tag-row">' + tagsHtml + '</div>';

        if (postSourceLink) {
          if (post.sourceUrl) {
            postSourceLink.href = post.sourceUrl;
            postSourceLink.hidden = false;
          } else {
            postSourceLink.hidden = true;
          }
        }

        var file = post.file || (post.slug + '.md');
        function paintBody(raw) {
          postBodyEl.innerHTML = /\.html?$/i.test(file) ? raw : renderMarkdown(raw);
          enhancePostBody(postBodyEl);
        }

        if (Object.prototype.hasOwnProperty.call(cachedPostContent, post.slug)) {
          paintBody(cachedPostContent[post.slug]);
          return;
        }

        fetch('./posts/' + encodeURI(file))
          .then(function (r) {
            if (!r.ok) throw new Error('HTTP ' + r.status);
            return r.text();
          })
          .then(function (text) {
            if (token !== postLoadToken || activeRoute !== 'post') return;
            cachedPostContent[post.slug] = text;
            paintBody(text);
          })
          .catch(function () {
            if (token !== postLoadToken || activeRoute !== 'post') return;
            postBodyEl.innerHTML = '<p class="blog-status">Unable to load post content.</p>';
          });
      })
      .catch(function () {
        if (token !== postLoadToken || activeRoute !== 'post') return;
        postHeaderEl.innerHTML = '';
        postBodyEl.innerHTML = '<p class="blog-status">Unable to load posts. If previewing locally, serve this site over HTTP.</p>';
      });
  }

  // --- PGP Key Vault ---
  function getPgpPalette() {
    if (currentTheme === 'ai') return { bg: '#050c16', primary: '#38f2c8', secondary: '#e84855', muted: '#183850' };
    if (currentTheme === 'sunset') return { bg: '#160f26', primary: '#fbbf24', secondary: '#fb7185', muted: '#3b2548' };
    if (currentTheme === 'night') return { bg: '#081020', primary: '#60a5fa', secondary: '#a5c9ff', muted: '#1c3258' };
    return { bg: '#0f1c2e', primary: '#38bdf8', secondary: '#f59e0b', muted: '#1e3552' };
  }

  function hexToBits(hex) {
    var bits = [];
    for (var i = 0; i < hex.length; i++) {
      var val = parseInt(hex[i], 16);
      for (var b = 3; b >= 0; b--) {
        bits.push((val >> b) & 1);
      }
    }
    return bits;
  }

  function drawPgpIdenticon(animate) {
    if (!pgpIdenticon) return;
    var ic = pgpIdenticon.getContext('2d');
    var size = pgpIdenticon.width;
    var grid = 11;
    var cell = Math.floor(size / grid);
    var pal = getPgpPalette();
    var bits = hexToBits(PGP_FP_HEX);
    var cells = [];

    // Build deterministic symmetric 9x9 matrix inside 11x11 frame
    for (var y = 1; y < grid - 1; y++) {
      for (var x = 1; x <= 5; x++) {
        var bitIdx = ((y - 1) * 5 + (x - 1)) % bits.length;
        var bit2Idx = (bitIdx * 3 + 7) % bits.length;
        var on = bits[bitIdx] === 1;
        var color = on ? (bits[bit2Idx] ? pal.primary : pal.secondary) : pal.muted;
        if (on || ((x + y) % 4 === 0)) {
          cells.push({ x: x, y: y, color: color, order: (x - 1) + (y - 1) });
          var mx = grid - 1 - x;
          if (mx !== x) {
            cells.push({ x: mx, y: y, color: color, order: (x - 1) + (y - 1) });
          }
        }
      }
    }

    // Crisp corner finder pixels
    var corners = [
      [0, 0], [1, 0], [0, 1],
      [grid - 1, 0], [grid - 2, 0], [grid - 1, 1],
      [0, grid - 1], [1, grid - 1], [0, grid - 2],
      [grid - 1, grid - 1], [grid - 2, grid - 1], [grid - 1, grid - 2]
    ];

    function paint(maxOrder) {
      ic.fillStyle = pal.bg;
      ic.fillRect(0, 0, size, size);

      ic.fillStyle = pal.primary;
      ic.globalAlpha = 0.55;
      for (var c = 0; c < corners.length; c++) {
        ic.fillRect(corners[c][0] * cell + 2, corners[c][1] * cell + 2, cell - 4, cell - 4);
      }

      ic.globalAlpha = 1;
      for (var i = 0; i < cells.length; i++) {
        var item = cells[i];
        if (item.order <= maxOrder) {
          ic.fillStyle = item.color;
          ic.fillRect(item.x * cell + 1, item.y * cell + 1, cell - 2, cell - 2);
        }
      }
    }

    var myId = ++identiconAnimId;
    if (!animate || reducedMotion) {
      paint(99);
      return;
    }

    var start = performance.now();
    var dur = 520;
    function step(now) {
      if (myId !== identiconAnimId) return;
      var p = Math.min(1, (now - start) / dur);
      paint(Math.floor(p * 14));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function loadPgpKey() {
    if (cachedPgpKey) return Promise.resolve(cachedPgpKey);
    return fetch('./me.pub')
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      })
      .then(function (text) {
        cachedPgpKey = text;
        if (pgpRawBlock) pgpRawBlock.textContent = text;
        return text;
      })
      .catch(function () {
        if (pgpRawBlock) pgpRawBlock.textContent = 'Unable to load ./me.pub — use Download .asc instead.';
        return '';
      });
  }

  // --- Hash Router ---
  var lastTrackedPath = null;

  function trackHashRoute(routePath, pageTitle) {
    if (lastTrackedPath === null) {
      // Initial page load is already tracked by the Google tag in <head>.
      lastTrackedPath = routePath;
      return;
    }
    if (routePath === lastTrackedPath) return;
    lastTrackedPath = routePath;
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_path: routePath,
        page_title: pageTitle,
        page_location: window.location.href
      });
    }
  }

  function setActiveView(viewEl, subview) {
    [viewHome, viewBlog, viewPost, viewResume, viewPgp, viewSupport].forEach(function (v) {
      if (!v) return;
      var active = v === viewEl;
      v.hidden = !active;
      v.classList.toggle('is-active', active);
    });
    if (stageEl) stageEl.classList.toggle('is-subview', !!subview);
    window.scrollTo(0, 0);
  }

  function handleRoute() {
    var raw = (window.location.hash || '').replace(/^#/, '');
    if (!raw || raw === 'home') {
      activeRoute = 'home';
      setActiveView(viewHome, false);
      trackHashRoute('/', 'David Rivera');
      return;
    }
    if (raw === 'blog') {
      activeRoute = 'blog';
      renderBlogList();
      setActiveView(viewBlog, true);
      trackHashRoute('/#blog', 'Blog — David Rivera');
      return;
    }
    if (raw.indexOf('blog/') === 0) {
      var slug = decodeURIComponent(raw.slice(5));
      activeRoute = 'post';
      renderBlogPost(slug);
      setActiveView(viewPost, true);
      trackHashRoute('/#blog/' + encodeURIComponent(slug), 'Blog: ' + slug + ' — David Rivera');
      return;
    }
    if (raw === 'resume') {
      activeRoute = 'resume';
      setActiveView(viewResume, true);
      trackHashRoute('/#resume', 'Resume — David Rivera');
      return;
    }
    if (raw === 'pgp') {
      activeRoute = 'pgp';
      setActiveView(viewPgp, true);
      drawPgpIdenticon(true);
      loadPgpKey();
      trackHashRoute('/#pgp', 'PGP Key — David Rivera');
      return;
    }
    if (raw === 'support' || raw === 'kofi') {
      activeRoute = 'support';
      if (supportSubEl) {
        supportSubEl.textContent = isAI ? SUPPORT_SUB_AI : SUPPORT_SUB_HUMAN;
      }
      setActiveView(viewSupport, true);
      trackHashRoute('/#support', 'Support — David Rivera');
      return;
    }
    activeRoute = 'home';
    setActiveView(viewHome, false);
    trackHashRoute('/', 'David Rivera');
  }

  // --- Scene generation ---
  function makeCloud(startX) {
    var shape = CLOUD_SHAPES[Math.floor(Math.random() * CLOUD_SHAPES.length)];
    var w = shape[0].length;
    var h = shape.length;
    var minY = Math.max(12, Math.floor(horizonY * 0.66));
    var maxY = Math.max(minY + 4, horizonY - h * 2 - 4);
    var y = Math.floor(minY + Math.random() * (maxY - minY));
    return {
      x: typeof startX === 'number' ? startX : -w * 2 - Math.random() * 24,
      y: y,
      w: w,
      h: h,
      shape: shape,
      speed: 2.2 + Math.random() * 3.0,
      scale: Math.random() > 0.45 ? 2 : 1,
      alive: true,
      respawnAt: 0
    };
  }

  function initWorld() {
    stars = [];
    var safeBottom = Math.max(20, Math.floor(horizonY * 0.72));
    for (var i = 0; i < 36; i++) {
      stars.push({
        x: Math.floor(Math.random() * logicalW),
        y: Math.floor(Math.random() * safeBottom),
        phase: Math.random() * Math.PI * 2,
        speed: 0.9 + Math.random() * 1.8,
        big: Math.random() > 0.85
      });
    }

    clouds = [];
    var cloudCount = Math.min(6, Math.max(5, Math.floor(logicalW / 60)));
    for (var c = 0; c < cloudCount; c++) {
      var x = (logicalW / cloudCount) * c + Math.random() * 20;
      clouds.push(makeCloud(x));
    }

    glints = [];
    for (var g = 0; g < 16; g++) {
      glints.push({
        x: Math.floor(Math.random() * logicalW),
        row: Math.floor(Math.random() * Math.max(1, waterH - 2)),
        len: 2 + Math.floor(Math.random() * 4),
        phase: Math.random() * Math.PI * 2
      });
    }

    grassBlades = [];
    for (var bx = 0; bx < logicalW; bx += 3) {
      grassBlades.push({
        x: bx + Math.floor(Math.random() * 2),
        h: 1 + (Math.random() > 0.45 ? 1 : 0) + (Math.random() > 0.88 ? 1 : 0),
        sway: 0,
        phase: Math.random() * Math.PI * 2
      });
    }

    duck.x = Math.min(logicalW - 20, Math.max(20, Math.floor(logicalW * 0.24)));
  }

  function resize() {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    logicalW = Math.max(100, Math.ceil(vw / PIXEL));
    logicalH = Math.max(80, Math.ceil(vh / PIXEL));
    canvas.width = logicalW;
    canvas.height = logicalH;
    ctx.imageSmoothingEnabled = false;

    horizonY = Math.floor(logicalH * 0.86);
    waterH = Math.max(6, Math.floor(logicalH * 0.055));
    grassY = horizonY + waterH;

    initWorld();
    render();
  }

  // --- Spawners ---
  function spawnCloudPoof(cloud) {
    var pal = PALETTES[currentTheme];
    var cx = cloud.x + (cloud.w * cloud.scale) / 2;
    var cy = cloud.y + (cloud.h * cloud.scale) / 2;
    var count = 10;
    for (var i = 0; i < count; i++) {
      var ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      var spd = 8 + Math.random() * 14;
      particles.push({
        x: cx + (Math.random() - 0.5) * cloud.w * cloud.scale * 0.6,
        y: cy + (Math.random() - 0.5) * cloud.h * cloud.scale * 0.5,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 4,
        life: 0,
        maxLife: 0.45 + Math.random() * 0.35,
        size: Math.random() > 0.5 ? 2 : 1,
        color: currentTheme === 'ai' ? '#38f2c8' : pal.cloud
      });
    }
    cloud.alive = false;
    cloud.respawnAt = elapsed + 2.8 + Math.random() * 2.5;
    playTone(460, 620, 0.06, 'sine', 0.02);
  }

  function spawnMeteor(x, y) {
    var dir = x > logicalW * 0.5 ? -1 : 1;
    meteors.push({
      x: x,
      y: y,
      vx: dir * (72 + Math.random() * 35),
      vy: 30 + Math.random() * 16,
      life: 0,
      maxLife: 0.65 + Math.random() * 0.25,
      tail: []
    });
    playTone(880, 420, 0.12, 'sine', 0.018);
  }

  function spawnBird(x, y) {
    var dir = x > logicalW * 0.5 ? -1 : 1;
    birds.push({
      x: x,
      y: Math.min(horizonY - 12, Math.max(8, y)),
      vx: dir * (22 + Math.random() * 10),
      vy: -3 + Math.random() * 6,
      flap: 0,
      life: 0,
      maxLife: 9
    });
    playTone(920, 1180, 0.06, 'triangle', 0.016);
  }

  function spawnLeafParticles(x, y) {
    var pal = PALETTES[currentTheme];
    var count = Math.random() > 0.4 ? 2 : 1;
    for (var i = 0; i < count; i++) {
      particles.push({
        x: x + (Math.random() - 0.5) * 3,
        y: y,
        vx: (Math.random() - 0.5) * 18,
        vy: -12 - Math.random() * 14,
        gravity: 34,
        life: 0,
        maxLife: 0.45 + Math.random() * 0.25,
        size: 1,
        color: i === 0 ? pal.blade : pal.grassTop
      });
    }
  }

  function spawnFirework(x, y) {
    var colors = currentTheme === 'ai'
      ? ['#38f2c8', '#e84855', '#ffffff', '#60a5fa']
      : ['#fbbf24', '#fb7185', '#60a5fa', '#7ce878', '#ffffff'];
    var c1 = colors[Math.floor(Math.random() * colors.length)];
    var c2 = colors[Math.floor(Math.random() * colors.length)];
    var count = 18;
    for (var i = 0; i < count; i++) {
      var ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
      var spd = 16 + Math.random() * 24;
      particles.push({
        x: x,
        y: y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        gravity: 22,
        life: 0,
        maxLife: 0.75 + Math.random() * 0.35,
        size: Math.random() > 0.6 ? 2 : 1,
        color: i % 2 === 0 ? c1 : c2
      });
    }
  }

  function triggerUltimate() {
    if (!ultReady) return;
    ultReady = false;
    if (ultBadge) ultBadge.hidden = true;
    playUltArpeggio();
    showToast('ULTIMATE ACTIVATED!', 2400);

    var bursts = 5;
    for (var i = 0; i < bursts; i++) {
      (function (idx) {
        setTimeout(function () {
          var fx = logicalW * (0.18 + Math.random() * 0.64);
          var fy = horizonY * (0.16 + Math.random() * 0.36);
          spawnFirework(fx, fy);
          if (reducedMotion) render();
        }, idx * 170);
      })(i);
    }
  }

  function triggerDuckReaction(withSound) {
    duck.hopTime = 0.42;
    duck.boostTimer = 1.8;
    var text = Math.random() > 0.42 ? 'quack' : '\u266a';
    popups.push({
      x: duck.x + 4,
      y: horizonY + 1,
      text: text,
      life: 0,
      maxLife: 1.0
    });
    if (withSound) playQuack();
  }

  // --- Update loop ---
  function update(dt) {
    elapsed += dt;
    gridOffset = (gridOffset + dt * 10) % 12;
    if (encounterCooldown > 0) encounterCooldown -= dt;

    for (var c = 0; c < clouds.length; c++) {
      var cl = clouds[c];
      if (!cl.alive) {
        if (elapsed >= cl.respawnAt) clouds[c] = makeCloud();
        continue;
      }
      cl.x += cl.speed * dt;
      if (cl.x > logicalW + 8) clouds[c] = makeCloud();
    }

    duck.bobPhase += dt * 3.1;
    if (duck.hoverCooldown > 0) duck.hoverCooldown -= dt;
    if (duck.hopTime > 0) duck.hopTime = Math.max(0, duck.hopTime - dt);
    var spd = duck.speed;
    if (duck.boostTimer > 0) {
      duck.boostTimer = Math.max(0, duck.boostTimer - dt);
      spd *= 2.4;
    }
    duck.x += duck.dir * spd * dt;
    if (duck.x < 8) {
      duck.x = 8;
      duck.dir = 1;
    } else if (duck.x > logicalW - 17) {
      duck.x = logicalW - 17;
      duck.dir = -1;
    }

    for (var b = 0; b < grassBlades.length; b++) {
      if (Math.abs(grassBlades[b].sway) > 0.01) {
        grassBlades[b].sway *= Math.pow(0.06, dt);
      } else {
        grassBlades[b].sway = 0;
      }
    }

    for (var bi = birds.length - 1; bi >= 0; bi--) {
      var bd = birds[bi];
      bd.x += bd.vx * dt;
      bd.y += bd.vy * dt + Math.sin(elapsed * 5 + bi) * 0.05;
      bd.flap += dt * 8;
      bd.life += dt;
      if (bd.life >= bd.maxLife || bd.x < -10 || bd.x > logicalW + 10) birds.splice(bi, 1);
    }

    for (var m = meteors.length - 1; m >= 0; m--) {
      var mt = meteors[m];
      mt.tail.push({ x: mt.x, y: mt.y });
      if (mt.tail.length > 10) mt.tail.shift();
      mt.x += mt.vx * dt;
      mt.y += mt.vy * dt;
      mt.life += dt;
      if (mt.life >= mt.maxLife || mt.y > horizonY) meteors.splice(m, 1);
    }

    for (var p = particles.length - 1; p >= 0; p--) {
      var pt = particles[p];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      if (pt.gravity) pt.vy += pt.gravity * dt;
      pt.life += dt;
      if (pt.life >= pt.maxLife) particles.splice(p, 1);
    }

    for (var pp = popups.length - 1; pp >= 0; pp--) {
      var po = popups[pp];
      po.y -= 9 * dt;
      po.life += dt;
      if (po.life >= po.maxLife) popups.splice(pp, 1);
    }

    if (encounterAlert) {
      encounterAlert.life += dt;
      if (encounterAlert.life >= encounterAlert.maxLife) encounterAlert = null;
    }
  }

  // --- Draw helpers ---
  function drawSky(pal) {
    var bands = pal.sky;
    var bandH = Math.ceil(horizonY / bands.length);
    for (var i = 0; i < bands.length; i++) {
      ctx.fillStyle = bands[i];
      var y0 = i * bandH;
      var h = Math.min(bandH + 1, horizonY - y0);
      if (h > 0) ctx.fillRect(0, y0, logicalW, h);
    }
  }

  function drawStars(pal) {
    if (pal.starAlpha <= 0) return;
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      var tw = 0.45 + 0.55 * Math.sin(elapsed * s.speed + s.phase);
      ctx.globalAlpha = pal.starAlpha * tw;
      ctx.fillStyle = currentTheme === 'ai' && s.big ? '#38f2c8' : '#ffffff';
      ctx.fillRect(s.x, s.y, s.big ? 2 : 1, 1);
      if (s.big) ctx.fillRect(s.x, s.y - 1, 1, 3);
    }
    ctx.globalAlpha = 1;
  }

  function drawCloud(cl, pal) {
    var sc = cl.scale;
    var rows = cl.shape;
    var x0 = Math.floor(cl.x);
    var y0 = Math.floor(cl.y);
    for (var r = 0; r < rows.length; r++) {
      var row = rows[r];
      ctx.fillStyle = r === rows.length - 1 ? pal.cloudShade : pal.cloud;
      for (var c = 0; c < row.length; c++) {
        if (row[c] === 'X') ctx.fillRect(x0 + c * sc, y0 + r * sc, sc, sc);
      }
    }
  }

  function drawHorizonAndWater(pal) {
    ctx.fillStyle = pal.horizon;
    ctx.fillRect(0, horizonY, logicalW, 1);

    var bands = pal.water;
    var startY = horizonY + 1;
    var totalH = Math.max(1, waterH - 1);
    for (var i = 0; i < bands.length; i++) {
      var y0 = startY + Math.floor((totalH * i) / bands.length);
      var y1 = startY + Math.floor((totalH * (i + 1)) / bands.length);
      ctx.fillStyle = bands[i];
      ctx.fillRect(0, y0, logicalW, Math.max(1, y1 - y0));
    }

    if (currentTheme === 'ai') {
      ctx.fillStyle = 'rgba(56, 242, 200, 0.22)';
      for (var gx = -Math.floor(gridOffset); gx < logicalW; gx += 12) {
        ctx.fillRect(gx, startY, 1, totalH);
      }
      for (var gy = startY + 2; gy < grassY; gy += 3) {
        ctx.fillRect(0, gy, logicalW, 1);
      }
    }

    for (var g = 0; g < glints.length; g++) {
      var gl = glints[g];
      var a = 0.2 + 0.5 * Math.max(0, Math.sin(elapsed * 2 + gl.phase));
      ctx.globalAlpha = a;
      ctx.fillStyle = pal.glint;
      var gxPos = (gl.x + Math.floor(elapsed * 1.4)) % logicalW;
      ctx.fillRect(gxPos, startY + gl.row, gl.len, 1);
    }
    ctx.globalAlpha = 1;
  }

  function drawDuck(pal) {
    var hopOffset = duck.hopTime > 0 ? Math.round(Math.sin((duck.hopTime / 0.42) * Math.PI) * 5) : 0;
    var bob = Math.sin(duck.bobPhase) > 0.35 ? 1 : 0;
    var dx = Math.floor(duck.x);
    var dy = horizonY + Math.max(1, Math.floor(waterH * 0.35)) - 3 - bob - hopOffset;
    var w = DUCK_SPRITE[0].length;

    for (var r = 0; r < DUCK_SPRITE.length; r++) {
      var row = DUCK_SPRITE[r];
      for (var c = 0; c < w; c++) {
        var ch = row[c];
        if (ch === ' ') continue;
        var drawX = duck.dir === 1 ? dx + c : dx + (w - 1 - c);
        if (ch === 'Y') ctx.fillStyle = pal.duckBody;
        else if (ch === 'S') ctx.fillStyle = pal.duckShade;
        else if (ch === 'O') ctx.fillStyle = pal.duckBill;
        else if (ch === 'E') ctx.fillStyle = pal.duckEye;
        ctx.fillRect(drawX, dy + r, 1, 1);
      }
    }

    if (pal.duckVisor) {
      ctx.fillStyle = pal.duckVisor;
      var vx = duck.dir === 1 ? dx + 4 : dx + 2;
      ctx.fillRect(vx, dy + 1, 2, 1);
    }
  }

  function drawGrass(pal) {
    var h = logicalH - grassY;
    if (h <= 0) return;
    ctx.fillStyle = pal.grassTop;
    ctx.fillRect(0, grassY, logicalW, 2);
    ctx.fillStyle = pal.grassMid;
    ctx.fillRect(0, grassY + 2, logicalW, 3);
    ctx.fillStyle = pal.grassBody;
    ctx.fillRect(0, grassY + 5, logicalW, Math.max(0, h - 5));

    ctx.fillStyle = pal.grassDark;
    for (var x = 4; x < logicalW; x += 14) {
      ctx.fillRect(x, grassY + 7 + (x % 3), 2, 1);
      if (grassY + 12 < logicalH) {
        ctx.fillRect((x + 6) % logicalW, grassY + 12 + (x % 2), 2, 1);
      }
    }

    ctx.fillStyle = pal.blade;
    for (var i = 0; i < grassBlades.length; i++) {
      var bl = grassBlades[i];
      var gentle = Math.sin(elapsed * 1.4 + bl.phase) > 0.7 ? 1 : 0;
      var offset = Math.round(bl.sway) + gentle;
      for (var s = 0; s < bl.h; s++) {
        ctx.fillRect(bl.x + (s === bl.h - 1 ? offset : 0), grassY - 1 - s, 1, 1);
      }
    }
  }

  function drawBirds(pal) {
    ctx.fillStyle = pal.bird;
    for (var i = 0; i < birds.length; i++) {
      var b = birds[i];
      var up = Math.sin(b.flap) > 0;
      var x = Math.floor(b.x);
      var y = Math.floor(b.y);
      ctx.fillRect(x, y, 1, 1);
      ctx.fillRect(x - 1, up ? y - 1 : y + 1, 1, 1);
      ctx.fillRect(x + 1, up ? y - 1 : y + 1, 1, 1);
      ctx.fillRect(x - 2, up ? y - 1 : y + 1, 1, 1);
      ctx.fillRect(x + 2, up ? y - 1 : y + 1, 1, 1);
    }
  }

  function drawMeteors(pal) {
    for (var i = 0; i < meteors.length; i++) {
      var mt = meteors[i];
      var fade = 1 - mt.life / mt.maxLife;
      for (var t = 0; t < mt.tail.length; t++) {
        var frac = (t + 1) / mt.tail.length;
        ctx.globalAlpha = frac * fade * 0.85;
        ctx.fillStyle = pal.meteor;
        ctx.fillRect(Math.floor(mt.tail[t].x), Math.floor(mt.tail[t].y), 1, 1);
      }
      ctx.globalAlpha = fade;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(Math.floor(mt.x), Math.floor(mt.y), 2, 1);
    }
    ctx.globalAlpha = 1;
  }

  function drawParticles() {
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      ctx.globalAlpha = Math.max(0, 1 - p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.floor(p.x), Math.floor(p.y), p.size, p.size);
    }
    ctx.globalAlpha = 1;
  }

  function drawPopups() {
    ctx.font = 'bold 5px "Silkscreen", monospace';
    ctx.textAlign = 'center';
    for (var i = 0; i < popups.length; i++) {
      var po = popups[i];
      ctx.globalAlpha = Math.max(0, 1 - po.life / po.maxLife);
      ctx.fillStyle = currentTheme === 'day' ? '#142338' : '#fffaf3';
      ctx.fillText(po.text, Math.floor(po.x), Math.floor(po.y));
    }
    ctx.globalAlpha = 1;
  }

  function drawEncounterAlert() {
    if (!encounterAlert) return;
    var x = Math.floor(encounterAlert.x);
    var y = Math.floor(encounterAlert.y);
    var pop = encounterAlert.life < 0.14 ? Math.round((1 - encounterAlert.life / 0.14) * 3) : 0;
    ctx.fillStyle = '#142338';
    ctx.fillRect(x - 3, y - 10 - pop, 7, 9);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x - 2, y - 9 - pop, 5, 7);
    ctx.fillStyle = '#e84855';
    ctx.fillRect(x, y - 8 - pop, 1, 3);
    ctx.fillRect(x, y - 4 - pop, 1, 1);
  }

  function render() {
    var pal = PALETTES[currentTheme] || PALETTES.day;
    drawSky(pal);
    drawStars(pal);
    for (var i = 0; i < clouds.length; i++) {
      if (clouds[i].alive) drawCloud(clouds[i], pal);
    }
    drawBirds(pal);
    drawMeteors(pal);
    drawHorizonAndWater(pal);
    drawDuck(pal);
    drawGrass(pal);
    drawParticles();
    drawPopups();
    drawEncounterAlert();
  }

  function tick(ts) {
    if (paused) return;
    if (!lastTs) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    update(dt);
    render();
    rafId = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (reducedMotion || rafId !== null) return;
    paused = false;
    lastTs = 0;
    rafId = requestAnimationFrame(tick);
  }

  function stopLoop() {
    paused = true;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  // --- Pointer / Click Easter Eggs ---
  function isInteractiveTarget(target) {
    return !!(target && target.closest && target.closest('a, button, summary, details, pre, .identity, .projects, .links, .sheet, .sky-controls, .ult-badge'));
  }

  function hitDuck(lx, ly) {
    var dy = horizonY + Math.max(1, Math.floor(waterH * 0.35)) - 3;
    return lx >= duck.x - 4 && lx <= duck.x + 12 && ly >= dy - 5 && ly <= dy + 10;
  }

  function hitCloud(lx, ly) {
    for (var i = clouds.length - 1; i >= 0; i--) {
      var cl = clouds[i];
      if (!cl.alive) continue;
      if (lx >= cl.x && lx <= cl.x + cl.w * cl.scale && ly >= cl.y && ly <= cl.y + cl.h * cl.scale) {
        return cl;
      }
    }
    return null;
  }

  document.addEventListener('pointermove', function (e) {
    var lx = e.clientX / PIXEL;
    var ly = e.clientY / PIXEL;

    if (duck.hoverCooldown <= 0 && hitDuck(lx, ly)) {
      duck.hoverCooldown = 2.6;
      triggerDuckReaction(false);
    }

    if (ly >= grassY - 4 && ly <= logicalH) {
      var tile = Math.floor(lx / 4);
      for (var i = 0; i < grassBlades.length; i++) {
        var bl = grassBlades[i];
        var dist = Math.abs(bl.x - lx);
        if (dist < 6) {
          bl.sway = (bl.x < lx ? -1 : 1) * (1.8 - dist * 0.2);
        }
      }
      if (tile !== lastRustleTile) {
        lastRustleTile = tile;
        spawnLeafParticles(lx, grassY - 1);
        rustleCount += 1;
        if (rustleCount >= 18 && encounterCooldown <= 0) {
          rustleCount = 0;
          encounterCooldown = 10;
          var pool = isAI ? ENCOUNTERS_AI : ENCOUNTERS_HUMAN;
          var msg = pool[encounterIndex % pool.length];
          encounterIndex += 1;
          encounterAlert = { x: lx, y: grassY, life: 0, maxLife: 1.25 };
          showToast(msg, 2800);
          playTone(660, 880, 0.08, 'square', 0.02);
        }
      }
    } else {
      lastRustleTile = -1;
    }

    if (reducedMotion && (popups.length || particles.length || encounterAlert)) {
      render();
    }
  });

  document.addEventListener('click', function (e) {
    if (isInteractiveTarget(e.target)) return;
    var lx = e.clientX / PIXEL;
    var ly = e.clientY / PIXEL;

    if (hitDuck(lx, ly)) {
      triggerDuckReaction(true);
      if (reducedMotion) render();
      return;
    }

    var cl = hitCloud(lx, ly);
    if (cl) {
      spawnCloudPoof(cl);
      if (reducedMotion) render();
      return;
    }

    if (ly < horizonY) {
      if (currentTheme === 'day') spawnBird(lx, ly);
      else spawnMeteor(lx, ly);
      if (reducedMotion) render();
    }
  });

  // --- Controls ---
  if (skyToggle) skyToggle.addEventListener('click', cycleSky);
  if (avatarFlip) avatarFlip.addEventListener('click', toggleAI);
  if (modeBadge) modeBadge.addEventListener('click', toggleAI);
  if (ultBadge) ultBadge.addEventListener('click', triggerUltimate);

  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', function () {
      window.print();
    });
  }

  if (pgpFpButton) {
    pgpFpButton.addEventListener('click', function () {
      copyToClipboard(PGP_FP_FORMATTED, 'Fingerprint copied!');
    });
  }

  if (copyPgpFpBtn) {
    copyPgpFpBtn.addEventListener('click', function () {
      copyToClipboard(PGP_FP_FORMATTED, 'Fingerprint copied!');
    });
  }

  if (copyPgpCurlBtn) {
    copyPgpCurlBtn.addEventListener('click', function () {
      copyToClipboard(PGP_CURL_CMD, 'curl | gpg command copied!');
    });
  }

  if (copyPgpKeyBtn) {
    copyPgpKeyBtn.addEventListener('click', function () {
      loadPgpKey().then(function (keyText) {
        if (keyText) copyToClipboard(keyText, 'PGP public key copied!');
        else showToast('Could not load public key', 1800);
      });
    });
  }

  if (copyKofiBtn) {
    copyKofiBtn.addEventListener('click', function () {
      copyToClipboard(KOFI_URL, 'Ko-fi link copied!');
    });
  }

  if (pgpRawDetails) {
    pgpRawDetails.addEventListener('toggle', function () {
      if (pgpRawDetails.open) loadPgpKey();
    });
  }

  // --- Keyboard: Escape navigation, Konami code, Q for Ultimate ---
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && activeRoute !== 'home') {
      window.location.hash = activeRoute === 'post' ? '#blog' : '#home';
      return;
    }

    var key = e.key.length === 1 ? e.key.toLowerCase() : e.key;

    if (ultReady && key === 'q') {
      triggerUltimate();
      return;
    }

    if (key === KONAMI[konamiIdx]) {
      konamiIdx += 1;
      if (konamiIdx === KONAMI.length) {
        konamiIdx = 0;
        ultReady = true;
        if (ultBadge) ultBadge.hidden = false;
        showToast('ULTIMATE READY \u2014 press Q or click', 3400);
        playTone(523.25, 659.25, 0.09, 'triangle', 0.03);
        setTimeout(function () { playTone(783.99, 1046.5, 0.14, 'triangle', 0.03); }, 90);
      }
    } else {
      konamiIdx = key === KONAMI[0] ? 1 : 0;
    }
  });

  // --- Lifecycle ---
  window.addEventListener('hashchange', handleRoute);
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stopLoop();
    else startLoop();
  });

  resize();
  handleRoute();
  startLoop();
})();
