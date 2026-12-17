// Shared helpers for the checks.
import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";

export const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
export const readJson = (p) => JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));
export const readText = (p) => fs.readFileSync(path.join(root, p), "utf8");
export const exists = (p) => fs.existsSync(path.join(root, p));

export function listFiles(dir, ext) {
  const full = path.join(root, dir);
  if (!fs.existsSync(full)) return [];
  const out = [];
  for (const e of fs.readdirSync(full, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...listFiles(p, ext));
    else if (!ext || e.name.endsWith(ext)) out.push(p);
  }
  return out;
}

// Front matter of a content file. Throws a plain message when the file cannot be read.
export function frontMatter(file) {
  const text = fs.readFileSync(path.join(root, file), "utf8");
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error(file + ": the file must start with a front matter block between --- lines.");
  let data;
  try {
    data = yaml.load(m[1]) || {};
  } catch (e) {
    throw new Error(file + ": the settings at the top cannot be read (" + e.reason + " on line " + ((e.mark && e.mark.line) + 1) + ").");
  }
  return { data, body: m[2] };
}

export function report(name, problems) {
  if (problems.length) {
    console.error("\nFAILED: " + name);
    for (const p of problems) console.error("  - " + p);
    return false;
  }
  console.log("ok: " + name);
  return true;
}
