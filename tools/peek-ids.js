const fs = require("fs");
const data = JSON.parse(fs.readFileSync("gi_characters.json", "utf8"));
const entries = Object.entries(data);
console.log(entries.map(([id, name]) => `${id}:${name}`).join("\n"));
