/* ─────────────────────────────
   PenninePixel – Coffee Guide
   app.js
───────────────────────────── */

(function () {
  'use strict';

  // ── Coffee Finder Quiz ──────────────────────────────────────────────
  const RECOMMENDATIONS = {
    'bright-fast':   { method: 'AeroPress',   why: 'Fast, bright extractions with punchy fruit notes – perfect when you\'re in a hurry.' },
    'bright-medium': { method: 'Pour Over',   why: 'The slow pour highlights clarity and origin flavours. Best with a light or medium roast.' },
    'bright-slow':   { method: 'Pour Over',   why: 'Take your time with a gooseneck kettle – a meditative pour that rewards patience.' },
    'bold-fast':     { method: 'AeroPress',   why: 'Inverted AeroPress gives a bold concentrate in under 2 minutes. Add a splash of water to taste.' },
    'bold-medium':   { method: 'Moka Pot',    why: 'Rich, espresso-style coffee without an expensive machine. Strong, dark, and satisfying.' },
    'bold-slow':     { method: 'French Press', why: 'Full immersion extracts oils and body. Steep 4 minutes for a deeply satisfying cup.' },
    'smooth-fast':   { method: 'AeroPress',   why: 'Gentle pressure and lower temperature produce a silky, balanced shot with no bitterness.' },
    'smooth-medium': { method: 'Pour Over',   why: 'A well-controlled pour gives sweetness and balance – let the coffee breathe in the bloom.' },
    'smooth-slow':   { method: 'Cold Brew',   why: 'No heat means no bitterness. Steep overnight and enjoy the smoothest coffee you\'ve ever tasted.' },
  };

  const flavourGroup = document.getElementById('flavour');
  const timeGroup    = document.getElementById('time');
  const btn          = document.getElementById('recommend-btn');
  const result       = document.getElementById('result');

  let flavour = null;
  let time    = null;

  function selectOption(group, clicked) {
    group.querySelectorAll('.opt').forEach(o => o.classList.remove('selected'));
    clicked.classList.add('selected');
  }

  flavourGroup.addEventListener('click', e => {
    if (!e.target.classList.contains('opt')) return;
    flavour = e.target.dataset.val;
    selectOption(flavourGroup, e.target);
    updateBtn();
  });

  timeGroup.addEventListener('click', e => {
    if (!e.target.classList.contains('opt')) return;
    time = e.target.dataset.val;
    selectOption(timeGroup, e.target);
    updateBtn();
  });

  function updateBtn() {
    btn.disabled = !(flavour && time);
  }

  btn.addEventListener('click', () => {
    const key  = `${flavour}-${time}`;
    const rec  = RECOMMENDATIONS[key];
    if (!rec) return;

    result.hidden = false;
    result.innerHTML = `
      <strong style="color:var(--gold); font-size:1.1rem">Recommended: ${rec.method}</strong>
      <p style="margin-top:.5rem">${rec.why}</p>
      <a href="#methods" style="color:var(--gold-lt); font-size:.88rem; text-decoration:underline;">
        See the ${rec.method} recipe ↓
      </a>
    `;

    // Auto-open the matching method detail
    document.querySelectorAll('.method-card').forEach(card => {
      const title = card.querySelector('summary span:nth-child(2)').textContent.trim();
      if (title.toLowerCase().includes(rec.method.toLowerCase())) {
        card.open = true;
        setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'center' }), 400);
      }
    });
  });

  // ── Active nav link on scroll ───────────────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('nav a');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => {
          a.style.color = a.getAttribute('href') === '#' + entry.target.id
            ? 'var(--gold-lt)'
            : '';
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));

})();
