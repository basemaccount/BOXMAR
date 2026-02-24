const fs = require('fs');
const path = 'c:/Users/progr/OneDrive/Desktop/BOXMAR/index.html';
let html = fs.readFileSync(path, 'utf8');

// ─────────────────────────────────────────────────────────────────────────────
// 1. INJECT FIX CSS BLOCK before </head>
// ─────────────────────────────────────────────────────────────────────────────
const fixCSS = `
<style id="homepage-fixes">
/* ══ FIX 1: Broken reveal animations → always visible ══ */
.reveal, .reveal-delay-1, .reveal-delay-2, .reveal-delay-3, .reveal-delay-4,
[class*="reveal"] {
  opacity: 1 !important;
  transform: none !important;
  visibility: visible !important;
}

/* ══ FIX 2: Stats numbers — low contrast on dark bg ══ */
.stat-number {
  color: #ffffff !important;
  font-size: 3rem !important;
  font-weight: 800 !important;
  text-shadow: 0 0 20px rgba(16,185,129,0.4) !important;
}
.stat-label {
  color: rgba(255,255,255,0.7) !important;
  font-size: 0.9rem !important;
  font-weight: 500 !important;
}
.stat-card {
  background: rgba(255,255,255,0.06) !important;
  border: 1px solid rgba(255,255,255,0.1) !important;
  border-radius: 1.25rem !important;
  padding: 2rem 1.5rem !important;
  text-align: center !important;
  transition: background 0.3s, transform 0.3s, box-shadow 0.3s !important;
}
.stat-card:hover {
  background: rgba(16,185,129,0.1) !important;
  transform: translateY(-4px) !important;
  box-shadow: 0 12px 40px rgba(16,185,129,0.15) !important;
}
.stat-icon {
  display: flex !important;
  justify-content: center !important;
  margin-bottom: 1rem !important;
}
.stats-grid {
  display: grid !important;
  grid-template-columns: repeat(4, 1fr) !important;
  gap: 1.5rem !important;
}
@media (max-width: 768px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
}

/* ══ FIX 3: Testimonials - show content ══ */
.testimonials-slider {
  overflow: hidden !important;
  border-radius: 1.5rem !important;
  background: #ffffff !important;
  box-shadow: 0 8px 40px rgba(0,0,0,0.1) !important;
  position: relative !important;
}
.testimonials-track {
  display: flex !important;
  transition: transform 0.5s ease !important;
  width: 100% !important;
}
.testimonial-card {
  min-width: 100% !important;
  padding: 3rem 3.5rem !important;
  box-sizing: border-box !important;
  background: #fff !important;
  display: block !important;
}
.testimonial-quote {
  font-size: 1.1rem !important;
  line-height: 1.8 !important;
  color: #374151 !important;
  font-style: italic !important;
  margin-bottom: 1.75rem !important;
  display: block !important;
  opacity: 1 !important;
}
.testimonial-author {
  font-size: 1.05rem !important;
  font-weight: 700 !important;
  color: #0a1628 !important;
  display: block !important;
}
.testimonial-role {
  font-size: 0.875rem !important;
  color: #10b981 !important;
  font-weight: 500 !important;
  display: block !important;
  margin-top: 0.25rem !important;
}
.testimonial-dots {
  display: flex !important;
  justify-content: center !important;
  gap: 0.5rem !important;
  padding: 1.25rem !important;
  background: #fff !important;
  border-top: 1px solid #f0f0f0 !important;
}
.testimonial-dot {
  width: 10px !important; height: 10px !important;
  border-radius: 50% !important;
  background: #d1d5db !important;
  cursor: pointer !important;
  transition: background 0.3s, width 0.3s !important;
  display: block !important;
}
.testimonial-dot.active {
  background: #10b981 !important;
  width: 28px !important;
  border-radius: 5px !important;
}

/* ══ FIX 4: Bento grid service cards visibility ══ */
.bento-grid {
  display: grid !important;
  grid-template-columns: repeat(3, 1fr) !important;
  grid-auto-rows: minmax(200px, auto) !important;
  gap: 1.25rem !important;
}
.bento-card {
  opacity: 1 !important;
  transform: none !important;
  border-radius: 1.25rem !important;
  border: 1px solid rgba(255,255,255,0.08) !important;
  background: rgba(255,255,255,0.04) !important;
  padding: 2rem !important;
  transition: background 0.3s, transform 0.3s, border-color 0.3s !important;
  display: flex !important;
  flex-direction: column !important;
  justify-content: flex-end !important;
  position: relative !important;
  overflow: hidden !important;
  cursor: pointer !important;
}
.bento-card:hover {
  background: rgba(255,255,255,0.08) !important;
  transform: translateY(-3px) !important;
  border-color: rgba(255,255,255,0.15) !important;
}
.bento-card.large { grid-column: span 2 !important; grid-row: span 2 !important; }
.bento-card.wide  { grid-column: span 2 !important; }
.bento-content h3 {
  font-size: 1.25rem !important;
  font-weight: 700 !important;
  color: #ffffff !important;
  margin-bottom: 0.5rem !important;
}
.bento-content p {
  color: rgba(255,255,255,0.6) !important;
  font-size: 0.875rem !important;
  line-height: 1.6 !important;
}
.bento-icon {
  width: 48px !important; height: 48px !important;
  border-radius: 12px !important;
  background: rgba(255,255,255,0.1) !important;
  display: flex !important; align-items: center !important; justify-content: center !important;
  margin-bottom: 1rem !important;
}
.bento-large-visual {
  position: absolute !important;
  right: 1.5rem !important; top: 1.5rem !important;
  opacity: 0.15 !important;
}
.bento-arrow {
  position: absolute !important;
  top: 1.25rem !important; right: 1.25rem !important;
  width: 36px !important; height: 36px !important;
  background: rgba(255,255,255,0.08) !important;
  border-radius: 50% !important;
  display: flex !important; align-items: center !important; justify-content: center !important;
  color: rgba(255,255,255,0.5) !important;
  transition: background 0.3s, color 0.3s !important;
}
.bento-card:hover .bento-arrow {
  background: rgba(255,255,255,0.15) !important;
  color: #ffffff !important;
}
@media (max-width: 900px) {
  .bento-grid { grid-template-columns: repeat(2, 1fr) !important; }
  .bento-card.large { grid-column: span 2 !important; grid-row: span 1 !important; }
}
@media (max-width: 600px) {
  .bento-grid { grid-template-columns: 1fr !important; }
  .bento-card.large, .bento-card.wide { grid-column: span 1 !important; }
}

/* ══ FIX 5: Section--gray = flat pale → add subtle depth ══ */
.section--gray {
  background: #f0f4f8 !important;
}

/* ══ FIX 6: About section promise cards on dark bg ══ */
.promise-card {
  border-radius: 1rem !important;
  padding: 1.5rem !important;
  border: 1px solid rgba(255,255,255,0.08) !important;
  background: rgba(255,255,255,0.05) !important;
  opacity: 1 !important;
  transform: none !important;
}
.promise-card h4 {
  font-size: 1rem !important;
  margin-bottom: 0.5rem !important;
}
.promise-icon {
  width: 44px !important; height: 44px !important;
  border-radius: 10px !important;
  background: rgba(16,185,129,0.15) !important;
  display: flex !important; align-items: center !important; justify-content: center !important;
  margin-bottom: 1rem !important;
}

/* ══ FIX 7: Mission/Vision mv-card styling ══ */
.mv-card {
  background: #ffffff !important;
  border-radius: 1.25rem !important;
  padding: 2rem 2.5rem !important;
  box-shadow: 0 4px 24px rgba(0,0,0,0.07) !important;
  opacity: 1 !important;
  transform: none !important;
}
.mv-card h3 {
  font-size: 1.2rem !important;
  font-weight: 800 !important;
  color: #0a1628 !important;
  margin-bottom: 0.75rem !important;
}
.mv-card p {
  color: #4b5563 !important;
  line-height: 1.75 !important;
  font-size: 0.95rem !important;
}

/* ══ FIX 8: section title contrast on gray ══ */
.section--gray .section-title {
  color: #0a1628 !important;
}
.section--gray .section-label {
  color: #10b981 !important;
}

/* ══ FIX 9: Trust bar icons ══ */
.trust-bar {
  background: #0a1628 !important;
  padding: 1rem 0 !important;
}
.trust-item span {
  color: rgba(255,255,255,0.85) !important;
  font-size: 0.9rem !important;
}

/* ══ FIX 10: WhatsApp + Chat button overlap fix ══ */
#whatsapp-btn, .whatsapp-float {
  bottom: 5rem !important;
}

/* ══ FIX 11: Scroll-to-top button ══ */
#scrollTop, .scroll-top-btn {
  bottom: 5rem !important;
}

/* ══ FIX 12: Hero title sizing — too oversized ══ */
.hero-title-creative {
  font-size: clamp(2.2rem, 5vw, 3.8rem) !important;
  line-height: 1.1 !important;
  letter-spacing: -0.02em !important;
}
.gradient-text {
  background: linear-gradient(135deg, #f59e0b 0%, #fbbf24 40%, #f59e0b 100%) !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  background-clip: text !important;
}

/* ══ FIX 13: section text on dark bg - about section ══ */
.section--dark .section-title {
  color: #ffffff !important;
}
.section--dark .section-label {
  color: #10b981 !important;
}
.section--dark .section-subtitle {
  color: rgba(255,255,255,0.65) !important;
}
</style>
`;

html = html.replace('</head>', fixCSS + '\n</head>');

// ─────────────────────────────────────────────────────────────────────────────
// 2. INJECT FIX JAVASCRIPT before </body>
// ─────────────────────────────────────────────────────────────────────────────
const fixJS = `
<script id="homepage-fix-js">
// ── Testimonials auto-slider ───────────────────────────────────────────────
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    const track   = document.querySelector('.testimonials-track');
    const dots    = document.querySelectorAll('.testimonial-dot');
    const cards   = document.querySelectorAll('.testimonial-card');
    if (!track || !cards.length) return;

    let current = 0;
    function goTo(i) {
      current = i;
      track.style.transform = 'translateX(-' + (100 * i) + '%)';
      dots.forEach((d, j) => d.classList.toggle('active', j === i));
    }

    dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));
    setInterval(() => goTo((current + 1) % cards.length), 5000);
  });
})();

// ── Stat counter animation ─────────────────────────────────────────────────
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    const stats = document.querySelectorAll('.stat-number[data-count]');
    if (!stats.length) return;

    function runCounter(el) {
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || '';
      const duration = 1600;
      const steps = 50;
      let current = 0;
      const inc = target / steps;
      el.textContent = '0' + suffix;
      const t = setInterval(() => {
        current = Math.min(current + inc, target);
        el.textContent = Math.floor(current).toLocaleString() + suffix;
        if (current >= target) clearInterval(t);
      }, duration / steps);
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          runCounter(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });

    stats.forEach(s => io.observe(s));
  });
})();

// ── Remove any external ScrollReveal interference ─────────────────────────
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    // Force all reveal elements visible in case ScrollReveal set opacity:0
    document.querySelectorAll('[class*="reveal"]').forEach(function(el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.style.visibility = 'visible';
    });
  });
})();
</script>
`;

html = html.replace('</body>', fixJS + '\n</body>');

fs.writeFileSync(path, html, 'utf8');
console.log('✅ Homepage fixes applied!');
console.log('  - Fixed reveal animation visibility (opacity bug)');
console.log('  - Fixed stats card + number contrast');
console.log('  - Fixed testimonials slider rendering');
console.log('  - Fixed bento grid service cards');
console.log('  - Fixed mission/vision cards');
console.log('  - Fixed promise cards in about section');
console.log('  - Fixed hero title sizing');
console.log('  - Added animated stat counters');
console.log('  - Fixed WhatsApp button overlap');
