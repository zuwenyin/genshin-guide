# -*- coding: utf-8 -*-
# 统计现存瓦片的平均颜色分布：陆地应偏暖色，海洋偏蓝；若整体偏暗则底图本身就是"蒙层"
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = os.path.join(ROOT, "assets", "map-tiles")

def stored(x, y, z):
    return os.path.join(T, str(z), "tile-%d_%d.png" % (x, -y - 1))

def classify(r, g, b):
    # 海洋：蓝明显大于红绿；陆地：红绿 >= 蓝 或整体偏亮
    if b > r + 20 and b > g + 10:
        return "ocean"
    if r + g + b > 300:
        return "land-bright"
    return "land-dark?"

for z in (5, 6, 7):
    d = os.path.join(T, str(z))
    counts = {"ocean": 0, "land-bright": 0, "land-dark?": 0}
    samples = {"ocean": None, "land-bright": None, "land-dark?": None}
    dark = []
    for f in sorted(os.listdir(d)):
        if not (f.startswith("tile-") and f.endswith(".png")):
            continue
        im = Image.open(os.path.join(d, f)).convert("RGB").resize((32, 32))
        px = list(im.getdata())
        n = len(px)
        r = sum(p[0] for p in px) / n
        g = sum(p[1] for p in px) / n
        b = sum(p[2] for p in px) / n
        k = classify(r, g, b)
        counts[k] += 1
        if samples[k] is None:
            samples[k] = (f, (round(r), round(g), round(b)))
        if k != "ocean" and r + g + b < 240:
            dark.append((f, round(r), round(g), round(b)))
    print("z%d: %s  samples=%s" % (z, counts, samples))
    print("   dark non-ocean tiles:", len(dark), dark[:6])
