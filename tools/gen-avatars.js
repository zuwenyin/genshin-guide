// 生成角色头像 SVG（元素配色 + 元素字 + 名字），离线可靠
const fs = require("fs");
const path = require("path");

const registry = require("./zh-registry.js");
const ELEMENTS = {
  "火": ["#FF8A5C", "#E0451F", "火"],
  "水": ["#6FD0F5", "#1B7FC4", "水"],
  "冰": ["#A8E6F5", "#5AA8D8", "冰"],
  "雷": ["#C3A0E8", "#8A5FC0", "雷"],
  "草": ["#8ED46E", "#4E9A3C", "草"],
  "风": ["#8ED4B8", "#4E9A78", "风"],
  "岩": ["#E8C87A", "#B08A3C", "岩"]
};

const dir = path.resolve(__dirname, "..", "assets", "img", "avatars");
fs.mkdirSync(dir, { recursive: true });
let n = 0;
for (const [id, [name, element, , rarity]] of Object.entries(registry)) {
  const [c1, c2, glyph] = ELEMENTS[element] || ["#888888", "#444444", "?"];;
  const stars = "★".repeat(Number(rarity) || 4);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c1}"/>
      <stop offset="1" stop-color="${c2}"/>
    </linearGradient>
  </defs>
  <circle cx="64" cy="64" r="62" fill="url(#g)" stroke="#E8C87A" stroke-width="3"/>
  <text x="64" y="62" font-size="44" text-anchor="middle" dominant-baseline="central" fill="#FFFFFF" font-family="'Microsoft YaHei', sans-serif" font-weight="700">${glyph}</text>
  <text x="64" y="102" font-size="17" text-anchor="middle" fill="#FFFFFF" font-family="'Microsoft YaHei', sans-serif" font-weight="600">${name}</text>
  <text x="64" y="120" font-size="10" text-anchor="middle" fill="#FFF7DC" font-family="sans-serif">${stars}</text>
</svg>`;
  fs.writeFileSync(path.join(dir, id + ".svg"), svg);
  n++;
}
console.log("generated avatars:", n);
