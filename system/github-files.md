---
summary: Every file GitHub knows and when a one-person project needs it, limits and commands. For github-manager. Also what was measured about being found. Source: docs/research/github-manager.md of the kit, 26 December 2026 and 1 January 2027.
---
# What GitHub knows

"Three locations" means `.github/`, then root, then `docs/`, the first one found is used. A README in `.github/` hides the one in the root. Stages: 0 private, 1 public, 2 used by strangers, 3 contributed to. Pages change: open docs.github.com when something depends on it.

| File | Place | What GitHub does | When | Noise when |
| - | - | - | - | - |
| `README.md` | three locations | Shown on the front page, cut after 500 KiB, outline made from headings | Always | never |
| `LICENSE` | root of each repository, no default possible | Shown and searchable. Without it nobody may copy, distribute or change the work, but others can view and fork a public one | Stage 1, as a decision by the user | never; "no open licence" is also a decision, write it in the README |
| `CONTRIBUTING.md` | three locations | Tab, sidebar link, link when an issue or pull request is opened | Stage 1, if help is welcome: one page with real commands. Otherwise two lines in the README | copied from a template |
| `CODE_OF_CONDUCT.md` | three locations | Counts in the community checklist | Stage 1, if help is welcome, and only with a contact address that is read | no address |
| `SECURITY.md` | three locations | Shown as security policy, linked in the security tab | Stage 2, if others install it or it handles data | a static page or a game jam project |
| `VULNERABILITY_REPORT.yml` | `.github/` | Own form for private reports | Only if reports arrive without the needed facts | nearly always |
| `SUPPORT.md` | three locations | Link when somebody opens an issue | When questions fill the issues and another place exists | one line in the README does it |
| `ACCESSIBILITY.md` | three locations | Accessibility tab and link in About | Interfaces with known barriers and somebody who answers | no real content |
| Issue forms | `.github/ISSUE_TEMPLATE/*.yml`, default branch | A web form. Needs `name` and `description`; public preview | Stage 1, if help is welcome: a fault and an idea. Issue templates had the strongest link with new contributors of the community files studied | five forms, no issues |
| `config.yml` | `.github/ISSUE_TEMPLATE/` | Switches blank issues off, adds outside links | With the first form, if questions go elsewhere | without forms |
| `pull_request_template.md` | three locations, default branch | Fills the pull request text | With CONTRIBUTING, three or four lines | The user wants no pull requests |
| Discussion forms | `.github/DISCUSSION_TEMPLATE/<category-slug>.yml` | Form for that category, not for polls | Only with Discussions in use | nearly always |
| `CODEOWNERS` | three locations | Asks owners for review on pull requests | Two or more people with write access | one person |
| `FUNDING.yml` | `.github/`, default branch, plus Settings, Features, Sponsorships | Sponsor button | The user has a funding account and wants it | otherwise |
| `CITATION.cff` | root | "Cite this repository" with APA and BibTeX | Research code, a dataset, a model | games, websites |
| `release.yml` | `.github/` | Sorts generated release notes by pull request label | Work goes through labelled pull requests | direct pushes to `main` |
| `dependabot.yml` | `.github/` | Opens pull requests for new versions | Package manager or Actions, and somebody merges them | no dependencies |
| `AGENTS.md`, or `CLAUDE.md` in the root | anywhere, nearest wins | Read by Copilot's agents | Only for commands and rules that an agent cannot guess. Under 60 lines | an overview of the repository: "not helpful", and such files raised the cost by over 20 % on average |
| `copilot-instructions.md` | `.github/` | Read by Copilot | The user uses Copilot | otherwise |
| `CHANGELOG.md` | root, by habit | Nothing special found | Stage 2, with the second release | copy of the commit list |
| `GOVERNANCE.md` | root, by habit | Not found in the documentation we read | Several maintainers who vote | one person |

**One place for all projects:** a public repository named `.github` gives defaults to every repository of the account that has none of its own (not for licences, not for the README).

## Limits and commands

`{owner}/{repo}` is filled in by `gh` inside the project. Everything that changes something needs the user's yes.

| What | How it is checked |
| - | - |
| Topics: 8 to 20, all true, never over 20; lower case, digits, hyphens, at most 50 characters. Mix purpose, field, technology, platform. Yes: `gh repo edit --add-topic a,b --remove-topic c` | `gh api "search/repositories?q=topic:NAME&per_page=1" --jq .total_count`. Reachable or not: see "Being found" |
| Social preview: PNG or JPG, 1280 x 640, under 1 MB, solid background. The user uploads it: Settings, Social preview, Edit | `gh api graphql -f query='{repository(owner:"O",name:"R"){usesCustomOpenGraphImage}}'` |
| Pictures: files in the repository, relative paths, alt text, `<picture>` for light and dark. Use GIF or an uploaded video for motion, not animated SVG | Open it on GitHub in both themes, on a phone |
| Picture size: no README rule found. Attachments have 10 MB for pictures and for video on a free plan. Start with 1 MB per picture, 5 MB per GIF | File sizes |
| Free protection for public repositories, each after a yes. Secrets: `gh repo edit --enable-secret-scanning --enable-secret-scanning-push-protection`. Dependabot alerts: `gh api -X PUT "repos/{owner}/{repo}/vulnerability-alerts"`. Code scanning in Settings | `gh api "repos/{owner}/{repo}" --jq .security_and_analysis` |
| Stage 1: private reporting, yes: `gh api -X PUT "repos/{owner}/{repo}/private-vulnerability-reporting"` | Same path without `-X PUT` |
| Release: notes from commits and CHANGELOG, written for users. The tag has to be pushed first, which is public and needs its own yes. Then `gh release create vX.Y.Z --draft --verify-tag --notes-file notes.md FILES`, the user looks, then yes: `gh release edit vX.Y.Z --draft=false` | Download through `/releases/latest/download/FILE` and start it |
| Use `--generate-notes` only when work goes through pull requests | Try it without a release: `gh api "repos/{owner}/{repo}/releases/generate-notes" -f tag_name=vX.Y.Z`, nothing is saved |
| Sizes: warning above 50 MiB per file, blocked above 100 MiB, repository best under 1 GB. Builds go into releases: each file under 2 GiB, up to 1000 files | `git ls-files` with sizes |
| Pull requests from strangers unwanted: Settings, Features, Pull requests, "Collaborators only" or off | Setting |

## Being found

Measured by us on 1 January 2027 through the search API: nine different searches, the first 30 hits of each. GitHub publishes no formula ("best match"), so these are observations.

| What we saw | What follows |
| - | - |
| In 251 of 270 hits (93 %) every word of the search stood in name, About or topics. In 19 the words stood elsewhere | A word that is only in the README hardly brings you into the list |
| A topic is matched only as a whole: of 16 repositories with two-part topics such as `3d-printing`, searching for a part of the topic found none, the whole topic all 16 | Words of two-part topics also belong into About |
| Within the first 30, more stars meant a better place, between weak and nearly complete (rank correlation 0.3 to 0.99) | For large subjects the words alone are not enough. Aim at narrower searches first |
| Stars of place 10 and 30 under a topic: `claude-code` 136,217 and 77,569; `esp32` 13,668 and 4,070; `claude-code-agents` 53 and 9 | Narrow topics put a small project on the first page |

```
# who is there, and how many stars place 1, 10 and 30 have
gh api "search/repositories?q=topic:NAME&sort=stars&per_page=30" --jq '.total_count, [.items[].stargazers_count] | tostring'
# are we in the list at all? 1 yes, 0 no
gh api "search/repositories?q=WORD+WORD+repo:OWNER/NAME" --jq .total_count
# our place for a phrase, in the first 100 (30 searches a minute are allowed)
gh api "search/repositories?q=WORD+WORD&per_page=100" --jq '[.items[].full_name] | index("OWNER/NAME")'
# visitors of the last 14 days; write them into the job folder, GitHub forgets them; not into files of a public project
gh api "repos/{owner}/{repo}/traffic/views" --jq '{count,uniques}'
gh api "repos/{owner}/{repo}/traffic/popular/referrers"
gh api "repos/{owner}/{repo}/community/profile" --jq .health_percentage
```

`index` counts from 0, `null` means not among the first 100: then ask the line before whether we are in the list. A new repository can take a while until the search knows it.

What studies say: bought stars help for under two months and harm afterwards ([He and others, 2024](https://arxiv.org/abs/2412.13459)). Projects about AI got more stars, forks and helpers after a post on Hacker News, without proof that the post was the cause ([2025](https://arxiv.org/abs/2506.12643)). Whether newcomers stay depends more on how they are answered than on the task ([2026](https://arxiv.org/abs/2603.27136)).

No MCP server is needed: `gh` reads and changes everything above. Only the social preview, pinned repositories and a few switches are set by hand on the page.
