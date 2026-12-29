---
summary: The web scanner is a tool of security, not an agent, because it works only for web pages.
status: accepted
date: 2026-12-26
---
# The scanner is a tool of `security`

## Decision

`security` runs the scan itself with `system/webscan.mjs`, which uses ZAP and refuses every address that is not this computer. The agent `security-scanner` was taken out.

## Why

The scanner works only for web pages, which is too little for an agent of its own in a core that serves every project. The plan made the change depend on an exam: the merged agent found the same serious holes as the scanner before it, triggered three of them, ran the scans itself and sorted out the noise (one run, 26 December 2026).
