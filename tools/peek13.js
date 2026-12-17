const https = require("https");
function get(url) {
  return new Promise((res, rej) => {
    https.get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (r) => {
      let b = "";
      r.on("data", (d) => (b += d));
      r.on("end", () => res(b));
    }).on("error", rej);
  });
}
(async () => {
  for (const u of ["https://paimon.moe/characters/build/raiden_shogun.json", "https://paimon.moe/characters/build/diona.json"]) {
    try {
      const buf = await get(u);
      console.log(u, "len:", buf.length);
      console.log(buf.slice(0, 400));
      console.log("---");
    } catch (e) { console.log(u, "ERR", e.message); }
  }
})();
