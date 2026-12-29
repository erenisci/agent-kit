// Opens Krita or Blender for an agent when nobody is at the computer, and waits until its MCP connection answers.
//   node program.mjs open krita     says "already open" or "opened"
//   node program.mjs close krita    closes it only if this script opened it, and never by force
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";

const programFiles = process.env.ProgramFiles || "C:\\Program Files";
const newest = (folder, exe) => {
  if (!fs.existsSync(folder)) return undefined;
  const versions = fs.readdirSync(folder).sort((a, b) => b.localeCompare(a, "en", { numeric: true }));
  return versions.map((v) => path.join(folder, v, exe)).find((file) => fs.existsSync(file));
};
const programs = {
  krita: { exe: () => process.env.KRITA_PATH || path.join(programFiles, "Krita (x64)", "bin", "krita.exe"), args: ["--nosplash"], port: 5679 },
  blender: { exe: () => process.env.BLENDER_PATH || newest(path.join(programFiles, "Blender Foundation"), "blender.exe"), args: [], port: 9876 },
};

const [action, name] = process.argv.slice(2);
const program = programs[name];
if (!program || !["open", "close"].includes(action)) {
  console.error("Use: node program.mjs open|close krita|blender");
  process.exit(2);
}
if (process.platform !== "win32") {
  console.error("Only for Windows. Open the program by hand.");
  process.exit(2);
}

const note = path.join(os.tmpdir(), `agent-kit-${name}.pid`);
const image = `${name}.exe`;
const running = (filter) => execFileSync("tasklist", ["/NH", "/FO", "CSV", "/FI", `IMAGENAME eq ${image}`, ...(filter ? ["/FI", filter] : [])], { encoding: "utf8" }).toLowerCase().includes(`"${image}"`);
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const answers = () => new Promise((done) => {
  const socket = net.connect({ host: "127.0.0.1", port: program.port, timeout: 1000 });
  const end = (result) => { socket.destroy(); done(result); };
  socket.once("connect", () => end(true)).once("error", () => end(false)).once("timeout", () => end(false));
});

if (action === "open") {
  const open = running();
  if (!open) {
    const exe = program.exe();
    if (!exe || !fs.existsSync(exe)) {
      console.error(`${name} was not found. Set ${name.toUpperCase()}_PATH to its .exe.`);
      process.exit(1);
    }
    const child = spawn(exe, program.args, { detached: true, stdio: "ignore" });
    child.unref();
    fs.writeFileSync(note, String(child.pid));
  }
  for (let i = 0; i < 90; i += 1) {
    if (await answers()) {
      console.log(open ? `${name}: already open, it is not yours to close` : `${name}: opened, connection answers. Close it when you are done.`);
      process.exit(0);
    }
    await wait(1000);
  }
  console.error(`${name} is open, but its connection does not answer on port ${program.port}. Is the add-on turned on, or does a question wait on the screen?`);
  process.exit(1);
}

const pid = fs.existsSync(note) ? fs.readFileSync(note, "utf8").trim() : "";
if (!/^\d+$/.test(pid) || !running(`PID eq ${pid}`)) {
  console.log(`${name}: not opened by this script, left alone`);
  process.exit(0);
}
try {
  execFileSync("taskkill", ["/PID", pid], { stdio: "ignore" });
} catch {}
for (let i = 0; i < 20; i += 1) {
  if (!running(`PID eq ${pid}`)) {
    fs.rmSync(note, { force: true });
    console.log(`${name}: closed`);
    process.exit(0);
  }
  await wait(1000);
}
console.error(`${name} is still open, probably because something is not saved. Save it and close again.`);
process.exit(1);
