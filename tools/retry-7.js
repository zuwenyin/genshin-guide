// 重试 7 个失败角色（可能是瞬时网络错误）
const https = require("https");
const fs = require("fs");
const path = require("path");
const OUT = path.join(__dirname, "..", "assets", "img", "avatars");
const CAND = {
  amber: ["Amber"], jean: ["Jean"], kirara: ["Kirara"], ororon: ["Ororon"],
  sandrone: ["Sandrone"], xianyun: ["Xianyun"], yanfei: ["Yanfei"]
};
function get(url) {
  return new Promise((res, rej) => {
    https.get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (r) => {
      if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) { r.resume(); return res(get(r.headers.location)); }
      let b = [];
      r.on("data", (d) => b.push(d));
      r.on("end", () => res({ status: r.statusCode, type: r.headers["content-type"], buf: Buffer.concat(b) }));
    }).on("error", rej);
  });
}
(async () => {
  const failed = [];
  for (const [slug, names] of Object.entries(CAND)) {
    let done = false;
    for (const name of names) {
      try {
        const r = await get(`https://enka.network/ui/UI_AvatarIcon_${name}.png`);
        console.log(`${slug} ${name} => ${r.status} ${r.type} ${r.buf.length}`);
        if (r.status === 200 && r.type === "image/png" && r.buf.length > 1000) {
          fs.writeFileSync(path.join(OUT, `${slug}.png`), r.buf); done = true; break;
        }
      } catch (e) { console.log(`${slug} ${name} ERR`, e.message); }
    }
    if (!done) failed.push(slug);
  }
  console.log("still failed:", failed.join(", ") || "none");
})();
