# -*- coding: utf-8 -*-
# 找出"蒙层"：哪个区域多边形盖住了主要陆地
import os, json, math
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TILES = os.path.join(ROOT, "assets", "map-tiles")

# 载入区域数据
ns = {}
_src = open(os.path.join(ROOT, "data", "map-regions.js"), encoding="utf-8").read()
_src = "\n".join(l for l in _src.splitlines() if not l.strip().startswith("//"))
ns["window"] = ns
exec(_src, ns)
REGIONS = ns.get("MAP_REGIONS") or ns["window"].get("MAP_REGIONS")

MERC = ("+proj=merc +a=6378206 +b=6356584.314245179 +lat_ts=0.0 +lon_0=0.0 "
        "+x_0=0 +y_0=0 +k=1.0 +units=m +nadgrids=@null +wktext +no_defs")
SCALE = 0.0004883406312203475

def to_latlng(r):
    if r["version"] == 4:
        return [[p[1], p[0]] for p in r["polygon"]]
    out = []
    for p in r["polygon"]:
        x, y = p
        # 球面 mercator（与 proj4 椭球近似，诊断足够）
        mx = x * math.pi / 180.0 * 6378206.0
        my = math.log(math.tan(math.pi / 4 + y * math.pi / 360.0)) * 6378206.0
        out.append([-my * SCALE, mx * SCALE])
    return out

# zoom5 像素：pixel = latlng -> (lng*2^5/128? ) 直接用游戏坐标：pixel_x = x/128*2^z
Z = 5
def game_to_tilepix(x, y):
    return (x / 128.0 * (2 ** Z), y / 128.0 * (2 ** Z))

def inside(poly_tilepix, px, py):
    # ray casting
    n = 0
    for i in range(len(poly_tilepix)):
        x1, y1 = poly_tilepix[i]
        x2, y2 = poly_tilepix[(i + 1) % len(poly_tilepix)]
        if (y1 > py) != (y2 > py):
            xin = (x2 - x1) * (py - y1) / (y2 - y1) + x1
            if px < xin:
                n += 1
    return n % 2 == 1

# 1) 陆地掩码：扫描 zoom5 所有瓦片，按颜色判海/陆
land = {}  # (tx, ty) -> set of pixel coords
files = []
for f in os.listdir(os.path.join(TILES, str(Z))):
    if f.endswith(".png"):
        x, y = f.replace("tile-", "").replace(".png", "").split("_")
        files.append((int(x), int(-int(y) - 1)))
print("zoom5 tiles:", len(files))

def is_water(r, g, b):
    # 海水：蓝明显占优且偏暗/偏亮蓝
    return b > r + 15 and b > g + 5

land_pixels = set()
water_pixels = 0
total_pixels = 0
for (tx, ty) in files:
    path = os.path.join(TILES, str(Z), "tile-%d_%d.png" % (tx, -ty - 1))
    try:
        im = Image.open(path).convert("RGB")
    except Exception as e:
        print("skip", path, e)
        continue
    w, h = im.size
    px = im.load()
    for yy in range(0, h, 8):
        for xx in range(0, w, 8):
            r, g, b = px[xx, yy]
            total_pixels += 1
            if is_water(r, g, b):
                water_pixels += 1
            else:
                land_pixels.add((tx * 256 + xx, ty * 256 + yy))
print("sampled:", total_pixels, "water:", water_pixels, "land:", len(land_pixels))

# 2) 每个多边形覆盖了多少陆地像素
land_arr = list(land_pixels)
import random
random.seed(1)
if len(land_arr) > 20000:
    sample = random.sample(land_arr, 20000)
else:
    sample = land_arr

for r in REGIONS:
    ll = to_latlng(r)
    # latlng(lat,lng) -> tile pixel：pixel_x = lng/128*2^z, pixel_y = -lat/128*2^z
    poly = [(lng / 128.0 * (2 ** Z), lat / 128.0 * (2 ** Z)) for (lat, lng) in ll]
    xs = [p[0] for p in poly]
    if min(xs) < -4000 or max(xs) > 4000:
        print("%-12s poly spans huge x %s" % (r["id"], (min(xs), max(xs))))
    covered = sum(1 for (px, py) in sample if inside(poly, px, py))
    print("%-12s covers %6.2f%% of sampled land pixels" % (r["id"], 100.0 * covered / len(sample)))
