import re

def fix_contact_promises():
    with open('contact.html', 'r', encoding='utf-8') as f:
        html = f.read()

    # SVG mapping
    svg_clock = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'
    svg_shield = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
    svg_truck = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>'
    svg_check = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'

    # Find the promise icons and replace them one by one
    promises = [svg_clock, svg_shield, svg_truck, svg_check]
    
    parts = html.split('<div class="icon-box icon-box--teal"></div>')
    
    if len(parts) == 5:
        new_html = parts[0]
        for i in range(4):
            new_html += f'<div class="icon-box icon-box--teal">{promises[i]}</div>' + parts[i+1]
        
        with open('contact.html', 'w', encoding='utf-8') as f:
            f.write(new_html)
        print("Successfully injected SVGs into Contact Promises")
    else:
        print(f"Could not find 4 empty icon boxes. Found {len(parts)-1}")

fix_contact_promises()
