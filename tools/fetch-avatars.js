// 从 enka.network 下载 127 个角色的真实游戏头像（名字键，免 ID 映射）
const https = require("https");
const fs = require("fs");
const path = require("path");
const OUT = path.join(__dirname, "..", "assets", "img", "avatars");

const CAND = {
  aino: ["Aino"], albedo: ["Albedo"], alhaitham: ["Alhaitham", "Alhatham"], aloy: ["Aloy"],
  alyosha: ["Alyosha"], amber: ["Amber"], arataki_itto: ["Itto"], arlecchino: ["Arlecchino"],
  baizhu: ["Baizhu", "Baizhuer"], barbara: ["Barbara"], beidou: ["Beidou"], bennett: ["Bennett"],
  candace: ["Candace"], charlotte: ["Charlotte"], chasca: ["Chasca"], chevreuse: ["Chevreuse"],
  chiori: ["Chiori"], chongyun: ["Chongyun"], citlali: ["Citlali"], clorinde: ["Clorinde"],
  collei: ["Collei"], columbina: ["Columbina"], cyno: ["Cyno"], dahlia: ["Dahlia"], dehya: ["Dehya"],
  diluc: ["Diluc"], diona: ["Diona"], dori: ["Dori"], durin: ["Durin"], emilie: ["Emilie"],
  escoffier: ["Escoffier"], eula: ["Eula"], faruzan: ["Faruzan"], fischl: ["Fischl"], flins: ["Flins"],
  freminet: ["Freminet"], furina: ["Furina"], gaming: ["Gaming"], ganyu: ["Ganyu"], gorou: ["Gorou"],
  hu_tao: ["HuTao", "Hutao"], iansan: ["Iansan"], ifa: ["Ifa"], illuga: ["Illuga"], ineffa: ["Ineffa"],
  jahoda: ["Jahoda"], jean: ["Jean"], kachina: ["Kachina"], kaedehara_kazuha: ["Kazuha"], kaeya: ["Kaeya"],
  kamisato_ayaka: ["Ayaka"], kamisato_ayato: ["Ayato"], kaveh: ["Kaveh"], keqing: ["Keqing"],
  kinich: ["Kinich"], kirara: ["Kirara"], klee: ["Klee"], kujou_sara: ["Sara"], kuki_shinobu: ["Shinobu"],
  lan_yan: ["Lanyan", "Liuyun"], lauma: ["Lauma"], layla: ["Layla"], linnea: ["Linnea"], lisa: ["Lisa"],
  lohen: ["Lohen"], lynette: ["Lynette", "Linette"], lyney: ["Lyney", "Liney"], mavuika: ["Mavuika"],
  mika: ["Mika"], mitya: ["Mitya"], mualani: ["Mualani"], nahida: ["Nahida"], navia: ["Navia"],
  nefer: ["Nefer"], neuvillette: ["Neuvillette"], nicole: ["Nicole"], nilou: ["Nilou"],
  ningguang: ["Ningguang"], noelle: ["Noelle", "Noel"], odette: ["Odette"], ororon: ["Ororon", "OroronNew"],
  prune: ["Prune"], qiqi: ["Qiqi"], raiden_shogun: ["RaidenShogun", "Shougun"], razor: ["Razor"],
  rosaria: ["Rosaria"], sandrone: ["Sandrone"], sangonomiya_kokomi: ["Kokomi"], sayu: ["Sayu"],
  sethos: ["Sethos"], shenhe: ["Shenhe"], shikanoin_heizou: ["Heizou", "Heizo"], sigewinne: ["Sigewinne"],
  skirk: ["SkirkNew", "Skirk"], sucrose: ["Sucrose"], tartaglia: ["Tartaglia"], thoma: ["Thoma", "Tohma"],
  tighnari: ["Tighnari"], traveler_anemo: ["PlayerBoy"], traveler_dendro: ["PlayerBoy"],
  traveler_electro: ["PlayerBoy"], traveler_geo: ["PlayerBoy"], traveler_hydro: ["PlayerBoy"],
  traveler_pyro: ["PlayerBoy"], valeriy: ["Valeriy"], varka: ["Varka"], varesa: ["Varesa"],
  venti: ["Venti"], vesna: ["Vesna"], vodyanitsa: ["Vodyanitsa"], wanderer: ["Wanderer"],
  wriothesley: ["Wriothesley"], xiangling: ["Xiangling"], xianyun: ["Xianyun"], xiao: ["Xiao"],
  xilonen: ["Xilonen"], xingqiu: ["Xingqiu"], xinyan: ["Xinyan"], yae_miko: ["YaeMiko", "Yae"],
  yanfei: ["Yanfei"], yaoyao: ["Yaoyao"], yelan: ["Yelan"], yoimiya: ["Yoimiya"],
  yumemizuki_mizuki: ["Mizuki"], yun_jin: ["YunJin", "Yunjin"], zhongli: ["Zhongli"], zibai: ["Zibai"]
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
  fs.mkdirSync(OUT, { recursive: true });
  const reg = require("./zh-registry.js");
  const failed = [];
  let ok = 0;
  for (const slug of Object.keys(reg)) {
    const cands = CAND[slug] || [];
    let done = false;
    for (const name of cands) {
      try {
        const r = await get(`https://enka.network/ui/UI_AvatarIcon_${name}.png`);
        if (r.status === 200 && r.type === "image/png" && r.buf.length > 1000) {
          fs.writeFileSync(path.join(OUT, `${slug}.png`), r.buf);
          ok++; done = true; break;
        }
      } catch (e) { /* try next */ }
    }
    if (!done) failed.push(slug);
    if (ok % 20 === 0) console.log("progress:", ok);
  }
  console.log("downloaded:", ok, "failed:", failed.length);
  if (failed.length) console.log("FAILED:", failed.join(", "));
})();
