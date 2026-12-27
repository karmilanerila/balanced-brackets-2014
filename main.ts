import { readFileSync } from "node:fs";
const input = readFileSync(0, "utf8");
const lines = input.split("\n");
if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
const out: string[] = new Array(lines.length);
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const stack: number[] = [];
  let ok = true;
  for (let j = 0; j < line.length; j++) {
    const c = line.charCodeAt(j);
    if (c === 40) stack.push(41);
    else if (c === 91) stack.push(93);
    else if (c === 123) stack.push(125);
    else if (c === 41 || c === 93 || c === 125) {
      if (stack.pop() !== c) { ok = false; break; }
    }
  }
  out[i] = ok && stack.length === 0 ? "true" : "false";
}
process.stdout.write(out.join("\n") + (out.length ? "\n" : ""));
