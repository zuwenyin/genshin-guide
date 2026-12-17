# -*- coding: utf-8 -*-
# 按原始下载范围（download-tiles.ps1）补缺失瓦片为海洋色，范围外扩 2 格
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = os.path.join(ROOT, "assets", "map-tiles")

def ocean_color(z):
    d = os.path.join(T, str(z))
    ocean = []
    for f in sorted(os.listdir(d)):
        if not (f.startswith("tile-") and f.endswith(".png")):
            continue
        im = Image.open(os.path.join(d, f)).convert("RGB").resize((16, 16))
        px = list(im.getdata())
        n = len(px)
        r = sum(p[0] for p in px) / n
        g = sum(p[1] for p in px) / n
        b = sum(p[2] for p in px) / n
        if b > r + 20 and b > g + 10 and r + g + b < 330:
            ocean.append((r, g, b))
        if len(ocean) >= 12:
            break
    if not ocean:
        return (27, 34, 52)
    n = len(ocean)
    return tuple(round(sum(c[i] for c in ocean) / n) for i in range(3))

# leaflet 范围 [[-42,-120],[55,48]] 逐层换算成存储坐标盒
BOXES = {
    4: [(-8, -3), (3, 3)],
    5: [(-15, -6), (6, 6)],
    6: [(-30, -11), (12, 13)],
    7: [(-60, -21), (24, 27)],
    8: [(-120, -42), (48, 55)],
}

made = 0
for z in (4, 5, 6, 7, 8):
    d = os.path.join(T, str(z))
    os.makedirs(d, exist_ok=True)
    color = ocean_color(z)
    (x1, y1), (x2, y2) = BOXES[z]
    for x in range(x1, x2 + 1):
        for y in range(y1, y2 + 1):
            p = os.path.join(d, "tile-%d_%d.png" % (x, -y - 1))
            if os.path.exists(p) and os.path.getsize(p) > 0:
                continue
            Image.new("RGB", (256, 256), color).save(p)
            made += 1
    print("z%d filled, color %s" % (z, color))
print("total filled:", made)
