(function() {
  'use strict';

  var isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  // ===== 1. HERO PARALLAX =====
  function initHeroParallax() {
    if (isTouch) return;
    var hero = document.querySelector('#page-hero .hero-content');
    if (!hero) return;
    document.addEventListener('mousemove', function(e) {
      var x = (e.clientX / window.innerWidth - 0.5) * 24;
      var y = (e.clientY / window.innerHeight - 0.5) * 24;
      hero.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
    });
  }

  // ===== 2. FALLING FLOWER PETALS =====
  function createPetals() {
    var emojis = ['🌸', '🌺', '💮', '✿', '🪷'];
    var colors = ['rgba(232,160,191,0.5)', 'rgba(192,132,252,0.4)', 'rgba(245,158,11,0.3)'];
    for (var i = 0; i < 18; i++) {
      (function() {
        var p = document.createElement('div');
        var useEmoji = Math.random() > 0.4;
        var delay = (Math.random() * 12).toFixed(2);
        var duration = (12 + Math.random() * 18).toFixed(2);
        var left = (Math.random() * 100).toFixed(2);
        var size = (10 + Math.random() * 20).toFixed(1);

        if (useEmoji) {
          p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
          p.style.cssText = [
            'position:fixed;pointer-events:none;z-index:1',
            'font-size:' + size + 'px',
            'left:' + left + '%',
            'top:-30px',
            'animation:petalFall ' + duration + 's linear infinite',
            'animation-delay:' + delay + 's',
            'opacity:0'
          ].join(';');
        } else {
          p.style.cssText = [
            'position:fixed;pointer-events:none;z-index:1',
            'width:' + (3 + Math.random() * 6).toFixed(1) + 'px',
            'height:' + (3 + Math.random() * 6).toFixed(1) + 'px',
            'background:' + colors[Math.floor(Math.random() * colors.length)],
            'border-radius:50%',
            'left:' + left + '%',
            'top:-30px',
            'animation:petalFall ' + duration + 's linear infinite',
            'animation-delay:' + delay + 's',
            'opacity:0'
          ].join(';');
        }
        document.body.appendChild(p);
      })();
    }
  }

  // ===== 3. TYPEWRITER =====
  function initTypewriter() {
    var el = document.querySelector('.hero-content .subtitle');
    if (!el) return;
    var text = el.textContent;
    el.textContent = '';
    el.style.opacity = '1';
    el.style.visibility = 'visible';
    var i = 0;
    function type() {
      if (i < text.length) {
        el.textContent += text[i];
        i++;
        setTimeout(type, 50 + Math.random() * 40);
      }
    }
    setTimeout(type, 1200);
  }

  // ===== 4. REVEAL ON SCROLL =====
  function initRevealAnimations() {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.memory-card, .quote-card, .gallery-item, .guest-msg, .timeline-item').forEach(function(el) {
      el.classList.add('reveal-on-scroll');
      observer.observe(el);
    });
  }

  // ===== 5. CONFETTI BURST =====
  function burstConfetti(count) {
    count = count || 40;
    var colors = ['#e8a0bf', '#c084fc', '#f59e0b', '#fff', '#7c3aed', '#34d399', '#60a5fa'];
    var shapes = ['■', '▲', '●', '★', '♦', '♥'];
    for (var i = 0; i < count; i++) {
      (function() {
        var c = document.createElement('div');
        c.textContent = shapes[Math.floor(Math.random() * shapes.length)];
        var dur = (0.8 + Math.random() * 1.2).toFixed(2);
        var tx = ((Math.random() - 0.5) * 500).toFixed(0);
        var ty = (-(Math.random() * 400 + 100)).toFixed(0);
        c.style.cssText = [
          'position:fixed;top:50%;left:50%;pointer-events:none;z-index:999',
          'font-size:' + (10 + Math.random() * 18).toFixed(1) + 'px',
          'color:' + colors[Math.floor(Math.random() * colors.length)],
          '--tx:' + tx + 'px;--ty:' + ty + 'px',
          'animation:confettiBurst ' + dur + 's ease-out forwards',
          'animation-delay:' + (Math.random() * 0.3).toFixed(2) + 's'
        ].join(';');
        document.body.appendChild(c);
        setTimeout(function() { c.remove(); }, 2500);
      })();
    }
  }

  // ===== 6. RIPPLE EFFECT =====
  function initRipple() {
    document.querySelectorAll('.nav-btn, #submitGuestbook, #musicBtn').forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        var ripple = document.createElement('span');
        var rect = this.getBoundingClientRect();
        var size = Math.max(rect.width, rect.height) * 1.5;
        var x = e.clientX - rect.left - size / 2;
        var y = e.clientY - rect.top - size / 2;
        ripple.style.cssText = [
          'position:absolute;width:' + size + 'px;height:' + size + 'px',
          'left:' + x + 'px;top:' + y + 'px',
          'background:rgba(255,255,255,0.35);border-radius:50%',
          'pointer-events:none',
          'animation:rippleAnim 0.7s ease-out forwards'
        ].join(';');
        this.appendChild(ripple);
        setTimeout(function() { ripple.remove(); }, 700);
      });
    });
  }

  // ===== 7. CLICK EMOJI FLOATING =====
  function initClickEmoji() {
    var emojis = ['🌸', '✨', '💫', '⭐', '🌺', '💖', '🦋', '🌈', '🍀', '🎵'];
    document.addEventListener('click', function(e) {
      // Skip clicks on buttons/inputs to avoid overlap
      var tag = e.target.tagName;
      if (tag === 'BUTTON' || tag === 'INPUT' || tag === 'TEXTAREA') return;
      var emoji = document.createElement('div');
      emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      emoji.style.cssText = [
        'position:fixed;left:' + e.clientX + 'px;top:' + e.clientY + 'px',
        'pointer-events:none;z-index:9998',
        'font-size:' + (18 + Math.random() * 14).toFixed(1) + 'px',
        'animation:floatUp 1.8s ease-out forwards'
      ].join(';');
      document.body.appendChild(emoji);
      setTimeout(function() { emoji.remove(); }, 2000);
    });
  }

  // ===== 8. ANIMATED GRADIENT BACKGROUND =====
  function initAnimatedBg() {
    var hero = document.getElementById('page-hero');
    if (!hero) return;
    hero.style.backgroundSize = '400% 400%';
    hero.style.animation = 'gradientShift 15s ease infinite';
  }

  // ===== 9. GLOW CURSOR (desktop only) =====
  function initGlowCursor() {
    if (isTouch) return;
    var glow = document.createElement('div');
    glow.id = 'glowCursor';
    glow.style.cssText = [
      'position:fixed;width:30px;height:30px;border-radius:50%',
      'background:radial-gradient(circle,rgba(232,160,191,0.25),transparent 70%)',
      'pointer-events:none;z-index:9999',
      'transform:translate(-50%,-50%)',
      'transition:width 0.3s, height 0.3s, background 0.3s',
      'display:none'
    ].join(';');
    document.body.appendChild(glow);

    var timer;
    document.addEventListener('mousemove', function(e) {
      glow.style.display = 'block';
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
      clearTimeout(timer);
      timer = setTimeout(function() { glow.style.display = 'none'; }, 3000);
    });

    document.querySelectorAll('a, button, .nav-btn, .memory-card, .gallery-item, .quote-card').forEach(function(el) {
      el.addEventListener('mouseenter', function() {
        glow.style.width = '70px';
        glow.style.height = '70px';
        glow.style.background = 'radial-gradient(circle,rgba(232,160,191,0.45),transparent 70%)';
      });
      el.addEventListener('mouseleave', function() {
        glow.style.width = '30px';
        glow.style.height = '30px';
        glow.style.background = 'radial-gradient(circle,rgba(232,160,191,0.25),transparent 70%)';
      });
    });
  }

  // ===== INIT =====
  document.addEventListener('DOMContentLoaded', function() {
    initHeroParallax();
    createPetals();
    initTypewriter();
    initRevealAnimations();
    initRipple();
    initClickEmoji();
    initAnimatedBg();
    initGlowCursor();

    // Confetti on first click anywhere
    document.addEventListener('click', function firstClick() {
      burstConfetti(25);
      document.removeEventListener('click', firstClick);
    });
  });

  window.burstConfetti = burstConfetti;
})();
