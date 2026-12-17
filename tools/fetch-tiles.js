// 补齐缺失瓦片：带并发与重试的下载器（跳过已存在），z5–z8
const fs = require("fs");
const path = require("path");
const BASE = "https://wiki-dev-patch-oss.oss-cn-hangzhou.aliyuncs.com/res/ys/map-7.2/tiles-G";
const T = path.join(__dirname, "..", "assets", "map-tiles");

// 存储名 y = -leafletY - 1（与 js/map.js 的 GameTiles.getTileUrl 一致）
const RANGES = {
  5: [[-20, -12], [10, 8]],
  6: [[-32, -18], [12, 6]],
  7: [[-64, -36], [24, 12]],
  8: [[-120, -70], [40, 20]]
};

function httpGet(url) {
  return new Promise((resolve, reject) => {
    const req = require("http").get ? null : null;
    const lib = url.startsWith("https") ? require("https") : require("http");
    const r = lib.get(url, { timeout: 20000 }, (res) => {
      if (res.statusCode !== 200) { res.resume(); reject(new Error("HTTP " + res.statusCode)); return; }
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => resolve({ buf: Buffer.concat(chunks), type: res.headers["content-type"] }));
    });
    r.on("error", reject);
    r.on("timeout", () => { r.destroy(new Error("timeout")); });
  });
}

async function run() {
  let todo = [];
  for (const z of [5, 6, 7, 8]) {
    const [x1, y1] = RANGES[z][0], [x2, y2] = RANGES[z][1];
    const dir = path.join(T, String(z));
    fs.mkdirSync(dir, { recursive: true });
    for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) {
      const f = path.join(dir, `tile-${x}_${y}.png`);
      if (fs.existsSync(f) && fs.statSync(f).size > 0) continue;
      todo.push({ z, x, y, f });
    }
  }
  console.log("missing tiles:", todo.length);
  let done = 0, failed = [];
  const CONC = 12;
  let idx = 0;
  async function worker() {
    while (idx < todo.length) {
      const job = todo[idx++];
      const url = `${BASE}/${job.z}/tile-${job.x}_${job.y}.png`;
      for (let attempt = 1; attempt <= 4; attempt++) {
        try {
          const { buf } = await httpGet(url);
          if (buf.length < 100) throw new Error("too small");
          fs.writeFileSync(job.f, buf);
          done++;
          if (done % 100 === 0) console.log("progress", done, "/", todo.length);
          break;
        } catch (e) {
          if (attempt === 4) { failed.push(`${job.z}/${job.x}_${job.y}`); }
          await new Promise((r) => setTimeout(r, 500 * attempt));
        }
      }
    }
  }
  await Promise.all(Array.from({ length: CONC }, worker));
  console.log("downloaded:", done, "failed:", failed.length, failed.slice(0, 20));
  for (const z of [5, 6, 7, 8]) {
    const n = fs.readdirSync(path.join(T, String(z))).filter((f) => f.endsWith(".png")).length;
    console.log(`z${z} files:`, n);
  }
}
run().catch((e) => { console.error(e); process.exit(1); });
