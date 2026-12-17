# -*- coding: utf-8 -*-
# 清理早期误生成的越界瓦片（超出 maxBounds 的），只保留 bounds 内 + 1 格缓冲
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = os.path.join(ROOT, "assets", "map-tiles")

# bounds leaflet [[-42,-120],[55,48]]，各 zoom 的 leaflet 盒（与 verify-tiles.js 一致）
BOXES = {
    4: (-8, -3, 3, 3),
    5: (-15, -6, 6, 6),
    6: (-30, -11, 12, 13),
    7: (-60, -21, 24, 27),
    8: (-120, -42, 48, 55),
}

deleted = 0
for z in (4, 5, 6, 7, 8):
    d = os.path.join(T, str(z))
    x1, y1, x2, y2 = BOXES[z]
    for f in os.listdir(d):
        if not (f.startswith("tile-") and f.endswith(".png")):
            continue
        body = f[5:-4]
        x, y = body.split("_")
        x, y = int(x), -int(y) - 1  # leaflet
        if x1 <= x <= x2 and y1 <= y <= y2:
            continue
        os.remove(os.path.join(d, f))
        deleted += 1
print("deleted out-of-bounds tiles:", deleted)
for z in (4, 5, 6, 7, 8):
    n = len([f for f in os.listdir(os.path.join(T, str(z))) if f.endswith(".png")])
    print("z%d files: %d" % (z, n))
