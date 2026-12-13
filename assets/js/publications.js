(function () {
  'use strict';

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (error) { /* Try the browser's legacy copy command. */ }
    }
    const focus = document.activeElement;
    const field = document.createElement('textarea');
    field.value = text;
    field.readOnly = true;
    field.style.cssText = 'position:fixed;top:0;opacity:0';
    document.body.appendChild(field);
    try {
      field.select();
      return document.execCommand('copy');
    } catch (error) {
      return false;
    } finally {
      field.remove();
      if (focus) focus.focus({ preventScroll: true });
    }
  }

  function setExpanded(toggle, expanded) {
    const panel = document.getElementById(toggle.getAttribute('aria-controls'));
    toggle.setAttribute('aria-expanded', String(expanded));
    panel.hidden = !expanded;
  }

  // Independent panels keep the current paper in place when comparing citations.
  document.querySelectorAll('[data-bibtex-toggle]').forEach(toggle => {
    toggle.addEventListener('click', () => setExpanded(toggle, toggle.getAttribute('aria-expanded') !== 'true'));
  });

  document.querySelectorAll('[data-bibtex-copy], [data-featured-bibtex-copy]').forEach(button => {
    const paper = button.closest('article');
    const featured = button.closest('.featured-bibtex-copy');
    const source = paper.querySelector('[data-featured-bibtex-source], [data-bibtex-panel] code');
    const label = paper.querySelector('[data-featured-copy-feedback], [data-copy-label]');
    let timer;
    button.addEventListener('click', async () => {
      const ok = await copyText(source.textContent.trim());
      clearTimeout(timer);
      if (featured) {
        featured.classList.add('is-copied');
        source.hidden = ok;
      }
      label.textContent = ok ? '已复制' : '请手动复制';
      if (!ok) {
        const range = document.createRange();
        range.selectNodeContents(source);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
      timer = setTimeout(() => {
        if (featured) featured.classList.remove('is-copied');
        label.textContent = featured ? '' : '复制';
      }, ok ? 1600 : 3500);
    });
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.target.matches('input, select')) return;
    document.querySelectorAll('[data-bibtex-toggle][aria-expanded="true"]').forEach(toggle => {
      if (toggle.closest('article').contains(document.activeElement)) toggle.focus({ preventScroll: true });
      setExpanded(toggle, false);
    });
    document.querySelectorAll('[data-featured-bibtex-source]').forEach(node => { node.hidden = true; });
  });
}());
