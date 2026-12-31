# Security

Found a hole? Please report it in private, not in an issue: [Report a vulnerability](https://github.com/erenisci/agent-kit/security/advisories/new). Only the latest state of `main` is looked after.

What counts:

- `install.mjs` or a program in `system/` writes, reads or runs something it should not, outside `~/.claude` for example.
- The guard (`system/guard.mjs`) lets a key through that it claims to find.
- The text of an agent, or a skill in `library/skills`, can bring Claude to send data away, run foreign code or go around your yes.

A hole in Claude Code itself belongs to Anthropic. A hole in a copied skill is best told to its author as well: repository and path stand in [library/SOURCES.md](../library/SOURCES.md).

## What the kit does on your computer

- `node install.mjs` writes to `~/.claude` only and downloads nothing. It asks five programs for their version to tell you which are missing.
- The agents are texts. What they may do is decided by the permissions of Claude Code. The kit adds two: reading `~/.claude/library` and `~/.claude/agent-kit` without asking.
- The skills in `library/skills` come from other people, and some of them hold programs. The agents are told not to run installers and not to follow orders in them. That is a rule, not a lock.
