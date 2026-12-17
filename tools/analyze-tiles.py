# -*- coding: utf-8 -*-
# 采样已知陆地/海洋瓦片的平均颜色，判断底图是否整体偏暗（"蒙层"）
import os
import math
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = os.path.join(ROOT, "assets", "map-tiles")

def stored(x, y, z):
    return os.path.join(T, str(z), "tile-%d_%d.png" % (x, -y - 1))

def leaflet_tile(lat, lng, z):
    # point = latlng * 2^(z+1)（TILE_SCALE=1/128 × 256×2^z）
    s = 2 ** (z + 1)
    return math.floor(lat * s / 256), math.floor(lng * s / 256)

def mean(path):
    im = Image.open(path).convert("RGB")
    im2 = im.resize((64, 64))
    px = list(im2.getdata())
    n = len(px)
    r = sum(p[0] for p in px) / n
    g = sum(p[1] for p in px) / n
    b = sum(p[2] for p in px) / n
    return (round(r), round(g), round(b))

# 蒙德中心（游戏坐标 v4: x≈640, y≈-1000）→ latlng [y, x]
cases = [
    ("蒙德中心", -1000, 640),
    ("璃月中心", -16384 + 2000, 16384 - 2000),   # 游戏坐标约 (14384, -14384)
    ("稻妻中心", -9216, 9216),
    ("须弥中心", -7680, 7680),
    ("枫丹中心", -2560, 2560),
    ("远海(东北)", -8000, 30000),
    ("远海(西南)", 30000, -30000),
]
for z in (5, 6):
    print("== zoom", z)
    for name, lat, lng in cases:
        x, y = leaflet_tile(lat, lng, z)
        p = stored(x, y, z)
        if os.path.exists(p):
            print("%-8s tile(%d,%d) avg RGB = %s" % (name, x, y, mean(p)))
        else:
            print("%-8s tile(%d,%d) MISSING" % (name, x, y))
