// amber/jean 用 HoYo-Assets splash 兜底；探测 enka 名字表端点
const https = require("https");
const fs = require("fs");
const path = require("path");
function get(url) {
  return new Promise((res, rej) => {
    https.get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (r) => {
      if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) { r.resume(); return res(get(r.headers.location)); }
      let b = [];
      r.on("data", (d) => b.push(d));
      r.on("end", () => res({ status: r.statusCode, type: r.headers["content-type"], buf: Buffer.concat(b) }));
    }).on("error", rej);
  });
}
(async () => {
  // 1) amber/jean splash 兜底
  for (const [slug, id] of [["amber", "10000021"], ["jean", "10000003"]]) {
    try {
      const r = await get(`https://raw.githubusercontent.com/ScobbleQ/HoYo-Assets/main/genshin/splash/${id}.png`);
      console.log(`splash ${slug} ${id} => ${r.status} ${r.type} ${r.buf.length}`);
      if (r.status === 200 && r.type === "image/png") fs.writeFileSync(path.join(__dirname, "..", "assets", "img", "avatars", `${slug}.png`), r.buf);
    } catch (e) { console.log(`splash ${slug} ERR`, e.message); }
  }
  // 2) enka 名字表探测
  for (const u of [
    "https://enka.network/api/characterIds",
    "https://enka.network/api/characters",
    "https://enka.network/api/names",
    "https://enka.network/api/all",
    "https://enka.network/data/characterIds"
  ]) {
    try { const r = await get(u); console.log(u, "=>", r.status, r.buf.length, r.buf.slice(0, 120).toString("utf8").replace(/\s+/g, " ")); }
    catch (e) { console.log(u, "ERR", e.message); }
  }
})();
