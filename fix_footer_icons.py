"""Fix empty footer icon spans across all HTML files."""
import glob
import re

SVG_PHONE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--teal-400)" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>'

def fix_file(path):
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    original = content
    # Replace the empty icon span - only inside footer-contact-item divs
    content = content.replace(
        '<div class="footer-contact-item"><span class="icon"></span>',
        f'<div class="footer-contact-item">{SVG_PHONE}'
    )
    
    if content != original:
        with open(path, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Fixed: {path}")
    else:
        print(f"No changes: {path}")

files = glob.glob('**/*.html', recursive=True)
for f in files:
    fix_file(f)

print("Done!")
