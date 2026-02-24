const fs = require('fs');
const path = 'c:/Users/progr/OneDrive/Desktop/BOXMAR/index.html';
let html = fs.readFileSync(path, 'utf8');

// Find and remove the duplicate head section that got injected
// The duplicate starts at line 11 (after the first preconnect links) with <!DOCTYPE html>
// We need to find and remove this duplicate block

// The duplicate being: \n<!DOCTYPE html>\n<html lang="en" dir="ltr">\n\n<head>...<link rel="stylesheet" href="css/styles.css">\n
// Followed by the real style block

// Strategy: find the SECOND occurrence of '<!DOCTYPE html>' and remove everything
// from that second DOCTYPE up to immediately before the <style> tag

const doctypeCount = (html.match(/<!DOCTYPE html>/gi) || []).length;
console.log(`Found ${doctypeCount} DOCTYPE declarations`);

if (doctypeCount > 1) {
    // Find position of second DOCTYPE
    const firstIdx = html.indexOf('<!DOCTYPE html>');
    const secondIdx = html.indexOf('<!DOCTYPE html>', firstIdx + 1);

    // Find the <style id="homepage-fixes"> that comes after the duplicate
    const styleIdx = html.indexOf('<style id="homepage-fixes">');

    if (secondIdx !== -1 && styleIdx !== -1 && secondIdx < styleIdx) {
        // Remove everything between second DOCTYPE and the style tag
        const before = html.substring(0, secondIdx);
        const after = html.substring(styleIdx);
        html = before + '\n' + after;
        console.log('✅ Removed duplicate DOCTYPE/head block');
    }
}

// Now fix the broken link tags if they were cut off (check that the real stylesheet link exists)
if (!html.includes('href="css/styles.css"')) {
    html = html.replace(
        'href="https://fonts.gstatic.com" crossorigin>',
        `href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Outfit:wght@600;700;800&display=swap"
    rel="stylesheet">
  <link rel="stylesheet" href="css/styles.css">
`
    );
    console.log('✅ Re-added missing stylesheet links');
}

fs.writeFileSync(path, html, 'utf8');
console.log('✅ index.html repaired!');

// Verify no duplicates remain
const finalHtml = fs.readFileSync(path, 'utf8');
const finalDoctypes = (finalHtml.match(/<!DOCTYPE html>/gi) || []).length;
console.log(`Final DOCTYPE count: ${finalDoctypes} (should be 1)`);
console.log(`Has styles.css link: ${finalHtml.includes('href="css/styles.css"')}`);
console.log(`Has section--dark fix: ${finalHtml.includes('.section--dark')}`);
