// 对比 registry 127 slug 与 gi_characters.json 98 个 ID，找出缺 ID 的角色
const fs = require("fs");
const reg = require("./zh-registry.js");
const data = JSON.parse(fs.readFileSync("gi_characters.json", "utf8"));
const idToName = data;
// slug -> english name（人工映射）
const slugToEn = {
  aino: "Aino", albedo: "Albedo", alhaitham: "Alhatham", aloy: "Aloy", alyosha: "Alyosha",
  amber: "Ambor", arataki_itto: "Itto", arlecchino: "Arlecchino", baizhu: "Baizhuer", barbara: "Barbara",
  beidou: "Beidou", bennett: "Bennett", candace: "Candace", charlotte: "Charlotte", chasca: "Chasca",
  chevreuse: "Chevreuse", chiori: "Chiori", chongyun: "Chongyun", citlali: "Citlali", clorinde: "Clorinde",
  collei: "Collei", columbina: "Columbina", cyno: "Cyno", dahlia: "Dahlia", dehya: "Dehya", diluc: "Diluc",
  diona: "Diona", dori: "Dori", durin: "Durin", emilie: "Emilie", escoffier: "Escoffier", eula: "Eula",
  faruzan: "Faruzan", fischl: "Fischl", flins: "Flins", freminet: "Freminet", furina: "Furina",
  gaming: "Gaming", ganyu: "Ganyu", gorou: "Gorou", hu_tao: "Hutao", iansan: "Iansan", ifa: "Ifa",
  illuga: "Illuga", ineffa: "Ineffa", jahoda: "Jahoda", jean: "Qin", kachina: "Kachina",
  kaedehara_kazuha: "Kazuha", kaeya: "Kaeya", kamisato_ayaka: "Ayaka", kamisato_ayato: "Ayato", kaveh: "Kaveh",
  keqing: "Keqing", kinich: "Kinich", kirara: "Kirara", klee: "Klee", kujou_sara: "Sara",
  kuki_shinobu: "Shinobu", lan_yan: "Liuyun", lauma: "Lauma", layla: "Layla", linnea: "Linnea",
  lisa: "Lisa", lohen: "Lohen", lynette: "Linette", lyney: "Liney", mavuika: "Mavuika",
  mika: "Mika", mitya: "Mitya", mualani: "Mualani", nahida: "Nahida", navia: "Navia",
  nefer: "Nefer", neuvillette: "Neuvillette", nicole: "Nicole", nilou: "Nilou", ningguang: "Ningguang",
  noelle: "Noel", odette: "Odette", ororon: "Ororon", prune: "Prune", qiqi: "Qiqi",
  raiden_shogun: "Shougun", razor: "Razor", rosaria: "Rosaria", sandrone: "Sandrone",
  sangonomiya_kokomi: "Kokomi", sayu: "Sayu", sethos: "Sethos", shenhe: "Shenhe",
  shikanoin_heizou: "Heizo", sigewinne: "Sigewinne", skirk: "Skirk", sucrose: "Sucrose",
  tartaglia: "Tartaglia", thoma: "Tohma", tighnari: "Tighnari", traveler_anemo: "PlayerBoy",
  traveler_dendro: "PlayerBoy", traveler_electro: "PlayerBoy", traveler_geo: "PlayerBoy",
  traveler_hydro: "PlayerBoy", traveler_pyro: "PlayerBoy", valeriy: "Valeriy", varka: "Varka",
  varesa: "Varesa", venti: "Venti", vesna: "Vesna", vodyanitsa: "Vodyanitsa", wanderer: "Wanderer",
  wriothesley: "Wriothesley", xiangling: "Xiangling", xianyun: "Xianyun", xiao: "Xiao", xilonen: "Xilonen",
  xingqiu: "Xingqiu", xinyan: "Xinyan", yae_miko: "Yae", yanfei: "Yanfei", yaoyao: "Yaoyao",
  yelan: "Yelan", yoimiya: "Yoimiya", yumemizuki_mizuki: "Mizuki", yun_jin: "Yunjin", zhongli: "Zhongli",
  zibai: "Zibai"
};
const nameToId = {};
for (const [id, name] of Object.entries(idToName)) nameToId[name] = id;
const missing = [];
for (const slug of Object.keys(reg)) {
  const en = slugToEn[slug];
  const id = nameToId[en];
  if (!id) missing.push(`${slug} (${reg[slug][0]}) en=${en}`);
}
console.log("registry:", Object.keys(reg).length, "mapped:", Object.keys(reg).length - missing.length, "missing:", missing.length);
console.log(missing.join("\n"));
