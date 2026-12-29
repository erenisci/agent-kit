// Versions of the ready-made skills: see what is new, take it, go back, or keep an old one for a single project.
// node kit.mjs status [skill|repo] | diff <skill> [commit] | update <skill> [commit] | rollback <skill> | pin <skill|agent> | unpin <skill|agent>
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const claudeDir = path.join(os.homedir(), ".claude");
const library = path.join(claudeDir, "library");
const kitDir = path.join(claudeDir, "agent-kit");
const cache = path.join(os.tmpdir(), "agent-kit-repos");
const sourcesFile = path.join(library, "sources.json");
const [command = "help", name, wanted] = process.argv.slice(2);

const fail = (message) => {
  console.error(message);
  process.exit(1);
};
const readSources = () => JSON.parse(fs.readFileSync(sourcesFile, "utf8"));
const saveSources = (data) => fs.writeFileSync(sourcesFile, JSON.stringify(data, null, 1));
const git = (repo, ...args) => execFileSync("git", ["-C", repo, ...args], { encoding: "utf8", maxBuffer: 1 << 28 }).trim();
const skillDir = (key) => path.join(library, "skills", key);

// Clones with the history but without file contents, which are fetched only when needed.
const fetched = new Map();
function openRepo(repo) {
  if (fetched.has(repo)) return fetched.get(repo);
  const dir = path.join(cache, repo.replace("/", "_"));
  if (fs.existsSync(path.join(dir, ".git"))) git(dir, "fetch", "-q", "origin");
  else {
    fs.mkdirSync(cache, { recursive: true });
    execFileSync("git", ["clone", "-q", "--filter=blob:none", "--no-checkout", `https://github.com/${repo}`, dir]);
  }
  fetched.set(repo, dir);
  return dir;
}

function source(key) {
  const entry = readSources()[key];
  if (!entry) fail(`Unknown skill "${key}". Names are the folders in ${path.join(library, "skills")}.`);
  return entry;
}

const target = (dir, commit) => git(dir, "rev-parse", "--verify", `${commit || "origin/HEAD"}^{commit}`);

function status() {
  const all = Object.entries(readSources()).filter(([key, s]) => !name || key.includes(name) || s.repo.includes(name));
  if (!all.length) fail(`Nothing matches "${name}".`);
  let current = 0;
  const lines = [];
  for (const repo of new Set(all.map(([, s]) => s.repo))) {
    let dir;
    try {
      dir = openRepo(repo);
    } catch {
      lines.push(`${repo}: CANNOT REACH, gone or renamed? Our copy still works.`);
      continue;
    }
    for (const [key, s] of all.filter(([, x]) => x.repo === repo)) {
      try {
        const log = git(dir, "log", "--format=%as", `${s.commit}..origin/HEAD`, "--", s.path).split("\n").filter(Boolean);
        if (log.length) lines.push(`${key}: ${log.length} newer changes, last ${log[0]}`);
        else current += 1;
      } catch {
        lines.push(`${key}: our commit is no longer in the history of ${repo}. Compare by hand.`);
      }
    }
  }
  console.log([...lines, `${current} of ${all.length} have no newer version.`].join("\n"));
}

function diff() {
  const s = source(name);
  const dir = openRepo(s.repo);
  const to = target(dir, wanted);
  console.log(git(dir, "log", "--format=%h %as %s", `${s.commit}..${to}`, "--", s.path));
  console.log(git(dir, "diff", "--stat", s.commit, to, "--", s.path));
  console.log(git(dir, "diff", s.commit, to, "--", s.path));
}

const skippedFolders = new Set([".git", "node_modules", "evals", "tests", "test", "demos", "gallery", "__pycache__", "videos", ".github", ".claude", ".claude-plugin", "fuzz", "site", "benchmarks", "changelog.d"]);
const media = /\.(png|jpe?g|gif|webp|mp4|mov|wav|mp3|pdf|zip|woff2|ttf|otf|psd)$/i;

function update() {
  const sources = readSources();
  const s = source(name);
  const dir = openRepo(s.repo);
  const to = target(dir, wanted);
  if (to === s.commit) return console.log(`${name} is already at ${to.slice(0, 7)}.`);
  const work = fs.mkdtempSync(path.join(os.tmpdir(), "agent-kit-"));
  try {
    git(dir, "worktree", "prune");
    git(dir, "worktree", "add", "-q", "--detach", work, to);
    const from = path.join(work, s.path);
    // A folder of skills that use each other's scripts is kept as one entry.
    const holdsSkill = (folder) => fs.existsSync(path.join(folder, "SKILL.md"));
    if (!fs.existsSync(from) || !(holdsSkill(from) || fs.readdirSync(from).some((n) => holdsSkill(path.join(from, n))))) fail(`${s.path} has no SKILL.md in ${to.slice(0, 7)}. It was moved or removed. Nothing was changed.`);
    const fresh = `${skillDir(name)}.new`;
    fs.rmSync(fresh, { recursive: true, force: true });
    fs.cpSync(from, fresh, {
      recursive: true,
      filter: (file) => {
        const info = fs.lstatSync(file);
        if (info.isSymbolicLink()) return false;
        if (info.isDirectory()) return file === from || !skippedFolders.has(path.basename(file));
        return !(media.test(file) && info.size > 150_000);
      },
    });
    for (const file of s.without ?? []) fs.rmSync(path.join(fresh, file), { recursive: true, force: true });
    const isLicence = (file) => /^licen[cs]e/i.test(file);
    if (!fs.readdirSync(fresh).some(isLicence)) {
      const own = fs.readdirSync(work).find(isLicence);
      if (own) fs.copyFileSync(path.join(work, own), path.join(fresh, "LICENSE"));
    }
    keepOld(name, s.commit);
    fs.rmSync(skillDir(name), { recursive: true, force: true });
    fs.renameSync(fresh, skillDir(name));
  } finally {
    try {
      git(dir, "worktree", "remove", "--force", work);
    } catch {
      fs.rmSync(work, { recursive: true, force: true });
    }
  }
  sources[name] = { ...s, commit: to, previous: s.commit };
  saveSources(sources);
  console.log(`${name}: ${s.commit.slice(0, 7)} -> ${to.slice(0, 7)}. Go back with: rollback ${name}`);
}

function keepOld(key, commit) {
  const old = path.join(kitDir, "old", key, commit);
  fs.rmSync(old, { recursive: true, force: true });
  fs.cpSync(skillDir(key), old, { recursive: true });
}

function rollback() {
  const sources = readSources();
  const s = source(name);
  const old = s.previous && path.join(kitDir, "old", name, s.previous);
  if (!old || !fs.existsSync(old)) fail(`No older copy of ${name} is kept.`);
  keepOld(name, s.commit);
  fs.rmSync(skillDir(name), { recursive: true, force: true });
  fs.cpSync(old, skillDir(name), { recursive: true });
  sources[name] = { ...s, commit: s.previous, previous: s.commit };
  saveSources(sources);
  console.log(`${name}: back to ${s.previous.slice(0, 7)}`);
}

// A copy inside the project wins over the shared one, so updates elsewhere do not touch it.
function places() {
  const agent = path.join(claudeDir, "agents", `${name}.md`);
  if (name && fs.existsSync(agent)) return [agent, path.resolve(".claude", "agents", `${name}.md`)];
  source(name);
  return [skillDir(name), path.resolve(".claude", "library", "skills", name)];
}

function pin() {
  const [from, to] = places();
  if (path.resolve(".") === os.homedir()) fail("Run this inside the project folder.");
  if (fs.existsSync(to)) fail(`Already kept in this project: ${to}`);
  fs.cpSync(from, to, { recursive: true });
  console.log(`This project keeps its own copy: ${to}`);
}

function unpin() {
  const [, to] = places();
  if (path.resolve(".") === os.homedir()) fail("Run this inside the project folder.");
  if (!fs.existsSync(to)) fail("This project has no copy of its own.");
  fs.rmSync(to, { recursive: true });
  console.log("This project uses the shared version again.");
}

const commands = { status, diff, update, rollback, pin, unpin };
if (!commands[command]) fail("Use: status [skill] | diff <skill> [commit] | update <skill> [commit] | rollback <skill> | pin <name> | unpin <name>");
if (command !== "status" && !name) fail(`"${command}" needs a name.`);
commands[command]();
