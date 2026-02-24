const fs = require('fs');
const path = require('path');

const foodPath = 'c:\\Users\\progr\\OneDrive\\Desktop\\BOXMAR\\services\\food.html';
let html = fs.readFileSync(foodPath, 'utf8');

const newSection = `
    <!-- Certified Excellence -->
    <section class="section section--dark">
        <div class="container text-center reveal">
            <div class="section-label" style="color:var(--teal-400)">Certified Excellence</div>
            <h2 class="section-title">Highest Standards of Hygiene</h2>
            <p style="color:var(--gray-400); max-width:600px; margin:0 auto var(--space-2xl);">Our food logistics network is strictly monitored and routinely sanitized to guarantee zero cross-contamination and 100% integrity.</p>
            <div class="stats-grid">
                <div class="stat-card" style="background:rgba(255,255,255,0.03); border-radius:var(--radius-lg); border:1px solid rgba(255,255,255,0.05)">
                    <div class="stat-number">100%</div>
                    <div class="stat-label" style="color:var(--gray-300)">Food-Grade Materials</div>
                </div>
                <div class="stat-card" style="background:rgba(255,255,255,0.03); border-radius:var(--radius-lg); border:1px solid rgba(255,255,255,0.05)">
                    <div class="stat-number">ISO</div>
                    <div class="stat-label" style="color:var(--gray-300)">22000 Certified</div>
                </div>
                <div class="stat-card" style="background:rgba(255,255,255,0.03); border-radius:var(--radius-lg); border:1px solid rgba(255,255,255,0.05)">
                    <div class="stat-number">Zero</div>
                    <div class="stat-label" style="color:var(--gray-300)">Contamination Risk</div>
                </div>
                <div class="stat-card" style="background:rgba(255,255,255,0.03); border-radius:var(--radius-lg); border:1px solid rgba(255,255,255,0.05)">
                    <div class="stat-number">24/7</div>
                    <div class="stat-label" style="color:var(--gray-300)">Temperature Monitored</div>
                </div>
            </div>
        </div>
    </section>
`;

if (!html.includes('Certified Excellence')) {
    html = html.replace('<section class="cta-section">', newSection + '\n    <section class="cta-section">');
    fs.writeFileSync(foodPath, html, 'utf8');
    console.log('food.html enriched.');
} else {
    console.log('Already enriched.');
}
