// js/about.js
// Animate skill-cards on scroll and allow small click pop effect

document.addEventListener('DOMContentLoaded', () => {
  const skillCards = document.querySelectorAll('.skill-card');

  // IntersectionObserver to reveal skill cards in sequence
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        // stagger appearance based on index
        const node = entry.target;
        const delay = Array.from(skillCards).indexOf(node) * 150;
        setTimeout(() => node.classList.add('show'), delay);
        obs.unobserve(node);
      }
    });
  }, { threshold: 0.28 });

  skillCards.forEach(card => io.observe(card));

  // Click to "pop" a skill — show temporary scaling effect + small tooltip-like text
  skillCards.forEach(card => {
    card.addEventListener('click', () => {
      card.classList.add('popped');
      // optional quick tooltip behaviour:
      const tip = document.createElement('div');
      tip.className = 'skill-tip';
      tip.textContent = card.dataset.skill || card.textContent;
      tip.style.position = 'absolute';
      tip.style.transform = 'translateY(-54px)';
      tip.style.background = 'rgba(255,255,255,0.06)';
      tip.style.color = '#eaf0f8';
      tip.style.padding = '8px 12px';
      tip.style.borderRadius = '10px';
      tip.style.fontSize = '0.9rem';
      tip.style.pointerEvents = 'none';
      tip.style.zIndex = 2000;
      card.style.position = 'relative';
      card.appendChild(tip);
      setTimeout(() => {
        tip.style.transition = 'opacity .35s ease, transform .35s ease';
        tip.style.opacity = '0';
        tip.style.transform = 'translateY(-70px)';
      }, 800);
      setTimeout(() => {
        if (tip && tip.parentNode) tip.parentNode.removeChild(tip);
        card.classList.remove('popped');
      }, 1300);
    });
  });

  // small accessibility: enable reveal on focus (keyboard)
  skillCards.forEach(c => c.setAttribute('tabindex', '0'));
});
