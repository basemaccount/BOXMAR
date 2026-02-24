const fs = require('fs');
const base = 'c:/Users/progr/OneDrive/Desktop/BOXMAR/services/';

// ─── Hero background overrides per service ────────────────────────────────────
const heroBg = {
    'sea.html': 'linear-gradient(135deg, #0c1e3c 0%, #0a3060 40%, #082960 60%, #0a1628 100%)',
    'air.html': 'linear-gradient(135deg, #0a1628 0%, #0c2044 40%, #0e2854 60%, #0a1628 100%)',
    'road.html': 'linear-gradient(135deg, #0a1628 0%, #1a1206 30%, #231a08 60%, #0a1628 100%)',
    'rail.html': 'linear-gradient(135deg, #0a1628 0%, #1a0808 40%, #200c0c 60%, #0a1628 100%)',
    'chemical.html': 'linear-gradient(135deg, #0a1628 0%, #051a14 40%, #072016 60%, #0a1628 100%)',
    'food.html': 'linear-gradient(135deg, #0a1628 0%, #0d1f08 40%, #111f06 60%, #0a1628 100%)',
};

const heroAccent = {
    'sea.html': '#0ea5e9',
    'air.html': '#38bdf8',
    'road.html': '#f59e0b',
    'rail.html': '#ef4444',
    'chemical.html': '#10b981',
    'food.html': '#84cc16',
};

// Enhancement CSS + JS block
function buildEnhancement(file) {
    const bg = heroBg[file];
    const accent = heroAccent[file];

    return `
<!-- ══ Enhancement Block ══ -->
<style>
  /* ── Hero background ── */
  .page-hero {
    background: ${bg} !important;
    min-height: 420px;
    position: relative;
    overflow: hidden;
  }
  .page-hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 60% 30%, ${accent}22 0%, transparent 65%);
    pointer-events: none;
  }
  .page-hero::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0; right: 0;
    height: 70px;
    background: #f8fafc;
    clip-path: ellipse(55% 100% at 50% 100%);
  }
  .page-hero h1 {
    font-size: clamp(2.5rem, 5vw, 4rem) !important;
    font-weight: 800 !important;
    letter-spacing: -0.02em;
    line-height: 1.1;
  }
  
  /* ── Floating accent particles ── */
  .hero-particle {
    position: absolute;
    border-radius: 50%;
    opacity: 0.12;
    animation: floatParticle 8s ease-in-out infinite;
    pointer-events: none;
  }
  @keyframes floatParticle {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-30px) rotate(180deg); }
  }

  /* ── Enhanced advantage cards ── */
  .svc-adv-card {
    transition: box-shadow 0.35s ease, transform 0.35s ease, border-color 0.35s ease !important;
    border: 1.5px solid #e5e7eb !important;
    cursor: default;
  }
  .svc-adv-card:hover {
    box-shadow: 0 16px 48px rgba(16,185,129,0.12), 0 4px 16px rgba(0,0,0,0.08) !important;
    transform: translateY(-6px) !important;
    border-color: ${accent}55 !important;
  }
  .svc-adv-card:hover .promise-icon {
    box-shadow: 0 0 0 8px ${accent}22;
    transform: scale(1.08);
    transition: box-shadow 0.3s, transform 0.3s;
  }
  .promise-icon { transition: box-shadow 0.3s, transform 0.3s; }

  /* ── Animated stat numbers ── */
  .stat-num {
    display: inline-block;
    transition: opacity 0.3s;
  }

  /* ── "Why Us" highlight strip ── */
  .why-us-strip {
    background: linear-gradient(135deg, ${accent}18, ${accent}08);
    border-top: 3px solid ${accent};
    padding: 3rem 0;
    position: relative;
    overflow: hidden;
  }
  .why-us-strip::before {
    content: '';
    position: absolute;
    top: -80px; right: -80px;
    width: 300px; height: 300px;
    background: radial-gradient(circle, ${accent}22, transparent 70%);
    pointer-events: none;
  }
  .why-us-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
    text-align: center;
  }
  .why-us-item { padding: 1.5rem; }
  .why-us-emoji {
    font-size: 2.5rem;
    margin-bottom: 0.75rem;
    display: block;
    filter: drop-shadow(0 4px 8px ${accent}44);
  }
  .why-us-item strong {
    display: block;
    font-size: 1.05rem;
    font-weight: 700;
    color: #0a1628;
    margin-bottom: 0.4rem;
  }
  .why-us-item span {
    font-size: 0.875rem;
    color: #6b7280;
    line-height: 1.6;
  }

  /* ── Animated stat counter ── */
  @keyframes countUp {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .stat-num.animated { animation: countUp 0.6s ease forwards; }

  /* ── Process step enhancements ── */
  .process-step {
    background: #ffffff;
    border: 1px solid #e5e7eb;
    border-radius: 1.25rem;
    padding: 2rem 1.5rem;
    transition: box-shadow 0.3s, transform 0.3s, border-color 0.3s;
  }
  .process-step:hover {
    box-shadow: 0 12px 40px rgba(16,185,129,0.12);
    transform: translateY(-4px);
    border-color: ${accent}44;
  }
  .process-step .step-num {
    box-shadow: 0 6px 20px ${accent}44 !important;
    transition: transform 0.3s, box-shadow 0.3s;
  }
  .process-step:hover .step-num {
    transform: scale(1.15) !important;
    box-shadow: 0 8px 28px ${accent}66 !important;
  }

  /* ── Stats banner enhanced ── */
  .svc-stat-strip {
    position: relative;
    overflow: hidden;
  }
  .svc-stat-strip::before {
    content: '';
    position: absolute;
    top: -100px; left: 50%;
    transform: translateX(-50%);
    width: 600px; height: 300px;
    background: radial-gradient(circle, ${accent}18, transparent 70%);
    pointer-events: none;
  }
  .stats-row > div {
    padding: 1.5rem;
    border-radius: 1rem;
    transition: background 0.3s;
  }
  .stats-row > div:hover {
    background: rgba(255,255,255,0.05);
  }
  .stat-num { font-size: 2.8rem !important; }

  /* ── Responsive ── */
  @media (max-width: 768px) {
    .why-us-grid { grid-template-columns: 1fr 1fr; }
    .page-hero h1 { font-size: 2.2rem !important; }
  }
  @media (max-width: 480px) {
    .why-us-grid { grid-template-columns: 1fr; }
  }

  /* ── CTA section enhancement ── */
  .cta-section {
    position: relative;
    overflow: hidden;
  }
  .cta-section::before {
    content: '';
    position: absolute;
    top: -60px; right: -60px;
    width: 280px; height: 280px;
    background: radial-gradient(circle, ${accent}20, transparent 70%);
    pointer-events: none;
  }
  .cta-section::after {
    content: '';
    position: absolute;
    bottom: -60px; left: -60px;
    width: 280px; height: 280px;
    background: radial-gradient(circle, ${accent}15, transparent 70%);
    pointer-events: none;
  }
  .cta-section .btn-primary {
    background: linear-gradient(135deg, ${accent}, ${accent}bb) !important;
    border: none !important;
    box-shadow: 0 8px 32px ${accent}44 !important;
    transition: transform 0.3s, box-shadow 0.3s !important;
    font-size: 1.05rem !important;
    padding: 1rem 2.5rem !important;
  }
  .cta-section .btn-primary:hover {
    transform: translateY(-3px) !important;
    box-shadow: 0 16px 48px ${accent}55 !important;
  }

  /* ── Section label enhancement ── */
  .section-label::before {
    background: ${accent} !important;
  }
  
  /* ── Info panel enhancement ── */
  .svc-info-panel {
    background: linear-gradient(160deg, #0f2340 0%, #0a1628 60%, #071020 100%) !important;
    box-shadow: 0 20px 60px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.06) !important;
    border: 1px solid rgba(255,255,255,0.06) !important;
  }

  /* ── Breadcrumb accent ── */
  .breadcrumb .sep { color: ${accent}; }
  .breadcrumb a:hover { color: ${accent}; }
</style>

<script>
// ── Animated counters for stats strip ────────────────────────────────────────
(function() {
  function animateCounter(el) {
    const raw = el.textContent.trim();
    const numMatch = raw.match(/[\d,\.]+/);
    if (!numMatch) return;
    const numStr = numMatch[0].replace(/,/g,'');
    const num = parseFloat(numStr);
    if (isNaN(num) || num > 100000) return;
    const suffix = raw.replace(numMatch[0], '');
    const prefix = raw.slice(0, raw.indexOf(numMatch[0]));
    const duration = 1800;
    const steps = 50;
    const stepMs = duration / steps;
    let current = 0;
    const isFloat = numStr.includes('.');
    const decimalPlaces = isFloat ? (numStr.split('.')[1]||'').length : 0;
    el.textContent = prefix + '0' + suffix;
    const timer = setInterval(() => {
      current += num / steps;
      if (current >= num) { current = num; clearInterval(timer); }
      el.textContent = prefix + (isFloat ? current.toFixed(decimalPlaces) : Math.floor(current).toLocaleString()) + suffix;
    }, stepMs);
    el.classList.add('animated');
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.stat-num').forEach(animateCounter);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.svc-stat-strip').forEach(el => observer.observe(el));
  });
})();

// ── Reveal animations for process steps ─────────────────────────────────────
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
  });

  // Add floating hero particles
  const hero = document.querySelector('.page-hero');
  if (hero) {
    const accent = '${accent}';
    for (let i = 0; i < 5; i++) {
      const p = document.createElement('div');
      p.className = 'hero-particle';
      const size = 40 + Math.random() * 120;
      p.style.cssText = [
        'width:' + size + 'px',
        'height:' + size + 'px',
        'background:' + accent,
        'left:' + (5 + Math.random() * 90) + '%',
        'top:' + (5 + Math.random() * 80) + '%',
        'animation-delay:' + (Math.random() * 4) + 's',
        'animation-duration:' + (6 + Math.random() * 6) + 's',
      ].join(';');
      hero.appendChild(p);
    }
  }
});
</script>
<!-- ══ End Enhancement Block ══ -->`;
}

// "Why Us" HTML blocks per service
const whyUsBlocks = {
    'sea.html': `
<section class="why-us-strip reveal">
  <div class="container">
    <div style="text-align:center;margin-bottom:2rem">
      <div class="section-label" data-i18n="sea.why.label">Why Choose Boxmar Sea</div>
      <h2 style="font-size:1.75rem;font-weight:800;color:#0a1628">Our Competitive Edge</h2>
    </div>
    <div class="why-us-grid">
      <div class="why-us-item"><span class="why-us-emoji">🚢</span><strong>Largest Fleet Coverage</strong><span>Partnerships with all top 20 global shipping lines for maximum flexibility.</span></div>
      <div class="why-us-item"><span class="why-us-emoji">📡</span><strong>Live Cargo Tracking</strong><span>Real-time vessel tracking with automated milestone notifications.</span></div>
      <div class="why-us-item"><span class="why-us-emoji">🛡️</span><strong>Cargo Insurance</strong><span>Comprehensive marine insurance coverage tailored to your cargo value.</span></div>
    </div>
  </div>
</section>`,
    'air.html': `
<section class="why-us-strip reveal">
  <div class="container">
    <div style="text-align:center;margin-bottom:2rem">
      <div class="section-label">Why Choose Boxmar Air</div>
      <h2 style="font-size:1.75rem;font-weight:800;color:#0a1628">Precision at 35,000 Feet</h2>
    </div>
    <div class="why-us-grid">
      <div class="why-us-item"><span class="why-us-emoji">✈️</span><strong>Same-Day Booking</strong><span>Quote, book, and confirm in under 60 minutes with our 24/7 team.</span></div>
      <div class="why-us-item"><span class="why-us-emoji">🔐</span><strong>High-Value Specialists</strong><span>Secure handling, sealed transport and chain-of-custody for luxury goods.</span></div>
      <div class="why-us-item"><span class="why-us-emoji">🌡️</span><strong>Temperature-Controlled</strong><span>Active and passive temperature solutions for pharma and perishables.</span></div>
    </div>
  </div>
</section>`,
    'road.html': `
<section class="why-us-strip reveal">
  <div class="container">
    <div style="text-align:center;margin-bottom:2rem">
      <div class="section-label">Why Choose Boxmar Road</div>
      <h2 style="font-size:1.75rem;font-weight:800;color:#0a1628">Europe's Most Reliable Road Network</h2>
    </div>
    <div class="why-us-grid">
      <div class="why-us-item"><span class="why-us-emoji">📍</span><strong>GPS Every 5 Minutes</strong><span>Our fleet is monitored around the clock with precise location updates.</span></div>
      <div class="why-us-item"><span class="why-us-emoji">🚦</span><strong>CMR Compliant</strong><span>All international road operations comply with CMR Convention requirements.</span></div>
      <div class="why-us-item"><span class="why-us-emoji">🔄</span><strong>Flexible Loads</strong><span>FTL, LTL, groupage and spot shipments available with 24h notice.</span></div>
    </div>
  </div>
</section>`,
    'rail.html': `
<section class="why-us-strip reveal">
  <div class="container">
    <div style="text-align:center;margin-bottom:2rem">
      <div class="section-label">Why Choose Boxmar Rail</div>
      <h2 style="font-size:1.75rem;font-weight:800;color:#0a1628">Green, Reliable, Cost-Effective</h2>
    </div>
    <div class="why-us-grid">
      <div class="why-us-item"><span class="why-us-emoji">🌿</span><strong>60% Lower CO₂</strong><span>Rail freight produces significantly less carbon per ton-kilometer than road.</span></div>
      <div class="why-us-item"><span class="why-us-emoji">🛤️</span><strong>Belt & Road Routes</strong><span>Direct access to China-Europe corridors via the Silk Road Rail service.</span></div>
      <div class="why-us-item"><span class="why-us-emoji">🔗</span><strong>Seamless Intermodal</strong><span>We connect rail with road and sea at every terminal for door-to-door flow.</span></div>
    </div>
  </div>
</section>`,
    'chemical.html': `
<section class="why-us-strip reveal">
  <div class="container">
    <div style="text-align:center;margin-bottom:2rem">
      <div class="section-label">Why Choose Boxmar Chemical</div>
      <h2 style="font-size:1.75rem;font-weight:800;color:#0a1628">Safety is Our DNA</h2>
    </div>
    <div class="why-us-grid">
      <div class="why-us-item"><span class="why-us-emoji">⚗️</span><strong>Full ADR Fleet</strong><span>Every driver, vehicle, and tank is ADR-certified for hazardous goods transport.</span></div>
      <div class="why-us-item"><span class="why-us-emoji">🧹</span><strong>Certified Tank Washing</strong><span>ISO-compliant tank cleaning between loads guarantees zero cross-contamination.</span></div>
      <div class="why-us-item"><span class="why-us-emoji">📋</span><strong>Full Compliance</strong><span>All operations comply with ADR, IMDG, RID, and local customs regulations.</span></div>
    </div>
  </div>
</section>`,
    'food.html': `
<section class="why-us-strip reveal">
  <div class="container">
    <div style="text-align:center;margin-bottom:2rem">
      <div class="section-label">Why Choose Boxmar Food</div>
      <h2 style="font-size:1.75rem;font-weight:800;color:#0a1628">Food Safety Without Compromise</h2>
    </div>
    <div class="why-us-grid">
      <div class="why-us-item"><span class="why-us-emoji">🥇</span><strong>ISO 22000 Certified</strong><span>International food safety management certification on all equipment and processes.</span></div>
      <div class="why-us-item"><span class="why-us-emoji">🧴</span><strong>Single-Use Liners</strong><span>Flexi tanks use disposable food-grade bladders — zero contamination, guaranteed.</span></div>
      <div class="why-us-item"><span class="why-us-emoji">🌡️</span><strong>Temperature Control</strong><span>Active heating, cooling, and monitoring for temperature-sensitive food products.</span></div>
    </div>
  </div>
</section>`,
};

const files = ['sea.html', 'air.html', 'road.html', 'rail.html', 'chemical.html', 'food.html'];

files.forEach(f => {
    let content = fs.readFileSync(base + f, 'utf8');

    // 1. Inject the enhancement CSS + JS before </body>
    const enh = buildEnhancement(f);
    if (!content.includes('Enhancement Block')) {
        content = content.replace('</body>', enh + '\n</body>');
    }

    // 2. Inject "Why Us" strip between process section and CTA section
    const whyUs = whyUsBlocks[f];
    if (whyUs && !content.includes('why-us-strip')) {
        content = content.replace('<section class="cta-section">', whyUs + '\n  <section class="cta-section">');
    }

    fs.writeFileSync(base + f, content, 'utf8');
    console.log('✅ Enhanced: ' + f);
});

console.log('\n🎉 All 6 service pages enhanced!');
