#!/usr/bin/env node
// Reads a built lite export and refuses it if anything is there that should not be.
//
//   node scripts/check-lite.mjs OUT
//
// The lite build is the instruments alone. This looks at the files that would ship, not at
// the code that made them: every page must be a view named in content/lite.ts, and no file may
// carry a path on this machine, a name, a memory note's id, or a trace of the garden's data.
import fs from "node:fs";
import path from "node:path";

const out = process.argv[2];
if (!out || !fs.existsSync(out)) {
  console.error("say which folder: node scripts/check-lite.mjs OUT");
  process.exit(2);
}

const { LITE_VIEWS } = await import("../lib/lite.ts");
const allowed = new Set(LITE_VIEWS.map((v) => v.slug));

// What a lite file may never hold. Each is a thing the full garden reads or says of its owner.
const NEVER = [
  [/\/Users\/[A-Za-z0-9._-]+/, "a home path"],
  [/niwa-vault|\.claude\/memory|[~/]Fieldnotes\b/, "a path the garden reads"],
  [/\bParam\b|Vaswani|\bparamv\b|pvcomms|postphenom/, "a name"],
  [
    /\b(?:project|feedback|user|reference)_[a-z0-9_]{3,}\b/,
    "a memory note's id",
  ],
  [/"mode":"(?:public|full)"/, "the baked garden"],
  // A lite page loads nothing from anywhere but its own files: no font host, no CDN.
  [
    /api\.fontshare\.com|fonts\.(?:googleapis|gstatic)\.com|cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com/,
    "a host it would load from",
  ],
  [/@import\s+(?:url\()?["']?https?:/, "a stylesheet from another host"],
  [
    /<(?:script|link|img|iframe|source|video|audio)\b[^>]*\s(?:src|href)=["']?(?:https?:)?\/\//,
    "a file from another host",
  ],
];

const problems = [];
const pages = [];
let files = 0;

(function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const rel = path.relative(out, p);
    if (fs.statSync(p).isDirectory()) {
      if (rel === "api")
        problems.push("api/ is in the output: a lite build has no API");
      walk(p);
      continue;
    }
    files++;
    if (rel.endsWith(".html") && !rel.includes(path.sep))
      pages.push(name.slice(0, -5));
    if (!/\.(html|js|css|txt|json|map)$/.test(name)) continue;
    const text = fs.readFileSync(p, "utf8");
    for (const [re, what] of NEVER) {
      const m = text.match(re);
      if (m) problems.push(`${rel}: ${what} (${JSON.stringify(m[0])})`);
    }
  }
})(out);

// index and the not-found pages are Next's own; the host lays its own list over index.
const OWN = new Set(["index", "404", "_not-found"]);
for (const p of pages)
  if (!allowed.has(p) && !OWN.has(p))
    problems.push(`${p}.html is a page content/lite.ts does not name`);
for (const v of allowed)
  if (!pages.includes(v)) problems.push(`${v}.html is missing`);

if (problems.length) {
  console.error("REFUSING the lite build:");
  for (const p of problems) console.error("  " + p);
  process.exit(1);
}
console.log(
  `lite check: ${pages.filter((p) => allowed.has(p)).length} instruments, ${files} files, no paths, names, note ids, garden data or loads from another host`,
);
