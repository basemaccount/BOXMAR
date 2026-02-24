import glob
import re

files = glob.glob('**/*.html', recursive=True)

mappings = {
    'Home': 'nav.home',
    'About': 'nav.about',
    'Services': 'nav.services',
    'Road': 'svc.road',
    'Road Transport': 'svc.road',
    'Sea': 'svc.sea',
    'Sea Freight': 'svc.sea',
    'Air': 'svc.air',
    'Air Freight': 'svc.air',
    'Rail': 'svc.rail',
    'Rail Freight': 'svc.rail',
    'Chemical': 'svc.chemical',
    'Chemical Freight': 'svc.chemical',
    'Food': 'svc.food',
    'Food Freight': 'svc.food',
    'Get Quote': 'nav.quote',
    'Tracking': 'nav.tracking',
    'Contact': 'nav.contact',
}

def replacer(m, key):
    tag_start = m.group(1)
    inner = m.group(2)
    tag_clean = re.sub(r'\s*data-i18n="[^"]+"', '', tag_start)
    return f"{tag_clean} data-i18n=\"{key}\">{inner}"

for f in files:
    with open(f, 'r', encoding='utf-8') as fh:
        content = fh.read()
    
    for text, key in mappings.items():
        # Match anchors, spans, h1s
        pattern = r'(<a[^>]+?)>(\s*' + text + r'\s*</a>)'
        content = re.sub(pattern, lambda m, k=key: replacer(m, k), content, flags=re.IGNORECASE)
        pattern2 = r'(<span[^>]*?)>(\s*' + text + r'\s*</span>)'
        content = re.sub(pattern2, lambda m, k=key: replacer(m, k), content, flags=re.IGNORECASE)
        pattern3 = r'(<h1[^>]*?)>(\s*' + text + r'\s*</h1>)'
        content = re.sub(pattern3, lambda m, k=key: replacer(m, k), content, flags=re.IGNORECASE)

    # Headers in footer
    footer_headers = {
        'Services': 'footer.services',
        'Company': 'footer.company',
        'Contact': 'footer.contact'
    }
    for text, key in footer_headers.items():
        pattern = r'(<h4[^>]*?)>(\s*' + text + r'\s*</h4>)'
        content = re.sub(pattern, lambda m, k=key: replacer(m, k), content, flags=re.IGNORECASE)

    # Special case for CTA button
    pattern_cta = r'(<a[^>]+class="nav-cta"[^>]*?)>(\s*Get Quote\s*</a>)'
    content = re.sub(pattern_cta, lambda m: replacer(m, 'nav.cta'), content, flags=re.IGNORECASE)
    
    with open(f, 'w', encoding='utf-8') as fh:
        fh.write(content)
print("Nav elements mapped!")
