#!/usr/bin/env python3
"""Bundles everything in src/ into ONE self-contained file: index.html
   Run:  python3 build.py
"""
import base64, glob, os
here = os.path.dirname(os.path.abspath(__file__))
src = os.path.join(here, 'src')
tpl = open(os.path.join(src, 'index.tpl.html'), encoding='utf-8').read()
css = open(os.path.join(src, 'style.css'), encoding='utf-8').read()
js = '\n'.join(open(f, encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(src, '*.js'))))
assert '</script' not in js
fav = os.path.join(here, 'icons', 'icon-64.png')
favicon = 'data:image/png;base64,' + base64.b64encode(open(fav, 'rb').read()).decode() if os.path.exists(fav) else ''
out = tpl.replace('/*CSS*/', css).replace('/*JS*/', js).replace('/*FAVICON*/', favicon)
open(os.path.join(here, 'index.html'), 'w', encoding='utf-8').write(out)
print('built index.html  %.0f KB  from %d scripts' % (len(out.encode()) / 1024, len(glob.glob(os.path.join(src, '*.js')))))
