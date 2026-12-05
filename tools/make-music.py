#!/usr/bin/env python3
"""Fetches the soundtrack and turns each track into a small loop  ->  music/<mood>.mp3

All tracks are by Kevin MacLeod (incompetech.com), licensed under
Creative Commons: By Attribution 4.0  -  https://creativecommons.org/licenses/by/4.0/
That licence allows using and sharing them as long as the credit is kept
(it is shown in the app's menu, in README.md and in music/CREDITS.txt).

Run:   tools/.voice/venv/bin/python tools/make-music.py      then      python3 build.py
"""
import json, os, urllib.parse, urllib.request
import numpy as np, soundfile as sf, lameenc

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
RAW = os.path.join(HERE, '.voice', 'music-src'); OUT = os.path.join(ROOT, 'music')
BASE = 'https://incompetech.com/music/royalty-free/mp3-royaltyfree/'
TRACKS = {            # mood used by the app : track title
    'party': 'Upbeat Forever',
    'home':  'Carefree',
    'woods': 'Rainbows',
    'ice':   'Winter Chimes',
    'space': 'Voxel Revolution',
    'sky':   'Wallpaper',
    'sea':   'Island Meet and Greet',
}
SECONDS = 80          # length of each loop

os.makedirs(RAW, exist_ok=True); os.makedirs(OUT, exist_ok=True)
for mood, title in TRACKS.items():
    raw = os.path.join(RAW, title + '.mp3')
    if not os.path.exists(raw):
        req = urllib.request.Request(BASE + urllib.parse.quote(title) + '.mp3', headers={'User-Agent': 'storybook-build'})
        open(raw, 'wb').write(urllib.request.urlopen(req, timeout=120).read())
    wav, sr = sf.read(raw, dtype='float32', always_2d=True)
    if wav.shape[1] == 1: wav = np.repeat(wav, 2, axis=1)
    loud = np.where(np.abs(wav).max(axis=1) > 0.01)[0]
    start = int(loud[0]) if len(loud) else 0
    wav = wav[start:start + SECONDS * sr].copy()
    fi, fo = int(sr * 0.25), int(sr * 2.5)                      # soft start, gentle fade so the loop point is smooth
    wav[:fi] *= np.linspace(0, 1, fi)[:, None]; wav[-fo:] *= np.linspace(1, 0, fo)[:, None]
    wav *= 0.9 / max(1e-6, float(np.abs(wav).max()))
    enc = lameenc.Encoder(); enc.set_bit_rate(96); enc.set_in_sample_rate(sr); enc.set_channels(2); enc.set_quality(2)
    mp3 = enc.encode((wav * 32767).astype('<i2').tobytes()) + enc.flush()
    open(os.path.join(OUT, mood + '.mp3'), 'wb').write(bytes(mp3))
    print('%-6s %-24s %5.1fs  %4d KB' % (mood, title, len(wav) / sr, len(mp3) // 1024), flush=True)
json.dump(sorted(TRACKS), open(os.path.join(OUT, 'list.json'), 'w'))
open(os.path.join(OUT, 'CREDITS.txt'), 'w').write(
    'Soundtrack\n==========\n\n' + ''.join('"%s"  (used for: %s)\n' % (t, m) for m, t in TRACKS.items()) +
    '\nAll by Kevin MacLeod (incompetech.com)\nLicensed under Creative Commons: By Attribution 4.0 License\nhttps://creativecommons.org/licenses/by/4.0/\n\n'
    'Each track has been shortened to a loop and re-encoded for this app.\n')
