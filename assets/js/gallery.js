// Override the theme's image popup for these galleries only. Do not prefetch originals.
jQuery(function ($) {
  $('[data-gallery]').magnificPopup({
    type: 'image',
    tClose: '关闭（Esc）',
    tLoading: '正在加载原图…',
    gallery: {
      enabled: true,
      preload: [0, 0],
      tPrev: '上一张（←）',
      tNext: '下一张（→）',
      tCounter: '%curr% / %total%'
    },
    image: {
      titleSrc: function (item) {
        return $('<span>').text(item.el.find('img').attr('alt')).html();
      },
      tError: '原图加载失败，<a href="%url%">重新打开</a>'
    }
  });
});

// Sticky floating sidebar TOC scroll-spy on Team Life page
(function () {
  'use strict';

  var sections = Array.prototype.slice.call(document.querySelectorAll('[data-life-section]'));
  var links = Array.prototype.slice.call(document.querySelectorAll('[data-toc-link]'));
  if (!sections.length || !links.length) return;

  var linkMap = {};
  links.forEach(function (link) {
    linkMap[link.getAttribute('data-toc-link')] = link;
  });

  function setActive(id) {
    links.forEach(function (link) {
      var active = link.getAttribute('data-toc-link') === id;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  var ticking = false;
  function updateActiveOnScroll() {
    ticking = false;
    var offset = 150;
    var activeId = sections[0].getAttribute('data-life-section');
    for (var i = 0; i < sections.length; i++) {
      var rect = sections[i].getBoundingClientRect();
      if (rect.top <= offset) {
        activeId = sections[i].getAttribute('data-life-section');
      } else {
        break;
      }
    }
    /* If scrolled to bottom of page, highlight last item */
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
      activeId = sections[sections.length - 1].getAttribute('data-life-section');
    }
    setActive(activeId);
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateActiveOnScroll);
    }
  }, { passive: true });

  links.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('data-toc-link');
      var target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        setActive(id);
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '#' + id);
        }
      }
    });
  });

  var topBtn = document.querySelector('[data-toc-top]');
  if (topBtn) {
    topBtn.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  updateActiveOnScroll();
}());
