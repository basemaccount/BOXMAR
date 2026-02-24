const fs = require('fs');
const path = require('path');

const rootDir = 'c:\\Users\\progr\\OneDrive\\Desktop\\BOXMAR';

// 1. Contact Page Fixes
const contactPath = path.join(rootDir, 'contact.html');
let contactHtml = fs.readFileSync(contactPath, 'utf8');

// Translate Form Labels
contactHtml = contactHtml.replace('<label>Full Name</label>', '<label data-i18n="contact.name">Full Name</label>');
contactHtml = contactHtml.replace('<label>Email</label>', '<label data-i18n="contact.email">Email</label>');
contactHtml = contactHtml.replace('<label>Phone</label>', '<label data-i18n="contact.phone">Phone</label>');
contactHtml = contactHtml.replace('<label>Department</label>', '<label data-i18n="contact.dept">Department</label>');
contactHtml = contactHtml.replace('<option value="">Select a department</option>', '<option value="" data-i18n="contact.dept.select">Select a department</option>');
contactHtml = contactHtml.replace('<label>Message</label>', '<label data-i18n="contact.message">Message</label>');
contactHtml = contactHtml.replace('<button type="submit" class="btn btn-primary" style="width:100%">Send Message</button>', '<button type="submit" class="btn btn-primary" style="width:100%" data-i18n="contact.send">Send Message</button>');

contactHtml = contactHtml.replace(
    '<a href="https://wa.me/908508405381" target="_blank" class="btn btn-primary" style="width:100%;margin-top:var(--space-lg);justify-content:center">Chat on WhatsApp</a>',
    '<a href="https://wa.me/908508405381" target="_blank" class="btn btn-outline" style="width:auto;margin-top:var(--space-lg);justify-content:center;display:flex" data-i18n="contact.whatsapp">Chat on WhatsApp</a>'
);
fs.writeFileSync(contactPath, contactHtml, 'utf8');

// 2. Tracking Page Fixes
const trackingPath = path.join(rootDir, 'tracking.html');
let trackingHtml = fs.readFileSync(trackingPath, 'utf8');

// Translate Tracking texts
trackingHtml = trackingHtml.replace('<h1>Shipment Tracking</h1>', '<h1 data-i18n="tracking.title">Shipment Tracking</h1>');
trackingHtml = trackingHtml.replace('Enter your tracking number below', '<span data-i18n="tracking.desc">Enter your tracking number below</span>');
trackingHtml = trackingHtml.replace('placeholder="Enter tracking number (e.g. BX123456789)"', 'placeholder="Enter tracking number (e.g. BX123456789)" data-i18n="tracking.placeholder"');
trackingHtml = trackingHtml.replace('<button class="btn btn-primary tracking-btn">Track Now</button>', '<button class="btn btn-primary tracking-btn" data-i18n="tracking.btn">Track Now</button>');

// Remove floating scroll icon next to "Or Call..." 
// Since trackingHtml might have the scroll icon, let's remove it
if (trackingHtml.includes('scroll-icon')) {
    trackingHtml = trackingHtml.replace(/<div class="scroll-icon"[^>]*>.*?<\/div>/is, '');
}
// Maybe it's not .scroll-icon, but .scroll-indicator? Let's aggressively remove any scroll-related divs
trackingHtml = trackingHtml.replace(/<div class="[^"]*scroll[^"]*"[^>]*>.*?<\/div>/is, '');

fs.writeFileSync(trackingPath, trackingHtml, 'utf8');

// 3. Update main.js translations
const mainJsPath = path.join(rootDir, 'js', 'main.js');
let mainJs = fs.readFileSync(mainJsPath, 'utf8');

if (!mainJs.includes('contact.name')) {
    const enTrans = "'contact.name': 'Full Name', 'contact.email': 'Email', 'contact.phone': 'Phone', 'contact.dept': 'Department', 'contact.dept.select': 'Select a department', 'contact.message': 'Message', 'contact.send': 'Send Message', 'contact.whatsapp': 'Chat on WhatsApp', 'tracking.title': 'Shipment Tracking', 'tracking.desc': 'Enter your tracking number below', 'tracking.placeholder': 'Enter tracking number (e.g. BX123456789)', 'tracking.btn': 'Track Now',";
    const trTrans = "'contact.name': 'Ad Soyad', 'contact.email': 'E-posta', 'contact.phone': 'Telefon', 'contact.dept': 'Departman', 'contact.dept.select': 'Departman seçin', 'contact.message': 'Mesajınız', 'contact.send': 'Mesaj Gönder', 'contact.whatsapp': 'WhatsApp\\'tan Yazın', 'tracking.title': 'Gönderi Takibi', 'tracking.desc': 'Takip numaranızı aşağıya girin', 'tracking.placeholder': 'Takip numarasını girin (örn: BX123456789)', 'tracking.btn': 'Şimdi Takip Et',";

    // Add inside "en:" block
    mainJs = mainJs.replace("'nav.contact': 'Contact',", "'nav.contact': 'Contact',\n" + enTrans);
    // Add inside "tr:" block
    mainJs = mainJs.replace("'nav.contact': 'İletişim',", "'nav.contact': 'İletişim',\n" + trTrans);

    fs.writeFileSync(mainJsPath, mainJs, 'utf8');
}

// 4. Update CSS for contact grid alignment
const stylesPath = path.join(rootDir, 'css', 'styles.css');
let stylesCss = fs.readFileSync(stylesPath, 'utf8');
if (!stylesCss.includes('contact-grid-fix')) {
    const fixCss = `
/* contact-grid-fix */
.contact-grid {
    grid-template-columns: 1.2fr 1fr !important;
    gap: var(--space-4xl) !important;
    align-items: start !important;
    max-width: 1000px !important;
    margin: 0 auto !important;
}
@media (max-width: 900px) {
    .contact-grid {
        grid-template-columns: 1fr !important;
    }
}
`;
    fs.writeFileSync(stylesPath, stylesCss + '\n' + fixCss, 'utf8');
}

console.log("Contact and Tracking pages patched.");
