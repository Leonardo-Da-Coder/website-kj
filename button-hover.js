(function () {
  const DARK_BG = 'rgb(26, 25, 22)';
  const applied = new WeakSet();

  const SVG_LEFT = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block"><line x1="15" y1="9" x2="3" y2="9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><polyline points="8,4 3,9 8,14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const SVG_RIGHT = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block"><line x1="3" y1="9" x2="15" y2="9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><polyline points="10,4 15,9 10,14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function addHoverEffect(el) {
    if (applied.has(el)) return;
    applied.add(el);

    const existing = el.style.transition;
    const additions = 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s ease';
    el.style.transition = existing ? existing + ', ' + additions : additions;

    el.addEventListener('mouseenter', () => {
      el.style.transform = 'translateY(-3px) scale(1.04)';
      el.style.boxShadow = '0 10px 28px rgba(26, 25, 22, 0.4)';
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
      el.style.boxShadow = '';
    });
  }

  function addArrowEffect(el, direction) {
    if (applied.has(el)) return;
    applied.add(el);

    el.style.display = 'flex';
    el.style.alignItems = 'center';
    el.style.justifyContent = 'center';
    el.style.padding = '0';
    el.innerHTML = direction === 'left' ? SVG_LEFT : SVG_RIGHT;

    const shift = direction === 'left' ? '-4px' : '4px';
    el.style.transition = 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.2s ease, color 0.2s ease, box-shadow 0.3s ease';

    el.addEventListener('mouseenter', () => {
      el.style.transform = `translateX(${shift}) scale(1.08)`;
      el.style.boxShadow = '0 6px 18px rgba(26, 25, 22, 0.2)';
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
      el.style.boxShadow = '';
    });
  }

  function processEl(el) {
    const text = el.textContent.trim();
    if (text === '←') {
      addArrowEffect(el, 'left');
    } else if (text === '→') {
      addArrowEffect(el, 'right');
    } else if (getComputedStyle(el).backgroundColor === DARK_BG) {
      addHoverEffect(el);
    }
  }

  function scan(root) {
    root.querySelectorAll('a, button').forEach(processEl);
  }

  function init() {
    scan(document);

    new MutationObserver(mutations => {
      mutations.forEach(m => {
        m.addedNodes.forEach(node => {
          if (node.nodeType !== 1) return;
          if (node.matches('a, button')) processEl(node);
          scan(node);
        });
      });
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
