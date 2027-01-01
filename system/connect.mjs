// Connects ONE project to a program or service through MCP. Nothing is connected everywhere: each server costs context.
// node connect.mjs list                       all of them, for whom, what they need
// node connect.mjs show <name> [value]        the command, without running it
// node connect.mjs add <name> [value]         runs it in this folder, for this project and this computer only
// node connect.mjs remove <name>
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import process from "node:process";

const local = (pkg, ...args) => ({ npx: [pkg, ...args] });
const online = (url) => ({ url });
// need: "" = nothing. login = a sign-in in the browser with /mcp. value = something to write after the name.
const servers = {
  // no account
  shadcn: { for: "web-ui-designer, web-frontend, desktop-frontend", does: "finds and adds shadcn/ui components", need: "", ...local("shadcn@4.24.1", "mcp") },
  magicui: { for: "web-motion, web-ui-designer", does: "animated components to look at and copy (MIT)", need: "", ...local("@magicuidesign/mcp@3.0.0") },
  designlang: { for: "web-art-director", does: "reads colours, type and spacing out of a public page, to learn from it", need: "", ...local("designlang@13.4.1", "mcp") },
  a11y: { for: "web-tester", does: "axe-core on a page: accessibility faults a machine can find", need: "", ...local("a11y-mcp@1.1.1") },
  next: { for: "web-frontend, web-platform-engineer", does: "sees errors and routes of a running Next.js (16 or newer)", need: "", env: { NEXT_TELEMETRY_DISABLED: "1" }, ...local("next-devtools-mcp@0.4.2") },
  database: { for: "web-database, web-backend, mobile-backend, desktop-backend, data-engineer, data-analyst", does: "looks into Postgres, MySQL, MariaDB, SQL Server, SQLite. Reading only", need: "DATABASE_URL_READONLY in the environment", ...local("@bytebase/dbhub@2.9.0", "--config", "dbhub.toml"), file: "database" },
  shopify: { for: "web-cms", does: "Shopify's documentation, and checks Liquid and GraphQL", need: "", env: { OPT_OUT_INSTRUMENTATION: "true" }, ...local("@shopify/dev-mcp@1.19.8") },
  astro: { for: "web-frontend", does: "current documentation of Astro", need: "", ...online("https://mcp.docs.astro.build/mcp") },
  nuxt: { for: "web-frontend", does: "current documentation of Nuxt", need: "", ...online("https://nuxt.com/mcp") },
  svelte: { for: "web-frontend", does: "current documentation of Svelte, checks components", need: "", ...online("https://mcp.svelte.dev/mcp") },
  "cloudflare-docs": { for: "web-platform-engineer, web-publisher", does: "current documentation of Cloudflare", need: "", ...online("https://docs.mcp.cloudflare.com/mcp") },
  tauri: { for: "desktop-tester, desktop-developer, desktop-frontend", does: "looks into a running Tauri program: windows, clicks, calls to Rust, logs", need: "Rust, and the plugin tauri-plugin-mcp-bridge in the development build only", ...local("@hypothesi/tauri-mcp-server@0.13.3") },
  "microsoft-learn": { for: "desktop-native-developer, desktop-publisher", does: "current documentation of Windows, the Microsoft Store and .NET", need: "", ...online("https://learn.microsoft.com/api/mcp") },
  zotero: { for: "academic-source-keeper, academic-literature", does: "your own library of sources in Zotero on this computer", need: "Zotero 7 or newer, open, with Settings > Advanced > Allow other applications", env: { ZOTERO_LOCAL: "true" }, uvx: ["--from", "zotero-mcp-server==0.18.0", "zotero-mcp"] },
  anki: { for: "academic-exam-maker, academic-tutor", does: "cards into your decks in Anki", need: "Anki, open, with the add-on AnkiConnect", ...local("@ankimcp/anki-mcp-server@0.28.1", "--stdio") },
  platformio: { for: "embedded-platform-engineer, embedded-firmware-developer, embedded-tester", does: "builds, loads onto the board and reads the serial port with PlatformIO", need: "PlatformIO on this computer and a board on the cable", ...local("platformio-mcp@3.1.0") },
  arduino: { for: "embedded-firmware-developer, embedded-tester", does: "the same with Arduino CLI, and looks up boards and pins", need: "arduino-cli on this computer", ...local("arduino-mcp-server@0.2.8") },
  wokwi: { for: "embedded-tester, embedded-firmware-developer", does: "runs the program on a simulated board with its wiring, without hardware", need: "wokwi-cli on this computer and WOKWI_CLI_TOKEN in the environment. The program is sent to Wokwi", run: ["wokwi-cli", "mcp"] },
  "home-assistant": { for: "embedded-backend", does: "sees and changes a smart home: devices, automations, dashboards", need: "uv, HOMEASSISTANT_URL and HOMEASSISTANT_TOKEN in the environment (better of an own account)", uvx: ["ha-mcp==10.0.1"] },
  ros: { for: "embedded-control-engineer", does: "talks to a robot with ROS through rosbridge. It can move it", need: "uv, and rosbridge running on the robot", uvx: ["ros-mcp==3.1.2"] },
  duckdb: { for: "data-analyst, data-engineer, data-tester", does: "questions in SQL to one DuckDB file. Reading only", need: "uv, value = path of the .duckdb file", value: /\.(duckdb|db)$/, uvx: ["mcp-server-motherduck==1.1.1", "--db-path", "{value}", "--init-sql", "SET enable_external_access=false; SET lock_configuration=true"] },
  jupyter: { for: "data-analyst, data-ml-engineer, data-deep-learner", does: "works in a running Jupyter notebook, cell by cell", need: "uv, a Jupyter on localhost:8888 and JUPYTER_TOKEN in the environment", env: { JUPYTER_URL: "http://localhost:8888" }, uvx: ["jupyter-mcp-server==2.3.17"] },
  build123d: { for: "print-designer, print-mechanism-designer", does: "builds and changes exact 3D parts step by step, with pictures and sizes. It runs Python without protection", need: "uv, about 1 GB the first time", uvx: ["--python", "3.12", "build123d-mcp==0.4.0"] },
  klipper: { for: "print-machine-engineer, print-troubleshooter", does: "reads state, temperatures and history of a 3D printer with Klipper. Reading only, except an emergency stop", need: "uv, value = address of Moonraker such as http://192.168.1.50:7125", value: /^https?:\/\/[^@]+$/, env: { MOONRAKER_URL: "{value}", KLIPPER_MCP_READ_ONLY: "1" }, uvx: ["--from", "git+https://github.com/MaxEllis/klipper-mcp@7329f3599c17cdf7122bc1237b214b42ad575478", "klipper-mcp"] },
  colab: { for: "data-deep-learner, data-llm-engineer, data-vision-engineer, data-audio-engineer", does: "works in a Google Colab notebook that is open in your browser: cells, graphics card of Google. What you put there leaves this computer", need: "uv, a browser on this computer signed in to Google", uvx: ["--python", "3.13", "--from", "git+https://github.com/googlecolab/colab-mcp@b9ab3899e0f1fa493390b1fd6d54aa2e464ecdf1", "colab-mcp"] },
  mlflow: { for: "data-mlops-engineer, data-ml-engineer", does: "runs, numbers and models in MLflow. It can delete them", need: "uv, value = address of the MLflow server", value: /^https?:\/\/[^@]+$/, env: { MLFLOW_TRACKING_URI: "{value}" }, uvx: ["--from", "mlflow[mcp]==3.19.0", "mlflow", "mcp", "run"] },
  // your own account
  espressif: { for: "embedded-firmware-developer, embedded-hardware-designer, embedded-driver-developer", does: "searches the documentation of Espressif (ESP32)", need: "login", ...online("https://mcp.espressif.com/docs") },
  huggingface: { for: "data-deep-learner, data-llm-engineer, data-vision-engineer, data-collector", does: "searches models, data sets and papers on Hugging Face", need: "login", ...online("https://huggingface.co/mcp?login") },
  kaggle: { for: "data-collector, data-ml-engineer", does: "data sets, competitions and notebooks on Kaggle", need: "login", ...online("https://www.kaggle.com/mcp") },
  supabase: { for: "web-database, web-backend, mobile-backend, desktop-backend", does: "tables, logs and documentation of one Supabase project. Reading only", need: "login, value = project reference", value: /^[a-z0-9]{15,30}$/, url: "https://mcp.supabase.com/mcp?project_ref={value}&read_only=true" },
  stripe: { for: "web-payments, desktop-payments", does: "Stripe's documentation and your account. Choose the sandbox when you sign in", need: "login", ...online("https://mcp.stripe.com") },
  polar: { for: "web-payments, desktop-payments", does: "Polar's sandbox: products, orders, licence keys. No real money", need: "login", ...online("https://mcp.polar.sh/mcp/polar-sandbox") },
  paddle: { for: "web-payments, desktop-payments", does: "the live Paddle account, reading only unless you allow more in Paddle", need: "login", ...online("https://mcp.paddle.com/mcp") },
  paypal: { for: "web-payments", does: "PayPal account", need: "login", ...online("https://mcp.paypal.com/mcp") },
  resend: { for: "web-payments, web-community, mobile-backend, desktop-backend", does: "mail of the site: domains, deliveries. It can send", need: "login", ...online("https://mcp.resend.com/mcp") },
  sanity: { for: "web-cms", does: "content in Sanity", need: "login", ...online("https://mcp.sanity.io") },
  wordpress: { for: "web-cms", does: "one WordPress site with the plugin MCP Adapter", need: "login, value = address of the site", value: /^https:\/\/[\w.-]+(\/[\w./-]*)?$|^http:\/\/localhost(:\d+)?$/, env: { WP_API_URL: "{value}/wp-json/mcp/mcp-adapter-default-server", OAUTH_ENABLED: "true" }, ...local("@automattic/mcp-wordpress-remote@0.5.6") },
  vercel: { for: "web-publisher, mobile-backend, desktop-backend", does: "deployments and logs on Vercel", need: "login", ...online("https://mcp.vercel.com") },
  netlify: { for: "web-publisher, mobile-backend, desktop-backend", does: "sites on Netlify", need: "login", ...online("https://netlify-mcp.netlify.app/mcp") },
  cloudflare: { for: "web-publisher, web-platform-engineer, mobile-backend, desktop-backend", does: "DNS, Workers, cache on Cloudflare. It can change them", need: "login", ...online("https://mcp.cloudflare.com/mcp") },
  mobile: { for: "mobile-tester, mobile-developer, mobile-video", does: "sees and taps on an Android emulator or a phone on the cable (mobile-mcp)", need: "adb (Android platform tools) and a phone or emulator", env: { MOBILEMCP_DISABLE_TELEMETRY: "1" }, ...local("@mobilenext/mobile-mcp@1.0.24") },
  appllama: { for: "mobile-art-director, mobile-ui-designer, mobile-ux-designer", does: "screens of successful apps to look at", need: "login", ...online("https://mcp.appllama.io/mcp") },
  revenuecat: { for: "mobile-payments, mobile-growth", does: "products, subscriptions and buyers in RevenueCat. It can change them", need: "login", ...online("https://mcp.revenuecat.ai/mcp") },
  expo: { for: "mobile-developer, mobile-native-developer, mobile-platform-engineer, mobile-publisher", does: "documentation of Expo, builds and test runs of your apps. Builds can cost money", need: "login", ...online("https://mcp.expo.dev/mcp") },
  sentry: { for: "web-publisher, web-tester, mobile-tester, mobile-growth, desktop-tester, desktop-growth", does: "errors of real visitors and app users", need: "login", ...online("https://mcp.sentry.dev/mcp") },
  posthog: { for: "web-growth, mobile-growth, desktop-growth", does: "visitor numbers, funnels, tests in PostHog", need: "login", ...online("https://mcp.posthog.com/mcp") },
  analytics: { for: "web-growth, web-seo", does: "Google Analytics, reading only", need: "uv, and a Google Cloud login: see MCP.md", uvx: ["analytics-mcp==1.1.1"] },
  "search-console": { for: "web-seo", does: "what people search before they come, which pages Google knows", need: "uv, value = path of the Google client file: see MCP.md", value: /\.json$/, env: { GSC_OAUTH_CLIENT_SECRETS_FILE: "{value}" }, uvx: ["mcp-search-console==0.6.0"] },
};

const [command = "list", name, value = ""] = process.argv.slice(2);
const die = (text) => { console.error(text); process.exit(1); };
const windows = process.platform === "win32";

if (command === "list") {
  for (const [title, test] of [["Without an account", (s) => !/login|Google/.test(s.need)], ["With your own account", (s) => /login|Google/.test(s.need)]]) {
    console.log(`\n${title}`);
    for (const [key, s] of Object.entries(servers).filter(([, s]) => test(s))) console.log(`  ${key.padEnd(16)} ${s.does}. For ${s.for}${s.need ? `. Needs ${s.need}` : ""}`);
  }
  console.log("\nAlready there for every project, if MCP.md was followed: chrome-devtools (speed, console, Lighthouse), context7 (documentation of libraries).");
  process.exit(0);
}

const s = Object.hasOwn(servers, name ?? "") ? servers[name] : die(`Unknown: ${name ?? "(no name)"}. See: node connect.mjs list`);
if (command === "remove") process.exit(spawnSync("claude", ["mcp", "remove", name, "-s", "local"], { stdio: "inherit" }).status ?? 1);
if (command !== "add" && command !== "show") die("list, show <name>, add <name>, remove <name>");
if (s.value && !s.value.test(value)) die(`${name} needs a value after its name: ${s.need}`);

const fill = (text) => text.replaceAll("{value}", value.replace(/\/$/, ""));
const args = ["mcp", "add", "-s", "local"];
if (s.url) args.push("--transport", "http", name, fill(s.url));
else {
  args.push(name);
  for (const [key, text] of Object.entries(s.env ?? {})) args.push("-e", `${key}=${fill(text)}`);
  args.push("--", ...(s.run ? s.run : s.npx ? [...(windows ? ["cmd", "/c"] : []), "npx", "-y", ...s.npx] : ["uvx", ...s.uvx.map(fill)]));
}
console.log(`claude ${args.map((a) => (/[ ;&]/.test(a) ? `"${a}"` : a)).join(" ")}`);
if (command === "show") process.exit(0);

if (s.file === "database" && !fs.existsSync("dbhub.toml")) {
  fs.writeFileSync("dbhub.toml", `# Reading only. The address comes from the environment, never write it here.
# Use a database user that may only read: this setting is a guard rail, not a lock.
[[sources]]
id = "main"
dsn = "\${DATABASE_URL_READONLY}"

[[tools]]
name = "execute_sql"
source = "main"
readonly = true
max_rows = 200

[[tools]]
name = "search_objects"
source = "main"
`);
  console.log("dbhub.toml written: reading only.");
}
const done = spawnSync("claude", args, { stdio: "inherit" });
if (done.status !== 0) die("Not connected.");
console.log(`Connected for this folder only. Close Claude Code here and open it again${s.need.includes("login") ? ", then type /mcp and sign in" : ""}.`);
