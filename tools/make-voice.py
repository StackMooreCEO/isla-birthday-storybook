#!/usr/bin/env python3
"""Records the storyteller and every character as audio clips  ->  voice/<hash>.mp3

It reads the story text straight out of src/*.js, cuts it into sentences with
the same rule the app uses, and speaks each sentence with Kokoro (an open-source
neural voice).  Each character has their own voice.  Only missing clips are made,
so re-running after a text change is quick.

One-time setup (already done on this computer, in tools/.voice/):
    uv venv --python 3.12 tools/.voice/venv
    uv pip install --python tools/.voice/venv/bin/python kokoro-onnx soundfile lameenc numpy
    # plus kokoro-v1.0.onnx and voices-v1.0.bin from the kokoro-onnx GitHub releases
Run:
    tools/.voice/venv/bin/python tools/make-voice.py          then        python3 build.py
"""
import glob, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); SRC = os.path.join(ROOT, 'src')
OUT = os.path.join(ROOT, 'voice'); VDIR = os.path.join(HERE, '.voice')

# who speaks how:  Kokoro voice, speed, pitch (above 1 = smaller and squeakier), language
SPEAKERS = {
    '':          ('af_heart',    0.93, 1.00, 'en-us'),   # the storyteller
    'crumb':     ('am_puck',     0.96, 1.24, 'en-us'),   # gingerbread cub
    'glimmer':   ('af_sky',      1.00, 1.22, 'en-us'),   # firefly
    'pip':       ('af_bella',    1.04, 1.27, 'en-us'),   # fairy
    'waddles':   ('bm_fable',    1.00, 1.10, 'en-gb'),   # penguin postman
    'flurry':    ('af_nova',     0.98, 1.20, 'en-us'),   # baby dragon
    'twinkle':   ('af_nicole',   0.96, 1.16, 'en-us'),   # narwhal
    'nebby':     ('af_sarah',    1.05, 1.36, 'en-us'),   # cosmic fluffy
    'sprinkles': ('bf_emma',     0.98, 1.12, 'en-gb'),   # caticorn
    'princess':  ('bf_isabella', 0.95, 1.02, 'en-gb'),
    'gulp':      ('bm_george',   0.84, 0.80, 'en-gb'),   # sleepy black hole
    'wish':      ('af_kore',     1.04, 1.30, 'en-us'),   # the birthday wish
    'monster':   ('am_onyx',     0.92, 0.74, 'en-us'),
}
FRIENDS = ['crumb', 'glimmer', 'pip', 'waddles', 'flurry', 'twinkle', 'nebby', 'sprinkles']

EMO = re.compile('[\U0001F000-\U0001FFFF\u2190-\u2BFF\uFE0F\u200D]')
LIT = re.compile(r"'((?:[^'\\\n]|\\.)*)'")
PAIR = re.compile(r"\[\s*'(?:[^'\\\n]|\\.)*'\s*,\s*'((?:[^'\\\n]|\\.)*)'\s*\]")
JUNK = ('<div', '<button', '<canvas', '<span', '<h2', '<h3', '<i>', '<p', '<small', 'px', 'rgba(', 'class=', 'style=', 'data-', '://', ';', '=>', '{ ', 'function')

def unesc(s): return s.replace("\\'", "'").replace('\\\\', '\\')

def clean(t, name):
    t = t.replace('{N}', name); t = re.sub(r'<[^>]+>', ' ', t); t = EMO.sub(' ', t); return re.sub(r'\s+', ' ', t).strip()

def split(t):                       # must stay identical to Voice.split() in src/a-core.js
    out, n, a, i = [], len(t), 0, 0
    while i < n:
        if t[i] not in '.!?…': i += 1; continue
        j = i + 1
        while j < n and t[j] in '.!?…': j += 1
        while j < n and t[j] in '”’"\'': j += 1
        k = j
        while k < n and t[k] == ' ': k += 1
        if k >= n or (k > j and (('A' <= t[k] <= 'Z') or t[k] in '“"')):
            s = t[a:j].strip()
            if s: out.append(s)
            a = k
        i = j
    rest = t[a:].strip()
    if rest: out.append(rest)
    return out

def fnv(s):                         # must stay identical to Voice.hash()
    h = 0x811c9dc5; b = s.encode('utf-16-le')
    for i in range(0, len(b), 2): h = ((h ^ (b[i] | (b[i + 1] << 8))) * 16777619) & 0xffffffff
    return '%08x' % h

def speakable(raw):
    if any(j in raw for j in JUNK): return False
    c = EMO.sub(' ', re.sub(r'<[^>]+>', ' ', raw)).strip()
    return len(c) >= 6 and ' ' in c and re.search(r'[A-Za-z]{2}', c) and re.search(r'[.!?…]', c) and len(c.split()) >= 2

def collect():
    core = open(os.path.join(SRC, 'a-core.js'), encoding='utf-8').read()
    name = re.search(r"const NAME = '([^']+)'", core).group(1)
    jobs = {}                                               # hash -> (speaker, sentence)
    def add(who, text):
        for s in split(clean(text, name)):
            jobs[fnv((who + '|' if who else '') + s)] = (who, s)
    skip = set()
    # each friend's own lines
    for fid in FRIENDS:
        m = re.search(r"^\s+%s:\s*\{.*?say: \[(.*?)\] \}," % fid, core, re.M)
        for lit in LIT.findall(m.group(1)): skip.add(lit); add(fid, unesc(lit))
    # monsters
    toys = open(os.path.join(SRC, 'c3-toys.js'), encoding='utf-8').read()
    for lit in re.findall(r"say: '((?:[^'\\\n]|\\.)*)' \}", toys): skip.add(lit); add('monster', unesc(lit))
    # hints: any friend may say any hint
    for f in sorted(glob.glob(os.path.join(SRC, '*.js'))):
        for lit in PAIR.findall(open(f, encoding='utf-8').read()):
            if speakable(lit):
                skip.add(lit)
                for fid in FRIENDS: add(fid, unesc(lit))
    # everything else is the storyteller, unless it starts with '@who '
    for f in sorted(glob.glob(os.path.join(SRC, '*.js'))):
        for lit in LIT.findall(open(f, encoding='utf-8').read()):
            if lit in skip or not speakable(lit): continue
            t = unesc(lit); m = re.match(r'@(\w+) ', t)
            if m: add(m.group(1) if m.group(1) in SPEAKERS else '', t[m.end():])
            else: add('', t)
    return name, jobs

def main():
    name, jobs = collect()
    os.makedirs(OUT, exist_ok=True)
    have = {f[:-4] for f in os.listdir(OUT) if f.endswith('.mp3')}
    for stale in have - set(jobs): os.remove(os.path.join(OUT, stale + '.mp3'))
    todo = [(h, w, s) for h, (w, s) in sorted(jobs.items()) if h not in have]
    by = {}
    for h, (w, s) in jobs.items(): by[w or 'storyteller'] = by.get(w or 'storyteller', 0) + 1
    print('%d sentences for %s  (%s)   to record: %d' % (len(jobs), name, ', '.join('%s %d' % kv for kv in sorted(by.items())), len(todo)), flush=True)
    if '--list' in sys.argv:
        for h, (w, s) in sorted(jobs.items(), key=lambda kv: kv[1]): print('%-10s %s' % (w or '-', s))
        return
    if todo:
        import numpy as np, lameenc
        from kokoro_onnx import Kokoro
        k = Kokoro(os.path.join(VDIR, 'kokoro-v1.0.onnx'), os.path.join(VDIR, 'voices-v1.0.bin'))
        voices = set(k.get_voices())
        if '--limit' in sys.argv: todo = todo[:int(sys.argv[sys.argv.index('--limit') + 1])]
        for n, (h, who, s) in enumerate(todo):
            voice, speed, pitch, lang = SPEAKERS.get(who, SPEAKERS[''])
            if voice not in voices: voice = 'af_heart'
            say = s.replace('“', '"').replace('”', '"').replace('’', "'").replace('…', '...').replace('—', ', ')
            wav, sr = k.create(say, voice=voice, speed=speed / pitch, lang=lang)
            wav = np.asarray(wav, dtype=np.float32).reshape(-1)
            if pitch != 1.0:                                # play it back faster/slower: a higher/lower, smaller/bigger voice
                m = int(len(wav) / pitch); wav = np.interp(np.linspace(0, len(wav) - 1, m), np.arange(len(wav)), wav).astype(np.float32)
            loud = np.where(np.abs(wav) > 0.012)[0]
            if len(loud): wav = wav[max(0, loud[0] - int(sr * 0.03)): min(len(wav), loud[-1] + int(sr * 0.09))]
            peak = float(np.max(np.abs(wav))) if len(wav) else 0
            if peak > 0: wav = wav * (0.92 / peak)
            enc = lameenc.Encoder(); enc.set_bit_rate(40); enc.set_in_sample_rate(sr); enc.set_channels(1); enc.set_quality(2)
            mp3 = enc.encode((wav * 32767).astype('<i2').tobytes()) + enc.flush()
            open(os.path.join(OUT, h + '.mp3'), 'wb').write(bytes(mp3))
            if n % 25 == 0 or n == len(todo) - 1: print('  %d / %d   %s: %s' % (n + 1, len(todo), who or 'storyteller', s[:60]), flush=True)
    clips = sorted(f[:-4] for f in os.listdir(OUT) if f.endswith('.mp3'))
    json.dump(clips, open(os.path.join(OUT, 'list.json'), 'w'))
    size = sum(os.path.getsize(os.path.join(OUT, c + '.mp3')) for c in clips)
    print('voice/: %d clips, %.1f MB' % (len(clips), size / 1e6))

if __name__ == '__main__':
    main()
