const https = require("https");
function get(url) {
  return new Promise((res, rej) => {
    https.get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (r) => {
      if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) {
        r.resume();
        return res(get(r.headers.location));
      }
      let b = [];
      r.on("data", (d) => b.push(d));
      r.on("end", () => res({ status: r.statusCode, type: r.headers["content-type"], buf: Buffer.concat(b) }));
    }).on("error", rej);
  });
}
(async () => {
  const paths = [
    "https://raw.githubusercontent.com/genshindev/api/master/characters.json",
    "https://raw.githubusercontent.com/genshindev/api/main/characters.json",
    "https://raw.githubusercontent.com/genshindev/api/master/data/characters.json",
    "https://raw.githubusercontent.com/BowenZ0/genshin-api/master/characters.json"
  ];
  for (const u of paths) {
    try { const r = await get(u); console.log(u, "=>", r.status, r.type, r.buf.length, r.buf.slice(0, 80).toString("utf8").replace(/\n/g, " ")); }
    catch (e) { console.log(u, "ERR", e.message); }
  }
})();
