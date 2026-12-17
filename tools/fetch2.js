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
  const map = JSON.parse(fs.readFileSync("weapon-names.json", "utf8"));
  for (const k of Object.keys(map)) map[k] = map[k].replace(/^"|"$/g, "");
  fs.writeFileSync("weapon-names.json", JSON.stringify(map, null, 1));

  const ids = JSON.parse(fs.readFileSync("char-ids.json", "utf8"));
  const result = [];
  for (const id of ids) {
    try {
      const body = await get(`https://paimon.moe/characters/build/${id}.json`);
      const data = JSON.parse(body);
      const roles = data.roles || {};
      const keys = Object.keys(roles);
      let primary = null;
      for (const k of keys) if (roles[k].recommended) { primary = roles[k]; break; }
      if (!primary) primary = roles[keys[0]];
      const weapons = [];
      const seenW = new Set();
      for (const k of keys) for (const w of roles[k].weapons || []) {
        const key = w.id + (w.refine ? w.refine.join(",") : "");
        if (!seenW.has(key)) { seenW.add(key); weapons.push(w); }
      }
      const artifacts = [];
      const seenA = new Set();
      for (const k of keys) for (const a of roles[k].artifacts || []) {
        const key = a.join("|");
        if (!seenA.has(key)) { seenA.add(key); artifacts.push(a); }
      }
      const mainStats = { sands: [], goblet: [], circlet: [] };
      for (const k of keys) {
        const ms = roles[k].mainStats || {};
        for (const slot of ["sands", "goblet", "circlet"]) for (const v of ms[slot] || [])
          if (!mainStats[slot].includes(v)) mainStats[slot].push(v);
      }
      const talents = [];
      for (const k of keys) { const t = roles[k].talent; if (t && !talents.includes(t)) talents.push(t); }
      const tips = [];
      for (const k of keys) if (roles[k].tip && !tips.includes(roles[k].tip)) tips.push(roles[k].tip);
      const notes = [];
      for (const k of keys) if (roles[k].note && !notes.includes(roles[k].note)) notes.push(roles[k].note);
      result.push({ id, primaryRole: keys.find((k) => roles[k].recommended) || keys[0], weapons, artifacts, mainStats, talents, tips, notes });
      console.log(id, "OK w:" + weapons.length + " a:" + artifacts.length);
    } catch (e) {
      console.log(id, "ERR", e.message.slice(0, 50));
      result.push({ id, error: e.message });
    }
    await new Promise((r) => setTimeout(r, 120));
  }
  fs.writeFileSync("char-builds.json", JSON.stringify(result, null, 1));
  console.log("done", result.length, "with builds:", result.filter((r) => r.weapons).length);
})();
