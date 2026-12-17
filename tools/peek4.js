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
  console.log("len:", html.length);
  const wi = html.indexOf("weapons");
  console.log("indexOf weapons (plain):", wi);
  console.log(JSON.stringify(html.slice(wi - 60, wi + 120)));
})();
