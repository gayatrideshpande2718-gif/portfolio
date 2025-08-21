// js/main.js
// small helper: set active nav link and mobile toggle

document.addEventListener('DOMContentLoaded', function () {
  // active nav link highlight (by filename)
  const links = Array.from(document.querySelectorAll('.nav-links a'));
  const current = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(a => {
    const href = a.getAttribute('href');
    if (href === current || (href === 'index.html' && current === '')) {
      a.classList.add('active');
    }
  });

  // mobile toggle button (create only if small screen)
  const topbar = document.querySelector('.topbar');
  const toggle = document.createElement('button');
  toggle.className = 'mobile-toggle';
  toggle.setAttribute('aria-label','Open menu');
  toggle.innerHTML = '☰';
  toggle.style.marginLeft = '12px';
  toggle.style.background = 'transparent';
  toggle.style.border = 'none';
  toggle.style.color = 'white';
  toggle.style.fontSize = '1.2rem';
  toggle.style.cursor = 'pointer';

  const navlinks = document.querySelector('.nav-links');
  function updateToggleVisibility() {
    if (window.innerWidth <= 960) {
      if (!topbar.contains(toggle)) topbar.querySelector('.nav-inner').appendChild(toggle);
    } else {
      if (topbar.contains(toggle)) toggle.remove();
      navlinks.style.display = '';
    }
  }
  updateToggleVisibility();
  window.addEventListener('resize', updateToggleVisibility);

  toggle.addEventListener('click', () => {
    if (navlinks.style.display === 'flex' || navlinks.style.display === 'block') {
      navlinks.style.display = 'none';
    } else {
      navlinks.style.display = 'block';
      navlinks.style.position = 'absolute';
      navlinks.style.top = '64px';
      navlinks.style.right = '18px';
      navlinks.style.background = 'rgba(0,0,0,0.6)';
      navlinks.style.border = '1px solid rgba(255,255,255,0.04)';
      navlinks.style.padding = '10px';
      navlinks.style.borderRadius = '8px';
      navlinks.style.flexDirection = 'column';
      navlinks.style.gap = '10px';
    }
  });
});
