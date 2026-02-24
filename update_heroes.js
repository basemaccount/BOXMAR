const fs = require('fs');
const path = require('path');

const brainDir = 'C:\\Users\\progr\\.gemini\\antigravity\\brain\\aa0d05d8-fdde-4f75-8b8d-0f34635df2ae';
const targetDir = 'c:\\Users\\progr\\OneDrive\\Desktop\\BOXMAR\\assets';

// Get the latest file matching a prefix
function getLatestFile(prefix) {
    const files = fs.readdirSync(brainDir).filter(f => f.startsWith(prefix) && f.endsWith('.png'));
    if (files.length === 0) return null;
    return path.join(brainDir, files.sort().reverse()[0]); // newest assuming timestamp at end
}

const images = {
    'sea-hero.png': 'sea_freight_hero',
    'air-hero.png': 'air_freight_hero',
    'road-hero.png': 'road_freight_hero',
    'rail-hero.png': 'rail_freight_hero',
    'chemical-hero.png': 'chemical_freight_hero',
    'food-hero.png': 'food_freight_hero'
};

for (const [targetName, prefix] of Object.entries(images)) {
    const src = getLatestFile(prefix);
    if (src) {
        fs.copyFileSync(src, path.join(targetDir, targetName));
        console.log('Copied', src, 'to', targetName);
    } else {
        console.log('Missing source for', prefix);
    }
}

// Update CSS
const cssPath = 'c:\\Users\\progr\\OneDrive\\Desktop\\BOXMAR\\css\\styles.css';
let css = fs.readFileSync(cssPath, 'utf8');

const heroStyles = `
/* --- HERO BACKGROUND UPGRADES --- */
.page-hero.theme-sea { background: linear-gradient(135deg, rgba(10,22,40,0.85) 0%, rgba(10,22,40,0.95) 100%), url('../assets/sea-hero.png') center/cover no-repeat !important; }
.page-hero.theme-air { background: linear-gradient(135deg, rgba(10,22,40,0.85) 0%, rgba(10,22,40,0.95) 100%), url('../assets/air-hero.png') center/cover no-repeat !important; }
.page-hero.theme-road { background: linear-gradient(135deg, rgba(10,22,40,0.85) 0%, rgba(10,22,40,0.95) 100%), url('../assets/road-hero.png') center/cover no-repeat !important; }
.page-hero.theme-rail { background: linear-gradient(135deg, rgba(10,22,40,0.85) 0%, rgba(10,22,40,0.95) 100%), url('../assets/rail-hero.png') center/cover no-repeat !important; }
.page-hero.theme-chemical { background: linear-gradient(135deg, rgba(10,22,40,0.85) 0%, rgba(10,22,40,0.95) 100%), url('../assets/chemical-hero.png') center/cover no-repeat !important; }
.page-hero.theme-food { background: linear-gradient(135deg, rgba(10,22,40,0.85) 0%, rgba(10,22,40,0.95) 100%), url('../assets/food-hero.png') center/cover no-repeat !important; }

/* Further CSS polish for service pages below hero */
.section .grid-2 > .reveal {
    background: var(--white);
    padding: var(--space-xl);
    border-radius: var(--radius-lg);
    box-shadow: 0 4px 20px rgba(0,0,0,0.03);
}

.section {
    background: #f8fafc !important; /* light gray background to make the white containers pop */
}
`;

if (!css.includes('HERO BACKGROUND UPGRADES')) {
    fs.writeFileSync(cssPath, css + '\n' + heroStyles);
    console.log('Appended hero CSS.');
}

console.log('Script completed.');
