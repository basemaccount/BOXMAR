const fs = require('fs');

// ─── Shared layout builder ─────────────────────────────────────────────────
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
            <p data-i18n="footer.about">25+ years of logistics excellence.</p>
            <div class="footer-social">
              <a href="#" title="LinkedIn" aria-label="LinkedIn"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg></a>
              <a href="#" title="Instagram" aria-label="Instagram"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
              <a href="#" title="YouTube" aria-label="YouTube"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg></a>
              <a href="#" title="X / Twitter" aria-label="X / Twitter"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.26 5.632 5.904-5.632zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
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

function wrapPage(title, metaDesc, lang, body) {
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
  <style>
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
    .svc-stat-strip .stats-row { display:grid; grid-template-columns:repeat(4,1fr); gap:2rem; text-align:center; }
    .svc-stat-strip .stat-num { font-size:2.5rem; font-weight:800; color:var(--teal-400); font-family:'Outfit',sans-serif; }
    .svc-stat-strip .stat-lbl { font-size:0.875rem; color:rgba(255,255,255,0.6); margin-top:0.4rem; }
    .svc-process { padding:5rem 0; background:#f8fafc; }
    .svc-process-steps { display:grid; grid-template-columns:repeat(4,1fr); gap:2rem; margin-top:3rem; position:relative; }
    .svc-process-steps::before { content:''; position:absolute; top:2.25rem; left:10%; right:10%; height:2px; background:linear-gradient(90deg,var(--teal-400),var(--teal-600)); opacity:0.3; }
    .process-step { text-align:center; }
    .process-step .step-num { width:50px; height:50px; background:linear-gradient(135deg,var(--teal-500),var(--teal-700)); color:white; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:1.1rem; margin:0 auto 1rem; box-shadow:0 4px 16px rgba(20,184,166,0.3); }
    .process-step h4 { font-size:0.95rem; font-weight:700; color:var(--navy-900); margin-bottom:0.5rem; }
    .process-step p { font-size:0.82rem; color:var(--gray-500); line-height:1.6; }
    @media(max-width:900px) { .svc-intro,.svc-advantages,.svc-stat-strip .stats-row,.svc-process-steps { grid-template-columns:1fr 1fr; } }
    @media(max-width:600px) { .svc-intro,.svc-advantages,.svc-stat-strip .stats-row,.svc-process-steps { grid-template-columns:1fr; } .svc-process-steps::before { display:none; } }
  </style>
</head>
<body>
${body}
</body>
</html>`;
}

// ─── SEA FREIGHT ──────────────────────────────────────────────────────────────
const seaBody = buildNav('sea') + `
  <section class="page-hero theme-sea">
    <div class="hero-theme-glow" style="background:radial-gradient(circle at 70% 60%,rgba(14,165,233,0.25),transparent 60%)"></div>
    <div class="hero-wave-overlay"></div>
    <svg class="page-hero-icon" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20l.8-2.2A5.2 5.2 0 017.8 14H12m0 0V4l4 3-4 3m0 4h4.2a5.2 5.2 0 015 3.8L22 20"/><path d="M2 21c2 0 3-1 5-1s3 1 5 1 3-1 5-1 3 1 5 1"/></svg>
    <div class="hero-bg-pattern"></div>
    <div class="container">
      <div class="breadcrumb"><a href="../index.html" data-i18n="nav.home">Home</a><span class="sep">/</span><a href="../index.html#services" data-i18n="nav.services">Services</a><span class="sep">/</span><span data-i18n="svc.sea">Sea Freight</span></div>
      <h1 data-i18n="svc.sea">Sea Freight</h1>
      <p style="color:rgba(255,255,255,0.7);max-width:600px;margin-top:1rem;font-size:1.1rem" data-i18n="sea.hero.desc">Global ocean shipping solutions — FCL & LCL with local expertise and unrivalled personal service.</p>
    </div>
  </section>

  <section class="section" style="background:#f8fafc">
    <div class="container">
      <div class="svc-intro reveal">
        <div class="svc-intro-text">
          <div class="section-label" data-i18n="sea.label">Boxmar Line</div>
          <h2 class="section-title" data-i18n="sea.title">Recognized Leaders in Ocean Shipping</h2>
          <p data-i18n="sea.p1">We are recognized leaders in ocean shipping, uniquely combining local know-how with global reach and unrivalled personal customer service.</p>
          <p data-i18n="sea.p2">Our sea freight services cover both Full Container Load (FCL) and Less than Container Load (LCL), ensuring flexible and cost-effective solutions for any cargo size.</p>
          <div class="svc-advantages">
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg></div><h4 data-i18n="sea.adv1.t">Global Reach</h4><p data-i18n="sea.adv1.d">Worldwide coverage connecting all major ports.</p></div>
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg></div><h4 data-i18n="sea.adv2.t">FCL & LCL</h4><p data-i18n="sea.adv2.d">Full and partial container load options for flexibility.</p></div>
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg></div><h4 data-i18n="sea.adv3.t">Local Expertise</h4><p data-i18n="sea.adv3.d">Deep know-how in regional regulations and port requirements.</p></div>
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div><h4 data-i18n="sea.adv4.t">Personal Service</h4><p data-i18n="sea.adv4.d">Dedicated account management for every client.</p></div>
          </div>
        </div>
        <div class="svc-info-panel reveal reveal-delay-2">
          <h3 data-i18n="sea.inc.title">Services Include</h3>
          <div class="svc-tag-grid">
            <span class="svc-tag">FCL Shipments</span><span class="svc-tag">LCL Consolidation</span><span class="svc-tag">Port Handling</span><span class="svc-tag">Customs Clearance</span><span class="svc-tag">De-consolidation</span><span class="svc-tag">Door-to-Door</span><span class="svc-tag">Warehousing</span><span class="svc-tag">Project Cargo</span><span class="svc-tag">OOG Cargo</span><span class="svc-tag">Reefer Containers</span>
          </div>
          <div style="margin-top:2rem;border-top:1px solid rgba(255,255,255,0.1);padding-top:2rem">
            <h3 data-i18n="sea.ports.title">Major Ports We Cover</h3>
            <div class="svc-tag-grid"><span class="svc-tag">Mersin</span><span class="svc-tag">Ambarlı</span><span class="svc-tag">Rotterdam</span><span class="svc-tag">Hamburg</span><span class="svc-tag">Piraeus</span><span class="svc-tag">Shanghai</span><span class="svc-tag">Jebel Ali</span><span class="svc-tag">Singapore</span></div>
          </div>
          <div style="margin-top:2rem;border-top:1px solid rgba(255,255,255,0.1);padding-top:2rem;display:grid;grid-template-columns:1fr 1fr;gap:1rem">
            <div><div style="color:var(--teal-400);font-size:1.75rem;font-weight:800">500+</div><div style="color:rgba(255,255,255,0.6);font-size:0.85rem" data-i18n="sea.stat1">Happy clients worldwide</div></div>
            <div><div style="color:var(--teal-400);font-size:1.75rem;font-weight:800">120+</div><div style="color:rgba(255,255,255,0.6);font-size:0.85rem" data-i18n="sea.stat2">Countries covered</div></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="svc-stat-strip reveal">
    <div class="container">
      <div style="text-align:center;margin-bottom:2.5rem"><div class="section-label" style="color:var(--teal-400)" data-i18n="sea.proof.label">Our Sea Freight Track Record</div><h2 style="color:var(--white);font-size:2rem;font-weight:800" data-i18n="sea.proof.title">Delivering Excellence at Sea</h2></div>
      <div class="stats-row">
        <div><div class="svc-stat-strip"><div class="stat-num">25+</div><div class="stat-lbl" data-i18n="sea.s1">Years in Ocean Freight</div></div></div>
        <div><div class="svc-stat-strip"><div class="stat-num">99.9%</div><div class="stat-lbl" data-i18n="sea.s2">On-Time Delivery Rate</div></div></div>
        <div><div class="svc-stat-strip"><div class="stat-num">5,000+</div><div class="stat-lbl" data-i18n="sea.s3">Containers Shipped / Year</div></div></div>
        <div><div class="svc-stat-strip"><div class="stat-num">24/7</div><div class="stat-lbl" data-i18n="sea.s4">Customer Support</div></div></div>
      </div>
    </div>
  </section>

  <section class="svc-process reveal">
    <div class="container">
      <div style="text-align:center"><div class="section-label" data-i18n="sea.process.label">How It Works</div><h2 class="section-title" data-i18n="sea.process.title">Your Shipment, Step by Step</h2></div>
      <div class="svc-process-steps">
        <div class="process-step"><div class="step-num">1</div><h4 data-i18n="sea.step1.t">Request a Quote</h4><p data-i18n="sea.step1.d">Tell us your cargo details and requirements online or by phone.</p></div>
        <div class="process-step"><div class="step-num">2</div><h4 data-i18n="sea.step2.t">Booking & Confirmation</h4><p data-i18n="sea.step2.d">We secure vessel space and confirm your booking with full documentation.</p></div>
        <div class="process-step"><div class="step-num">3</div><h4 data-i18n="sea.step3.t">Customs & Loading</h4><p data-i18n="sea.step3.d">Our team manages all customs formalities and port operations.</p></div>
        <div class="process-step"><div class="step-num">4</div><h4 data-i18n="sea.step4.t">Delivery & Tracking</h4><p data-i18n="sea.step4.d">Real-time updates until safe delivery at destination.</p></div>
      </div>
    </div>
  </section>

  <section class="cta-section">
    <div class="container reveal">
      <h2 data-i18n="sea.cta.t">Ready to Ship by Sea?</h2>
      <p style="color:rgba(255,255,255,0.7)" data-i18n="sea.cta.d">Get competitive ocean freight rates today.</p>
      <a href="../index.html#quote" class="btn btn-primary" style="margin-top:var(--space-lg)" data-i18n="sea.cta.btn">Request a Quote</a>
      <div class="cta-phone" data-i18n="cta.phone">Or Call <a href="tel:+908508405381" style="color:var(--gold-400)">+90 850 840 53 81</a></div>
    </div>
  </section>` + buildFooter();

// ─── AIR FREIGHT ──────────────────────────────────────────────────────────────
const airBody = buildNav('air') + `
  <section class="page-hero theme-air">
    <div class="hero-theme-glow" style="background:radial-gradient(circle at 60% 20%,rgba(56,189,248,0.25),transparent 60%)"></div>
    <div class="hero-cloud cloud-1"></div><div class="hero-cloud cloud-2"></div>
    <svg class="page-hero-icon" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 00-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
    <div class="hero-bg-pattern"></div>
    <div class="container">
      <div class="breadcrumb"><a href="../index.html" data-i18n="nav.home">Home</a><span class="sep">/</span><a href="../index.html#services" data-i18n="nav.services">Services</a><span class="sep">/</span><span data-i18n="svc.air">Air Freight</span></div>
      <h1 data-i18n="svc.air">Air Freight</h1>
      <p style="color:rgba(255,255,255,0.7);max-width:600px;margin-top:1rem;font-size:1.1rem" data-i18n="air.hero.desc">Intercontinental airfreight with global reach, strength and expertise for time-critical shipments.</p>
    </div>
  </section>

  <section class="section" style="background:#f8fafc">
    <div class="container">
      <div class="svc-intro reveal">
        <div class="svc-intro-text">
          <div class="section-label" data-i18n="air.label">Boxmar Air</div>
          <h2 class="section-title" data-i18n="air.title">Leaders in Intercontinental Airfreight</h2>
          <p data-i18n="air.p1">As one of the leaders in the intercontinental airfreight industry, we offer global reach, global strength, and global expertise across every major trade lane.</p>
          <p data-i18n="air.p2">Our air freight services are designed for time-critical shipments requiring the fastest transit times. Through consolidation services and partnerships with major airlines, your cargo arrives on time, every time.</p>
          <div class="svc-advantages">
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div><h4 data-i18n="air.adv1.t">Fastest Transit</h4><p data-i18n="air.adv1.d">Shortest transit times for time-critical shipments globally.</p></div>
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg></div><h4 data-i18n="air.adv2.t">Global Network</h4><p data-i18n="air.adv2.d">Partnerships with leading airlines across 120+ countries.</p></div>
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg></div><h4 data-i18n="air.adv3.t">Consolidation</h4><p data-i18n="air.adv3.d">Airfreight consolidation for maximum cost efficiency.</p></div>
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 12l2 2 4-4"/></svg></div><h4 data-i18n="air.adv4.t">Airport Handling</h4><p data-i18n="air.adv4.d">Full airport handling and customs clearance services.</p></div>
          </div>
        </div>
        <div class="svc-info-panel reveal reveal-delay-2">
          <h3 data-i18n="air.inc.title">Services Include</h3>
          <div class="svc-tag-grid">
            <span class="svc-tag">Consolidation</span><span class="svc-tag">Charter Services</span><span class="svc-tag">Express Delivery</span><span class="svc-tag">Airport Handling</span><span class="svc-tag">Customs Clearance</span><span class="svc-tag">Door-to-Airport</span><span class="svc-tag">Dangerous Goods</span><span class="svc-tag">Perishables</span><span class="svc-tag">High-Value Cargo</span><span class="svc-tag">Break Bulk</span>
          </div>
          <div style="margin-top:2rem;border-top:1px solid rgba(255,255,255,0.1);padding-top:2rem">
            <h3 data-i18n="air.hubs.title">Key Air Hubs</h3>
            <div class="svc-tag-grid"><span class="svc-tag">Istanbul (IST)</span><span class="svc-tag">Frankfurt (FRA)</span><span class="svc-tag">Dubai (DXB)</span><span class="svc-tag">London (LHR)</span><span class="svc-tag">Amsterdam (AMS)</span><span class="svc-tag">Hong Kong (HKG)</span></div>
          </div>
          <div style="margin-top:2rem;border-top:1px solid rgba(255,255,255,0.1);padding-top:2rem;display:grid;grid-template-columns:1fr 1fr;gap:1rem">
            <div><div style="color:var(--teal-400);font-size:1.75rem;font-weight:800">48h</div><div style="color:rgba(255,255,255,0.6);font-size:0.85rem" data-i18n="air.stat1">Avg. transit to Europe</div></div>
            <div><div style="color:var(--teal-400);font-size:1.75rem;font-weight:800">120+</div><div style="color:rgba(255,255,255,0.6);font-size:0.85rem" data-i18n="air.stat2">Destinations served</div></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="svc-stat-strip reveal">
    <div class="container">
      <div style="text-align:center;margin-bottom:2.5rem"><div class="section-label" style="color:var(--teal-400)" data-i18n="air.proof.label">Boxmar Air Performance</div><h2 style="color:var(--white);font-size:2rem;font-weight:800" data-i18n="air.proof.title">Speed You Can Count On</h2></div>
      <div class="stats-row">
        <div><div class="stat-num">25+</div><div class="stat-lbl" data-i18n="air.s1">Years in Airfreight</div></div>
        <div><div class="stat-num">99.9%</div><div class="stat-lbl" data-i18n="air.s2">On-Time Delivery</div></div>
        <div><div class="stat-num">120+</div><div class="stat-lbl" data-i18n="air.s3">Countries Covered</div></div>
        <div><div class="stat-num">24/7</div><div class="stat-lbl" data-i18n="air.s4">Flight Monitoring</div></div>
      </div>
    </div>
  </section>

  <section class="svc-process reveal">
    <div class="container">
      <div style="text-align:center"><div class="section-label" data-i18n="air.process.label">Simple & Transparent</div><h2 class="section-title" data-i18n="air.process.title">How Air Freight Works</h2></div>
      <div class="svc-process-steps">
        <div class="process-step"><div class="step-num">1</div><h4 data-i18n="air.step1.t">Cargo Assessment</h4><p data-i18n="air.step1.d">We evaluate dimensions, weight, and any special handling needs.</p></div>
        <div class="process-step"><div class="step-num">2</div><h4 data-i18n="air.step2.t">Flight Booking</h4><p data-i18n="air.step2.d">We secure the best routing and rates with our airline partners.</p></div>
        <div class="process-step"><div class="step-num">3</div><h4 data-i18n="air.step3.t">Customs & Export</h4><p data-i18n="air.step3.d">Complete documentation and compliance managed end-to-end.</p></div>
        <div class="process-step"><div class="step-num">4</div><h4 data-i18n="air.step4.t">Final Delivery</h4><p data-i18n="air.step4.d">Airport pickup or door delivery, tracked throughout.</p></div>
      </div>
    </div>
  </section>

  <section class="cta-section">
    <div class="container reveal">
      <h2 data-i18n="air.cta.t">Ready to Ship by Air?</h2>
      <p style="color:rgba(255,255,255,0.7)" data-i18n="air.cta.d">Get competitive airfreight rates for your time-critical shipments.</p>
      <a href="../index.html#quote" class="btn btn-primary" style="margin-top:var(--space-lg)" data-i18n="air.cta.btn">Request a Quote</a>
      <div class="cta-phone">Or Call <a href="tel:+908508405381" style="color:var(--gold-400)">+90 850 840 53 81</a></div>
    </div>
  </section>` + buildFooter();

// ─── ROAD TRANSPORT ───────────────────────────────────────────────────────────
const roadBody = buildNav('road') + `
  <section class="page-hero theme-road">
    <div class="hero-theme-glow" style="background:radial-gradient(circle at 80% 40%,rgba(245,158,11,0.25),transparent 60%)"></div>
    <div class="hero-road-lines"></div>
    <svg class="page-hero-icon" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 16V6h11v10H1zm12-6h3l3 4v2h-2m-4 0H8m-5 0H1"/><circle cx="6.5" cy="16.5" r="2.5"/><circle cx="17" cy="16.5" r="2.5"/></svg>
    <div class="hero-bg-pattern"></div>
    <div class="container">
      <div class="breadcrumb"><a href="../index.html" data-i18n="nav.home">Home</a><span class="sep">/</span><a href="../index.html#services" data-i18n="nav.services">Services</a><span class="sep">/</span><span data-i18n="svc.road">Road Transport</span></div>
      <h1 data-i18n="svc.road">Road Transport</h1>
      <p style="color:rgba(255,255,255,0.7);max-width:600px;margin-top:1rem;font-size:1.1rem" data-i18n="road.hero.desc">Fully integrated road transportation across Turkey and Europe with daily scheduled routes and fixed timetables.</p>
    </div>
  </section>

  <section class="section" style="background:#f8fafc">
    <div class="container">
      <div class="svc-intro reveal">
        <div class="svc-intro-text">
          <div class="section-label" data-i18n="road.label">Boxmar Road</div>
          <h2 class="section-title" data-i18n="road.title">Complete Road Transport Solutions</h2>
          <p data-i18n="road.p1">Boxmar offers a complete service of fully integrated transportation all over Turkey and Europe. With daily scheduled routes and fixed timetables, we provide a fast and totally reliable service.</p>
          <p data-i18n="road.p2">From the moment your collection order is received until your cargo is delivered to the consignee, our wide distribution network guarantees efficiency at every step.</p>
          <div class="svc-advantages">
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg></div><h4 data-i18n="road.adv1.t">Daily Schedules</h4><p data-i18n="road.adv1.d">Fixed timetables with daily routes across key corridors.</p></div>
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg></div><h4 data-i18n="road.adv2.t">Fast Transit</h4><p data-i18n="road.adv2.d">Shortened transit times with optimized routes.</p></div>
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div><h4 data-i18n="road.adv3.t">Fully Insured</h4><p data-i18n="road.adv3.d">Complete cargo insurance for total peace of mind.</p></div>
            <div class="svc-adv-card"><div class="promise-icon"><svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg></div><h4 data-i18n="road.adv4.t">Door-to-Door</h4><p data-i18n="road.adv4.d">Pick up and delivery throughout Turkey and Europe.</p></div>
          </div>
        </div>
        <div class="svc-info-panel reveal reveal-delay-2">
          <h3 data-i18n="road.cov.title">Coverage Area</h3>
          <div class="svc-tag-grid">
            <span class="svc-tag">Turkey (Full)</span><span class="svc-tag">Germany</span><span class="svc-tag">France</span><span class="svc-tag">Italy</span><span class="svc-tag">Netherlands</span><span class="svc-tag">Belgium</span><span class="svc-tag">Austria</span><span class="svc-tag">Poland</span><span class="svc-tag">Romania</span><span class="svc-tag">Bulgaria</span><span class="svc-tag">Greece</span><span class="svc-tag">Spain</span><span class="svc-tag">Czech Republic</span><span class="svc-tag">Hungary</span>
          </div>
          <div style="margin-top:2rem;border-top:1px solid rgba(255,255,255,0.1);padding-top:2rem">
            <h3 data-i18n="road.svc.title">Services Include</h3>
            <div class="svc-tag-grid"><span class="svc-tag">FTL (Full Truck Load)</span><span class="svc-tag">LTL (Groupage)</span><span class="svc-tag">Reefer Transport</span><span class="svc-tag">ADR Hazmat</span><span class="svc-tag">Flatbed / OOG</span><span class="svc-tag">TIR Carnet</span></div>
          </div>
          <div style="margin-top:2rem;border-top:1px solid rgba(255,255,255,0.1);padding-top:2rem;display:grid;grid-template-columns:1fr 1fr;gap:1rem">
            <div><div style="color:var(--teal-400);font-size:1.75rem;font-weight:800">14</div><div style="color:rgba(255,255,255,0.6);font-size:0.85rem" data-i18n="road.stat1">Countries covered</div></div>
            <div><div style="color:var(--teal-400);font-size:1.75rem;font-weight:800">Daily</div><div style="color:rgba(255,255,255,0.6);font-size:0.85rem" data-i18n="road.stat2">Departures</div></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="svc-stat-strip reveal">
    <div class="container">
      <div style="text-align:center;margin-bottom:2.5rem"><div class="section-label" style="color:var(--teal-400)" data-i18n="road.proof.label">Road Fleet Performance</div><h2 style="color:var(--white);font-size:2rem;font-weight:800" data-i18n="road.proof.title">Reliability on Every Route</h2></div>
      <div class="stats-row">
        <div><div class="stat-num">25+</div><div class="stat-lbl" data-i18n="road.s1">Years of Road Freight</div></div>
        <div><div class="stat-num">99.9%</div><div class="stat-lbl" data-i18n="road.s2">On-Time Delivery</div></div>
        <div><div class="stat-num">14</div><div class="stat-lbl" data-i18n="road.s3">European Countries</div></div>
        <div><div class="stat-num">24/7</div><div class="stat-lbl" data-i18n="road.s4">GPS Fleet Tracking</div></div>
      </div>
    </div>
  </section>

  <section class="svc-process reveal">
    <div class="container">
      <div style="text-align:center"><div class="section-label" data-i18n="road.process.label">Simple & Fast</div><h2 class="section-title" data-i18n="road.process.title">How Road Transport Works</h2></div>
      <div class="svc-process-steps">
        <div class="process-step"><div class="step-num">1</div><h4 data-i18n="road.step1.t">Collection Order</h4><p data-i18n="road.step1.d">Place your order online or call us; our team schedules pickup immediately.</p></div>
        <div class="process-step"><div class="step-num">2</div><h4 data-i18n="road.step2.t">Loading & Customs</h4><p data-i18n="road.step2.d">CMR documentation and customs formalities handled by our experts.</p></div>
        <div class="process-step"><div class="step-num">3</div><h4 data-i18n="road.step3.t">Route Optimization</h4><p data-i18n="road.step3.d">GPS-tracked dispatch on the fastest approved route to destination.</p></div>
        <div class="process-step"><div class="step-num">4</div><h4 data-i18n="road.step4.t">Consignee Delivery</h4><p data-i18n="road.step4.d">Delivery confirmation with full proof-of-delivery documentation.</p></div>
      </div>
    </div>
  </section>

  <section class="cta-section">
    <div class="container reveal">
      <h2 data-i18n="road.cta.t">Ready to Ship by Road?</h2>
      <p style="color:rgba(255,255,255,0.7)" data-i18n="road.cta.d">Get a customized quote for your road transport needs across Europe and Turkey.</p>
      <a href="../index.html#quote" class="btn btn-primary" style="margin-top:var(--space-lg)" data-i18n="road.cta.btn">Request a Quote</a>
      <div class="cta-phone">Or Call <a href="tel:+908508405381" style="color:var(--gold-400)">+90 850 840 53 81</a></div>
    </div>
  </section>` + buildFooter();

// ─── Write files ───────────────────────────────────────────────────────────────
const base = 'c:/Users/progr/OneDrive/Desktop/BOXMAR/services/';

fs.writeFileSync(base + 'sea.html', wrapPage('Sea Freight | Boxmar Global Logistics', 'Boxmar - recognized leaders in ocean shipping. FCL & LCL services with local know-how and global reach.', '', seaBody), 'utf8');
console.log('✅ sea.html written');

fs.writeFileSync(base + 'air.html', wrapPage('Air Freight | Boxmar Global Logistics', 'Boxmar Air - intercontinental airfreight with global reach, strength and expertise for time-critical shipments.', '', airBody), 'utf8');
console.log('✅ air.html written');

fs.writeFileSync(base + 'road.html', wrapPage('Road Transport | Boxmar Global Logistics', 'Boxmar offers fully integrated road transportation across Turkey and Europe with daily scheduled routes.', '', roadBody), 'utf8');
console.log('✅ road.html written');
