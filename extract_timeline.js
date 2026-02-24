const fs = require('fs');
const path = require('path');

const cssPath = path.join('c:\\Users\\progr\\OneDrive\\Desktop\\BOXMAR', 'css', 'styles.css');
const cssData = fs.readFileSync(cssPath, 'utf8');

const regex = /\.timeline[^}]*\{[^}]*\}/gm;
let m;
while ((m = regex.exec(cssData)) !== null) {
    console.log(m[0]);
}

const aboutPath = path.join('c:\\Users\\progr\\OneDrive\\Desktop\\BOXMAR', 'about.html');
const aboutData = fs.readFileSync(aboutPath, 'utf8');

console.log('--- About HTML Timeline Section Snippet ---');
const idx = aboutData.indexOf('<div class="timeline">');
if (idx > -1) {
    console.log(aboutData.substring(idx, idx + 800));
}
