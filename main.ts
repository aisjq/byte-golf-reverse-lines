const fs = require("fs");
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const reversed = text.replace(/[^\n]+/g, line => [...line].reverse().join(""));
const output = /[^\n]$/.test(text) ? reversed + "\n" : reversed;
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", output);
