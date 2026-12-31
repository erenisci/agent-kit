// Stops a commit that carries a key or something personal. Works for any git project, on this computer only.
// node guard.mjs add public|private   put it into this project. public: keys, private words, home folders. private: only keys
// node guard.mjs check [public]       look at all files now, before the guard is put in or a project is published
// node guard.mjs history [public]     look at everything that was ever committed: it goes along when you push
// node guard.mjs allow <word>         a word that may stand in this project, or file:<path>
// node guard.mjs status | remove
// Your own words: ~/.claude/agent-kit/private-words.txt, one a line. It never says what it found, only where.
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const START = "# agent-kit guard: start", END = "# agent-kit guard: end";
const run = (root, args, input) => spawnSync("git", args, { cwd: root, input, encoding: input === undefined ? "utf8" : "buffer", maxBuffer: 1 << 30 });
const text = (root, ...args) => run(root, args).stdout.trim();
const escape = (word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const whole = (word) => new RegExp(`(?<![\\p{L}\\p{N}])${escape(word)}(?![\\p{L}\\p{N}])`, "iu");

const keys = [
  ["a key", /\b(gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{40,}|glpat-[\w-]{20,}|npm_[A-Za-z0-9]{36}|sk-ant-[\w-]{20,}|sk-proj-[\w-]{20,}|hf_[A-Za-z0-9]{30,}|[sr]k_live_[A-Za-z0-9]{20,}|whsec_[A-Za-z0-9+/]{30,}|sb_secret_[\w-]{20,}|sbp_[a-f0-9]{40}|re_[A-Za-z0-9]{8}_[A-Za-z0-9]{20,}|GOCSPX-[\w-]{20,}|AKIA(?!\w*EXAMPLE)[0-9A-Z]{16}|AIza[\w-]{35}|xox[abprs]-[\w-]{20,}|\d{8,10}:AA[\w-]{33})/],
  ["a private key", /-----BEGIN [A-Z ]*PRIVATE KEY-----\s*(\\n)?[A-Za-z0-9+/=]{40}|^-----BEGIN [A-Z ]*PRIVATE KEY-----\s*$/],
];
const home = ["a home folder", /[A-Z]:[\\/]+Users[\\/]+(?!(you|demo|data|example|name|user|username|me|public|<|%|\$|\{|\.))[\w.-]+/i];
const secretFile = /(^|\/)(\.env(?!\.(example|sample|template)$)[^/]*|[^/]*\.(pem|p8|p12|pfx|jks|keystore)|id_(rsa|ed25519|ecdsa)|client_secret[^/]*\.json|private-words\.txt|git-identity\.md)$/i;
// A licence is meant to name its owner.
const publicOnPurpose = (file, line) => /^(LICENSE|NOTICE)/.test(file) && /copyright/i.test(line);

export function rulesFor(root, mode) {
  const allowed = text(root, "config", "--get-all", "agentkit.allow").split("\n").filter(Boolean);
  const list = path.join(os.homedir(), ".claude", "agent-kit", "private-words.txt");
  const own = fs.existsSync(list) ? fs.readFileSync(list, "utf8").split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#")) : [];
  const words = [...new Set([os.userInfo().username, text(root, "config", "user.email"), ...own])].filter((w) => w && !allowed.some((a) => a.toLowerCase() === w.toLowerCase()));
  // An allowed name may hold another private word, so it is taken out of the line first. Never for keys.
  const free = allowed.filter((a) => !a.startsWith("file:")).map((a) => new RegExp(whole(a).source, "giu"));
  return {
    words: own.length,
    hit: (rule, line) => rule.test(keys.some(([, key]) => key === rule) ? line : free.reduce((l, a) => l.replace(a, " "), line)),
    skip: new Set(allowed.filter((a) => a.startsWith("file:")).map((a) => a.slice(5).replaceAll("\\", "/"))),
    list: mode === "public" ? [...words.map((w) => ["your private word", whole(w)]), home, ...keys] : keys,
  };
}

function look(file, content, rules, extra, found) {
  if (rules.skip.has(file)) return;
  if (secretFile.test(file) || extra?.test(file)) found.push(`${file}: this file never belongs in the repository`);
  for (const [what, rule] of rules.list) if (rules.hit(rule, file)) found.push(`${file}: ${what} in the name`);
  if (content === null || content.includes("\0")) return;
  const lines = content.split("\n");
  for (const [what, rule] of rules.list) lines.forEach((line, i) => { if (rule.test(line) && rules.hit(rule, line) && !publicOnPurpose(file, line)) found.push(`${file}:${i + 1}: ${what}`); });
}

// Every file that git would take, as it lies on the disk.
export function checkAll(root, mode, extra) {
  const listed = run(root, ["ls-files", "-z", "--cached", "--others", "--exclude-standard"]);
  if (listed.status !== 0) throw new Error("Not a git repository, so nobody can say what would be published. Run: git init");
  const files = [...new Set(listed.stdout.split("\0").filter(Boolean))].filter((f) => fs.existsSync(path.join(root, f)) && fs.statSync(path.join(root, f)).isFile());
  const rules = rulesFor(root, mode), found = [];
  for (const file of files) look(file, fs.readFileSync(path.join(root, file), "utf8"), rules, extra, found);
  return { files: files.length, words: rules.words, found };
}

// Exactly what goes into this commit, also if the file on the disk is already another one.
export function checkStaged(root, mode, extra) {
  const files = run(root, ["diff", "--cached", "--name-only", "-z", "--diff-filter=ACMRT"]).stdout.split("\0").filter(Boolean);
  const rules = rulesFor(root, mode), found = [];
  if (files.length) {
    const out = run(root, ["cat-file", "--batch"], Buffer.from(files.map((f) => `:${f}\n`).join(""))).stdout;
    let at = 0;
    for (const file of files) {
      const end = out.indexOf(10, at), head = out.toString("utf8", at, end), size = /^\w+ blob (\d+)$/.exec(head)?.[1];
      at = end + 1;
      if (size === undefined) { look(file, null, rules, extra, found); if (/ (commit|tree|tag) (\d+)$/.test(head)) at += Number(RegExp.$2) + 1; continue; }
      look(file, out.toString("utf8", at, at + Number(size)), rules, extra, found);
      at += Number(size) + 1;
    }
  }
  return { files: files.length, words: rules.words, found };
}

async function checkHistory(root, mode) {
  const rules = rulesFor(root, mode), found = new Set();
  const git = spawn("git", ["-c", "core.quotepath=off", "log", "--all", "-p", "-U0", "--no-color", "--no-ext-diff", "--no-textconv", "--format=%x01%h"], { cwd: root, stdio: ["ignore", "pipe", "inherit"] });
  const ended = new Promise((done) => git.on("close", done));
  let commit = "", file = "", commits = 0, header = false;
  for await (const line of readline.createInterface({ input: git.stdout })) {
    if (line[0] === "\x01") { commit = line.slice(1); commits += 1; continue; }
    if (line.startsWith("diff --git ")) { header = true; continue; }
    if (header && line.startsWith("+++ ")) {
      file = line.slice(4).replace(/^b\//, "").replace(/\t$/, "");
      if (secretFile.test(file) && !rules.skip.has(file)) found.add(`${commit} ${file}: this file never belongs in the repository`);
      continue;
    }
    if (line.startsWith("@@")) { header = false; continue; }
    if (header || line[0] !== "+" || rules.skip.has(file)) continue;
    for (const [what, rule] of rules.list) if (rule.test(line) && rules.hit(rule, line.slice(1)) && !publicOnPurpose(file, line)) found.add(`${commit} ${file}: ${what}`);
  }
  if ((await ended) !== 0) throw new Error("git could not read the history.");
  return { files: commits, words: rules.words, found: [...found] };
}

export function report({ files, words, found }, mode, unit = "files") {
  const which = mode === "public" ? `${words} private words${words ? "" : " (no list yet, only general rules)"}` : "keys only";
  if (!found.length) { console.log(`${files} ${unit} looked at, ${which}.\nNothing personal found.`); return 0; }
  console.error(`${files} ${unit} looked at, ${which}.\n${found.slice(0, 60).join("\n")}\n${found.length} places. ${unit === "files" ? "Nothing may be committed." : "Do not publish this history."}`);
  return 1;
}

async function main([command = "help", value]) {
  const root = text(process.cwd(), "rev-parse", "--show-toplevel");
  if (!root) throw new Error("Not a git project. Run: git init");
  const saved = text(root, "config", "--get", "agentkit.guard");
  const mode = ["public", "private"].includes(value) ? value : saved || "public";
  if (command === "check") return report(checkAll(root, mode), mode);
  if (command === "history") return report(await checkHistory(root, mode), mode, "commits");
  if (command === "hook") {
    const result = checkStaged(root, saved || "public");
    if (!result.found.length) return 0;
    report(result, saved || "public");
    console.error('Take it out. If it is meant to stand there: node "$HOME/.claude/agent-kit/guard.mjs" allow "<word>" or allow "file:<path>"');
    return 1;
  }
  if (command === "allow") {
    if (!value) throw new Error("allow <word> or allow file:<path>");
    run(root, ["config", "--add", "agentkit.allow", value]);
    console.log("Allowed in this project, on this computer only.");
    return 0;
  }
  const hook = path.resolve(root, text(root, "rev-parse", "--git-path", "hooks"), "pre-commit");
  const old = fs.existsSync(hook) ? fs.readFileSync(hook, "utf8") : "";
  const bare = old.replace(new RegExp(`${START}[\\s\\S]*?${END}\\n?`), "");
  if (command === "status") {
    console.log(old.includes(START) ? `Guard is in: ${saved}.` : "No guard in this project.");
    return 0;
  }
  if (command === "remove") {
    if (bare.replace(/^#!.*\n/, "").trim()) fs.writeFileSync(hook, bare);
    else if (old) fs.rmSync(hook);
    run(root, ["config", "--unset-all", "agentkit.guard"]);
    console.log("Guard taken out.");
    return 0;
  }
  if (command === "add") {
    if (!["public", "private"].includes(value)) throw new Error("add public (anybody can see the project) or add private (only you)");
    if (text(root, "config", "--get", "core.hooksPath")) throw new Error(`This project keeps its hooks in a folder of its own (core.hooksPath). Add this line there by hand:\nnode "$HOME/.claude/agent-kit/guard.mjs" hook || exit 1`);
    if (bare && !/^#!.*\b(sh|bash)\b/.test(bare)) throw new Error("There is a pre-commit hook that is no shell script. Nothing was changed.");
    const [first, ...rest] = (bare || "#!/bin/sh\n").split("\n");
    fs.mkdirSync(path.dirname(hook), { recursive: true });
    fs.writeFileSync(hook, `${first}\n${START}\nnode "$HOME/.claude/agent-kit/guard.mjs" hook || exit 1\n${END}\n${rest.join("\n")}`, { mode: 0o755 });
    run(root, ["config", "agentkit.guard", value]);
    console.log(`Guard is in: ${value}. What is there already:`);
    return report(checkAll(root, value), value);
  }
  throw new Error("add public|private, check, history, allow <word>, status, remove");
}

if (process.argv[1] && path.resolve(process.argv[1]).toLowerCase() === fileURLToPath(import.meta.url).toLowerCase())
  main(process.argv.slice(2)).then((code) => { process.exitCode = code; }, (error) => { console.error(error.message); process.exitCode = 1; });
