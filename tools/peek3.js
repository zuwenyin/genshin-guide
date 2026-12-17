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
  const wi = html.indexOf('weapons":');
  console.log("indexOf weapons:", wi);
  if (wi > -1) {
    const start = html.indexOf("[", wi);
    const end = html.indexOf("]", start);
    console.log("slice:", JSON.stringify(html.slice(start, Math.min(end + 1, start + 300))));
    const un = html.slice(start, end + 1).replace(/\\\\"/g, '"').replace(/\\"/g, '"');
    console.log("un:", JSON.stringify(un.slice(0, 200)));
    try { console.log("parsed:", JSON.parse(un)); } catch (e) { console.log("ERR:", e.message); }
  }
  const i = html.indexOf('mainStats":');
  console.log("indexOf mainStats:", i);
})();
