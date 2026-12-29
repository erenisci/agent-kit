// Scans a web application on this computer with ZAP (free, https://www.zaproxy.org) and writes one report.
// node webscan.mjs http://localhost:3000 --out <folder> [--active] [--minutes 5] [--header "Name: value"]
// Without --active it only visits pages and reads the answers. --active also sends test requests:
// only against a test copy with invented data. Any address that is not this computer is refused.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const fail = (message) => {
  console.error(message);
  process.exit(1);
};
const args = process.argv.slice(2);
const option = (name) => {
  const at = args.indexOf(`--${name}`);
  return at < 0 ? undefined : args[at + 1];
};
if (!args[0] || args[0].startsWith("--")) fail("Use: node webscan.mjs <http://localhost:port> --out <folder> [--active] [--minutes 5] [--header \"Name: value\"]");
let url;
try {
  url = new URL(args[0]);
} catch {
  fail(`Not an address: ${args[0]}`);
}
if (!/^https?:$/.test(url.protocol) || !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) fail(`Refused: ${url.host} is not this computer. Only localhost is scanned.`);
const out = option("out");
if (!out) fail("--out <folder> is missing.");
const active = args.includes("--active");
const minutes = Number(option("minutes") ?? 5);
if (!(minutes >= 1 && minutes <= 60)) fail("--minutes must be 1 to 60.");

const tools = path.join(os.homedir(), "Tools");
const home = process.env.ZAP_PATH ?? (fs.existsSync(tools) ? fs.readdirSync(tools).filter((n) => /^ZAP_\d/.test(n)).sort().map((n) => path.join(tools, n)).pop() : undefined);
const jar = home && fs.existsSync(home) && fs.readdirSync(home).find((n) => /^zap-.*\.jar$/.test(n));
if (!jar) fail("ZAP not found. Unpack the cross-platform zip from https://www.zaproxy.org/download/ into ~/Tools, or set ZAP_PATH.");
try {
  await fetch(url, { signal: AbortSignal.timeout(10_000), redirect: "manual" });
} catch (error) {
  fail(`${url.href} does not answer: ${error.cause?.code ?? error.message}. Start the test copy first.`);
}

const folder = path.resolve(out);
fs.mkdirSync(folder, { recursive: true });
const root = url.origin.replace(/[.[\]]/g, "\\$&");
const jobs = [];
const header = option("header");
if (header) {
  const [, name, value] = header.match(/^([^:]+):\s*(.+)$/) ?? fail("--header needs \"Name: value\".");
  jobs.push({ type: "replacer", parameters: { deleteAllRules: true }, rules: [{ description: "login", url: `${root}.*`, matchType: "req_header", matchString: name, matchRegex: false, replacementString: value }] });
}
jobs.push({ type: "spider", parameters: { context: "app", url: url.href, maxDuration: minutes, threadCount: 2 } });
jobs.push({ type: "passiveScan-wait", parameters: { maxDuration: minutes } });
if (active) jobs.push({ type: "activeScan", parameters: { context: "app", maxScanDurationInMins: minutes, delayInMs: 20, threadPerHost: 2 }, policyDefinition: { defaultStrength: "Low", defaultThreshold: "Medium" } });
jobs.push({ type: "report", parameters: { template: "traditional-json", reportDir: folder, reportFile: "webscan.json" } });
jobs.push({ type: "report", parameters: { template: "traditional-html", reportDir: folder, reportFile: "webscan.html" } });
const plan = { env: { contexts: [{ name: "app", urls: [url.origin], includePaths: [`${root}.*`] }], parameters: { failOnError: true, progressToStdout: true } }, jobs };

// The plan can hold a login header, so it lives in a private folder and is deleted. ZAP keeps nothing between runs.
const work = fs.mkdtempSync(path.join(os.tmpdir(), "webscan-"));
const report = path.join(folder, "webscan.json");
fs.rmSync(report, { force: true });
let run;
try {
  const planFile = path.join(work, "plan.yaml");
  fs.writeFileSync(planFile, JSON.stringify(plan));
  run = spawnSync("java", ["-Xmx1g", "-jar", path.join(home, jar), "-cmd", "-silent", "-dir", path.join(work, "home"), "-autorun", planFile], { cwd: home, encoding: "utf8", timeout: (minutes * 3 + 3) * 60_000, maxBuffer: 1 << 28 });
} finally {
  fs.rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 });
}
const log = `${run.stdout ?? ""}${run.stderr ?? ""}`;
if (!fs.existsSync(report)) fail(`ZAP made no report (${run.error?.message ?? `exit ${run.status}`}).\n${log.split("\n").filter((l) => /error|warn|Job/i.test(l)).slice(-15).join("\n")}`);
const found = log.match(/spider found (\d+) URLs/i)?.[1];
const sites = [JSON.parse(fs.readFileSync(report, "utf8")).site ?? []].flat();
const alerts = sites.flatMap((s) => s.alerts ?? []).sort((a, b) => b.riskcode - a.riskcode);
console.log(`${active ? "Active" : "Passive"} scan of ${url.origin}: ${found ?? "?"} addresses visited, ${alerts.length} kinds of findings.`);
if (Number(found ?? 0) < 2) console.log("! Almost nothing was visited. A page built by JavaScript or behind a login needs --header or another starting address.");
for (const a of alerts) console.log(`- ${a.riskdesc}: ${a.name} (${a.count}x), e.g. ${a.instances?.[0]?.method} ${a.instances?.[0]?.uri}`);
console.log(`Report: ${path.join(folder, "webscan.html")}`);
