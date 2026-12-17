# -*- coding: utf-8 -*-
"""从 zoom5 的真实瓦片重建 zoom4 总览瓦片（z5 中大量"占位纯色瓦片"原先被当成了真图）。

规则：
- 占位瓦片 = 颜色数 <= 2 的纯色图（BWIKI 源缺失时生成，颜色 #1b2234）。
- z4 瓦片 (x, leafletY) 对应 z5 的 4 张子瓦片 (2x+dx, 2y+dy)。
- 真实 z5 瓦片在地图范围外本身是深色底（#1b2234）——缺失子格必须用同一底色，
  否则会出现与深色底不一致的浅色矩形"补丁"。全空则整块深色底。
- 输出 256x256 PNG，文件名仍为 tile-<x>_<-y-1>.png（Leaflet y 翻转存储）。
"""
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = os.path.join(ROOT, "assets", "map-tiles")
VOID = (27, 34, 52)  # #1b2234：z5 真实瓦片地图范围外的深色底（与 .leaflet-container 背景一致）


def path(z, x, ly):
    return os.path.join(T, str(z), "tile-%d_%d.png" % (x, -ly - 1))


def is_real(im):
    cols = im.getcolors(maxcolors=8)
    return cols is None or len(cols) > 2


_cache5 = {}


def load5(x, ly):
    key = (x, ly)
    if key in _cache5:
        return _cache5[key]
    p = path(5, x, ly)
    im = None
    if os.path.exists(p):
        t = Image.open(p).convert("RGB")
        if is_real(t):
            im = t
    _cache5[key] = im
    return im


made = 0
for x in range(-8, 4):
    for ly in range(-3, 4):
        canvas = Image.new("RGB", (512, 512), VOID)
        for dx in (0, 1):
            for dy in (0, 1):
                im = load5(2 * x + dx, 2 * ly + dy)
                if im is not None:
                    canvas.paste(im, (dx * 256, dy * 256))
        out = canvas.resize((256, 256), Image.LANCZOS)
        out.save(path(4, x, ly))
        made += 1
print("z4 rebuilt:", made)
