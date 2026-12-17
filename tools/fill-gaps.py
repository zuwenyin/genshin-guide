# -*- coding: utf-8 -*-
# 全面检查各 zoom 层缺口，并从上一级瓦片补全（z6←z7, z5←z6）
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = os.path.join(ROOT, "assets", "map-tiles")

def stored(x, y, z):
    return os.path.join(T, str(z), "tile-%d_%d.png" % (x, -y - 1))

def list_tiles(z):
    d = os.path.join(T, str(z))
    have = set()
    if not os.path.isdir(d):
        return have
    for f in os.listdir(d):
        if f.startswith("tile-") and f.endswith(".png"):
            body = f[5:-4]
            x, y = body.split("_")
            have.add((int(x), -int(y) - 1))
    return have

def load(z, x, y):
    p = stored(x, y, z)
    if os.path.exists(p):
        return Image.open(p).convert("RGB")
    return None

levels = {}
for z in (4, 5, 6, 7, 8):
    levels[z] = list_tiles(z)
    print("z%d have %d" % (z, len(levels[z])))

# 完整网格：以最高层 z8 的范围逐层向下推
xs8 = sorted(set(p[0] for p in levels[8]))
ys8 = sorted(set(p[1] for p in levels[8]))
need = {}
cur = list(zip(xs8, ys8))
for z in (8, 7, 6, 5, 4):
    need[z] = set(cur)
    nx = sorted(set([p[0] // 2 for p in cur]) | set([(p[0] - 1) // 2 for p in cur]) | set([(p[0] + 1) // 2 for p in cur]))
    ny = sorted(set([p[1] // 2 for p in cur]) | set([(p[1] - 1) // 2 for p in cur]) | set([(p[1] + 1) // 2 for p in cur]))
    cur = [(x, y) for x in nx for y in ny]

for z in (5, 6, 7):
    miss = sorted(need[z] - levels[z])
    print("z%d missing %d" % (z, len(miss)))

# 补 z6 ← z7, z5 ← z6（z7 ← z8 也顺手做）
made = {}
for z in (7, 6, 5):
    miss = sorted(need[z] - levels[z])
    made[z] = 0
    for (x, y) in miss:
        srcs = [load(z + 1, 2 * x + dx, 2 * y + dy) for dx in (0, 1) for dy in (0, 1)]
        srcs = [s for s in srcs if s is not None]
        if not srcs:
            continue
        while len(srcs) < 4:
            srcs.append(srcs[0])
        im = Image.new("RGB", (512, 512))
        for i, s in enumerate(srcs):
            im.paste(s, ((i % 2) * 256, (i // 2) * 256))
        im = im.resize((256, 256), Image.LANCZOS)
        im.save(stored(x, y, z))
        made[z] += 1
    print("z%d generated %d" % (z, made[z]))

# 补后复检
for z in (4, 5, 6, 7, 8):
    miss = sorted(need[z] - list_tiles(z))
    print("AFTER z%d missing %d" % (z, len(miss)))
    if miss:
        print("   sample:", miss[:8])
