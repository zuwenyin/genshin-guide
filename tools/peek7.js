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
  console.log("scripts:", scripts.length);
  for (const m of scripts) {
    const tag = m[0].slice(0, 120);
    let outer = null;
    try { outer = JSON.parse(m[1]); } catch (e) { console.log("outer parse fail:", e.message.slice(0, 80)); continue; }
    console.log("tag:", tag.slice(0, 100));
    console.log("outer keys:", Object.keys(outer));
    if (typeof outer.body === "string") {
      try {
        const data = JSON.parse(outer.body);
        console.log("data keys:", Object.keys(data));
      } catch (e) { console.log("inner parse fail:", e.message.slice(0, 80)); }
    }
  }
})();
