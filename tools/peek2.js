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
  const i = html.indexOf("Engulfing Lightning");
  console.log(html.slice(i - 400, i + 400).replace(/\s+/g, " "));
  console.log("=== TALENT ===");
  const t = html.indexOf("Priority");
  console.log(t > -1 ? html.slice(t - 200, t + 400).replace(/\s+/g, " ") : "none");
})();
