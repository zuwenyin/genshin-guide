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
  const html = await get("https://paimon.moe/weapons");
  console.log("len:", html.length);
  const i = html.indexOf("dragons_bane");
  console.log("idx dragons_bane:", i);
  if (i > -1) console.log(html.slice(i - 300, i + 100).replace(/\s+/g, " "));
})();
