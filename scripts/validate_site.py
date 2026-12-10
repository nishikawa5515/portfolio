#!/usr/bin/env python3
from html.parser import HTMLParser
from pathlib import Path
import re, sys, xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
errors = []
VOID = {'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}

class Parser(HTMLParser):
    def __init__(self):
        super().__init__(); self.stack=[]; self.ids=set(); self.hrefs=[]; self.srcs=[]
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if 'id' in a:
            if a['id'] in self.ids: errors.append(f"Duplicate HTML id: {a['id']}")
            self.ids.add(a['id'])
        if 'href' in a: self.hrefs.append(a['href'])
        if 'src' in a: self.srcs.append(a['src'])
        if tag not in VOID: self.stack.append(tag)
    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID and self.stack: self.stack.pop()
    def handle_endtag(self, tag):
        if tag in VOID: return
        if not self.stack: errors.append(f"Unexpected closing tag: </{tag}>"); return
        expected=self.stack.pop()
        if expected != tag: errors.append(f"Tag mismatch: expected </{expected}>, got </{tag}>")

required=['index.html','style.css','script.js','README.md','assets']
for name in required:
    if not (ROOT/name).exists(): errors.append(f"Required path missing: {name}")
if errors:
    print('\n'.join('ERROR: '+x for x in errors)); sys.exit(1)

html=(ROOT/'index.html').read_text(encoding='utf-8')
css=(ROOT/'style.css').read_text(encoding='utf-8')
js=(ROOT/'script.js').read_text(encoding='utf-8')
p=Parser(); p.feed(html)
if p.stack: errors.append(f"Unclosed HTML tags: {p.stack}")
for href in p.hrefs:
    if href.startswith('#') and len(href)>1 and href[1:] not in p.ids:
        errors.append(f"Internal link target missing: {href}")
for src in p.srcs:
    if not src.startswith(('http://','https://','//','data:')):
        clean=src.split('?',1)[0].split('#',1)[0]
        if not (ROOT/clean).exists(): errors.append(f"Referenced file missing: {src}")
if css.count('{') != css.count('}'): errors.append('CSS brace count does not match')
for svg in (ROOT/'assets').glob('*.svg'):
    try: ET.parse(svg)
    except ET.ParseError as exc: errors.append(f"Invalid SVG {svg.name}: {exc}")

excluded={'.png','.jpg','.jpeg','.webp','.gif','.ico','.zip','.patch'}
texts=[]
for path in ROOT.rglob('*'):
    if path.is_file() and '.git' not in path.parts and path.suffix.lower() not in excluded:
        texts.append(path.read_text(encoding='utf-8',errors='ignore'))
combined='\n'.join(texts)
patterns={
 'private key':r'BEGIN (RSA |OPENSSH |EC )?PRIVATE KEY',
 'SSH public key':r'ssh-(rsa|ed25519)\s+[A-Za-z0-9+/=]+',
 'Cloudflare Tunnel token':r'eyJhIjoi[A-Za-z0-9._-]{20,}',
 'private IPv4':r'\b(?:10\.(?:\d{1,3}\.){2}\d{1,3}|192\.168\.(?:\d{1,3}\.)\d{1,3}|172\.(?:1[6-9]|2\d|3[01])\.(?:\d{1,3})\.(?:\d{1,3}))\b',
 'Tailscale IPv4':r'\b100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.(?:\d{1,3})\.(?:\d{1,3})\b'
}
for label,pat in patterns.items():
    if re.search(pat,combined,re.I): errors.append(f"Sensitive information candidate: {label}")
print(f"HTML IDs: {len(p.ids)}; links: {len(p.hrefs)}; resources: {len(p.srcs)}")
if errors:
    print('\n'.join('ERROR: '+x for x in errors)); sys.exit(1)
print('Validation passed.')
