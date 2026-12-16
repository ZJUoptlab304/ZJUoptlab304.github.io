(function () {
  'use strict';

  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var carousel = document.querySelector('[data-hero-carousel]');
  var viewport = carousel ? carousel.querySelector('.hero-stage__viewport') : null;

  if (carousel) {
    var track = carousel.querySelector('[data-hero-track]');
    var originalSlides = Array.prototype.slice.call(carousel.querySelectorAll('[data-hero-slide]'));
    var dots = Array.prototype.slice.call(carousel.querySelectorAll('[data-hero-dot]'));
    var prevBtn = carousel.querySelector('[data-hero-prev]');
    var nextBtn = carousel.querySelector('[data-hero-next]');
    var total = originalSlides.length;
    var current = 0;
    var trackIndex = 1;
    var isTransitioning = false;
    var timer = null;
    var INTERVAL = 4500;

    if (track && total > 1) {
      /* Clone edge slides for seamless infinite horizontal sliding */
      var firstClone = originalSlides[0].cloneNode(true);
      var lastClone = originalSlides[total - 1].cloneNode(true);
      firstClone.classList.remove('is-active');
      lastClone.classList.remove('is-active');
      firstClone.removeAttribute('data-hero-slide');
      lastClone.removeAttribute('data-hero-slide');
      firstClone.setAttribute('aria-hidden', 'true');
      lastClone.setAttribute('aria-hidden', 'true');
      track.appendChild(firstClone);
      track.insertBefore(lastClone, originalSlides[0]);

      function applyTransform(idx, animate) {
        if (animate) {
          track.classList.add('is-animating');
        } else {
          track.classList.remove('is-animating');
        }
        track.style.transform = 'translate3d(' + (-idx * 100) + '%, 0, 0)';
      }

      function restartZoom(slideEl, syncTimeMs) {
        if (!slideEl || reducedMotion) return;
        var img = slideEl.querySelector('img');
        if (!img) return;
        slideEl.classList.remove('is-zooming');
        img.style.animation = 'none';
        void img.offsetWidth;
        img.style.animation = '';
        slideEl.classList.add('is-zooming');
        if (typeof syncTimeMs === 'number' && img.getAnimations) {
          var anims = img.getAnimations();
          if (anims && anims.length) {
            anims[0].currentTime = syncTimeMs;
          }
        }
      }

      function syncIndicators(realIdx) {
        originalSlides.forEach(function (slide, idx) {
          var active = idx === realIdx;
          slide.classList.toggle('is-active', active);
          slide.setAttribute('aria-hidden', active ? 'false' : 'true');
          if (!active) {
            slide.classList.remove('is-zooming');
          }
        });
        firstClone.classList.remove('is-zooming');
        lastClone.classList.remove('is-zooming');
        dots.forEach(function (dot, idx) {
          var active = idx === realIdx;
          dot.classList.remove('is-active');
          dot.setAttribute('aria-selected', active ? 'true' : 'false');
          if (active) {
            void dot.offsetWidth;
            dot.classList.add('is-active');
          }
        });
      }

      function getCurrentAnimTime(slideEl) {
        if (!slideEl) return 0;
        var img = slideEl.querySelector('img');
        if (!img || !img.getAnimations) return 0;
        var anims = img.getAnimations();
        return anims && anims.length && typeof anims[0].currentTime === 'number' ? anims[0].currentTime : 0;
      }

      function snapIfClone() {
        if (trackIndex === total + 1) {
          var t1 = getCurrentAnimTime(firstClone);
          trackIndex = 1;
          applyTransform(trackIndex, false);
          restartZoom(originalSlides[0], t1);
        } else if (trackIndex === 0) {
          var t2 = getCurrentAnimTime(lastClone);
          trackIndex = total;
          applyTransform(trackIndex, false);
          restartZoom(originalSlides[total - 1], t2);
        }
        isTransitioning = false;
      }

      function moveToTrack(nextTrackIdx) {
        if (isTransitioning) {
          snapIfClone();
        }
        isTransitioning = true;
        trackIndex = nextTrackIdx;
        current = ((trackIndex - 1) % total + total) % total;
        applyTransform(trackIndex, true);
        syncIndicators(current);
        var targetSlide = trackIndex === total + 1 ? firstClone : (trackIndex === 0 ? lastClone : originalSlides[current]);
        restartZoom(targetSlide, 0);
      }

      function step(delta) {
        moveToTrack(trackIndex + delta);
      }

      function goToSlide(realIdx) {
        if (realIdx === current && !isTransitioning) return;
        moveToTrack(realIdx + 1);
      }

      function stop() {
        if (timer) {
          window.clearInterval(timer);
          timer = null;
        }
      }

      function start() {
        stop();
        timer = window.setInterval(function () {
          if (!document.hidden) {
            step(1);
          }
        }, INTERVAL);
      }

      track.addEventListener('transitionend', function (e) {
        if (e.propertyName === 'transform') {
          snapIfClone();
        }
      });

      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          step(-1);
          start();
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          step(1);
          start();
        });
      }

      dots.forEach(function (dot, idx) {
        dot.addEventListener('click', function () {
          goToSlide(idx);
          start();
        });
      });

      carousel.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') {
          step(-1);
          start();
        } else if (e.key === 'ArrowRight') {
          step(1);
          start();
        }
      });

      document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
          stop();
        } else {
          snapIfClone();
          syncIndicators(current);
          start();
        }
      });

      applyTransform(trackIndex, false);
      syncIndicators(0);
      restartZoom(originalSlides[0], 0);
      start();
    }
  }

  /* Continuous scroll-driven parallax engine + reading progress beam */
  var masthead = document.querySelector('.masthead');
  var progressBar = document.querySelector('[data-scroll-progress]');
  var parallaxNodes = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]')).map(function (el) {
    return {
      el: el,
      range: parseFloat(el.getAttribute('data-parallax')) || 0
    };
  });
  var scrollTicking = false;

  function onScrollFrame() {
    scrollTicking = false;
    var y = window.scrollY || window.pageYOffset || 0;
    var vh = window.innerHeight || 900;

    if (masthead && carousel) {
      var threshold = Math.max(120, carousel.offsetHeight - 96);
      masthead.classList.toggle('is-scrolled', y > threshold);
    }

    if (progressBar) {
      var docHeight = Math.max(1, document.documentElement.scrollHeight - vh);
      var ratio = Math.max(0, Math.min(1, y / docHeight));
      progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    }

    if (reducedMotion) return;

    /* Hero deep curtain parallax: hero gently recedes & scales as content glides over it */
    if (viewport && carousel) {
      var heroH = carousel.offsetHeight || vh;
      if (y <= heroH + 140) {
        var heroRatio = Math.max(0, Math.min(1, y / heroH));
        var shiftY = y * 0.34;
        var scale = 1 + heroRatio * 0.055;
        viewport.style.transform = 'translate3d(0, ' + shiftY.toFixed(1) + 'px, 0) scale(' + scale.toFixed(4) + ')';
        viewport.style.opacity = (1 - heroRatio * 0.28).toFixed(3);
      }
    }

    /* Differential multi-layer depth parallax across sections & ambient optical orbs */
    for (var i = 0; i < parallaxNodes.length; i++) {
      var item = parallaxNodes[i];
      var rect = item.el.getBoundingClientRect();
      if (rect.bottom < -160 || rect.top > vh + 160) continue;
      var center = rect.top + rect.height * 0.5;
      var norm = (center - vh * 0.5) / (vh * 0.65);
      norm = Math.max(-1.15, Math.min(1.15, norm));
      var offset = norm * item.range;
      item.el.style.setProperty('--py', offset.toFixed(1) + 'px');
    }
  }

  function requestScrollUpdate() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(onScrollFrame);
    }
  }

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });
  onScrollFrame();

  /* Rolling number count-up animation */
  function formatNumber(val, fmt) {
    if (fmt === 'comma') {
      return val.toLocaleString('en-US');
    }
    return String(val);
  }

  function animateCountUp(el) {
    if (el.dataset.counted === 'true') return;
    el.dataset.counted = 'true';
    var target = parseInt(el.dataset.countup, 10);
    if (isNaN(target)) return;
    var suffix = el.dataset.suffix || '';
    var fmt = el.dataset.format || '';

    if (reducedMotion) {
      el.textContent = formatNumber(target, fmt) + suffix;
      return;
    }

    var duration = target > 1000 ? 1500 : 1150;
    var startTime = null;
    el.textContent = '0' + suffix;

    function tick(now) {
      if (startTime === null) startTime = now;
      var elapsed = now - startTime;
      var progress = Math.min(1, elapsed / duration);
      var eased = 1 - Math.pow(1 - progress, 3.2);
      var currentVal = Math.round(eased * target);
      el.textContent = formatNumber(currentVal, fmt) + suffix;
      if (progress < 1) {
        window.requestAnimationFrame(tick);
      } else {
        el.textContent = formatNumber(target, fmt) + suffix;
        el.classList.add('is-landed');
      }
    }

    window.requestAnimationFrame(tick);
  }

  /* Optics-inspired scroll-reveal triggers */
  var revealNodes = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if (revealNodes.length && 'IntersectionObserver' in window && !reducedMotion) {
    revealNodes.forEach(function (node) {
      var delay = node.getAttribute('data-delay');
      if (delay) {
        node.style.setProperty('--reveal-delay', delay + 'ms');
      }
      node.classList.add('will-reveal');
    });

    var countNodes = document.querySelectorAll('[data-countup]');
    Array.prototype.forEach.call(countNodes, function (el) {
      el.textContent = '0' + (el.dataset.suffix || '');
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var target = entry.target;
        target.classList.add('is-visible');
        var delayMs = parseInt(target.getAttribute('data-delay') || '0', 10);
        var counter = target.matches('[data-countup]') ? target : target.querySelector('[data-countup]');
        if (counter) {
          window.setTimeout(function () {
            animateCountUp(counter);
          }, delayMs + 140);
        }
        io.unobserve(target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

    revealNodes.forEach(function (node) {
      io.observe(node);
    });
  } else {
    Array.prototype.forEach.call(document.querySelectorAll('[data-countup]'), function (el) {
      var target = parseInt(el.dataset.countup, 10);
      if (!isNaN(target)) {
        el.textContent = formatNumber(target, el.dataset.format || '') + (el.dataset.suffix || '');
      }
    });
  }
}());
