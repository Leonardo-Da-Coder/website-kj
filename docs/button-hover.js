(function () {
  const DARK_BG = 'rgb(26, 25, 22)';
  const processed = new WeakSet();

  // Lucide-style: full-length shaft balances the arrowhead so neither side dominates visually
  // 20×20 viewBox centered at (10,10); shaft x=4..16 + arrowhead — bounding box centered at (10,10)
  const SVG_LEFT = '<svg style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:block;pointer-events:none" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 10H4M9 4L4 10L9 16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const SVG_RIGHT = '<svg style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:block;pointer-events:none" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 10H16M11 4L16 10L11 16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  // Event delegation on document — survives the bundler's full document swap
  document.addEventListener('mouseover', function (e) {
    const arrow = e.target.closest('[data-arrow]');
    if (arrow) {
      arrow.style.background = '#1A1916';
      arrow.style.color = '#F7F5F0';
      const dir = arrow.dataset.arrow;
      arrow.style.transform = 'translateX(' + (dir === 'left' ? '-3px' : '3px') + ') scale(1.08)';
      arrow.style.boxShadow = '0 6px 18px rgba(26, 25, 22, 0.2)';
      return;
    }
    const lift = e.target.closest('[data-hover-lift]');
    if (lift) {
      lift.style.transform = 'translateY(-3px) scale(1.04)';
      lift.style.boxShadow = '0 10px 28px rgba(26, 25, 22, 0.4)';
    }
  });

  document.addEventListener('mouseout', function (e) {
    const arrow = e.target.closest('[data-arrow]');
    if (arrow) {
      if (arrow.contains(e.relatedTarget)) return;
      arrow.style.background = '';
      arrow.style.color = '';
      arrow.style.transform = '';
      arrow.style.boxShadow = '';
      return;
    }
    const lift = e.target.closest('[data-hover-lift]');
    if (lift) {
      if (lift.contains(e.relatedTarget)) return;
      lift.style.transform = '';
      lift.style.boxShadow = '';
    }
  });

  function processEl(el) {
    if (processed.has(el)) return;
    const text = el.textContent.trim();
    if (text === '←' || text === '→') {
      const dir = text === '←' ? 'left' : 'right';
      processed.add(el);
      el.dataset.arrow = dir;
      el.style.position = 'relative';
      el.style.overflow = 'hidden';
      el.style.padding = '0';
      el.style.transition = 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.2s ease, color 0.2s ease, box-shadow 0.3s ease';
      el.textContent = '';
      el.insertAdjacentHTML('beforeend', dir === 'left' ? SVG_LEFT : SVG_RIGHT);
    } else if (getComputedStyle(el).backgroundColor === DARK_BG) {
      processed.add(el);
      el.dataset.hoverLift = '';
      const existing = el.style.transition;
      const add = 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s ease';
      el.style.transition = existing ? existing + ', ' + add : add;
    }
  }

  function scan() {
    document.querySelectorAll('a, button').forEach(processEl);
  }

  function init() {
    scan();
    // MutationObserver for same-document dynamic content
    try {
      new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
    } catch (e) {}
    // Polling fallback — catches elements added after the bundler replaces the document root
    setInterval(scan, 400);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
