import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

const requiredFiles = [
  "agent.yaml",
  "SOUL.md",
  "RULES.md",
  "README.md",
  "AGENTS.md",
  "skills/time-travel/SKILL.md",
  "skills/self-reflect/SKILL.md",
  "skills/propose-pr/SKILL.md",
  "examples/demo-script.md"
];

const errors = [];

for (const file of requiredFiles) {
  if (!fs.existsSync(path.join(root, file))) {
    errors.push(`Missing required file: ${file}`);
  }
}

const agentPath = path.join(root, "agent.yaml");
if (fs.existsSync(agentPath)) {
  const agentYaml = fs.readFileSync(agentPath, "utf8");
  for (const field of [
    "spec_version",
    "name",
    "version",
    "description",
    "preferred_model",
    "skills",
    "tags"
  ]) {
    const pattern = new RegExp(`^${field}:`, "m");
    if (!pattern.test(agentYaml)) {
      errors.push(`agent.yaml is missing field: ${field}`);
    }
  }
}

const rulesPath = path.join(root, "RULES.md");
if (fs.existsSync(rulesPath)) {
  const rules = fs.readFileSync(rulesPath, "utf8");
  if (!rules.includes("prior behavior") || !rules.includes("current behavior")) {
    errors.push(
      "RULES.md should explicitly distinguish prior behavior from current behavior"
    );
  }
}

const proposePath = path.join(root, "skills/propose-pr/SKILL.md");
if (fs.existsSync(proposePath)) {
  const propose = fs.readFileSync(proposePath, "utf8");
  if (!propose.toLowerCase().includes("reviewable")) {
    errors.push("propose-pr skill should describe reviewable self-improvement");
  }
}

if (errors.length > 0) {
  console.error("TimeClaw validation failed:\n");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("TimeClaw validation passed.");
console.log(`Checked ${requiredFiles.length} required files and core agent constraints.`);
