// 生成 js/characters.js：合并 zh-registry（基础信息）+ ZH_BUILDS（中文培养内容）+ 旧数据（16个老角色更丰富的注释）
const fs = require("fs");

globalThis.window = {};
require("./zh-builds.js");
require("./zh-builds2.js");
require("./zh-builds3.js");
require("./zh-builds4.js");
const ZH = Object.assign({}, window.ZH_BUILDS || {}, window.ZH_BUILDS2 || {}, window.ZH_BUILDS3 || {}, window.ZH_BUILDS4 || {});
const registry = require("./zh-registry.js");

// 旧数据：16 个老角色有更详细的注释
const ROOT = require("path").join(__dirname, "..");
const oldText = fs.readFileSync(require("path").join(ROOT, "js/characters.js"), "utf8");
const oldModule = { exports: {} };
new Function("module", "exports", oldText.replace("const CHARACTERS =", "module.exports ="))(oldModule, oldModule.exports);
const oldIndex = {};
for (const c of oldModule.exports) oldIndex[c.name] = c;

const out = [];
let missing = [];
for (const id of Object.keys(registry)) {
  const [name, element, weaponType, rarity, role] = registry[id];
  const zh = ZH[id];
  if (!zh) { missing.push(id); continue; }
  const old = oldIndex[name];

  // 武器：老数据优先，缺失时用中文数据；老角色把中文数据里老数据没有的也并进来
  const weaponNames = new Set();
  const weapons = [];
  const addW = (list) => { for (const w of list || []) if (!weaponNames.has(w.name)) { weaponNames.add(w.name); weapons.push(w); } };
  if (old) addW(old.weapons);
  addW(zh.weapons);

  const artNames = new Set();
  const artifacts = [];
  const addA = (list) => { for (const a of list || []) if (!artNames.has(a.name)) { artNames.add(a.name); artifacts.push(a); } };
  if (old) addA(old.artifacts);
  addA(zh.artifacts);

  out.push({
    id,
    avatar: "assets/img/avatars/" + id + ".png",
    name,
    element,
    weaponType,
    rarity: Number(rarity),
    role,
    talents: old ? old.talents : ["普攻", "元素战技", "元素爆发"],
    talentNote: old ? old.talentNote : zh.talent,
    weapons,
    artifacts,
    mainStats: zh.mainStats,
    teams: zh.teams || [],
    tip: old ? old.tip : zh.tip
  });
}

fs.writeFileSync(require("path").join(ROOT, "js/characters.js"),
  "// 角色培养数据集（" + out.length + " 名角色）：武器、圣遗物、天赋优先级、主词条、配队、培养建议\n" +
  "// 由 tools/build-site.js 生成，请勿手改；中文内容维护在 tools/zh-builds*.js\n" +
  "const CHARACTERS = " + JSON.stringify(out, null, 2) + ";\n");

console.log("generated", out.length, "characters; missing zh:", missing.join(",") || "none");
