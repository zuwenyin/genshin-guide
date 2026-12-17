// 最终校验：maxBounds 内、zoom 4–8 范围内 Leaflet 会请求的每张瓦片都必须存在
const fs = require("fs");
const path = require("path");
const T = path.join(__dirname, "..", "assets", "map-tiles");
// latlng bounds（与 js/map.js maxBounds 一致）
const B = { minLat: -42, maxLat: 55, minLng: -120, maxLng: 48 };
let missing = 0, total = 0;
for (let z = 4; z <= 8; z++) {
  const k = Math.pow(2, z - 8); // tile = latlng * 2^(z-8)
  const x1 = Math.floor(B.minLng * k), x2 = Math.floor(B.maxLng * k);
  const y1 = Math.floor(B.minLat * k), y2 = Math.floor(B.maxLat * k);
  for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) {
    total++;
    const f = path.join(T, String(z), `tile-${x}_${-y - 1}.png`);
    if (!fs.existsSync(f) || fs.statSync(f).size === 0) {
      missing++;
      if (missing <= 10) console.log("MISSING", z, x, y);
    }
  }
}
console.log("total tiles in bounds:", total, "missing:", missing);
