import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

function read(file) {
  return fs.readFileSync(path.join(root, file), "utf8");
}

const agentYaml = read("agent.yaml");
const soul = read("SOUL.md");
const rules = read("RULES.md");

const name = agentYaml.match(/^name:\s*(.+)$/m)?.[1] ?? "unknown";
const version = agentYaml.match(/^version:\s*"?([^"\n]+)"?$/m)?.[1] ?? "unknown";
const preferredModel =
  agentYaml.match(/^preferred_model:\s*(.+)$/m)?.[1] ?? "unknown";
const skillPaths = [...agentYaml.matchAll(/^\s*-\s+(skills\/.+)$/gm)].map(
  (match) => match[1]
);

console.log(`Agent: ${name}`);
console.log(`Version: ${version}`);
console.log(`Preferred model: ${preferredModel}`);
console.log("");
console.log("Skills:");
for (const skill of skillPaths) {
  console.log(`- ${skill}`);
}
console.log("");
console.log("Soul promise:");
console.log(
  soul
    .split("\n")
    .find((line) => line.trim() && !line.startsWith("#") && !line.startsWith("##")) ?? ""
);
console.log("");
console.log("Rules snapshot:");
for (const line of rules.split("\n")) {
  if (/^\d+\./.test(line)) {
    console.log(line);
  }
}
