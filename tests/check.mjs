// node tests/check.mjs: does the kit fit together? Changes nothing. Ends with code 1 if something is broken.
import { readFileSync as r, readdirSync as d, existsSync as e, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { homedir } from 'node:os'
import { fileURLToPath } from 'node:url'
const root = join(dirname(fileURLToPath(import.meta.url)), '..'), at = (...p) => join(root, ...p)
const bad = [], hint = []
const files = Object.fromEntries(d(at('agents'), { recursive: true }).filter(f => f.endsWith('.md')).map(f => [f.replace(/^.*[\\/]/, '').slice(0, -3), at('agents', f)]))
const agents = Object.keys(files)
const ownSkills = d(at('skills')).filter(f => e(at('skills', f, 'SKILL.md')))
const lib = d(at('library/skills')).filter(f => statSync(at('library/skills', f)).isDirectory())
const shelves = d(at('library')).filter(f => f.endsWith('.md') && !['SOURCES.md', 'NOTICES.md'].includes(f)).map(f => f.slice(0, -3))
const text = {}
for (const a of agents) text['agents/' + a + '.md'] = r(files[a], 'utf8')
for (const s of ownSkills) text['skills/' + s + '/SKILL.md'] = r(at('skills', s, 'SKILL.md'), 'utf8')
text['brain.md'] = r(at('brain.md'), 'utf8')
const brain = text['brain.md']
for (const a of agents) {
  const t = text['agents/' + a + '.md'], head = t.split(/^---$/m)[1] ?? ''
  if (!head.includes('name: ' + a)) bad.push(`${a}: name in the head differs from the file`)
  if (!/description: .{40,}/.test(head)) bad.push(`${a}: no useful description`)
  if (/^description: [^"'\n]*: /m.test(head)) bad.push(`${a}: a colon and a space inside the description, strict readers refuse the whole head`)
  if (!brain.includes('`' + a + '`')) bad.push(`${a}: brain.md never names it, so the lead will not choose it`)
  for (const s of (head.match(/skills:\n((?: +- .+\n)+)/)?.[1] ?? '').match(/[\w-]+$/gm) ?? [])
    if (!ownSkills.includes(s)) bad.push(`${a}: loads the skill ${s}, which does not exist`)
  for (const m of t.matchAll(/Shel(?:f|ves): ([^\n]*?)(?:\.|\n)/g))
    for (const [, s] of m[1].replace(/\([^)]*\)/g, '').matchAll(/`([a-z0-9-]+)`/g))
      if (!s.includes('--') && !shelves.includes(s)) bad.push(`${a}: shelf ${s} does not exist`)
  const words = t.split(/\s+/).length
  if (words > 700) hint.push(`${a}: ${words} words, long`)
}
for (const [f, t] of Object.entries(text))
  for (const [, s] of t.matchAll(/`?\b([a-z0-9]+(?:-[a-z0-9]+)*--[a-z0-9-]+[a-z0-9])\b/g))
    if (!lib.includes(s)) bad.push(`${f}: names the library skill ${s}, which does not exist`)
// a name in backticks that looks like an agent of ours but is none
const gone = ['ai-developer', 'data-analyst', 'developer', 'devops', 'promoter', 'review-ai', 'review-code', 'review-research', 'review-design', 'security-scanner', 'tester', 'tool-maker', 'storyteller', 'artist-2d', 'modeler-3d', 'ui-designer', 'sound-designer', 'review-game', 'performance-engineer', 'publisher', 'community-manager', 'video-maker', 'game-localizer', 'game-trailer', 'game-storyteller', 'game-modeler-3d', 'game-animator', 'game-programmer', 'game-engine-programmer', 'game-network-programmer', 'game-npc-ai'].filter(a => !files[a] && !shelves.includes(a))
for (const [f, t] of Object.entries(text)) for (const g of gone) if (new RegExp('(^|[^\\w-])' + g + '($|[^\\w-])', 'm').test(g.includes('-') ? t : t.replace(/[^`]*(`[^`]*`)|[^`]+$/g, '$1 '))) bad.push(`${f}: names ${g}, which is not here`)
for (const [f, t] of Object.entries(text)) for (const [, g] of t.matchAll(/`((?:game|web|mobile|desktop|academic|embedded|data|print)-[a-z0-9-]+)`/g)) if (!files[g] && !shelves.includes(g)) bad.push(`${f}: names ${g}, which is not here`)
// a connection an agent counts on must exist in system/connect.mjs, or be one that MCP.md sets up for every project
const connect = r(at('system/connect.mjs'), 'utf8'), everywhere = ['chrome-devtools', 'context7', 'krita', 'inkscape', 'blender']
for (const a of agents) for (const m of text['agents/' + a + '.md'].matchAll(/Connections?: ([^\n]*?)\.(?:\s|$)/g)) for (const [, c] of m[1].matchAll(/`([a-z0-9-]+)`/g))
  if (!everywhere.includes(c) && !new RegExp('^  "?' + c + '"?: \\{', 'm').test(connect)) bad.push(`${a}: connection ${c} is not in connect.mjs`)
const usedShelves = new Set(Object.values(text).join('\n').match(/`[a-z0-9-]+`/g).map(x => x.slice(1, -1)))
for (const s of shelves) if (!usedShelves.has(s)) hint.push(`shelf ${s}: nobody uses it`)
const onShelf = new Set()
for (const s of shelves)
  for (const [, n] of r(at('library', s + '.md'), 'utf8').matchAll(/^\| ([a-z0-9-]+--[a-z0-9-]+)/gm)) {
    onShelf.add(n)
    if (!lib.includes(n)) bad.push(`shelf ${s}: ${n} does not exist`)
  }
const sources = r(at('library/SOURCES.md'), 'utf8')
for (const f of ['NOTICES.md', 'licenses/MIT.txt', 'licenses/GPL-2.0.txt', 'licenses/Apache-2.0.txt', 'licenses/BSD-3-Clause.txt', 'licenses/ST-SLA0044.txt']) if (!e(at('library', f))) bad.push(`library/${f}: missing, the copied skills may not be passed on without it`)
for (const n of lib) {
  if (!onShelf.has(n)) hint.push(`${n}: on no shelf, nobody will find it`)
  if (!sources.includes(n)) bad.push(`${n}: no origin in SOURCES.md`)
  if (![n, ...d(at('library/skills', n)).map(f => n + '/' + f)].some(f => e(at('library/skills', f, 'SKILL.md')))) bad.push(`${n}: no SKILL.md`)
  if (!d(at('library/skills', n)).some(f => /licen[sc]e|copying|notice/i.test(f))) (e(at('library/NOTICES.md')) && r(at('library/NOTICES.md'), 'utf8').includes(n) ? [] : hint).push(`${n}: no licence file in its folder`)
}
const there = join(homedir(), '.claude/agents')
for (const a of agents) if (!e(join(there, a + '.md')) || r(join(there, a + '.md'), 'utf8') !== text['agents/' + a + '.md']) bad.push(`${a}: installed version differs, run node install.mjs`)
console.log(`${agents.length} agents, ${ownSkills.length} own skills, ${lib.length} library skills, ${shelves.length} shelves`)
console.log(bad.length ? 'BROKEN\n- ' + bad.join('\n- ') : 'Nothing broken.')
if (hint.length) console.log(`Hints (${hint.length})\n- ` + hint.slice(0, 40).join('\n- '))
process.exit(bad.length ? 1 : 0)
