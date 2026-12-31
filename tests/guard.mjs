// node tests/guard.mjs: does the guard find what it promises? Works in a throwaway folder, with invented keys and words.
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const guard = join(dirname(fileURLToPath(import.meta.url)), '../system/guard.mjs')
const base = mkdtempSync(join(tmpdir(), 'guard-')), home = join(base, 'home'), repo = join(base, 'repo')
const env = { ...process.env, HOME: home, USERPROFILE: home, GIT_CONFIG_GLOBAL: join(base, 'none'), GIT_CONFIG_NOSYSTEM: '1' }
const git = (...a) => { const r = spawnSync('git', a, { cwd: repo, env, encoding: 'utf8' }); if (r.status) throw new Error(a.join(' ') + '\n' + r.stderr); return r.stdout }
const ask = (...a) => { const r = spawnSync(process.execPath, [guard, ...a], { cwd: repo, env, encoding: 'utf8' }); return { code: r.status, out: r.stdout + r.stderr } }
const file = (name, content) => { mkdirSync(dirname(join(repo, name)), { recursive: true }); writeFileSync(join(repo, name), content) }
const commit = (message) => { git('add', '-A'); git('commit', '-qm', message) }
const key = 'ghp_' + 'a1B2c3D4'.repeat(5)
let bad = 0
const expect = (what, result, ...places) => {
  const ok = places.length ? result.code === 1 && places.every((p) => result.out.includes(p)) : result.code === 0
  if (!ok) { bad += 1; console.log(`FAILED: ${what}\n${result.out}`) } else console.log(`ok: ${what}`)
}
try {
  mkdirSync(join(home, '.claude/agent-kit'), { recursive: true }); mkdirSync(repo)
  writeFileSync(join(home, '.claude/agent-kit/private-words.txt'), 'Kırıkkale\nPlumtree\n')
  git('init', '-q', '-b', 'main'); git('config', 'user.name', 'Somebody'); git('config', 'user.email', 'somebody@example.com')
  file('a.txt', 'nothing here\n'); file('dot.png', Buffer.from([137, 80, 78, 71, 0, 0, 0, 1])); commit('start')
  expect('a clean project passes', ask('check', 'public'))
  expect('a clean history passes, own name and address included', ask('history', 'public'))

  file('plain.txt', `one\ntoken ${key}\n`); file('wide.txt', Buffer.from('\ufeffone\ntoken ' + key, 'utf16le')); file('bare.txt', Buffer.from('token ' + key, 'utf16le'))
  file('town.txt', 'KIRIKKALE\nkirikkale\nKırıkkale\n'); file('home.txt', 'C:' + '\\Users\\' + 'plum\\x\n')
  file('cert.p12', Buffer.from([48, 0, 1, 2])); file('sub/.env', Buffer.from('A=1\0'))
  const all = ['plain.txt:2', 'wide.txt:2', 'bare.txt:1', 'town.txt:1', 'town.txt:2', 'town.txt:3', 'home.txt:1', 'cert.p12', 'sub/.env']
  expect('all files as they are now', ask('check', 'public'), ...all)
  git('add', '-A')
  expect('what is about to be committed', ask('hook'), ...all)
  expect('private: keys only', ask('check', 'private'), 'plain.txt:2', 'wide.txt:2')
  if (/town|home\.txt/.test(ask('check', 'private').out)) { bad += 1; console.log('FAILED: private must not name words') }
  commit('add'); for (const f of ['plain.txt', 'wide.txt', 'bare.txt', 'town.txt', 'home.txt', 'cert.p12', 'sub/.env']) rmSync(join(repo, f)); commit('take out')
  expect('taken out again, still in the history', ask('history', 'public'), 'plain.txt', 'wide.txt', 'bare.txt', 'town.txt', 'home.txt', 'cert.p12', 'sub/.env')

  git('checkout', '-q', '--orphan', 'second'); commit('for plumtree'); git('branch', '-D', 'main')
  expect('a word in a commit message', ask('history', 'public'), 'its message')
  git('commit', '-q', '--amend', '-m', 'fine', '--author', 'Plumtree <x@example.com>')
  expect('a word in the author', ask('history', 'public'), 'its author')
  git('commit', '-q', '--amend', '-m', 'fine', '--reset-author'); expect('clean again', ask('history', 'public'))
  git('tag', '-a', 'v1', '-m', 'by Plumtree'); expect('a word in a tag', ask('history', 'public'), 'a tag')
  git('tag', '-d', 'v1'); file('b.txt', 'KIRIKKALE\n'); ask('allow', 'Kırıkkale'); expect('an allowed word may stand', ask('check', 'public'))
} finally { rmSync(base, { recursive: true, force: true }) }
console.log(bad ? `${bad} FAILED` : 'The guard keeps its promises.')
process.exit(bad ? 1 : 0)
