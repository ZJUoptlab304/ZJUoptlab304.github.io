(function () {
  'use strict';

  const root = document.querySelector('[data-directory]');
  const tools = root.querySelector('.directory-tools');
  const search = tools.querySelector('input');
  const year = tools.querySelector('select');
  const choices = tools.querySelectorAll('[data-choice]');
  const reset = tools.querySelector('[data-reset]');
  const count = tools.querySelector('[role="status"]');
  const footer = root.querySelector('.alumni-info');
  const groups = root.querySelectorAll('[data-group]');
  const panels = root.querySelectorAll('details');
  const entries = Array.from(root.querySelectorAll('[data-entry]'), node => {
    const fields = node.querySelectorAll('.member-info, .publication-title, .publication-authors, .publication-venue');
    const text = Array.from(fields, field => field.textContent).join(' ').toLowerCase();
    return { node, text, group: node.closest('[data-group]').dataset.group };
  });
  let previousOpen;
  let selected = '';

  function update() {
    const filter = year ? year.value : selected;
    const query = search.value.toLowerCase().trim();
    const terms = query.split(/\s+/);
    const active = Boolean(filter || query);
    let total = 0;
    for (const entry of entries) {
      entry.node.hidden = (filter !== '' && entry.group !== filter) || !terms.every(term => entry.text.includes(term));
      if (!entry.node.hidden) total++;
    }
    if (active && !previousOpen) previousOpen = new Set(root.querySelectorAll('details[open]'));
    for (const panel of panels) {
      const matches = panel.querySelectorAll('[data-entry]:not([hidden])').length;
      panel.hidden = !matches;
      panel.querySelector('[data-count]').textContent = matches;
      if (active) panel.open = matches > 0;
      else if (previousOpen) panel.open = previousOpen.has(panel);
    }
    if (!active) previousOpen = null;
    for (const group of groups) group.hidden = !group.querySelector('[data-entry]:not([hidden])');
    for (const choice of choices) choice.setAttribute('aria-pressed', String(choice.dataset.choice === selected));
    if (footer) footer.hidden = active;
    count.textContent = total ? '共 ' + total + ' ' + root.dataset.unit : '没有匹配结果';
    reset.hidden = !active;
  }

  search.addEventListener('input', update);
  if (year) year.addEventListener('change', update);
  for (const choice of choices) {
    choice.addEventListener('click', () => {
      selected = choice.dataset.choice;
      update();
    });
  }
  reset.addEventListener('click', () => {
    search.value = selected = '';
    if (year) year.value = '';
    update();
    search.focus();
  });
  tools.hidden = false;
  update();
}());
