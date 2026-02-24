const fs = require('fs');
const path = 'c:/Users/progr/OneDrive/Desktop/BOXMAR/index.html';
let html = fs.readFileSync(path, 'utf8');

// The complete CSS we want to inject as a clean style block
const fixCSS = `<style id="homepage-fixes">
/* ══ CSS Variables ══ */
:root {
  --white: #ffffff;
}

/* ══ ROOT FIX: section--dark had no background defined ══ */
.section--dark {
  background: #0a1628 !important;
  color: #ffffff !important;
}
.section--dark .section-title {
  color: #ffffff !important;
}
.section--dark .section-label {
  color: #10b981 !important;
}
.section--dark .section-subtitle {
  color: rgba(255,255,255,0.65) !important;
}
.section--dark p,
.section--dark li {
  color: rgba(255,255,255,0.75) !important;
}
.section--dark h4 {
  color: #ffffff !important;
}

/* ══ FIX 1: Reveal animations → always visible ══ */
.reveal, .reveal-delay-1, .reveal-delay-2, .reveal-delay-3, .reveal-delay-4,
[class*="reveal"] {
  opacity: 1 !important;
  transform: none !important;
  visibility: visible !important;
}

/* ══ FIX 2: Promise cards in About section ══ */
.promise-card {
  background: rgba(255,255,255,0.07) !important;
  border: 1px solid rgba(255,255,255,0.12) !important;
  border-radius: 1rem !important;
  padding: 1.5rem !important;
}
.promise-card h4 {
  color: #ffffff !important;
  font-size: 1rem !important;
  font-weight: 700 !important;
  margin: 0.5rem 0 !important;
}
.promise-card p {
  color: rgba(255,255,255,0.68) !important;
  font-size: 0.875rem !important;
  line-height: 1.5 !important;
}

/* ══ FIX 3: Stats numbers — low contrast ══ */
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
  transition: background 0.3s, transform 0.3s !important;
}
.stat-card:hover {
  background: rgba(16,185,129,0.1) !important;
  transform: translateY(-4px) !important;
}
.stats-grid {
  display: grid !important;
  grid-template-columns: repeat(4, 1fr) !important;
  gap: 1.5rem !important;
}
@media (max-width: 768px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
}

/* ══ FIX 4: Testimonials ══ */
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
}
.testimonial-author {
  font-size: 1.05rem !important;
  font-weight: 700 !important;
  color: #0a1628 !important;
  display: block !important;
}
.testimonial-role {
  font-size: 0.875rem !important;
  color: #6b7280 !important;
  display: block !important;
}
.testimonial-dots {
  display: flex !important;
  justify-content: center !important;
  gap: 0.5rem !important;
  margin-top: 1.5rem !important;
}
.testimonial-dot {
  width: 8px !important;
  height: 8px !important;
  border-radius: 50% !important;
  background: rgba(255,255,255,0.3) !important;
  cursor: pointer !important;
  transition: background 0.3s !important;
}
.testimonial-dot.active {
  background: #10b981 !important;
  transform: scale(1.3) !important;
}

/* ══ FIX 5: Bento grid cards on dark bg ══ */
.bento-card {
  color: #ffffff !important;
  background: rgba(255,255,255,0.05) !important;
  border: 1px solid rgba(255,255,255,0.1) !important;
  border-radius: 1.5rem !important;
  overflow: hidden !important;
  position: relative !important;
  transition: transform 0.3s, box-shadow 0.3s !important;
}
.bento-card h3 {
  color: #ffffff !important;
}
.bento-card p {
  color: rgba(255,255,255,0.7) !important;
}
.bento-card:hover {
  transform: translateY(-4px) !important;
  box-shadow: 0 16px 48px rgba(0,0,0,0.4) !important;
}

/* ══ FIX 6: WhatsApp button overlap fix ══ */
.whatsapp-chat-btn {
  bottom: 100px !important;
}
.scroll-top {
  bottom: 30px !important;
}

/* ══ FIX 7: section--gray light bg ══ */
.section--gray {
  background: #f4f7f9 !important;
}
.section--gray .section-title {
  color: #0a1628 !important;
}
.section--gray .section-label {
  color: #10b981 !important;
}

/* ══ FIX 8: Mission/Vision cards ══ */
.mv-card {
  background: #ffffff !important;
  border-radius: 1.25rem !important;
  padding: 2.5rem !important;
  box-shadow: 0 4px 24px rgba(0,0,0,0.07) !important;
}
.mv-card-title {
  color: #0a1628 !important;
  font-size: 1.4rem !important;
  font-weight: 700 !important;
  margin-bottom: 1rem !important;
}
.mv-card-text {
  color: #374151 !important;
  line-height: 1.8 !important;
}
</style>`;

// Remove any broken/existing style block and CSS fragments that got injected wrongly
// Find the </head> or <link rel="stylesheet" href="css/styles.css"> and inject after it

// First clean up any broken CSS floating outside style tags
// Find where the stylesheet link ends and where body begins
const stylesLinkEnd = html.indexOf('<link rel="stylesheet" href="css/styles.css">');
if (stylesLinkEnd === -1) {
    console.error('❌ Cannot find styles.css link!');
    process.exit(1);
}

// Find where the clean stylesheet link ends
const afterStylesLink = html.indexOf('\n', stylesLinkEnd) + 1;

// Find </head> or the start of <body>
const headEnd = html.indexOf('</head>');
const bodyStart = html.indexOf('<body');

// The content between afterStylesLink and headEnd/bodyStart is likely broken CSS + old style block
// We want to replace everything from after the stylesheet link up to </head>
const endMarker = headEnd !== -1 ? headEnd : bodyStart;

const before = html.substring(0, afterStylesLink);
const after = html.substring(endMarker);

html = before + '\n' + fixCSS + '\n\n' + after;

console.log('Fixed HTML structure:');
console.log('- Before: ends at', afterStylesLink);
console.log('- After: starts at', endMarker, '(head ends/body starts)');

fs.writeFileSync(path, html, 'utf8');
console.log('✅ index.html fully repaired with clean style block!');

// Verify
const final = fs.readFileSync(path, 'utf8');
console.log('DOCTYPE count:', (final.match(/<!DOCTYPE html>/gi) || []).length);
console.log('style#homepage-fixes:', final.includes('id="homepage-fixes"'));
console.log('section--dark defined:', final.includes('.section--dark {'));
console.log('--white defined:', final.includes('--white: #ffffff'));
console.log('promise-card h4:', final.includes('.promise-card h4'));
