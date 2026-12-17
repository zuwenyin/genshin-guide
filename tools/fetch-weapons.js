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
  const map = {};
  const rows = [...html.matchAll(/<a href="\/weapons\/([a-z0-9_]+)"[^>]*>\s*<tr[^>]*>([\s\S]*?)<\/tr>/g)];
  for (const m of rows) {
    const id = m[1];
    const body = m[2];
    const nm = body.match(/<td class="border-gray-700 border-t py-1 pl-4 pr-2">([^<]+)<\/td>/);
    if (nm) map[id] = nm[1].trim();
  }
  console.log("weapons parsed:", Object.keys(map).length);
  fs.writeFileSync("weapon-names.json", JSON.stringify(map, null, 1));
  console.log(JSON.stringify(Object.entries(map).slice(0, 6)));
})();
