const fs = require('fs');
const path = require('path');

const rootDir = 'c:\\Users\\progr\\OneDrive\\Desktop\\BOXMAR';

// 1. Fix about.html Hero Text & Timeline
const aboutHtmlPath = path.join(rootDir, 'about.html');
let aboutHtml = fs.readFileSync(aboutHtmlPath, 'utf8');

// Translate Hero 
aboutHtml = aboutHtml.replace('<h1>Who We Are</h1>', '<h1 data-i18n="about.hero.title">Who We Are</h1>');
aboutHtml = aboutHtml.replace(
    '<p style="color:rgba(255,255,255,0.65);max-width:600px;margin-top:var(--space-md)">25 years of dedication, innovation, and trust in international logistics.</p>',
    '<p style="color:rgba(255,255,255,0.65);max-width:600px;margin-top:var(--space-md)" data-i18n="about.hero.desc">25 years of dedication, innovation, and trust in international logistics.</p>'
);

// Fix timeline unbalanced layout (Ensure ALL timeline-items have same HTML structure for row-reverse to work)
// Odd: content, year, hidden -> OK
// Even: hidden, year, content -> Needs to be changed to: content, year, hidden
const even1 = `<div class="timeline-content" style="visibility:hidden"></div>
                    <div class="timeline-year">2008</div>
                    <div class="timeline-content">
                        <h3>Tank Operations Launch</h3>
                        <p>Expanded into chemical and food tank container operations, becoming one of Turkey's
                            specialized tank operators.</p>
                    </div>`;
const even1_fixed = `<div class="timeline-content">
                        <h3>Tank Operations Launch</h3>
                        <p>Expanded into chemical and food tank container operations, becoming one of Turkey's
                            specialized tank operators.</p>
                    </div>
                    <div class="timeline-year">2008</div>
                    <div class="timeline-content" style="visibility:hidden"></div>`;

const even2 = `<div class="timeline-content" style="visibility:hidden"></div>
                    <div class="timeline-year">2020</div>
                    <div class="timeline-content">
                        <h3>Warehouse Expansion</h3>
                        <p>Expanded warehousing facilities to over 10,000 m², enhancing storage and distribution
                            capabilities.</p>
                    </div>`;
const even2_fixed = `<div class="timeline-content">
                        <h3>Warehouse Expansion</h3>
                        <p>Expanded warehousing facilities to over 10,000 m², enhancing storage and distribution
                            capabilities.</p>
                    </div>
                    <div class="timeline-year">2020</div>
                    <div class="timeline-content" style="visibility:hidden"></div>`;

const even3 = `<div class="timeline-content" style="visibility:hidden"></div>
                    <div class="timeline-year">2026</div>
                    <div class="timeline-content">
                        <h3>25th Anniversary</h3>
                        <p>Celebrating 25 years of trust, serving 500+ clients with 50+ professionals, ready for the
                            next chapter.</p>
                    </div>`;
const even3_fixed = `<div class="timeline-content">
                        <h3>25th Anniversary</h3>
                        <p>Celebrating 25 years of trust, serving 500+ clients with 50+ professionals, ready for the
                            next chapter.</p>
                    </div>
                    <div class="timeline-year">2026</div>
                    <div class="timeline-content" style="visibility:hidden"></div>`;

aboutHtml = aboutHtml.replace(even1, even1_fixed);
aboutHtml = aboutHtml.replace(even2, even2_fixed);
aboutHtml = aboutHtml.replace(even3, even3_fixed);

// Fix Mouse scroll overlapping timeline. If there's a mouse scroll indicator, it might be in CSS or HTML.
// I'll append a CSS rule to hide or reposition any scroll indicators overlapping timeline.
// Let's also check if there is a specific scroll icon in about.html 
if (aboutHtml.includes('scroll-icon')) {
    aboutHtml = aboutHtml.replace(/<div class="scroll-icon"[^>]*>.*?<\/div>/is, '');
}

fs.writeFileSync(aboutHtmlPath, aboutHtml, 'utf8');

// 2. Add translations to js/main.js
const mainJsPath = path.join(rootDir, 'js', 'main.js');
let mainJs = fs.readFileSync(mainJsPath, 'utf8');

// Add "about.hero.title" and "about.hero.desc"
if (!mainJs.includes('about.hero.title')) {
    mainJs = mainJs.replace("'about.btn': 'More About Us',", "'about.btn': 'More About Us', 'about.hero.title': 'Who We Are', 'about.hero.desc': '25 years of dedication, innovation, and trust in international logistics.',");
    mainJs = mainJs.replace("'about.btn': 'Hakkımızda Daha Fazla',", "'about.btn': 'Hakkımızda Daha Fazla', 'about.hero.title': 'Biz Kimiz', 'about.hero.desc': 'Uluslararası lojistikte 25 yıllık özveri, yenilik ve güven.',");
    fs.writeFileSync(mainJsPath, mainJs, 'utf8');
}

console.log("About page files patched successfully.");
