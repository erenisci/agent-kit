# Shelf: security

Open `skills/<name>/SKILL.md` next to this file. Paths inside a skill start at its own folder.

| Name | What for | Tokens |
| - | - | - |
| agamm--owasp-security | Reviews code for security vulnerabilities and guides secure implementation using OWASP Top 10:2025, ASVS 5.0, the OWASP Top 10 for LLM Applications (2026), and the OWASP Top 10 for... | 3508 |
| dmdhrumilmistry--sh-threat-model | Threat-model a codebase, a design document, or a change: actors, assets, data flows, trust boundaries with the controls at each, STRIDE threats ranked by risk, a data flow diagram, and a... | 1439 |
| dmdhrumilmistry--sh-attack-surface | Map a codebase's attack surface and decide which of its vulnerabilities actually impact it: what an attacker can reach without a login, after one, or not at all. | 1770 |
| dmdhrumilmistry--sh-authz-matrix | Access-control matrix: the authorization picture of an application as one table, one row per entry point: method and path, handler, whether authentication is required and where that is... | 4833 |
| dmdhrumilmistry--sh-dependency-audit | Dependency vulnerabilities, sorted into what matters: list every pinned package (`indra deps list`), look up known vulnerabilities (`indra deps audit`, online through OSV or offline from... | 7705 |
| dmdhrumilmistry--sh-kb-secrets | Knowledge base for finding hardcoded secrets and sensitive-data exposure - API keys, passwords, tokens, private keys, and connection strings embedded in source/config/CI/IaC/client... | 4438 |
| dmdhrumilmistry--sh-kb-access-control | Knowledge base for finding broken access control - IDOR/BOLA, missing function-level authorization, privilege escalation, and multi-tenant isolation failures. | 5346 |
| dmdhrumilmistry--sh-kb-auth | Knowledge base for finding authentication and session-management failures - weak login, broken JWT/session handling, password/reset flaws, MFA bypass, credential storage issues. | 5008 |
| dmdhrumilmistry--sh-kb-ci-cd | Knowledge base for finding CI/CD and supply-chain weaknesses visible in a repository - GitHub Actions pull_request_target and workflow_run misuse, script injection from event data,... | 5242 |
| dmdhrumilmistry--sh-kb-prompt-injection | Knowledge base for finding LLM application flaws - direct and indirect prompt injection, excessive agency and confused-deputy tool use, system prompt and secret leakage, unsafe handling... | 5504 |
| dmdhrumilmistry--sh-incident-response | Incident response support for a SOC analyst or on-call engineer: scope an incident from an alert or report, build an evidence-backed UTC timeline, extract and sweep indicators, plan... | 4110 |
| addyosmani--security-and-hardening | Hardens code against vulnerabilities. | 4391 |
| dmdhrumilmistry--sh-cve-response | A CVE or advisory just dropped: answer 'are we affected, is it reachable, was it used against us, what do we do now' for one or more codebases. | 5728 |
| addyosmani--observability-and-instrumentation | Instruments code so production behavior is visible and diagnosable. | 3472 |
| owasp--mobile-code-review | Holes in the code of an iPhone or Android app, along the list of OWASP (MASVS). | 4340 |
