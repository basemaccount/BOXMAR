const fs = require('fs');
const path = require('path');

const rootDir = 'c:\\Users\\progr\\OneDrive\\Desktop\\BOXMAR';

// 1. Fix index.html
const indexHtmlPath = path.join(rootDir, 'index.html');
let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');

// Remove redundant nav links across index.html
// The link is <a href="#quote" data-i18n="nav.quote">Get Quote</a>
// I will just remove the one inside .nav-links
indexHtml = indexHtml.replace(/<a href="#quote" data-i18n="nav\.quote"([^>]*)>[^<]*<\/a>/i, '');

// Testimonials Fix: The texts are there. If they are invisible, the css is wrong. 

fs.writeFileSync(indexHtmlPath, indexHtml, 'utf8');

// 2. Append CSS fixes for overlapping buttons, header clipping, and testimonial visibility
const stylesPath = path.join(rootDir, 'css', 'styles.css');
let stylesHtml = fs.readFileSync(stylesPath, 'utf8');

const cssAppend = `
/* --- AUDIT FIXES --- */

/* Fix overlapping floating buttons */
.whatsapp-float {
    z-index: 9999 !important;
}
.chatbox-trigger {
    bottom: 85px !important; 
    z-index: 9998 !important;
}

/* Fix Testimonials turning invisible */
.testimonial-card {
    color: var(--gray-800) !important;
    background: var(--white) !important;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05) !important;
}
.testimonial-quote, .testimonial-author, .testimonial-role {
    color: var(--gray-800) !important;
}

/* Fix FAQ section title clipping */
#faq {
    padding-top: var(--space-4xl) !important;
    overflow: visible !important;
}
#faq .section-label {
    margin-top: 10px !important;
}

`;

if (!stylesHtml.includes('AUDIT FIXES')) {
    fs.writeFileSync(stylesPath, stylesHtml + '\n' + cssAppend, 'utf8');
}

console.log("Homepage files patched successfully.");
