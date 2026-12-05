#!/usr/bin/env bash
# Re-draws the app icon in every size.  Needs: the local server on port 8765, Firefox, and Python with Pillow.
#   python3 -m http.server 8765 --bind 127.0.0.1 &      (from the project folder)
#   bash tools/make-icons.sh
set -e
cd "$(dirname "$0")/.."
mkdir -p icons tools/.tmp/prof
shot() { timeout -k 5 60 firefox --headless --no-remote --profile "$PWD/tools/.tmp/prof" --window-size 1024,1024 --screenshot "$PWD/tools/.tmp/$1.png" "http://localhost:8765/tools/icon.html$2" >/dev/null 2>&1; }
shot master "?v=$RANDOM"
shot maskable "?pad&v=$RANDOM"
python3 - <<'EOF'
from PIL import Image
m = Image.open('tools/.tmp/master.png').convert('RGB').crop((0, 0, 1024, 1024))
k = Image.open('tools/.tmp/maskable.png').convert('RGB').crop((0, 0, 1024, 1024))
for n in (512, 192, 180, 64):
    m.resize((n, n), Image.LANCZOS).save('icons/icon-%d.png' % n, optimize=True)
k.resize((512, 512), Image.LANCZOS).save('icons/icon-maskable-512.png', optimize=True)
print('icons written:', m.size)
EOF
rm -rf tools/.tmp
