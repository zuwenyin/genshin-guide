// 测试真实头像源：fandom（浏览器 UA）与 GitHub raw
const https = require("https");

function get(url, headers) {
  return new Promise((res, rej) => {
    https.get(url, { headers: headers || { "User-Agent": "Mozilla/5.0" } }, (r) => {
      let b = [];
      r.on("data", (d) => b.push(d));
      r.on("end", () => res({ status: r.statusCode, type: r.headers["content-type"], len: Buffer.concat(b).length, head: Buffer.concat(b).slice(0, 8).toString("hex") }));
    }).on("error", rej);
  });
}

(async () => {
  const tests = [
    ["fandom-browser", "https://genshin-impact.fandom.com/wiki/Special:FilePath/Venti.png?width=200", { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36", "Accept": "image/avif,image/webp,image/*,*/*;q=0.8" }],
    ["fandom-simple", "https://genshin-impact.fandom.com/wiki/Special:FilePath/Venti.png", { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36" }],
    ["paimon-char", "https://paimon.moe/uploads/characters/venti.png", { "User-Agent": "Mozilla/5.0" }],
    ["gh-paimon-mirror", "https://raw.githubusercontent.com/Project-Sekai-API/avatars/main/venti.png", { "User-Agent": "Mozilla/5.0" }]
  ];
  for (const [name, url, h] of tests) {
    try { const r = await get(url, h); console.log(name, "=>", r.status, r.type, r.len, r.head); }
    catch (e) { console.log(name, "=> ERR", e.message); }
  }
})();
