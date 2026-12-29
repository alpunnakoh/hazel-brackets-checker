const fs = require("fs");
const name = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + name);
const stack = [];
const out = [];
let ok = true;
for (let i = 0; i < data.length; i++) {
  const c = data[i];
  if (c === 10) {
    out.push(ok && stack.length === 0 ? "true" : "false");
    stack.length = 0;
    ok = true;
  } else if (c === 40 || c === 91 || c === 123) {
    stack.push(c);
  } else if (c === 41 || c === 93 || c === 125) {
    const top = stack.pop();
    if (top !== c - 1 && top !== c - 2) ok = false;
  }
}
fs.writeFileSync("/output/" + name.replace(".in", ".out"), out.join("\n") + "\n");
