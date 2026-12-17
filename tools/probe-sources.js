// 探测多个可能的角色ID表来源
const https = require("https");
const http = require("http");
function get(url, redirects = 0) {
  return new Promise((res, rej) => {
    const lib = url.startsWith("https") ? https : http;
    lib.get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (r) => {
      if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location && redirects < 5) {
        r.resume();
        return res(get(new URL(r.headers.location, url).href, redirects + 1));
      }
      let b = [];
      r.on("data", (d) => b.push(d));
      r.on("end", () => res({ status: r.statusCode, buf: Buffer.concat(b) }));
    }).on("error", rej);
  });
}
(async () => {
  const urls = [
    "https://data.jsdelivr.com/v1/packages/gh/ScobbleQ/HoYo-Assets@main?structure=flat",
    "http://dalab.se.sjtu.edu.cn/gitlab/520111910121/Grasscutter/-/raw/master/GrasscutterGameData/GM_Handbook.txt",
    "https://enka.network/data/characterIds.json",
    "https://enka.network/api/characterIds"
  ];
  for (const u of urls) {
    try {
      const r = await get(u);
      const head = r.buf.slice(0, 200).toString("utf8").replace(/\s+/g, " ");
      console.log(u, "=>", r.status, r.buf.length, head.slice(0, 150));
    } catch (e) { console.log(u, "ERR", e.message); }
  }
})();
