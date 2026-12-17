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
  const html = await get("https://paimon.moe/character/raiden_shogun");
  for (const key of ["sands", "mainStats", "engulfing", "Emblem", "Talent Priority", "talent"]) {
    const i = html.indexOf(key);
    console.log(key, "->", i);
  }
  const i = html.indexOf("engulfing");
  if (i > -1) console.log(JSON.stringify(html.slice(i - 200, i + 200)));
})();
