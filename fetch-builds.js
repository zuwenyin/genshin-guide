// 批量抓取 paimon.moe 角色页：元素/武器/稀有度 + 攻略（武器、圣遗物、主词条、天赋优先级、说明）
// 输出：char-builds.json（紧凑摘要，供编写中文攻略使用）
const ids = require("./char-ids.json");

const ELEMENT_ZH = {};
const main = async () => {
  const out = [];
  for (const id of ids) {
    try {
      const res = await fetch(`https://paimon.moe/characters/${id}`, {
        headers: { "User-Agent": "Mozilla/5.0" }
      });
      if (!res.ok) { out.push({ id, error: "http " + res.status }); continue; }
      const html = await res.text();
      const get = (re) => (html.match(re) || [])[1] || "";
      const name = get(/<title>([^<]+) - Paimon\.moe</);
      const element = get(/alt="(\w+)"[^>]*>\s*<\/div>\s*<div class="absolute top-0 right-0[^"]*"[^>]*>\s*<img class="w-4 h-4" src="\/images\/elements\//);
      // 元素徽章更稳的方式：找元素图标 alt
      const elMatch = html.match(/<img class="w-4 h-4" src="\/images\/elements\/(\w+)\.png"/);
      const weapon = get(/alt="(\w+)" loading="lazy"><\/div>\s*<div class="relative overflow-hidden/);
      // 武器类型在卡片里：Bow/Sword/Claymore/Polearm/Catalyst
      const wMatch = html.match(/<p class="text-white p-1 text-center text-sm[^"]*">[^<]*<\/p><\/div><\/div><\/a>/);
      // 稀有度：ring-legendary / ring-epic 等 class
      const rarityClass = (html.match(/ring-(legendary|epic|rare|common)/) || [])[1];
      const rarity = { legendary: 5, epic: 4, rare: 3, common: 2 }[rarityClass] || 0;
      // 攻略区块
      const buildIdx = html.search(/MAIN STATS/);
      let build = null;
      if (buildIdx >= 0) {
        const buildHtml = html.slice(buildIdx, buildIdx + 30000);
        const weapons = [...buildHtml.matchAll(/\/weapons\/([\w-]+)"/g)].map((m) => m[1]);
        const arts = [...buildHtml.matchAll(/\/artifacts\/([\w_]+)_flower/g)].map((m) => m[1]);
        const mainStats = {};
        for (const part of ["SANDS", "GOBLET", "CIRCLET"]) {
          const i = buildHtml.indexOf(part);
          if (i >= 0) {
            const seg = buildHtml.slice(i, i + 1500);
            const texts = [...seg.matchAll(/>([^<>]{3,60})</g)].map((m) => m[1].trim()).filter((t) => /DMG|Recharge|Mastery|ATK|HP|Crit|ER%|EM|DEF/i.test(t));
            mainStats[part] = [...new Set(texts)].slice(0, 4);
          }
        }
        const talentIdx = buildHtml.search(/TALENT PRIORITY/);
        let talent = "";
        if (talentIdx >= 0) {
          const seg = buildHtml.slice(talentIdx, talentIdx + 1200);
          talent = [...seg.matchAll(/>(Burst|Skill|Attack|Normal|Plunge|Charge|Combo|Aim|Hold)<</g)].map((m) => m[1]).join(">");
        }
        // 说明文字：character-note 段落
        const noteM = html.match(/character-note[^>]*><!-- HTML_TAG_START -->([\s\S]*?)<!-- HTML_TAG_END -->/);
        let note = noteM ? noteM[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim().slice(0, 1200) : "";
        const roleM = html.match(/<h3 class="font-black font-display text-xl[^"]*">(\w+)\s*Build/);
        const roleTab = (html.match(/<button class="pill mr-2[^"]*">(\w+)\s*👍/) || [])[1] || "";
        build = { weapons: [...new Set(weapons)], arts: [...new Set(arts)], mainStats, talent, note, role: roleM ? roleM[1] : roleTab };
      }
      out.push({ id, name, element: elMatch ? elMatch[1] : "", rarity, build });
    } catch (e) {
      out.push({ id, error: String(e).slice(0, 120) });
    }
  }
  require("fs").writeFileSync("char-builds.json", JSON.stringify(out, null, 1), "utf-8");
  console.log("done", out.length, "with build:", out.filter((x) => x.build).length);
};
main();
