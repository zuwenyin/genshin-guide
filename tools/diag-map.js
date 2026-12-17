// 诊断：每个区域多边形转换后的 Leaflet 范围（找"蒙层"来源）
const fs = require("fs");
const path = require("path");
globalThis.window = {};
require(path.join(__dirname, "..", "data/map-regions.js"));
const MERC = "+proj=merc +a=6378206 +b=6356584.314245179 +lat_ts=0.0 +lon_0=0.0 +x_0=0 +y_0=0 +k=1.0 +units=m +nadgrids=@null +wktext +no_defs";
const SCALE = 0.0004883406312203475;
// 简易 Web Mercator（球面）
function merc(lng, lat) {
  const R = 6378137;
  const x = lng * Math.PI / 180 * R;
  const y = Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)) * R;
  return [x, y];
}
function toLatLngs(r) {
  return r.version === 4
    ? r.polygon.map((p) => [p[1], p[0]])
    : r.polygon.map((p) => { const m = merc(p[0], p[1]); return [-m[1] * SCALE, m[0] * SCALE]; });
}
for (const r of window.MAP_REGIONS) {
  const ll = toLatLngs(r);
  const xs = ll.map((p) => p[1]), ys = ll.map((p) => p[0]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  console.log(`${r.id.padEnd(12)} v${r.version} x:[${minX.toFixed(1)}, ${maxX.toFixed(1)}] y:[${minY.toFixed(1)}, ${maxY.toFixed(1)}]  size: ${(maxX-minX).toFixed(1)} x ${(maxY-minY).toFixed(1)}`);
}
