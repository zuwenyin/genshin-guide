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
    const url = m[0].match(/data-url="([^"]+)"/)[1];
    if (!url.includes("raiden")) continue;
    console.log("url:", url);
    const walk = (o, prefix, depth) => {
      if (depth > 3 || !o || typeof o !== "object") return;
      for (const k of Object.keys(o)) {
        const v = o[k];
        if (Array.isArray(v)) console.log(`${prefix}${k}: array[${v.length}]`, JSON.stringify(v.slice(0, 2)));
        else if (v && typeof v === "object") { console.log(`${prefix}${k}: {`); walk(v, prefix + "  ", depth + 1); }
        else console.log(`${prefix}${k}:`, String(v).slice(0, 60));
      }
    };
    walk(data, "", 0);
  }
})();
