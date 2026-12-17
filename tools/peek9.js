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
  const scripts = [...html.matchAll(/<script type="application\/json"[^>]*>([\s\S]*?)<\/script>/g)];
  for (const m of scripts) {
    const outer = JSON.parse(m[1]);
    if (typeof outer.body !== "string") continue;
    const data = JSON.parse(outer.body);
    console.log("url:", m[0].match(/data-url="([^"]+)"/)[1]);
    const r = data.roles;
    console.log("roles keys:", Object.keys(r));
    for (const k of Object.keys(r)) {
      const v = r[k];
      if (v && typeof v === "object") {
        console.log(k, "->", Object.keys(v));
      } else {
        console.log(k, "->", typeof v, String(v).slice(0, 40));
      }
    }
  }
})();
