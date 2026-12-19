import { readFileSync } from "node:fs";

const msgPath = process.argv[2];
if (!msgPath) {
  console.error("Usage: node scripts/check-commit-msg.ts <commit-msg-file>");
  process.exit(1);
}

const raw = readFileSync(msgPath, "utf8");
const lines = raw
  .split("\n")
  .filter((line) => !line.startsWith("#"))
  .join("\n")
  .trim();

const header = lines.split("\n")[0]?.trim() ?? "";

const conventionalRe =
  /^(feat|fix|chore|docs|refactor|test|perf|build|ci|style|revert)(\([a-z0-9._/-]+\))?!?: \S.*$/;
const mergeRe = /^Merge /;

if (!conventionalRe.test(header) && !mergeRe.test(header)) {
  console.error(
    `Commit rejected: header must follow Conventional Commits (e.g. "feat(api): add health route").\nGot: "${header}"`,
  );
  process.exit(1);
}

const aiPatterns: RegExp[] = [
  /co-authored-by:.*\b(claude|anthropic|openai|chatgpt|gpt|copilot|cursor|gemini|antigravity|codex|ai|bot)\b/i,
  /\bgenerated (with|by)\b/i,
  /🤖/,
];

for (const pattern of aiPatterns) {
  if (pattern.test(lines)) {
    console.error("Commit rejected: AI attribution or generated-by trailers are forbidden.");
    process.exit(1);
  }
}
