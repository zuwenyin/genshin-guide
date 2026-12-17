# -*- coding: utf-8 -*-
# 用补全后的 z5 重新生成 z4 整格（覆盖旧的带纯色补丁的瓦片）
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = os.path.join(ROOT, "assets", "map-tiles")

def stored(x, y, z):
    return os.path.join(T, str(z), "tile-%d_%d.png" % (x, -y - 1))

def load(z, x, y):
    p = stored(x, y, z)
    if os.path.exists(p):
        return Image.open(p).convert("RGB")
    return None

# z5 下载范围 x -20..10, y -12..8（存储名）
made = missing = 0
for sx in range(-20, 11):
    for sy in range(-12, 9):
        # leafletY = -sy-1 → z4 leaflet tile
        ly = -sy - 1
        lx = sx
        x4, y4 = lx // 2, ly // 2
        srcs = [load(5, 2 * x4 + dx, 2 * y4 + dy) for dx in (0, 1) for dy in (0, 1)]
        srcs = [s for s in srcs if s is not None]
        if not srcs:
            missing += 1
            continue
        while len(srcs) < 4:
            srcs.append(srcs[0])
        im = Image.new("RGB", (512, 512))
        for i, s in enumerate(srcs):
            im.paste(s, ((i % 2) * 256, (i // 2) * 256))
        im.resize((256, 256), Image.LANCZOS).save(stored(x4, y4, 4))
        made += 1
print("z4 regenerated:", made, "skipped(no source):", missing)
