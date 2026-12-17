// 用 akasha.cv 揭示的正确 enka 图标名补齐 7 个角色头像
const https = require("https");
const fs = require("fs");
const path = require("path");
const OUT = path.join(__dirname, "..", "assets", "img", "avatars");
const FIX = {
  amber: "Ambor", jean: "Qin", kirara: "Momoka", ororon: "Olorun",
  sandrone: "MarionetteNew", xianyun: "Liuyun", yanfei: "Feiyan"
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
  for (const [slug, name] of Object.entries(FIX)) {
    try {
      const r = await get(`https://enka.network/ui/UI_AvatarIcon_${name}.png`);
      console.log(`${slug} ${name} => ${r.status} ${r.type} ${r.buf.length}`);
      if (r.status === 200 && r.type === "image/png" && r.buf.length > 1000) {
        fs.writeFileSync(path.join(OUT, `${slug}.png`), r.buf);
      } else failed.push(slug);
    } catch (e) { console.log(`${slug} ERR`, e.message); failed.push(slug); }
  }
  console.log("failed:", failed.join(", ") || "none");
})();
