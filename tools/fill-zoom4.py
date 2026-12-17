# -*- coding: utf-8 -*-
# 补全 zoom4 瓦片（从 zoom5 缩小），并检查 zoom5 缺口
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = os.path.join(ROOT, "assets", "map-tiles")

def leaflet_to_stored(x, y, z):
    # 存储名 y = -leafletY - 1
    return "tile-%d_%d.png" % (x, -y - 1)

def list_tiles(z):
    d = os.path.join(T, str(z))
    have = set()
    for f in os.listdir(d):
        if f.startswith("tile-") and f.endswith(".png"):
            body = f[5:-4]
            x, y = body.split("_")
            have.add((int(x), -int(y) - 1))
    return have

z4, z5, z6 = list_tiles(4), list_tiles(5), list_tiles(6)
print("z4 have:", len(z4), "z5 have:", len(z5), "z6 have:", len(z6))

# z4 需要的网格：覆盖 z5 范围的一半
xs = sorted(set([p[0] for p in z5]) )
ys = sorted(set([p[1] for p in z5]))
x4 = set()
y4 = set()
for x in xs:
    for cand in (x // 2, (x - 1) // 2, (x + 1) // 2):
        x4.add(cand)
for y in ys:
    for cand in (y // 2, (y - 1) // 2, (y + 1) // 2):
        y4.add(cand)
need = [(x, y) for x in sorted(x4) for y in sorted(y4)]
missing = [(x, y) for (x, y) in need if (x, y) not in z4]
print("z4 grid:", len(need), "missing:", len(missing))

# z5 缺口
need5 = [(x, y) for x in sorted(set([p[0] for p in z6])) for y in sorted(set([p[1] for p in z6]))]
miss5 = [(x, y) for (x, y) in need5 if (x, y) not in z5]
print("z5 grid:", len(need5), "missing:", len(miss5), miss5[:20])

def load(z, x, y):
    p = os.path.join(T, str(z), leaflet_to_stored(x, y, z))
    if os.path.exists(p):
        return Image.open(p).convert("RGB")
    return None

made = 0
for (x, y) in missing:
    im = None
    # z4 tile (x,y) = 平均 z5 的 (2x,2y),(2x+1,2y),(2x,2y+1),(2x+1,2y+1)
    srcs = [load(5, 2 * x + dx, 2 * y + dy) for dx in (0, 1) for dy in (0, 1)]
    srcs = [s for s in srcs if s is not None]
    if srcs:
        while len(srcs) < 4:
            srcs.append(srcs[0])
        im = Image.new("RGB", (512, 512))
        for i, s in enumerate(srcs):
            dx = i % 2
            dy = i // 2
            im.paste(s, (dx * 256, dy * 256))
        im = im.resize((256, 256), Image.LANCZOS)
    else:
        # 源也没有：纯海洋底色
        im = Image.new("RGB", (256, 256), (14, 34, 51))
    im.save(os.path.join(T, "4", leaflet_to_stored(x, y, 4)))
    made += 1
print("z4 generated:", made)
