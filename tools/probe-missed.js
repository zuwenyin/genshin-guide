// 为 7 个失败角色探测 enka 备用名字键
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
  const tries = {
    amber: ["AmberNew", "Amber2", "AmberIcon"],
    jean: ["JeanNew", "Jean2"],
    kirara: ["KiraraNew", "Kirara2", "Qianliang"],
    ororon: ["OroronNew", "Ororon2"],
    sandrone: ["SandroneNew", "Sandrone2"],
    xianyun: ["XianyunNew", "Xianyun2", "XianYun"],
    yanfei: ["YanfeiNew", "Yanfei2"]
  };
  for (const [slug, names] of Object.entries(tries)) {
    for (const n of names) {
      try { const r = await get(`https://enka.network/ui/UI_AvatarIcon_${n}.png`); console.log(`${slug} ${n} => ${r.status} ${r.type} ${r.len}`); }
      catch (e) { console.log(`${slug} ${n} ERR`, e.message); }
    }
  }
})();
