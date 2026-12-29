// Status line: shows how much of the plan is used and saves it, so that slow mode knows when to pause.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

let input = "";
for await (const chunk of process.stdin) input += chunk;
let data = {};
try {
  data = JSON.parse(input);
} catch {}
const windows = { "5h": data.rate_limits?.five_hour, "7d": data.rate_limits?.seven_day };
const known = Object.entries(windows).filter(([, w]) => typeof w?.used_percentage === "number");
if (known.length) {
  const time = (seconds) => new Date(seconds * 1000).toISOString();
  const usage = Object.fromEntries(known.map(([k, w]) => [k, { usedPercent: w.used_percentage, resetsAt: w.resets_at ? time(w.resets_at) : null }]));
  try {
    fs.writeFileSync(path.join(os.homedir(), ".claude", "agent-kit", "usage.json"), JSON.stringify({ savedAt: new Date().toISOString(), ...usage }));
  } catch {}
}
console.log([data.model?.display_name, ...known.map(([k, w]) => `${k} ${Math.round(w.used_percentage)}%`)].filter(Boolean).join(" | "));
