#!/usr/bin/env node
// Collects examples for a job - pictures, film frames, sounds, 3D, texts - so that agents can LOOK at them and the user can open one page.
//   node examples.mjs find image|sound|3d "<words>"        free search, no account
//   node examples.mjs game "<name or Steam number>"        screenshots and trailers of a game
//   node examples.mjs images <page address>                pictures inside an article
//   node examples.mjs add <folder> --page <link> --title "..." --good "..." --take "..." [--kind picture|video|sound|3d|2d|text] [--file <link, or a file the user loaded>] [--licence "..."] [--from 12 --to 18]
//   node examples.mjs load <folder> --page <link> --save "what to save there" --why "what it is worth"   for the user to fetch, at the end of index.html
//   node examples.mjs show <folder>                        what is in it; writes index.html again
// What others made is for looking only. It lies in <folder>/files, which git ignores.
import { mkdirSync, writeFileSync, readFileSync, existsSync, statSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, resolve, extname } from "node:path";

const UA = "examples-research/1.0", MAX = 40e6;
const die = (text) => { console.error(text); process.exit(1); };
const ask = (url) => fetch(url, { headers: { "user-agent": UA }, signal: AbortSignal.timeout(30_000) });
const json = async (url) => { const r = await ask(url); if (!r.ok) die(`${new URL(url).host} answered ${r.status}. Try another source.`); return r.json(); };

// A site that does not want programs is left alone.
const rules = new Map();
async function allowed(address) {
  const u = new URL(address);
  if (!/^https?:$/.test(u.protocol)) die("Only http and https addresses.");
  if (!rules.has(u.origin)) {
    const text = await ask(u.origin + "/robots.txt").then((r) => (r.ok ? r.text() : ""), () => "");
    const groups = []; let agents = null, open = false;
    for (const line of text.split(/\r?\n/)) {
      const m = /^\s*(user-agent|allow|disallow)\s*:\s*([^#]*)/i.exec(line); if (!m) continue;
      const key = m[1].toLowerCase(), value = m[2].trim();
      if (key === "user-agent") { if (!open) { agents = { names: [], list: [] }; groups.push(agents); open = true; } agents.names.push(value.toLowerCase()); }
      else if (agents) { open = false; if (value) agents.list.push({ yes: key === "allow", value }); }
    }
    const own = groups.filter((g) => g.names.some((n) => n === "claude-user" || n === "claudebot"));
    rules.set(u.origin, (own.length ? own : groups.filter((g) => g.names.includes("*"))).flatMap((g) => g.list));
  }
  const path = u.pathname + u.search;
  const hit = rules.get(u.origin).filter(({ value }) => new RegExp("^" + value.replace(/[.+?^{}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\\?\$$/, "$")).test(path))
    .sort((a, b) => b.value.length - a.value.length || b.yes - a.yes)[0];
  return !hit || hit.yes;
}
async function open(address) {
  if (!(await allowed(address))) die(`${new URL(address).host} does not want programs there. Keep the link, the user can open it themselves.`);
  const r = await ask(address);
  if (!r.ok) die(`${new URL(address).host} answered ${r.status}. Do not go around it: keep the link or take another example.`);
  return r;
}

async function find(kind, words) {
  const q = encodeURIComponent(words); let rows;
  if (kind === "3d") rows = (await json(`https://api.sketchfab.com/v3/search?type=models&count=12&q=${q}`)).results.map((x) => ({
    title: x.name, page: x.viewerUrl, file: x.thumbnails.images.sort((a, b) => b.width - a.width)[0]?.url, licence: x.isDownloadable ? x.license?.label ?? "see page" : "look only" }));
  else if (kind === "image" || kind === "sound") rows = (await json(`https://api.openverse.org/v1/${kind === "image" ? "images" : "audio"}/?page_size=12&q=${q}`)).results.map((x) => ({
    title: x.title, page: x.foreign_landing_url, file: x.url, licence: `${x.license} ${x.license_version ?? ""}`.trim() }));
  else die('find image|sound|3d "<words>"');
  if (!rows.length) console.log("Nothing found. Other words, or another source.");
  for (const r of rows) console.log(`- ${r.title} [${r.licence}]\n  --page ${r.page}\n  --file ${r.file}`);
}

async function game(name) {
  let id = name;
  if (!/^\d+$/.test(name)) {
    const { items } = await json(`https://store.steampowered.com/api/storesearch/?cc=us&l=english&term=${encodeURIComponent(name)}`);
    if (!items?.length) die("Steam does not know this name.");
    if (items.length > 1) console.log("Also found: " + items.slice(1, 5).map((i) => `${i.name} (${i.id})`).join(", "));
    id = items[0].id;
  }
  const d = (await json(`https://store.steampowered.com/api/appdetails?l=english&appids=${id}`))[id]?.data ?? die("No page for this number.");
  console.log(`${d.name}\n  --page https://store.steampowered.com/app/${id}/`);
  for (const s of d.screenshots ?? []) console.log(`picture  --file ${s.path_full}`);
  for (const m of d.movies ?? []) console.log(`video    --file ${m.hls_h264 ?? m.mp4?.max ?? m.dash_h264}   (${m.name})`);
}

async function images(address) {
  const html = await (await open(address)).text(), found = new Set();
  const keep = (link) => {
    if (/\.svg|avatar|logo|icon|sprite|pixel|favicon/i.test(link)) return;
    try { found.add(new URL(link.replace(/&amp;/g, "&"), address).href); } catch { /* no address */ }
  };
  for (const m of html.matchAll(/<(?:img|source)\b[^>]*>/gi))
    for (const a of m[0].matchAll(/\s(?:src|data-src|srcset)\s*=\s*["']([^"']+)["']/gi)) if (!a[1].startsWith("data:")) keep(a[1].trim().split(/,\s+/).pop().split(/\s+/)[0]);
  // many pages keep their pictures in data for scripts
  for (const m of html.replace(/\\u002F|\\\//gi, "/").matchAll(/https?:\/\/[^\s"'<>\\)]+?\.(?:jpe?g|png|webp|gif|mp4|webm)(?![\w.])/gi)) keep(m[0]);
  console.log([...found].slice(0, 40).join("\n") || "No pictures in the text of the page. It may load them later: look at it in the browser.");
}

const ff = (...args) => execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args], { stdio: ["ignore", "pipe", "pipe"], timeout: 150_000 });
const length = (src) => Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", src], { timeout: 60_000 }).toString().trim()) || 0;
const TYPES = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif", "image/avif": "avif", "audio/mpeg": "mp3", "audio/ogg": "ogg", "application/ogg": "ogg", "audio/wav": "wav", "audio/x-wav": "wav", "audio/flac": "flac", "video/mp4": "mp4", "video/webm": "webm" };

// Sixteen frames on one sheet, read from left to right: an agent sees a film only this way.
function frames(src, out, from, to) {
  const all = length(src), a = Number(from ?? 0), b = Number(to ?? all);
  if (!(b > a)) die("--to must be later than --from.");
  ff("-ss", String(a), "-t", String(b - a), "-i", src, "-an", "-vf", `fps=${16 / (b - a)},scale=480:-2,tile=4x4`, "-frames:v", "1", out);
  return `16 frames from ${a.toFixed(1)} to ${b.toFixed(1)} s, one every ${((b - a) / 16).toFixed(2)} s`;
}

async function fetchFile(address, dir, base, o) {
  const put = (ext) => join(dir, "files", `${base}.${ext}`);
  if (!/^https?:/i.test(address)) {
    const ext = extname(address).slice(1).toLowerCase().replace("jpeg", "jpg"), type = Object.keys(TYPES).find((k) => TYPES[k] === ext);
    if (!existsSync(address)) die(`There is no file ${address}.`);
    if (!type) die(`.${ext} is not a picture, sound or film. Make a picture of it first (a 3D file: render it in Blender).`);
    return keep(readFileSync(address), type, ext, put, base, o);
  }
  if (/\.(m3u8|mpd)(\?|$)/i.test(address)) {
    if (!(await allowed(address))) die("This site does not want programs there.");
    return { look: `files/${base}.jpg`, note: frames(address, put("jpg"), o.from, o.to) };
  }
  const r = await open(address), type = (r.headers.get("content-type") ?? "").split(";")[0].trim();
  const ext = TYPES[type] ?? die(`This is ${type || "of unknown kind"}, not a picture, sound or film. For pictures inside a page: images <address>.`);
  if (Number(r.headers.get("content-length") ?? 0) > MAX) die("Larger than 40 MB. Keep the link.");
  const data = Buffer.from(await r.arrayBuffer()); if (data.length > MAX) die("Larger than 40 MB. Keep the link.");
  return keep(data, type, ext, put, base, o);
}

function keep(data, type, ext, put, base, o) {
  writeFileSync(put(ext), data);
  if (type.startsWith("video")) return { look: `files/${base}.jpg`, play: `files/${base}.${ext}`, note: frames(put(ext), put("jpg"), o.from, o.to) };
  if (/audio|ogg/.test(type)) {
    ff("-i", put(ext), "-lavfi", "showspectrumpic=s=1000x400:legend=1", put("png"));
    return { look: `files/${base}.png`, play: `files/${base}.${ext}`, note: `${length(put(ext)).toFixed(1)} s; the picture shows its frequencies over time` };
  }
  if (ext === "webp" || ext === "avif") { ff("-i", put(ext), "-frames:v", "1", put("png")); rmSync(put(ext)); return { look: `files/${base}.png` }; }
  return { look: `files/${base}.${ext}` };
}

const read = (dir) => (existsSync(join(dir, "examples.json")) ? JSON.parse(readFileSync(join(dir, "examples.json"), "utf8")) : []);
const loads = (dir) => (existsSync(join(dir, "loads.json")) ? JSON.parse(readFileSync(join(dir, "loads.json"), "utf8")) : []);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
function write(dir, list) {
  mkdirSync(join(dir, "files"), { recursive: true });
  writeFileSync(join(dir, ".gitignore"), "files/\n");
  writeFileSync(join(dir, "examples.json"), JSON.stringify(list, null, 1) + "\n");
  const wanted = loads(dir), wish = wanted.length ? `<h1>The user loads (${wanted.length})</h1><ol>${wanted.map((e) => `<li><a href="${esc(e.page)}" target="_blank" rel="noreferrer">${esc(e.save)}</a> <span class="k">${esc(e.why)}</span></li>`).join("\n")}</ol>` : "";
  const card = (e) => `<article>${e.look ? `<a href="${esc(e.look)}"><img src="${esc(e.look)}" alt="${esc(e.title)}" loading="lazy"></a>` : ""}${e.play ? (/\.(mp4|webm)$/.test(e.play) ? `<video controls src="${esc(e.play)}"></video>` : `<audio controls src="${esc(e.play)}"></audio>`) : ""}
<h2>${e.id} · ${esc(e.title)}</h2><p class="k">${esc(e.kind)} · ${esc(e.licence)}</p><p><b>Good:</b> ${esc(e.good)}</p><p><b>We take:</b> ${esc(e.take)}</p>${e.note ? `<p class="k">${esc(e.note)}</p>` : ""}<a href="${esc(e.page)}" target="_blank" rel="noreferrer">Open the original</a></article>`;
  writeFileSync(join(dir, "index.html"), `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Examples</title>
<style>body{margin:0;padding:24px;background:#16171a;color:#e9e7e2;font:16px/1.5 system-ui}main{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(420px,100%),1fr));gap:24px}article{background:#212327;padding:16px;border-radius:8px}img,video,audio{width:100%;border-radius:4px}h2{font-size:18px;margin:12px 0 0}p{margin:6px 0}.k{color:#a9a69e;font-size:14px}a{color:#9ec5ff}</style>
<h1>Examples (${list.length})</h1><p class="k">Made by others, only for looking. Nothing of it goes into our work without a fitting licence.</p><main>${list.map(card).join("\n")}</main>${wish}</html>\n`);
}

async function add(folder, o) {
  for (const k of ["page", "title", "good", "take"]) if (!o[k]) die(`--${k} is missing.`);
  if (!/^https?:\/\//.test(o.page)) die("--page must be the address where the user can open it.");
  const dir = resolve(folder), list = read(dir), id = `E${Math.max(0, ...list.map((e) => Number(e.id.slice(1)))) + 1}`;
  const base = `${id}-${o.title.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40)}`;
  mkdirSync(join(dir, "files"), { recursive: true });
  let got = {};
  if (o.file) got = await fetchFile(o.file, dir, base, o);
  else if (/^https?:\/\/((www|m)\.)?(youtube\.com|youtu\.be)\//.test(o.page)) {
    const y = await json(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(o.page)}`);
    got = { ...(await fetchFile(y.thumbnail_url, dir, base, {})), note: `"${y.title}" by ${y.author_name}. Only its cover picture is here, nobody has watched it.` };
  }
  const kind = o.kind ?? (/16 frames/.test(got.note) || /youtu/.test(o.page) ? "video" : /frequencies/.test(got.note ?? "") ? "sound" : got.look ? "picture" : "text");
  const e = { id, kind, title: o.title, page: o.page, licence: o.licence ?? "look only", good: o.good, take: o.take, ...got };
  write(dir, [...list, e]);
  console.log(`${id} added (${kind}).${e.look ? ` Look at it: ${join(dir, e.look)}` : " Nothing to look at, only the link."}${e.note ? `\n${e.note}` : ""}`);
}

const [cmd, a, ...rest] = process.argv.slice(2), o = {};
const flags = cmd === "add" || cmd === "load" ? rest : [];
for (let i = 0; i < flags.length; i += 2) { if (!flags[i].startsWith("--") || flags[i + 1] === undefined) die(`Not understood: ${flags[i]}`); o[flags[i].slice(2)] = flags[i + 1]; }
if (cmd === "find" && rest[0]) await find(a, rest.join(" "));
else if (cmd === "game" && a) await game([a, ...rest].join(" "));
else if (cmd === "images" && a) await images(a);
else if (cmd === "add" && a) await add(a, o);
else if (cmd === "load" && a) {
  for (const k of ["page", "save", "why"]) if (!o[k]) die(`--${k} is missing.`);
  if (!/^https?:\/\//.test(o.page)) die("--page must be an address.");
  const dir = resolve(a), list = [...loads(dir), { page: o.page, save: o.save, why: o.why }];
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "loads.json"), JSON.stringify(list, null, 1) + "\n");
  write(dir, read(dir));
  console.log(`For the user to load: ${list.length}`);
} else if (cmd === "show" && a) {
  const dir = resolve(a), list = read(dir); if (!list.length) die("No examples there.");
  write(dir, list);
  for (const e of list) console.log(`${e.id} ${e.kind} · ${e.title} [${e.licence}]\n  good: ${e.good}\n  take: ${e.take}\n  ${e.look ? `look: ${join(dir, e.look)}${statSync(join(dir, e.look), { throwIfNoEntry: false }) ? "" : " (missing here)"}` : "link only"}\n  ${e.page}`);
  for (const e of loads(dir)) console.log(`the user loads: ${e.save} - ${e.page}`);
  console.log(`For the user: ${join(dir, "index.html")}`);
} else die("find | game | images | add | load | show - the head of this file shows how.");
