const fs = require('fs');

function buildNav(activeService) {
    const services = [
        ['road', 'svc.road', 'Road Transport'], ['sea', 'svc.sea', 'Sea Freight'],
        ['air', 'svc.air', 'Air Freight'], ['rail', 'svc.rail', 'Rail Freight'],
        ['chemical', 'svc.chemical', 'Chemical Freight'], ['food', 'svc.food', 'Food Freight']
    ];
    const ddLinks = services.map(([s, k, label]) =>
        `<a href="${s}.html"${s === activeService ? ' class="active"' : ''} data-i18n="${k}"> ${label}</a>`
    ).join('');
    const mobileLinks = services.map(([s, k, label]) =>
        `<a href="${s}.html" data-i18n="${k}">${label}</a>`
    ).join('');
    return `
    <nav class="navbar scrolled">
      <div class="container"><a href="../index.html" class="nav-logo"><img src="../assets/logo-transparent.png" alt="Boxmar Global Logistics" class="nav-logo-img"></a>
        <div class="nav-links"><a href="../index.html" data-i18n="nav.home">Home</a><a href="../about.html" data-i18n="nav.about">About</a>
          <div class="nav-dropdown"><a href="#" class="nav-dropdown-toggle active" data-i18n="nav.services">Services</a>
            <div class="nav-dropdown-menu">${ddLinks}</div>
          </div><a href="../index.html#quote" data-i18n="nav.quote">Get Quote</a><a href="../tracking.html" data-i18n="nav.tracking">Tracking</a><a href="../contact.html" data-i18n="nav.contact">Contact</a>
        </div>
        <div class="nav-actions">
          <div class="lang-switch"><button class="lang-btn active" data-lang="en">EN</button><button class="lang-btn" data-lang="tr">TR</button></div>
          <a href="../index.html#quote" class="nav-cta" data-i18n="nav.cta">Get Quote</a>
        </div>
        <div class="hamburger"><span></span><span></span><span></span></div>
      </div>
    </nav>
    <div class="mobile-menu"><a href="../index.html" data-i18n="nav.home">Home</a><a href="../about.html" data-i18n="nav.about">About</a>${mobileLinks}<a href="../index.html#quote">Quote</a><a href="../tracking.html" data-i18n="nav.tracking">Tracking</a><a href="../contact.html" data-i18n="nav.contact">Contact</a></div>`;
}

function buildFooter() {
    return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-about"><a href="../index.html" class="nav-logo" style="margin-bottom:var(--space-md)"><img src="../assets/logo-transparent.png" alt="Boxmar" class="nav-logo-img"></a>
            <p>25+ years of logistics excellence.</p>
            <div class="footer-social">
              <a href="#" title="LinkedIn" aria-label="LinkedIn"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg></a>
              <a href="#" title="Instagram" aria-label="Instagram"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
            </div>
          </div>
          <div><h4 data-i18n="footer.services">Services</h4><ul class="footer-links"><li><a href="road.html" data-i18n="svc.road">Road</a></li><li><a href="sea.html" data-i18n="svc.sea">Sea</a></li><li><a href="air.html" data-i18n="svc.air">Air</a></li><li><a href="rail.html" data-i18n="svc.rail">Rail</a></li><li><a href="chemical.html" data-i18n="svc.chemical">Chemical</a></li><li><a href="food.html" data-i18n="svc.food">Food</a></li></ul></div>
          <div><h4 data-i18n="footer.company">Company</h4><ul class="footer-links"><li><a href="../about.html" data-i18n="nav.about">About</a></li><li><a href="../contact.html" data-i18n="nav.contact">Contact</a></li><li><a href="../tracking.html" data-i18n="nav.tracking">Tracking</a></li></ul></div>
          <div><h4 data-i18n="footer.contact">Contact Info</h4><div class="footer-contact-item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--teal-400)" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg><div><a href="tel:+908508405381">+90 850 840 53 81</a></div></div></div>
        </div>
        <div class="footer-bottom"><span>© 2026 Boxmar Global Logistics.</span><span><a href="#">Privacy</a> · <a href="#">Terms</a></span></div>
      </div>
    </footer>
    <a href="https://wa.me/908508405381" target="_blank" class="whatsapp-float" aria-label="WhatsApp"><svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg></a>
    <script src="../js/main.js"></script>
    <button class="scroll-top" aria-label="Scroll to top"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 15l-6-6-6 6"/></svg></button>`;
}

const sharedStyles = `<style>
  .svc-intro { display:grid; grid-template-columns:1fr 1fr; gap:4rem; align-items:start; }
  .svc-intro-text p { color:var(--gray-600); line-height:1.8; margin-bottom:1rem; }
  .svc-advantages { display:grid; grid-template-columns:1fr 1fr; gap:1.5rem; margin-top:2rem; }
  .svc-adv-card { background:var(--white); border:1px solid var(--gray-200); border-radius:1rem; padding:1.5rem; box-shadow:0 2px 12px rgba(0,0,0,0.04); transition:box-shadow 0.3s,transform 0.3s; }
  .svc-adv-card:hover { box-shadow:0 8px 32px rgba(0,0,0,0.10); transform:translateY(-3px); }
  .svc-adv-card .promise-icon { width:44px; height:44px; background:linear-gradient(135deg,var(--teal-500),var(--teal-700)); border-radius:0.75rem; display:flex; align-items:center; justify-content:center; margin-bottom:1rem; }
  .svc-adv-card .promise-icon svg { width:22px; height:22px; stroke:white; fill:none; stroke-width:2; }
  .svc-adv-card h4 { font-size:1rem; font-weight:700; color:var(--navy-900); margin-bottom:0.4rem; }
  .svc-adv-card p { font-size:0.875rem; color:var(--gray-500); line-height:1.6; }
  .svc-info-panel { background:linear-gradient(145deg,var(--navy-900),var(--navy-800)); border-radius:1.25rem; padding:2.5rem; color:var(--white); }
  .svc-info-panel h3 { color:var(--teal-400); font-size:1.1rem; font-weight:700; letter-spacing:0.05em; text-transform:uppercase; margin-bottom:1.5rem; }
  .svc-tag-grid { display:flex; flex-wrap:wrap; gap:0.6rem; }
  .svc-tag { background:rgba(20,184,166,0.15); color:var(--teal-300); border:1px solid rgba(20,184,166,0.25); border-radius:2rem; padding:0.35rem 0.85rem; font-size:0.82rem; font-weight:600; }
  .svc-stat-strip { background:linear-gradient(135deg,var(--navy-900),var(--navy-800)); padding:4rem 0; }
  .svc-stat-strip .stat-num { font-size:2.5rem; font-weight:800; color:var(--teal-400); font-family:'Outfit',sans-serif; }
  .svc-stat-strip .stat-lbl { font-size:0.875rem; color:rgba(255,255,255,0.6); margin-top:0.4rem; }
  .stats-row { display:grid; grid-template-columns:repeat(4,1fr); gap:2rem; text-align:center; }
  .svc-process { padding:5rem 0; background:#f8fafc; }
  .svc-process-steps { display:grid; grid-template-columns:repeat(4,1fr); gap:2rem; margin-top:3rem; position:relative; }
  .svc-process-steps::before { content:''; position:absolute; top:2.25rem; left:10%; right:10%; height:2px; background:linear-gradient(90deg,var(--teal-400),var(--teal-600)); opacity:0.3; }
  .process-step { text-align:center; }
  .process-step .step-num { width:50px; height:50px; background:linear-gradient(135deg,var(--teal-500),var(--teal-700)); color:white; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:1.1rem; margin:0 auto 1rem; box-shadow:0 4px 16px rgba(20,184,166,0.3); }
  .process-step h4 { font-size:0.95rem; font-weight:700; color:var(--navy-900); margin-bottom:0.5rem; }
  .process-step p { font-size:0.82rem; color:var(--gray-500); line-height:1.6; }
  .chem-specs { width:100%; border-collapse:collapse; margin-top:1rem; }
  .chem-specs th { background:rgba(20,184,166,0.15); color:var(--teal-300); padding:0.65rem 1rem; text-align:left; font-size:0.82rem; font-weight:700; letter-spacing:0.04em; }
  .chem-specs td { padding:0.65rem 1rem; font-size:0.85rem; color:rgba(255,255,255,0.75); border-top:1px solid rgba(255,255,255,0.06); }
  .chem-specs tr:hover td { background:rgba(255,255,255,0.03); }
  @media(max-width:900px) { .svc-intro,.svc-advantages,.stats-row,.svc-process-steps { grid-template-columns:1fr 1fr; } }
  @media(max-width:600px) { .svc-intro,.svc-advantages,.stats-row,.svc-process-steps { grid-template-columns:1fr; } .svc-process-steps::before { display:none; } }
</style>`;

function wrapPage(title, metaDesc, body) {
    return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${metaDesc}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Outfit:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../css/styles.css">
  ${sharedStyles}
</head>
<body>
${body}
</body>
</html>`;
}

// ─── RAIL ─────────────────────────────────────────────────────────────────────
const railBody = buildNav('rail') + `
  <section class="page-hero theme-rail">
    <div class="hero-theme-glow" style="background:radial-gradient(circle at 75% 50%,rgba(239,68,68,0.2),transparent 60%)"></div>
    <div class="hero-track-lines"></div>
    <svg class="page-hero-icon" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="14" rx="2"/><path d="M4 11h16M9 17l-2 4M15 17l2 4M9 3v8M15 3v8"/><circle cx="8" cy="14" r="1"/><circle cx="16" cy="14" r="1"/></svg>
    <div class="hero-bg-pattern"></div>
    <div class="container">
      <div class="breadcrumb"><a href="../index.html" data-i18n="nav.home">Home</a><span class="sep">/</span><a href="../index.html#services" data-i18n="nav.services">Services</a><span class="sep">/</span><span data-i18n="svc.rail">Rail Freight</span></div>
      <h1 data-i18n="svc.rail">Rail Freight</h1>
      <p style="color:rgba(255,255,255,0.7);max-width:600px;margin-top:1rem;font-size:1.1rem" data-i18n="rail.hero.desc">International rail combined transport connecting Turkey, Europe, Central Asia and China via the Belt & Road corridors.</p>
    </div>
  </section>

  <section class="section" style="background:#f8fafc">
    <div class="container">
      <div class="svc-intro reveal">
        <div class="svc-intro-text">
          <div class="section-label" data-i18n="rail.label">Boxmar Railway</div>
          <h2 class="section-title" data-i18n="rail.title">International Rail Combined Transport</h2>
          <p data-i18n="rail.p1">Boxmar strives to be the premier service supplier in international rail combined transport. Our rail freight services offer a cost-effective and environmentally friendly alternative for long-distance cargo movement.</p>
          <p data-i18n="rail.p2">Connecting major trade corridors between Turkey, Central Asia, and Europe via the Belt & Road Initiative, our rail solutions combine reliability with sustainability.</p>
          <div class="svc-advantages">
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><path d="M17 8C8 10 5.9 16.17 3.82 19.94c.97.03 1.99.06 3.18.06 3.67 0 8.25-.75 13-6V8z"/><path d="M2 21s.5-4 6-7"/></svg></div><h4 data-i18n="rail.adv1.t">Eco-Friendly</h4><p data-i18n="rail.adv1.d">Lower carbon footprint vs road and air transport.</p></div>
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg></div><h4 data-i18n="rail.adv2.t">Cost-Effective</h4><p data-i18n="rail.adv2.d">Competitive rates for long-distance heavy shipments.</p></div>
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg></div><h4 data-i18n="rail.adv3.t">High Capacity</h4><p data-i18n="rail.adv3.d">Large volume handling for bulk and container cargo.</p></div>
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 012 2v7M11 18H8a2 2 0 01-2-2V9"/></svg></div><h4 data-i18n="rail.adv4.t">Multimodal</h4><p data-i18n="rail.adv4.d">Seamless integration with road and sea transport.</p></div>
          </div>
        </div>
        <div class="svc-info-panel reveal reveal-delay-2">
          <h3 data-i18n="rail.corr.title">Key Corridors</h3>
          <div class="svc-tag-grid">
            <span class="svc-tag">Turkey → Europe</span><span class="svc-tag">Turkey → Central Asia</span><span class="svc-tag">Turkey → China (BRI)</span><span class="svc-tag">Istanbul → Warsaw</span><span class="svc-tag">Mersin → Almaty</span><span class="svc-tag">Intermodal Solutions</span><span class="svc-tag">Container Transport</span><span class="svc-tag">Bulk Cargo</span>
          </div>
          <div style="margin-top:2rem;border-top:1px solid rgba(255,255,255,0.1);padding-top:2rem">
            <h3 data-i18n="rail.svc.title">Services Include</h3>
            <div class="svc-tag-grid"><span class="svc-tag">Block Trains</span><span class="svc-tag">Container Trains</span><span class="svc-tag">Flat Wagon</span><span class="svc-tag">Customs Transit</span><span class="svc-tag">TIR + Rail Combo</span><span class="svc-tag">Door-to-Door</span></div>
          </div>
          <div style="margin-top:2rem;border-top:1px solid rgba(255,255,255,0.1);padding-top:2rem;display:grid;grid-template-columns:1fr 1fr;gap:1rem">
            <div><div style="color:var(--teal-400);font-size:1.75rem;font-weight:800">60%</div><div style="color:rgba(255,255,255,0.6);font-size:0.85rem" data-i18n="rail.stat1">Lower CO₂ vs road</div></div>
            <div><div style="color:var(--teal-400);font-size:1.75rem;font-weight:800">18d</div><div style="color:rgba(255,255,255,0.6);font-size:0.85rem" data-i18n="rail.stat2">Turkey to China transit</div></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="svc-stat-strip reveal">
    <div class="container">
      <div style="text-align:center;margin-bottom:2.5rem"><div class="section-label" style="color:var(--teal-400)">Boxmar Rail Performance</div><h2 style="color:var(--white);font-size:2rem;font-weight:800">Connecting Continents by Rail</h2></div>
      <div class="stats-row">
        <div><div class="stat-num">18d</div><div class="stat-lbl">TR → China Transit</div></div>
        <div><div class="stat-num">60%</div><div class="stat-lbl">Lower Carbon Emissions</div></div>
        <div><div class="stat-num">3</div><div class="stat-lbl">Continental Rail Routes</div></div>
        <div><div class="stat-num">24/7</div><div class="stat-lbl">Cargo Monitoring</div></div>
      </div>
    </div>
  </section>

  <section class="svc-process reveal">
    <div class="container">
      <div style="text-align:center"><div class="section-label">Green Logistics</div><h2 class="section-title">How Rail Freight Works</h2></div>
      <div class="svc-process-steps">
        <div class="process-step"><div class="step-num">1</div><h4>Route Planning</h4><p>We select the optimal rail corridor based on origin, destination, and cargo type.</p></div>
        <div class="process-step"><div class="step-num">2</div><h4>Container Loading</h4><p>Cargo is containerized and loaded at the origin terminal with full documentation.</p></div>
        <div class="process-step"><div class="step-num">3</div><h4>Border Crossings</h4><p>We handle all customs formalities and border transitions across multiple countries.</p></div>
        <div class="process-step"><div class="step-num">4</div><h4>Final Delivery</h4><p>Containers are de-stuffed at destination or transferred to road for last-mile delivery.</p></div>
      </div>
    </div>
  </section>

  <section class="cta-section">
    <div class="container reveal">
      <h2>Ready to Ship by Rail?</h2>
      <p style="color:rgba(255,255,255,0.7)">Get competitive rail freight rates for your cargo across Turkey, Europe and Asia.</p>
      <a href="../index.html#quote" class="btn btn-primary" style="margin-top:var(--space-lg)">Request a Quote</a>
      <div class="cta-phone">Or Call <a href="tel:+908508405381" style="color:var(--gold-400)">+90 850 840 53 81</a></div>
    </div>
  </section>` + buildFooter();

// ─── CHEMICAL ──────────────────────────────────────────────────────────────────
const chemBody = buildNav('chemical') + `
  <section class="page-hero theme-chemical">
    <div class="hero-theme-glow" style="background:radial-gradient(circle at 80% 30%,rgba(16,185,129,0.25),transparent 60%)"></div>
    <div class="hero-grid-overlay"></div>
    <svg class="page-hero-icon" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v6.292a4 4 0 00-1.17 2.83L7.5 21h9l-1.33-9.878A4 4 0 0014 8.292V2"/><path d="M8.5 2h7M8.5 6h7"/></svg>
    <div class="hero-bg-pattern"></div>
    <div class="container">
      <div class="breadcrumb"><a href="../index.html" data-i18n="nav.home">Home</a><span class="sep">/</span><a href="../index.html#services" data-i18n="nav.services">Services</a><span class="sep">/</span><span data-i18n="svc.chemical">Chemical Freight</span></div>
      <h1 data-i18n="svc.chemical">Chemical Freight</h1>
      <p style="color:rgba(255,255,255,0.7);max-width:600px;margin-top:1rem;font-size:1.1rem">Specialized tank container shipments for chemical products — ADR certified, ISO-compliant and safe.</p>
    </div>
  </section>

  <section class="section" style="background:#f8fafc">
    <div class="container">
      <div class="svc-intro reveal">
        <div class="svc-intro-text">
          <div class="section-label">Boxmar Chemical</div>
          <h2 class="section-title">Comprehensive Chemical Transport Solutions</h2>
          <p>As one of the leading tank operators in Turkey, Boxmar delivers exceptional service with specialized ISO-tank equipment and ADR-certified handling procedures, customized to your specific chemical logistics needs.</p>
          <p>Our chemical freight services cover the full range of liquid and gas transport — from hazardous chemicals to industrial solvents — with stringent safety protocols and real-time temperature monitoring.</p>
          <div class="svc-advantages">
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div><h4>ADR Certified</h4><p>Full compliance with hazardous goods regulations across all routes.</p></div>
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><path d="M14 14.76V3.5a2.5 2.5 0 00-5 0v11.26a4.5 4.5 0 105 0z"/></svg></div><h4>Temperature Control</h4><p>Steam and electric heating options with precise monitoring.</p></div>
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/></svg></div><h4>Tank Cleaning</h4><p>Certified cleaning between loads for guaranteed product purity.</p></div>
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg></div><h4>GPS Tracking</h4><p>Real-time monitoring of location, pressure, and temperature.</p></div>
          </div>
        </div>
        <div class="svc-info-panel reveal reveal-delay-2">
          <h3>Tank Container Specifications</h3>
          <table class="chem-specs">
            <thead><tr><th>Feature</th><th>Specification</th></tr></thead>
            <tbody>
              <tr><td>Capacity Range</td><td>4,000 L – 35,000 L</td></tr>
              <tr><td>Material</td><td>Stainless Steel (316L)</td></tr>
              <tr><td>Compartments</td><td>1, 2, or 3 compartments</td></tr>
              <tr><td>Heating</td><td>Steam / Electric</td></tr>
              <tr><td>Tank Types</td><td>ISO Tank, Swap Body</td></tr>
              <tr><td>Certification</td><td>ADR, IMDG, RID</td></tr>
              <tr><td>Pressure Rating</td><td>Up to 4 bar</td></tr>
              <tr><td>Temperature Range</td><td>-20°C to +130°C</td></tr>
            </tbody>
          </table>
          <div style="margin-top:2rem;border-top:1px solid rgba(255,255,255,0.1);padding-top:1.5rem">
            <h3 style="margin-bottom:1rem">Products We Transport</h3>
            <div class="svc-tag-grid"><span class="svc-tag">Liquid Chemicals</span><span class="svc-tag">Gas Tanks</span><span class="svc-tag">Industrial Solvents</span><span class="svc-tag">Acids & Bases</span><span class="svc-tag">Petroleum Products</span><span class="svc-tag">Resins & Polymers</span><span class="svc-tag">Hazardous Materials</span><span class="svc-tag">Pharmaceutical Bulk</span><span class="svc-tag">Agrochemicals</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="svc-stat-strip reveal">
    <div class="container">
      <div style="text-align:center;margin-bottom:2.5rem"><div class="section-label" style="color:var(--teal-400)">Safety Track Record</div><h2 style="color:var(--white);font-size:2rem;font-weight:800">Zero Incidents. Total Compliance.</h2></div>
      <div class="stats-row">
        <div><div class="stat-num">Zero</div><div class="stat-lbl">Incident Record</div></div>
        <div><div class="stat-num">ADR</div><div class="stat-lbl">Hazmat Certified</div></div>
        <div><div class="stat-num">35,000L</div><div class="stat-lbl">Max Tank Capacity</div></div>
        <div><div class="stat-num">24/7</div><div class="stat-lbl">Temperature Monitoring</div></div>
      </div>
    </div>
  </section>

  <section class="svc-process reveal">
    <div class="container">
      <div style="text-align:center"><div class="section-label">Safe. Compliant. Reliable.</div><h2 class="section-title">Our Chemical Logistics Process</h2></div>
      <div class="svc-process-steps">
        <div class="process-step"><div class="step-num">1</div><h4>Product Assessment</h4><p>We review the Safety Data Sheet and classify cargo per ADR/IMDG regulations.</p></div>
        <div class="process-step"><div class="step-num">2</div><h4>Tank Selection</h4><p>The right ISO tank type, capacity, and liner is chosen for your product.</p></div>
        <div class="process-step"><div class="step-num">3</div><h4>Loading & Sealing</h4><p>Certified loading team seals the tank and documents every specification.</p></div>
        <div class="process-step"><div class="step-num">4</div><h4>Delivery & Cleaning</h4><p>Safe delivery confirmed, tank cleaned and certified for next use.</p></div>
      </div>
    </div>
  </section>

  <section class="cta-section">
    <div class="container reveal">
      <h2>Need Chemical Transport Solutions?</h2>
      <p style="color:rgba(255,255,255,0.7)">Our chemical logistics experts are ready to provide a tailored, certified solution.</p>
      <a href="../index.html#quote" class="btn btn-primary" style="margin-top:var(--space-lg)">Request a Quote</a>
      <div class="cta-phone">Or Call <a href="tel:+908508405381" style="color:var(--gold-400)">+90 850 840 53 81</a></div>
    </div>
  </section>` + buildFooter();

// ─── FOOD ──────────────────────────────────────────────────────────────────────
const foodBody = buildNav('food') + `
  <section class="page-hero theme-food">
    <div class="hero-theme-glow" style="background:radial-gradient(circle at 80% 30%,rgba(132,204,22,0.2),transparent 60%)"></div>
    <svg class="page-hero-icon" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#84cc16" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a7 7 0 017 7c0 5-7 11-7 11S5 14 5 9a7 7 0 017-7z"/><path d="M9.5 9a2.5 2.5 0 005 0"/></svg>
    <div class="hero-bg-pattern"></div>
    <div class="container">
      <div class="breadcrumb"><a href="../index.html" data-i18n="nav.home">Home</a><span class="sep">/</span><a href="../index.html#services" data-i18n="nav.services">Services</a><span class="sep">/</span><span data-i18n="svc.food">Food Freight</span></div>
      <h1>Food Tank Freight</h1>
      <p style="color:rgba(255,255,255,0.7);max-width:600px;margin-top:1rem;font-size:1.1rem">Specialized liquid food shipments with Bulk Liner, ISO Tank and Flexi Tank — HACCP compliant and ISO 22000 certified.</p>
    </div>
  </section>

  <section class="section" style="background:#f8fafc">
    <div class="container">
      <div class="svc-intro reveal">
        <div class="svc-intro-text">
          <div class="section-label">Boxmar Food Tanks</div>
          <h2 class="section-title">Food-Grade Tank Operations</h2>
          <p>We are one of the premier food tank operators for liquid food shipments. Boxmar provides specialized food-grade transport solutions ensuring product integrity, hygiene, and compliance with international food safety standards.</p>
          <p>Our fleet includes Bulk Liner and Flexi Tank solutions designed specifically for the food and beverage industry, offering cost-effective alternatives to traditional drum or IBC transport.</p>
          <div class="svc-advantages">
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div><h4>Food-Grade Certified</h4><p>All equipment meets international food safety certification requirements.</p></div>
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><path d="M14 14.76V3.5a2.5 2.5 0 00-5 0v11.26a4.5 4.5 0 105 0z"/></svg></div><h4>Temperature Control</h4><p>Precise temperature management for sensitive perishable products.</p></div>
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg></div><h4>Flexi Tank</h4><p>Single-use food-grade bladders for contamination-free liquid transport.</p></div>
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div><h4>HACCP Compliant</h4><p>Full traceability and food safety documentation on every shipment.</p></div>
          </div>
        </div>
        <div class="svc-info-panel reveal reveal-delay-2">
          <h3>Bulk Liner Products</h3>
          <p style="color:rgba(255,255,255,0.55);font-size:0.85rem;margin-bottom:1rem">Dry bulk transport in lined 20ft containers:</p>
          <div class="svc-tag-grid"><span class="svc-tag">Flour</span><span class="svc-tag">Coffee</span><span class="svc-tag">Sugar</span><span class="svc-tag">Cereals</span><span class="svc-tag">Polymer</span><span class="svc-tag">Solid Acids</span><span class="svc-tag">Talcum Powder</span><span class="svc-tag">Malt</span><span class="svc-tag">Rice</span><span class="svc-tag">Cocoa Beans</span><span class="svc-tag">Milk Powder</span><span class="svc-tag">Chocolate Crumbs</span><span class="svc-tag">Animal Feeds</span></div>
          <div style="margin-top:1.5rem;border-top:1px solid rgba(255,255,255,0.1);padding-top:1.5rem">
            <h3 style="margin-bottom:1rem">Flexi Tank Products</h3>
            <p style="color:rgba(255,255,255,0.55);font-size:0.85rem;margin-bottom:1rem">Liquid transport in single-use food-grade bladders:</p>
            <div class="svc-tag-grid"><span class="svc-tag">Edible Oil</span><span class="svc-tag">Potable Water</span><span class="svc-tag">Sorbitol</span><span class="svc-tag">Base Oils</span><span class="svc-tag">Synthetic Latex</span><span class="svc-tag">White Oil</span><span class="svc-tag">Fruit Juice Concentrate</span><span class="svc-tag">Emulsions</span><span class="svc-tag">Lubricants</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="svc-stat-strip reveal">
    <div class="container">
      <div style="text-align:center;margin-bottom:2.5rem"><div class="section-label" style="color:var(--teal-400)">Certified Excellence</div><h2 style="color:var(--white);font-size:2rem;font-weight:800">Highest Standards of Hygiene</h2></div>
      <div class="stats-row">
        <div><div class="stat-num">100%</div><div class="stat-lbl">Food-Grade Materials</div></div>
        <div><div class="stat-num">ISO 22000</div><div class="stat-lbl">Food Safety Certified</div></div>
        <div><div class="stat-num">Zero</div><div class="stat-lbl">Contamination Risk</div></div>
        <div><div class="stat-num">24/7</div><div class="stat-lbl">Temperature Monitored</div></div>
      </div>
    </div>
  </section>

  <section class="svc-process reveal">
    <div class="container">
      <div style="text-align:center"><div class="section-label">Safe. Hygienic. Reliable.</div><h2 class="section-title">Our Food Tank Process</h2></div>
      <div class="svc-process-steps">
        <div class="process-step"><div class="step-num">1</div><h4>Product Analysis</h4><p>We review your product specifications and recommend the optimal tank solution.</p></div>
        <div class="process-step"><div class="step-num">2</div><h4>Tank Sanitization</h4><p>Tanks are cleaned and certified food-grade before every single loading.</p></div>
        <div class="process-step"><div class="step-num">3</div><h4>Sealed Loading</h4><p>Product is loaded in controlled conditions with full HACCP traceability records.</p></div>
        <div class="process-step"><div class="step-num">4</div><h4>Safe Delivery</h4><p>Temperature-monitored delivery with documentation, certificates, and analysis reports.</p></div>
      </div>
    </div>
  </section>

  <section class="cta-section">
    <div class="container reveal">
      <h2>Need Food-Grade Transport?</h2>
      <p style="color:rgba(255,255,255,0.7)">Our food logistics experts will design the perfect solution for your liquid food shipments.</p>
      <a href="../index.html#quote" class="btn btn-primary" style="margin-top:var(--space-lg)">Request a Quote</a>
      <div class="cta-phone">Or Call <a href="tel:+908508405381" style="color:var(--gold-400)">+90 850 840 53 81</a></div>
    </div>
  </section>` + buildFooter();

// ─── Write files ───────────────────────────────────────────────────────────────
const base = 'c:/Users/progr/OneDrive/Desktop/BOXMAR/services/';
fs.writeFileSync(base + 'rail.html', wrapPage('Rail Freight | Boxmar Global Logistics', 'Boxmar Railway - international rail combined transport solutions connecting major trade corridors.', railBody), 'utf8');
console.log('✅ rail.html written');
fs.writeFileSync(base + 'chemical.html', wrapPage('Chemical Freight & Tank Containers | Boxmar Global Logistics', 'Boxmar Chemical - ISO Tank, ADR certified hazardous goods transport. 4,000-35,000L capacity.', chemBody), 'utf8');
console.log('✅ chemical.html written');
fs.writeFileSync(base + 'food.html', wrapPage('Food Tank Freight | Boxmar Global Logistics', 'Boxmar Food Tanks - specialized liquid food shipments with Bulk Liner, ISO Tank and Flexi Tank.', foodBody), 'utf8');
console.log('✅ food.html written');
console.log('\n🎉 All 6 service pages rebuilt successfully!');
