const https = require("https");
const fs = require("fs");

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
  // find the row containing dragons_bane and print it fully
  const i = html.indexOf('href="/weapons/dragons_bane"');
  const rowStart = html.lastIndexOf("<tr", i);
  const rowEnd = html.indexOf("</tr>", i) + 5;
  console.log(JSON.stringify(html.slice(rowStart, rowEnd)));
})();
