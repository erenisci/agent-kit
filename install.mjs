// Installs or updates the kit for the current user. Safe to run again.
// What you changed yourself is kept: only files that are still as we installed them are replaced.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const claudeDir = path.join(os.homedir(), ".claude");
const kitDir = path.join(claudeDir, "agent-kit");
const stamp = new Date().toISOString().replace(/[:.]/g, "-");
const read = (file) => fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
const hash = (text) => createHash("sha256").update(text).digest("hex");
const write = (file, text) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
};
// Backups must not end in .md, or Claude Code would load them as agents.
const backup = (file) => fs.copyFileSync(file, `${file}.${stamp}.bak`);

function readJson(file, fallback) {
  if (!fs.existsSync(file)) return fallback;
  try {
    return JSON.parse(read(file));
  } catch (error) {
    console.error(`Cannot read ${file}: ${error.message}\nNothing was changed.`);
    process.exit(1);
  }
}

// Read everything that can be broken before writing anything.
const settingsFile = path.join(claudeDir, "settings.json");
const settings = readJson(settingsFile, {});
const installedFile = path.join(kitDir, "installed.json");
const installed = readJson(installedFile, {});
const library = path.join(claudeDir, "library");
const oldSources = readJson(path.join(library, "sources.json"), {});
if (fs.existsSync(library) && !fs.existsSync(path.join(library, "SOURCES.md"))) {
  console.error(`${library} exists and is not ours. Rename it and start again.`);
  process.exit(1);
}

const count = {};
const attention = [];
// current: the text in place now, or null. put: writes the new text.
function place(key, current, next, put, file) {
  const last = installed[key];
  let result;
  if (current === null) {
    put(next);
    result = "created";
  } else if (current === next) result = "unchanged";
  else if (last && hash(current) === last) {
    put(next);
    result = "updated";
  } else if (last && hash(next) === last) {
    result = "kept your version";
  } else if (last) {
    write(path.join(kitDir, "new", `${key}.txt`), next);
    attention.push(`${key}: you changed it and we did too. Yours stays, ours is in agent-kit/new. Ask the upgrader to merge them.`);
    result = "both changed";
  } else {
    backup(file);
    put(next);
    result = "replaced, old copy kept as .bak";
  }
  installed[key] = hash(next);
  count[result] = (count[result] || 0) + 1;
}
const placeFile = (key, from, file) => place(key, fs.existsSync(file) ? read(file) : null, read(from), (text) => write(file, text), file);

// agents/<department>/<name>.md in the kit, all side by side in ~/.claude/agents
const agentFiles = fs.readdirSync(path.join(here, "agents"), { recursive: true }).filter((f) => f.endsWith(".md")).map((f) => path.join(here, "agents", f));
for (const file of agentFiles) placeFile(`agents/${path.basename(file)}`, file, path.join(claudeDir, "agents", path.basename(file)));
for (const name of fs.readdirSync(path.join(here, "system"))) placeFile(`system/${name}`, path.join(here, "system", name), path.join(claudeDir, "agent-kit", name));

// An agent that left the kit leaves the computer too. It is moved to agent-kit/old, not deleted.
for (const key of Object.keys(installed).filter((k) => k.startsWith("agents/"))) {
  if (agentFiles.some((file) => `agents/${path.basename(file)}` === key)) continue;
  const file = path.join(claudeDir, key);
  if (fs.existsSync(file)) {
    write(path.join(kitDir, "old", `${path.basename(file)}.${stamp}.bak`), read(file));
    fs.rmSync(file);
    count["taken out, copy in agent-kit/old"] = (count["taken out, copy in agent-kit/old"] || 0) + 1;
  }
  delete installed[key];
}
for (const skill of fs.readdirSync(path.join(here, "skills"))) {
  for (const name of fs.readdirSync(path.join(here, "skills", skill))) {
    placeFile(`skills/${skill}/${name}`, path.join(here, "skills", skill, name), path.join(claudeDir, "skills", skill, name));
  }
}

const memoryFile = path.join(claudeDir, "CLAUDE.md");
const marked = /<!-- agents:start -->[\s\S]*?<!-- agents:end -->/;
const memory = fs.existsSync(memoryFile) ? read(memoryFile) : "";
place("CLAUDE.md block", memory.match(marked)?.[0] ?? null, read(path.join(here, "brain.md")).trim(), (block) => {
  if (memory) backup(memoryFile);
  write(memoryFile, marked.test(memory) ? memory.replace(marked, () => block) : `${memory.trimEnd()}${memory.trim() ? "\n\n" : ""}${block}\n`);
}, memoryFile);
console.log(`files: ${Object.entries(count).map(([k, n]) => `${n} ${k}`).join(", ")}`);

// Your own settings for how agents run are never overwritten.
const studioFile = path.join(claudeDir, "rules", "studio.md");
if (!fs.existsSync(studioFile)) write(studioFile, read(path.join(here, "rules", "studio.md")));

// What is true of one person and one computer lives only here, never in the kit.
const meFile = path.join(claudeDir, "rules", "me.md");
if (!fs.existsSync(meFile)) {
  write(meFile, read(path.join(here, "rules", "me.example.md")));
  attention.push(`Fill in ${meFile}: who you are, your computer, your language.`);
}

// Skills that were updated or rolled back with kit.mjs stay as they are.
const newLibrary = `${library}.new`;
fs.rmSync(newLibrary, { recursive: true, force: true });
fs.cpSync(path.join(here, "library"), newLibrary, { recursive: true });
const sources = readJson(path.join(newLibrary, "sources.json"), {});
let kept = 0;
for (const [key, old] of Object.entries(oldSources)) {
  if (old.commit === old.kitCommit || !sources[key]) continue;
  const target = path.join(newLibrary, "skills", key);
  fs.rmSync(target, { recursive: true, force: true });
  fs.cpSync(path.join(library, "skills", key), target, { recursive: true });
  sources[key] = { ...old, kitCommit: sources[key].kitCommit };
  if (sources[key].commit === sources[key].kitCommit) delete sources[key].previous;
  kept += 1;
}
fs.writeFileSync(path.join(newLibrary, "sources.json"), JSON.stringify(sources, null, 1));
fs.rmSync(library, { recursive: true, force: true });
fs.renameSync(newLibrary, library);
console.log(`library: ${fs.readdirSync(path.join(library, "skills")).length} skills${kept ? `, ${kept} kept in the version you chose` : ""}`);

const before = JSON.stringify(settings);
// Off means: the lead can wait for an agent. It can still start agents in the background.
settings.env = { ...settings.env, CLAUDE_CODE_FORK_SUBAGENT: "0" };
const rules = ["Read(~/.claude/library/**)", "Read(~/.claude/agent-kit/**)"];
const allow = settings.permissions?.allow ?? [];
settings.permissions = { ...settings.permissions, allow: [...allow, ...rules.filter((r) => !allow.includes(r))] };
const usageScript = path.join(kitDir, "usage.mjs").replaceAll("\\", "/");
if (!settings.statusLine) settings.statusLine = { type: "command", command: `node "${usageScript}"` };
else if (!settings.statusLine.command?.includes("agent-kit/usage.mjs")) attention.push("You have a status line of your own. Slow mode then cannot see how much of the plan is used and does one job an hour.");
if (JSON.stringify(settings) !== before) {
  if (fs.existsSync(settingsFile)) backup(settingsFile);
  write(settingsFile, `${JSON.stringify(settings, null, 2)}\n`);
  console.log("settings.json: updated");
} else console.log("settings.json: unchanged");
write(installedFile, JSON.stringify(installed, null, 1));

// Tools are only checked. Installing them is your decision.
const win = process.platform === "win32";
const tools = [
  ["git --version", "upgrader and github-manager", "https://git-scm.com"],
  ["uvx --version", "research-papers and MCP servers", win ? "winget install astral-sh.uv" : "https://docs.astral.sh/uv"],
  ["playwright-cli --version", "reviewer and web-tester", "npm install -g @playwright/cli"],
  ["gh --version", "github-manager", win ? "winget install GitHub.cli" : "https://cli.github.com"],
  ["ffmpeg -version", "game-trailer, web-video and game-sound-designer", win ? "winget install Gyan.FFmpeg" : "https://ffmpeg.org/download.html"],
];
for (const [command, agent, how] of tools) {
  const found = spawnSync(command, { stdio: "ignore", shell: true }).status === 0;
  if (!found) attention.push(`${command.split(" ")[0]} is missing, needed by ${agent}. Install: ${how}`);
}
const plugins = readJson(path.join(claudeDir, "plugins", "installed_plugins.json"), {}).plugins ?? {};
if (!Object.keys(plugins).some((name) => name.startsWith("acta@"))) attention.push("The plugin acta is missing, needed for the documents of a project. In Claude Code: /plugin marketplace add erenisci/acta, then /plugin install acta@acta");
for (const line of attention) console.log(`! ${line}`);
console.log("Done. Close Claude Code completely and open it again.");
