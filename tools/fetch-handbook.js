const https = require("https");
function get(url) {
  return new Promise((res, rej) => {
    https.get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (r) => {
      if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) { r.resume(); return res(get(r.headers.location)); }
      let b = [];
      r.on("data", (d) => b.push(d));
      r.on("end", () => res({ status: r.statusCode, buf: Buffer.concat(b) }));
    }).on("error", rej);
  });
}
(async () => {
  const urls = [
    "https://cdn.jsdelivr.net/gh/Grasscutters/Grasscutter@master/GrasscutterGameData/GM_Handbook.txt",
    "https://raw.githubusercontent.com/Grasscutters/Grasscutter/main/GrasscutterGameData/GM_Handbook.txt",
    "https://cdn.jsdelivr.net/gh/Grasscutters/Grasscutter@main/GrasscutterGameData/GM_Handbook.txt"
  ];
  for (const u of urls) {
    try { const r = await get(u); console.log(u, "=>", r.status, r.buf.length, r.buf.slice(0, 60).toString("utf8").replace(/\s+/g, " ")); if (r.status === 200) require("fs").writeFileSync("gm-handbook.txt", r.buf); }
    catch (e) { console.log(u, "ERR", e.message); }
  }
})();
