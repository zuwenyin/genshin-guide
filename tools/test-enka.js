// 测试 enka.network 的名字键头像图标是否可用
const https = require("https");
function get(url) {
  return new Promise((res, rej) => {
    https.get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (r) => {
      if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) { r.resume(); return res(get(r.headers.location)); }
      let b = [];
      r.on("data", (d) => b.push(d));
      r.on("end", () => res({ status: r.statusCode, type: r.headers["content-type"], len: Buffer.concat(b).length }));
    }).on("error", rej);
  });
}
(async () => {
  const names = ["Venti", "Skirk", "SkirkNew", "Ineffa", "Nefer", "Mavuika", "Varka", "Vesna", "Mitya", "PlayerBoy", "Kazuha", "Zibai", "Columbina", "Dahlia", "Alyosha", "Ororon", "Mizuki"];
  for (const n of names) {
    try { const r = await get(`https://enka.network/ui/UI_AvatarIcon_${n}.png`); console.log(`${n} => ${r.status} ${r.type} ${r.len}`); }
    catch (e) { console.log(`${n} ERR`, e.message); }
  }
})();
