const fs = require('fs');
const path = require('path');

const rootDir = 'c:\\Users\\progr\\OneDrive\\Desktop\\BOXMAR';

const stylesPath = path.join(rootDir, 'css', 'styles.css');
let stylesCss = fs.readFileSync(stylesPath, 'utf8');

if (!stylesCss.includes('global-spacing-fix')) {
    const fixCss = `
/* global-spacing-fix */
.trust-bar {
    margin-top: var(--space-2xl) !important;
    margin-bottom: var(--space-4xl) !important;
}
.page-hero {
    margin-bottom: var(--space-2xl) !important;
}
.section {
    padding: var(--space-4xl) 0 !important;
}
`;
    fs.writeFileSync(stylesPath, stylesCss + '\n' + fixCss, 'utf8');
}

console.log("Global fixes patched.");
