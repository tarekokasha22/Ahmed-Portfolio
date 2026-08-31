/* ==========================================================================
   Ahmed Ramadan — portfolio behaviour
   No framework. Every effect degrades to a fully readable page without it.
   ========================================================================== */

(function () {
  'use strict';

  var reduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
  var hasIO = 'IntersectionObserver' in window;

  var $ = function (sel, root) {
    return (root || document).querySelector(sel);
  };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };
  var accent = function () {
    return (
      getComputedStyle(document.documentElement).getPropertyValue('--ac').trim() || '#FF4A1C'
    );
  };

  /* --------------------------------------------------------- Masthead height
     Anchored jumps and the hero's top padding both key off the real height of
     the fixed masthead, which changes with the breakpoint and the safe area. */

  function trackNavHeight() {
    var bar = $('[data-masthead]');
    if (!bar) return;
    var apply = function () {
      var h = Math.round(bar.getBoundingClientRect().height);
      if (h > 0) document.documentElement.style.setProperty('--nav-h', h + 'px');
    };
    apply();
    if ('ResizeObserver' in window) new ResizeObserver(apply).observe(bar);
    else window.addEventListener('resize', apply);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(apply);
  }

  /* ------------------------------------------------------------ Mobile menu */

  function setupMenu() {
    var btn = $('[data-menu-btn]');
    var panel = $('[data-menu]');
    if (!btn || !panel) return;

    var root = document.documentElement;
    var open = false;
    var scrollY = 0;

    var setOpen = function (next) {
      if (next === open) return;
      open = next;
      root.classList.toggle('is-menu', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      $('.burger__label', btn).textContent = open ? 'Close' : 'Menu';

      if (open) {
        // Lock the page where it stands. position:fixed on <body> would
        // reset the scroll position on iOS, so hold it on the element.
        scrollY = window.scrollY;
        root.classList.add('is-locked');
        document.body.style.top = -scrollY + 'px';
        document.body.style.position = 'fixed';
        document.body.style.width = '100%';
      } else {
        root.classList.remove('is-locked');
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        window.scrollTo(0, scrollY);
      }
    };

    btn.addEventListener('click', function () {
      setOpen(!open);
    });

    // Any link inside the panel navigates, so the panel must get out of the
    // way first — and the scroll lock has to lift before the hash jump.
    $$('a', panel).forEach(function (a) {
      a.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        btn.focus();
      }
    });

    // Trap Tab between the burger and the panel while they own the screen.
    document.addEventListener('keydown', function (e) {
      if (!open || e.key !== 'Tab') return;
      var items = [btn].concat($$('a', panel));
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    // Rotating to landscape can cross the breakpoint and strand the lock.
    var mq = window.matchMedia('(min-width: 901px)');
    var onChange = function (e) {
      if (e.matches) setOpen(false);
    };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }

  /* ------------------------------------------------------------------ Clock */

  function startClock() {
    var el = $('[data-clock]');
    if (!el) return;
    var fmt;
    try {
      fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Africa/Cairo',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
    } catch (e) {
      fmt = null;
    }
    var tick = function () {
      el.textContent = fmt
        ? fmt.format(new Date()) + ' CLT'
        : new Date().toLocaleTimeString();
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ----------------------------------------------------------------- Reveal */

  function setupReveal() {
    if (reduced || !hasIO) return;
    var vh = window.innerHeight;

    // Only hide what is still below the fold — anything already on screen
    // stays painted, so the first frame is never blank.
    var nodes = $$('[data-reveal]').filter(function (n) {
      return n.getBoundingClientRect().top > vh * 0.9;
    });
    nodes.forEach(function (n) {
      n.classList.add('js-reveal');
    });

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          var parent = e.target.parentElement;
          var siblings = parent
            ? Array.prototype.filter.call(parent.children, function (c) {
                return c.hasAttribute && c.hasAttribute('data-reveal');
              })
            : [];
          var i = Math.max(0, siblings.indexOf(e.target));
          e.target.style.transitionDelay = Math.min(i * 70, 350) + 'ms';
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -8% 0px' }
    );
    nodes.forEach(function (n) {
      io.observe(n);
    });

    // Safety net: never leave content hidden if an observer misfires.
    setTimeout(function () {
      nodes.forEach(function (n) {
        n.classList.add('is-in');
      });
    }, 6000);
  }

  /* ------------------------------------------------------------------ Wipes
     A wipe clips its element to nothing until it is scrolled to, and an
     element clipped to nothing has no intersection rectangle — so an
     IntersectionObserver watching it reports "off screen" forever and the
     wipe never opens. The trigger therefore reads the layout box, which
     clipping does not move. */

  function setupWipes() {
    if (reduced) return;
    var vh = window.innerHeight;
    var nodes = $$('[data-wipe]').filter(function (n) {
      return n.getBoundingClientRect().top > vh * 0.88;
    });
    if (!nodes.length) return;
    nodes.forEach(function (n) {
      n.classList.add('js-wipe');
    });

    var pending = nodes.slice();
    var check = function () {
      var h = window.innerHeight;
      for (var i = pending.length - 1; i >= 0; i--) {
        var r = pending[i].getBoundingClientRect();
        if (r.top < h * 0.9 && r.bottom > 0) {
          pending[i].classList.add('is-in');
          pending.splice(i, 1);
        }
      }
      if (!pending.length) {
        window.removeEventListener('scroll', check);
        window.removeEventListener('resize', check);
      }
    };

    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check, { passive: true });
    check();

    // Safety net: never leave a heading clipped away if something above it
    // changes height after load.
    setTimeout(function () {
      nodes.forEach(function (n) {
        n.classList.add('is-in');
      });
    }, 7000);
  }

  /* --------------------------------------------------------------- Counters */

  function setupCounters() {
    if (reduced || !hasIO) return;
    var nodes = $$('[data-count]');
    if (!nodes.length) return;

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          var el = e.target;
          // Keep the original markup — some values carry an accent-coloured
          // suffix in a nested span that plain-text restore would flatten.
          var html = el.innerHTML;
          var m = /^([\d,]+(?:\.\d+)?)(.*)$/.exec(el.textContent.trim());
          if (!m) return;
          var target = parseFloat(m[1].replace(/,/g, ''));
          if (!isFinite(target) || target <= 0) return;
          var decimals = (m[1].split('.')[1] || '').length;
          var grouped = m[1].indexOf(',') > -1;
          var suffix = m[2];
          var t0 = performance.now();
          var dur = 1100;

          var step = function (now) {
            var k = Math.min(1, (now - t0) / dur);
            var v = target * (1 - Math.pow(1 - k, 3));
            var s = v.toFixed(decimals);
            if (grouped) s = Number(s).toLocaleString('en-US');
            if (k < 1) {
              el.textContent = s + suffix;
              requestAnimationFrame(step);
            } else {
              el.innerHTML = html;
            }
          };
          el.textContent = '0' + suffix;
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.5 }
    );
    nodes.forEach(function (n) {
      io.observe(n);
    });
  }

  /* --------------------------------------------------------------- Magnetic */

  function setupMagnetic() {
    if (reduced || !canHover) return;
    $$('[data-mag]').forEach(function (el) {
      el.addEventListener('pointermove', function (ev) {
        var r = el.getBoundingClientRect();
        var dx = ev.clientX - (r.left + r.width / 2);
        var dy = ev.clientY - (r.top + r.height / 2);
        el.style.transform =
          'translate3d(' + (dx * 0.22).toFixed(1) + 'px,' + (dy * 0.34).toFixed(1) + 'px,0)';
      });
      el.addEventListener('pointerleave', function () {
        el.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------- "View live" chip */

  function setupFollow() {
    var chip = $('[data-chip]');
    if (!chip || reduced || !canHover) return;
    var on = false;
    var move = function (ev) {
      chip.style.transform =
        'translate3d(' +
        (ev.clientX + 18) +
        'px,' +
        (ev.clientY - 20) +
        'px,0) scale(' +
        (on ? 1 : 0.7) +
        ')';
    };
    $$('[data-row][href]').forEach(function (row) {
      row.addEventListener('pointerenter', function () {
        on = true;
        chip.style.opacity = '1';
      });
      row.addEventListener('pointerleave', function () {
        on = false;
        chip.style.opacity = '0';
      });
      row.addEventListener('pointermove', move);
    });
  }

  /* ------------------------------ Scroll progress + active section in the nav */

  function setupScroll() {
    var bar = $('[data-progress]');
    var ids = ['capabilities', 'work', 'brands', 'about'];
    var links = ids
      .map(function (id) {
        return [id, $('.masthead__nav a[href="#' + id + '"]')];
      })
      .filter(function (pair) {
        return pair[1];
      });

    var onScroll = function () {
      if (bar) {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0) + '%';
      }
      var active = null;
      ids.forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 170) active = id;
      });
      links.forEach(function (pair) {
        pair[1].classList.toggle('is-active', pair[0] === active);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------- Marquee drift + hero parallax */

  function setupMotion() {
    var marq = $('[data-marq]');
    var hold = false;
    if (marq) {
      marq.addEventListener('pointerenter', function () {
        hold = true;
      });
      marq.addEventListener('pointerleave', function () {
        hold = false;
      });
    }
    if (reduced) return;

    // On a phone the hero is taller than the viewport, so fading it against
    // scroll would dim copy that is still being read. Parallax is a
    // wide-viewport effect only.
    var parallaxMq = window.matchMedia('(min-width: 901px)');
    var hero = $('[data-hero]');
    var stage = $('[data-stage]');
    var ready = false;

    // The entrance keyframes use fill:both, which pins transform. Hand the
    // elements over to the scroll loop only once those have finished.
    setTimeout(function () {
      [hero, stage].forEach(function (el) {
        if (!el) return;
        el.style.animation = 'none';
        el.style.opacity = '1';
        el.style.willChange = 'transform';
      });
      ready = true;
    }, 1500);

    var last = window.scrollY;
    var vel = 0;
    var marqX = 0;

    var wide = parallaxMq.matches;
    var onMq = function (e) {
      wide = e.matches;
      if (!wide) {
        // Hand the elements back to the stylesheet untransformed.
        [hero, stage].forEach(function (el) {
          if (!el) return;
          el.style.transform = '';
          el.style.opacity = '';
        });
      }
    };
    if (parallaxMq.addEventListener) parallaxMq.addEventListener('change', onMq);
    else if (parallaxMq.addListener) parallaxMq.addListener(onMq);

    var tick = function () {
      // Nothing here is worth a frame while the tab is in the background.
      if (document.hidden) {
        setTimeout(tick, 400);
        return;
      }

      var y = window.scrollY;
      vel = vel * 0.82 + (y - last) * 0.18;
      last = y;

      if (marq) {
        var half = marq.scrollWidth / 2;
        if (half > 0) {
          var drift = hold ? 0 : 0.85 + Math.min(Math.abs(vel) * 0.55, 16);
          marqX -= vel < -1.2 ? -drift : drift;
          if (marqX <= -half) marqX += half;
          if (marqX > 0) marqX -= half;
          marq.style.transform = 'translate3d(' + marqX.toFixed(2) + 'px,0,0)';
        }
      }

      if (ready && wide) {
        var p = Math.max(0, Math.min(1, y / (window.innerHeight * 0.9)));
        if (hero) {
          hero.style.transform = 'translate3d(0,' + (p * -70).toFixed(1) + 'px,0)';
          hero.style.opacity = (1 - p * 0.85).toFixed(3);
        }
        if (stage) {
          stage.style.transform = 'translate3d(0,' + (p * 46).toFixed(1) + 'px,0)';
          stage.style.opacity = (1 - p * 0.7).toFixed(3);
        }
      }
      requestAnimationFrame(tick);
    };
    tick();
  }

  /* ----------------------------------------------------------- Wordmark fit */

  function fitWordmark() {
    var el = $('[data-wordmark]');
    if (!el || !el.parentElement) return;
    var fit = function () {
      var avail = el.parentElement.clientWidth;
      if (!avail) return;
      el.style.fontSize = '100px';
      var w = el.offsetWidth;
      if (!w) return;
      el.style.fontSize = (100 * (avail / w) * 0.998).toFixed(2) + 'px';
    };
    fit();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    window.addEventListener('resize', fit);
  }

  /* --------------------------------------------------------- Rebuild canvas
     The hero drawing is the job itself: one business's page, drawn twice.
     Right of the seam is the site they arrived with — crooked, dashed, an
     image that never loaded, cards that do not line up. Left of it is the
     same page rebuilt. The seam follows the pointer, so the visitor performs
     the comparison rather than reading a claim about it.
     ---------------------------------------------------------------------- */

  function startRebuild() {
    var cv = $('[data-rebuild]');
    if (!cv) return;
    var ctx = cv.getContext('2d');
    if (!ctx) return;

    var tel = $('[data-telemetry]');
    var ink = '#0E0E0F';
    var bone = '#EDE9E2';
    var W = 0;
    var H = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);

    var t = 0;
    var split = 0.5; // 0 = all "before", 1 = all rebuilt
    var mouse = null;
    var lastMove = 0;
    var shipUntil = 0;
    var pulse = 0;
    var frame = 0;

    var draw; // defined below; referenced by resize()
    var topPad = 0;
    var botPad = 0;

    // The label and the telemetry are real DOM, so their footprint is
    // measured rather than guessed — the window then draws in what is left.
    var insets = function () {
      var stage = cv.parentElement;
      var lab = stage ? stage.querySelector('.stage__label') : null;
      topPad = lab ? lab.offsetTop + lab.offsetHeight + 12 : 18;
      botPad = tel ? Math.max(0, H - tel.offsetTop) + 10 : 18;
      if (H - topPad - botPad < 90) {
        topPad = 6;
        botPad = 6;
      }
    };

    var resize = function () {
      var r = cv.getBoundingClientRect();
      W = r.width;
      H = r.height;
      // Assigning width/height wipes the bitmap. The animated path repaints
      // on the next frame anyway, but the reduced-motion path draws once —
      // so it has to be told to draw again after every resize.
      cv.width = Math.max(1, Math.round(W * dpr));
      cv.height = Math.max(1, Math.round(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      insets();
      if (reduced && draw) requestAnimationFrame(draw);
    };
    resize();
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(cv);
    else window.addEventListener('resize', resize);

    if (!reduced) {
      window.addEventListener(
        'pointermove',
        function (e) {
          var r = cv.getBoundingClientRect();
          if (r.width === 0) return;
          mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
          lastMove = performance.now();
        },
        { passive: true }
      );
      window.addEventListener(
        'pointerdown',
        function (e) {
          // On touch there is no hover, so the tap itself has to aim the seam
          // before shipping — otherwise it would only ever fire mid-sweep.
          var r = cv.getBoundingClientRect();
          if (r.width > 0) {
            mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
            lastMove = performance.now();
          }
          shipUntil = performance.now() + 1100;
          pulse = 1;
        },
        { passive: true }
      );
    }

    // A canvas repainting at 60 fps behind three screens of scroll is pure
    // battery burn on a phone. Idle it whenever it is not on screen.
    var onScreen = true;
    if (hasIO) {
      new IntersectionObserver(
        function (entries) {
          onScreen = entries[0].isIntersecting;
        },
        { rootMargin: '120px' }
      ).observe(cv);
    }

    /* ---------------------------------------------------------- primitives */

    var rr = function (x, y, w, h, r) {
      var k = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, y, w, h, k);
      else {
        ctx.moveTo(x + k, y);
        ctx.arcTo(x + w, y, x + w, y + h, k);
        ctx.arcTo(x + w, y + h, x, y + h, k);
        ctx.arcTo(x, y + h, x, y, k);
        ctx.arcTo(x, y, x + w, y, k);
        ctx.closePath();
      }
    };

    var fillRect = function (x, y, w, h, color, alpha) {
      ctx.globalAlpha = alpha === undefined ? 1 : alpha;
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
      ctx.globalAlpha = 1;
    };

    /* ------------------------------------------------------ the "before" page
       Every flaw here is one a real small-business site actually has: a
       header that is not straight, copy that runs past the edge, an image
       that never arrived, and a card row that does not line up. */

    function drawBefore(x, y, w, h, s) {
      ctx.save();
      ctx.strokeStyle = 'rgba(14,14,15,0.34)';
      ctx.fillStyle = 'rgba(14,14,15,0.16)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);

      // Header, hung a degree off true
      ctx.save();
      ctx.translate(x + w * 0.5, y + h * 0.085);
      ctx.rotate(-0.017);
      ctx.strokeRect(-w * 0.44, -h * 0.032, w * 0.88, h * 0.064);
      ctx.restore();

      // Headline: two lines, the second running out past the page edge
      fillRect(x + w * 0.07, y + h * 0.2, w * 0.52, h * 0.05, ink, 0.2);
      fillRect(x + w * 0.07, y + h * 0.27, w * 0.68, h * 0.05, ink, 0.2);

      // Body copy, ragged
      var raggedy = [0.44, 0.31, 0.5, 0.27, 0.4];
      for (var i = 0; i < raggedy.length; i++) {
        fillRect(
          x + w * 0.07,
          y + h * (0.37 + i * 0.032),
          w * raggedy[i],
          h * 0.012,
          ink,
          0.14
        );
      }

      // A button that is only an outline — nothing signals it can be pressed
      ctx.strokeRect(x + w * 0.07, y + h * 0.55, w * 0.2, h * 0.055);

      // The image that never loaded
      var bx = x + w * 0.62;
      var by = y + h * 0.19;
      var bw = w * 0.3;
      var bh = h * 0.24;
      ctx.strokeRect(bx, by, bw, bh);
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + bw, by + bh);
      ctx.moveTo(bx + bw, by);
      ctx.lineTo(bx, by + bh);
      ctx.stroke();
      ctx.setLineDash([4, 4]);

      // Cards that do not agree on a baseline, and one that overlaps its neighbour
      var cy = [0.7, 0.735, 0.715];
      var cw = [0.26, 0.3, 0.24];
      var cx = [0.07, 0.36, 0.63];
      for (var c = 0; c < 3; c++) {
        ctx.save();
        ctx.translate(x + w * cx[c], y + h * cy[c]);
        ctx.rotate(c === 1 ? 0.012 : -0.008);
        ctx.strokeRect(0, 0, w * cw[c], h * 0.17);
        ctx.restore();
      }

      ctx.setLineDash([]);
      ctx.restore();
    }

    /* ------------------------------------------------------- the rebuilt page
       Same content, on a grid, with one clear thing to press. */

    function drawAfter(x, y, w, h, s, ac) {
      ctx.save();

      // Header bar
      fillRect(x + w * 0.07, y + h * 0.055, w * 0.86, h * 0.058, ink, 1);
      for (var n = 0; n < 3; n++) {
        fillRect(
          x + w * (0.58 + n * 0.09),
          y + h * 0.078,
          w * 0.055,
          h * 0.011,
          bone,
          0.85
        );
      }
      fillRect(x + w * 0.1, y + h * 0.073, w * 0.07, h * 0.022, ac, 1);

      // Headline: two aligned lines, set to a measure
      fillRect(x + w * 0.07, y + h * 0.2, w * 0.44, h * 0.05, ink, 0.92);
      fillRect(x + w * 0.07, y + h * 0.27, w * 0.32, h * 0.05, ink, 0.92);

      // Body copy, one column, even leading
      for (var i = 0; i < 3; i++) {
        fillRect(
          x + w * 0.07,
          y + h * (0.37 + i * 0.036),
          w * (i === 2 ? 0.3 : 0.42),
          h * 0.012,
          ink,
          0.34
        );
      }

      // One call to action, and it looks like one
      ctx.fillStyle = ac;
      rr(x + w * 0.07, y + h * 0.55, w * 0.22, h * 0.058, h * 0.029);
      ctx.fill();
      fillRect(x + w * 0.115, y + h * 0.573, w * 0.11, h * 0.013, bone, 0.95);

      // The panel that carries the product
      var px = x + w * 0.62;
      var py = y + h * 0.19;
      var pw = w * 0.31;
      var ph = h * 0.24;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.4;
      ctx.strokeRect(px, py, pw, ph);
      fillRect(px, py, pw, ph, ink, 0.05);
      ctx.beginPath();
      ctx.moveTo(px + pw * 0.12, py + ph * 0.72);
      ctx.lineTo(px + pw * 0.36, py + ph * 0.4);
      ctx.lineTo(px + pw * 0.56, py + ph * 0.6);
      ctx.lineTo(px + pw * 0.78, py + ph * 0.26);
      ctx.strokeStyle = ac;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      fillRect(px + pw * 0.12, py + ph * 0.85, pw * 0.5, h * 0.012, ink, 0.4);

      // Three cards on one baseline, one grid, one width
      for (var c = 0; c < 3; c++) {
        var gx = x + w * (0.07 + c * 0.295);
        var gy = y + h * 0.7;
        var gw = w * 0.265;
        ctx.strokeStyle = 'rgba(14,14,15,0.5)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(gx, gy, gw, h * 0.17);
        fillRect(gx + gw * 0.09, gy + h * 0.028, gw * 0.5, h * 0.016, ink, 0.75);
        fillRect(gx + gw * 0.09, gy + h * 0.062, gw * 0.72, h * 0.01, ink, 0.28);
        fillRect(gx + gw * 0.09, gy + h * 0.083, gw * 0.55, h * 0.01, ink, 0.28);
        fillRect(gx + gw * 0.09, gy + h * 0.118, gw * 0.28, h * 0.012, ac, 1);
      }

      ctx.restore();
    }

    /* ------------------------------------------------------------ the frame */

    function chrome(fx, fy, fw, fh, th, s, ac, k) {
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.6;
      rr(fx, fy, fw, fh, 8 * s);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(fx, fy + th);
      ctx.lineTo(fx + fw, fy + th);
      ctx.strokeStyle = 'rgba(14,14,15,0.3)';
      ctx.lineWidth = 1;
      ctx.stroke();

      for (var d = 0; d < 3; d++) {
        ctx.beginPath();
        ctx.arc(fx + (12 + d * 11) * s, fy + th / 2, 3.1 * s, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(14,14,15,0.32)';
        ctx.fill();
      }

      // Address bar. It reports the same thing the page does.
      var ax = fx + 52 * s;
      var aw = Math.max(60 * s, fw - 74 * s);
      var ah = Math.min(th - 10 * s, 16 * s);
      ctx.fillStyle = 'rgba(14,14,15,0.055)';
      rr(ax, fy + (th - ah) / 2, aw, ah, ah / 2);
      ctx.fill();

      var good = k > 0.5;
      var gx = ax + 8 * s;
      var gy = fy + th / 2;
      ctx.lineWidth = 1.3;
      if (good) {
        // padlock
        ctx.strokeStyle = ac;
        ctx.beginPath();
        ctx.arc(gx + 2.4 * s, gy - 1.2 * s, 2.4 * s, Math.PI, 0);
        ctx.stroke();
        ctx.fillStyle = ac;
        ctx.fillRect(gx - 0.6 * s, gy - 1.2 * s, 6 * s, 5 * s);
      } else {
        // warning triangle
        ctx.strokeStyle = 'rgba(14,14,15,0.45)';
        ctx.beginPath();
        ctx.moveTo(gx + 2.6 * s, gy - 3.4 * s);
        ctx.lineTo(gx + 6.6 * s, gy + 3.4 * s);
        ctx.lineTo(gx - 1.4 * s, gy + 3.4 * s);
        ctx.closePath();
        ctx.stroke();
      }

      var label = good ? 'yourbusiness.com' : 'not secure — yourbusiness.com';
      ctx.font = Math.max(7, 8.4 * s) + 'px "Azeret Mono", ui-monospace, monospace';
      ctx.fillStyle = good ? 'rgba(14,14,15,0.72)' : 'rgba(14,14,15,0.4)';
      ctx.textBaseline = 'middle';
      ctx.save();
      ctx.beginPath();
      ctx.rect(gx + 12 * s, fy, aw - 24 * s, th);
      ctx.clip();
      ctx.fillText(label, gx + 12 * s, gy + 0.5);
      ctx.restore();
    }

    /* ------------------------------------------------------------- the loop */

    draw = function () {
      // The loop keeps running so there is only ever one of it — it just
      // stops doing work, and costs a wake-up every third of a second.
      if (!reduced && (!onScreen || document.hidden)) {
        setTimeout(function () {
          requestAnimationFrame(draw);
        }, 300);
        return;
      }

      t += 0.01;
      ctx.clearRect(0, 0, W, H);
      if (W < 10 || H < 10) {
        requestAnimationFrame(draw);
        return;
      }

      var ac = accent();
      var s = Math.min(W / 470, H / 400);

      // The window takes the space the label and telemetry leave behind.
      var availH = Math.max(70, H - topPad - botPad);
      var fw = W * 0.94;
      var fh = Math.min(availH, fw * 0.72);
      var fx = (W - fw) / 2;
      var fy = topPad + (availH - fh) / 2;
      var th = Math.max(18, Math.min(26 * s, fh * 0.15));

      var px = fx + 1;
      var py = fy + th;
      var pw = fw - 2;
      var ph = fh - th - 1;

      // Where the seam wants to be
      var target;
      var now = performance.now();
      if (now < shipUntil) {
        target = 1;
      } else if (!mouse || now - lastMove > 2400) {
        target = 0.5 + Math.sin(t * 0.62) * 0.36;
      } else {
        target = (mouse.x - px) / pw;
      }
      target = Math.max(0.06, Math.min(0.97, target));
      split += (target - split) * (reduced ? 1 : 0.11);
      if (reduced) split = 0.62;

      var seam = px + pw * split;

      ctx.save();
      ctx.beginPath();
      ctx.rect(px, py, pw, ph);
      ctx.clip();

      drawBefore(px, py, pw, ph, s);

      ctx.save();
      ctx.beginPath();
      ctx.rect(px, py, seam - px, ph);
      ctx.clip();
      // The rebuilt half sits on its own ground so the two never blend.
      fillRect(px, py, pw, ph, bone, 1);
      drawAfter(px, py, pw, ph, s, ac);
      ctx.restore();

      ctx.restore();

      chrome(fx, fy, fw, fh, th, s, ac, split);

      // The seam
      ctx.strokeStyle = ac;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(seam, py);
      ctx.lineTo(seam, py + ph);
      ctx.stroke();

      var hy = py + ph * 0.5;
      var hw = 9 * s;
      var hh = 26 * s;
      ctx.fillStyle = ac;
      rr(seam - hw / 2, hy - hh / 2, hw, hh, hw / 2);
      ctx.fill();
      ctx.strokeStyle = bone;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(seam - 2 * s, hy - 3 * s);
      ctx.lineTo(seam - 4 * s, hy);
      ctx.lineTo(seam - 2 * s, hy + 3 * s);
      ctx.moveTo(seam + 2 * s, hy - 3 * s);
      ctx.lineTo(seam + 4 * s, hy);
      ctx.lineTo(seam + 2 * s, hy + 3 * s);
      ctx.stroke();

      // Side labels, only while there is room to set them
      ctx.font = Math.max(7, 8.6 * s) + 'px "Azeret Mono", ui-monospace, monospace';
      // Set at the foot of the page, where neither half has anything drawn.
      ctx.textBaseline = 'alphabetic';
      var ly = py + ph * 0.955;
      if (seam - px > 62 * s) {
        ctx.fillStyle = 'rgba(14,14,15,0.5)';
        ctx.textAlign = 'right';
        ctx.fillText('REBUILT', seam - 9 * s, ly);
      }
      if (px + pw - seam > 82 * s) {
        ctx.fillStyle = 'rgba(14,14,15,0.34)';
        ctx.textAlign = 'left';
        ctx.fillText('WHAT THEY HAD', seam + 9 * s, ly);
      }
      ctx.textAlign = 'left';

      if (pulse > 0.02) {
        ctx.strokeStyle = ac;
        ctx.globalAlpha = pulse * 0.8;
        ctx.lineWidth = 2;
        rr(
          fx - (1 - pulse) * 14 * s,
          fy - (1 - pulse) * 14 * s,
          fw + (1 - pulse) * 28 * s,
          fh + (1 - pulse) * 28 * s,
          8 * s
        );
        ctx.stroke();
        ctx.globalAlpha = 1;
        pulse *= 0.93;
      }

      frame++;
      if (tel && frame % 4 === 0) {
        var k = split;
        var lcp = (4.8 - k * 4.18).toFixed(2);
        var cls = (0.31 * (1 - k)).toFixed(2);
        var perf = Math.round(38 + k * 61);
        tel.textContent =
          'LCP  ' + lcp + ' s\nCLS  ' + cls + '\nPERF ' + perf + ' / 100\nREBUILT ' +
          Math.round(k * 100) + '%';
      }

      if (!reduced) requestAnimationFrame(draw);
    };

    draw();
  }

  /* -------------------------------------------------------------- Bootstrap */

  function init() {
    trackNavHeight();
    setupMenu();
    startClock();
    setupReveal();
    setupWipes();
    setupCounters();
    setupMagnetic();
    setupFollow();
    setupScroll();
    setupMotion();
    fitWordmark();
    startRebuild();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
