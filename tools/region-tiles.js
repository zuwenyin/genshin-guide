// 输出每个区域：游戏坐标边界 + 在 z4/z5/z6 的瓦片范围，与已下载瓦片范围对比
globalThis.window = {};
require("../data/map-regions.js");
const REGIONS = window.MAP_REGIONS;
const MERC = "+proj=merc +a=6378206 +b=6356584.314245179 +lat_ts=0.0 +lon_0=0.0 +x_0=0 +y_0=0 +k=1.0 +units=m +nadgrids=@null +wktext +no_defs";
const SCALE = 0.0004883406312203475;
// proj4 未加载：用简化的球面 mercator 手算（与 BWIKI widget 同公式）
function toGame(lat, lng) {
  const a = 6378206, e2 = 1 - (6356584.314245179 * 6356584.314245179) / (a * a);
  const r = 1 / Math.sqrt(1 - e2);
  const latRad = lat * Math.PI / 180;
  // 简化：用球面近似（BWIKI 用的是这个椭球的 merc，差异对边界判断可忽略）
  const x = lng * Math.PI / 180 * a;
  const y = Math.log(Math.tan(Math.PI / 4 + latRad / 2)) * a;
  return [x * SCALE, y * SCALE];
}
for (const r of REGIONS) {
  let gx = [], gy = [];
  if (r.version === 4) {
    for (const p of r.polygon) { gx.push(p[0]); gy.push(p[1]); }
  } else {
    // v3 的 polygon 直接就是经纬度（与 data 里一致）
    for (const p of r.polygon) { const g = toGame(p[1], p[0]); gx.push(g[0]); gy.push(g[1]); }
  }
  const minX = Math.min(...gx), maxX = Math.max(...gx), minY = Math.min(...gy), maxY = Math.max(...gy);
  const t = (v, z) => Math.floor(v * Math.pow(2, z - 15));
  console.log(
    r.id.padEnd(14),
    "game x", String(Math.round(minX)).padStart(7), "→", String(Math.round(maxX)).padStart(7),
    " y", String(Math.round(minY)).padStart(7), "→", String(Math.round(maxY)).padStart(7),
    " | z5 tiles x", t(minX, 5), "→", t(maxX, 5), " y", t(minY, 5), "→", t(maxY, 5),
    " | z6 x", t(minX, 6), "→", t(maxX, 6), " y", t(minY, 6), "→", t(maxY, 6)
  );
}
