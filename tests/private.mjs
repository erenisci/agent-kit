// Looks for personal things in everything that would go to this repository, and in what is about to be committed. Run: node tests/private.mjs
import path from "node:path";
import { fileURLToPath } from "node:url";
import { checkAll, checkStaged, report } from "../system/guard.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
// Files that are never part of the kit.
const never = /^(work|docs\/private|tests\/core|\.claude)\/|(^|\/)(\.env[^/]*|me\.md|settings(\.local)?\.json|usage\.json|installed\.json|[^/]*\.bak)$/;
const all = checkAll(root, "public", never);
all.found = [...new Set([...all.found, ...checkStaged(root, "public", never).found])];
process.exitCode = report(all, "public");
