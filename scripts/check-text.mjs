// Fails if a template holds fixed visible text. Words belong in src/_data/ or src/content/.
import fs from "node:fs";
import path from "node:path";
import { root, listFiles, report } from "./lib.mjs";

const problems = [];
const files = listFiles("src", ".njk").filter((f) => !f.startsWith("src/admin"));
const VISIBLE_ATTRS = ["aria-label", "alt", "title", "placeholder", "aria-description", "label"];
const HAS_WORDS = /[A-Za-z]{2,}/;
for (const f of files) {
  let t = fs.readFileSync(path.join(root, f), "utf8");
  t = t.replace(/^---[\s\S]*?\n---\n/, "");
  t = t.replace(/\{#[\s\S]*?#\}/g, "").replace(/\{%-?\s*raw[\s\S]*?endraw\s*-?%\}/g, "");
  t = t.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<script[\s\S]*?<\/script>/g, "");
  t = t.replace(/\{\{[\s\S]*?\}\}/g, "\x01").replace(/\{%[\s\S]*?%\}/g, "\x02");
  const plain = (s) => s.replace(/[\x01\x02]/g, " ");
  const line = (idx) => t.slice(0, idx).split("\n").length;
  for (const m of t.matchAll(/>([^<]+)</g)) {
    if (HAS_WORDS.test(plain(m[1]))) problems.push(f + " line " + line(m.index) + ': fixed text "' + m[1].trim().slice(0, 40) + '"');
  }
  for (const e of [t.split("<")[0], t.slice(t.lastIndexOf(">") + 1)]) {
    if (HAS_WORDS.test(plain(e))) problems.push(f + ': fixed text "' + e.trim().slice(0, 40) + '"');
  }
  for (const a of VISIBLE_ATTRS) {
    for (const m of t.matchAll(new RegExp("\\s" + a + '="([^"]*)"', "g"))) {
      if (HAS_WORDS.test(plain(m[1]))) problems.push(f + " line " + line(m.index) + ": fixed " + a + ' "' + m[1].trim().slice(0, 40) + '"');
    }
  }
  for (const m of t.matchAll(/<meta\s+(?:name|property)="(?:description|og:[a-z]+)"\s+content="([^"]*)"/g)) {
    if (HAS_WORDS.test(plain(m[1])) && m[1] !== "website") problems.push(f + ": fixed meta text");
  }
}
for (const f of listFiles("src/js", ".js")) {
  const t = fs.readFileSync(path.join(root, f), "utf8");
  if (/textContent\s*=\s*['"][A-Za-z]/.test(t)) problems.push(f + ": sets visible text from a fixed string.");
}
if (!report("no fixed visible text in " + files.length + " templates", problems)) process.exit(1);
