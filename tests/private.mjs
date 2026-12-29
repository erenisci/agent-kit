// Looks for personal things in everything that would go to a repository. Run: node tests/private.mjs
// Your own words stand in ~/.claude/agent-kit/private-words.txt, one a line. That file stays on your computer.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const git = (...args) => spawnSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 });
const listed = git("ls-files", "-z", "--cached", "--others", "--exclude-standard");
if (listed.status !== 0) {
  console.error("Not a git repository, so nobody can say what would be published. Run: git init");
  process.exit(1);
}
const files = [...new Set(listed.stdout.split("\0").filter(Boolean))].filter((f) => fs.existsSync(path.join(root, f)));

const escape = (word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const whole = (word) => new RegExp(`(?<![\\p{L}\\p{N}])${escape(word)}(?![\\p{L}\\p{N}])`, "iu");
const list = path.join(os.homedir(), ".claude", "agent-kit", "private-words.txt");
const own = fs.existsSync(list) ? fs.readFileSync(list, "utf8").split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#")) : [];
const mail = git("config", "user.email").stdout.trim();
const rules = [
  ...[os.userInfo().username, mail, ...own].filter(Boolean).map((word) => ["your private word", whole(word)]),
  ["a home folder", /[A-Z]:[\\/]+Users[\\/]+(?!(you|demo|data|example|name|user|username|me|public|<|%|\$|\{|\.))[\w.-]+/i],
  ["a key", /\b(gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{40,}|sk-ant-[\w-]{20,}|AKIA(?!\w*EXAMPLE)[0-9A-Z]{16}|AIza[\w-]{35}|xox[abprs]-[\w-]{20,})/],
  ["a private key", /-----BEGIN [A-Z ]*PRIVATE KEY-----\s+[A-Za-z0-9+/=]{40}/],
];
const never = /^(work|docs\/private|tests\/core|\.claude)\/|(^|\/)(\.env[^/]*|me\.md|git-identity\.md|private-words\.txt|settings(\.local)?\.json|usage\.json|installed\.json|[^/]*\.(bak|pem))$/;

// A licence and the owner in the address of the repository are meant to be public.
const publicOnPurpose = (file, line) => /^(LICENSE|NOTICE)/.test(file) && /copyright/i.test(line);
const found = [];
for (const file of files) {
  if (never.test(file)) found.push(`${file}: this file never belongs in the repository`);
  for (const [what, rule] of rules) if (rule.test(file)) found.push(`${file}: ${what} in the name`);
  const text = fs.readFileSync(path.join(root, file), "utf8");
  if (text.includes("\0")) continue;
  const lines = text.split("\n");
  for (const [what, rule] of rules) {
    if (!rule.test(text)) continue;
    lines.forEach((line, i) => { if (rule.test(line) && !publicOnPurpose(file, line)) found.push(`${file}:${i + 1}: ${what}`); });
  }
}
console.log(`${files.length} files looked at, ${own.length} private words${own.length ? "" : " (no list yet, only general rules)"}.`);
if (found.length) {
  console.error(`${found.slice(0, 60).join("\n")}\n${found.length} places. Nothing may be committed.`);
  process.exit(1);
}
console.log("Nothing personal found.");
