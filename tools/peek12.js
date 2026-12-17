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
  const buf = await get("https://paimon.moe/characters/build/raiden_shogun.json");
  console.log("len:", buf.length);
  console.log(buf.slice(0, 600));
})();
