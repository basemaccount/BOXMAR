const fs = require('fs');
const base = 'c:/Users/progr/OneDrive/Desktop/BOXMAR/services/';
const files = ['sea.html', 'air.html', 'road.html', 'rail.html', 'chemical.html', 'food.html'];

const badScript = `// ── Reveal animations for process steps ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const steps = document.querySelectorAll('.process-step');
  steps.forEach((step, i) => {
    step.style.opacity = '0';
    step.style.transform = 'translateY(32px)';
    step.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    setTimeout(() => {
      const io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => {
            step.style.opacity = '1';
            step.style.transform = 'translateY(0)';
          }, i * 120);
          io.disconnect();
        }
      }, { threshold: 0.2 });
      io.observe(step);
    }, 100);
  });`;

// Fixed version: uses CSS class toggle, not inline opacity=0 which causes
// invisible content when intersection observer doesn't fire correctly
const fixedScript = `// ── Reveal animations for process steps ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const steps = document.querySelectorAll('.process-step');
  steps.forEach((step, i) => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTimeout(() => {
          step.classList.add('step-revealed');
        }, i * 120);
        io.disconnect();
      }
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    io.observe(step);
  });`;

files.forEach(f => {
    let content = fs.readFileSync(base + f, 'utf8');

    // Remove the bad animation script that makes steps invisible
    if (content.includes("step.style.opacity = '0'")) {
        content = content.replace(badScript, fixedScript);
        console.log('Fixed animation in: ' + f);
    } else {
        console.log('No bad animation found in: ' + f);
    }

    // Also add CSS for the reveal class (if not already present)
    const revealCSS = `
  /* ── Process step reveal via class toggle ── */
  .process-step { opacity: 1; transform: translateY(0); }
  .process-step.step-revealed { opacity: 1; transform: translateY(0); }`;

    if (!content.includes('step-revealed') || !content.includes('opacity: 1; transform: translateY(0)')) {
        content = content.replace('</style>', revealCSS + '\n  </style>');
    }

    fs.writeFileSync(base + f, content, 'utf8');
});

console.log('\nDone fixing animations!');
