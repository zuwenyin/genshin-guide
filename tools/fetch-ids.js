// 拉取 UIGF id.md（角色ID对照表：ID | 中文名 | 元素 | 地区）
const https = require("https");
const fs = require("fs");

function get(url) {
  return new Promise((res, rej) => {
    https.get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (r) => {
      if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) {
        r.resume();
        return res(get(r.headers.location));
      }
      let b = [];
      r.on("data", (d) => b.push(d));
      r.on("end", () => res({ status: r.statusCode, buf: Buffer.concat(b) }));
    }).on("error", rej);
  });
}

(async () => {
  const r = await get("https://raw.githubusercontent.com/UIGF-org/mihoyo-api-collect/de5499e8ac3b29de5f78f37a57fc3de1953462b0/other/id.md");
  console.log("status:", r.status, "len:", r.buf.length);
  fs.writeFileSync("id.md", r.buf.toString("utf8"));
  const text = r.buf.toString("utf8");
  const rows = [...text.matchAll(/\|?\s*(\d{8})\s*\|?\s*([^|]+?)\s*\|/g)].map((m) => [m[1], m[2]]);
  console.log("parsed rows:", rows.length);
  console.log(rows.slice(0, 8).join(" | "));
  console.log(rows.slice(-8).join(" | "));
})();
