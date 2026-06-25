(function () {
  const DARK_BG = 'rgb(26, 25, 22)';
  const applied = new WeakSet();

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
    el.style.lineHeight = '1';
    el.style.padding = '0';

    const shift = direction === 'left' ? '-5px' : '5px';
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

  function scan(root) {
    root.querySelectorAll('a, button').forEach(el => {
      const text = el.textContent.trim();
      if (text === '←') {
        addArrowEffect(el, 'left');
      } else if (text === '→') {
        addArrowEffect(el, 'right');
      } else if (getComputedStyle(el).backgroundColor === DARK_BG) {
        addHoverEffect(el);
      }
    });
  }

  function init() {
    scan(document);

    new MutationObserver(mutations => {
      mutations.forEach(m => {
        m.addedNodes.forEach(node => {
          if (node.nodeType === 1) scan(node);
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
