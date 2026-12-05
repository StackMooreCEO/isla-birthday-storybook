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
fnt = os.path.join(src, 'fonts', 'BerkshireSwash-Regular.ttf')
font = 'data:font/ttf;base64,' + base64.b64encode(open(fnt, 'rb').read()).decode() if os.path.exists(fnt) else ''
vdir = os.path.join(here, 'voice')
vox = ' '.join(sorted(f[:-4] for f in os.listdir(vdir) if f.endswith('.mp3'))) if os.path.isdir(vdir) else ''
mdir = os.path.join(here, 'music')
songs = ' '.join(sorted(f[:-4] for f in os.listdir(mdir) if f.endswith('.mp3'))) if os.path.isdir(mdir) else ''
out = tpl.replace('/*CSS*/', css).replace('/*JS*/', js).replace('/*FAVICON*/', favicon).replace('/*FONT_PRINCESS*/', font).replace('/*VOXLIST*/', vox).replace('/*MUSICLIST*/', songs)
open(os.path.join(here, 'index.html'), 'w', encoding='utf-8').write(out)
print('built index.html  %.0f KB  from %d scripts, %d voice clips, %d music tracks' % (len(out.encode()) / 1024, len(glob.glob(os.path.join(src, '*.js'))), len(vox.split()), len(songs.split())))
