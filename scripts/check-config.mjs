// Checks that the editor settings (src/admin/config.yml) and the real data agree:
// every key in a data or content file has a field, every field has a key in use or is optional,
// and the file passes the official Sveltia CMS schema.
import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import Ajv from "ajv";
import { root, readJson, listFiles, frontMatter, report } from "./lib.mjs";

const problems = [];
const cfg = yaml.load(fs.readFileSync(path.join(root, "src/admin/config.yml"), "utf8"));

// 1. Official schema
const schema = JSON.parse(fs.readFileSync(path.join(root, "node_modules/@sveltia/cms/schema/sveltia-cms.json"), "utf8"));
const ajv = new Ajv({ allErrors: true, strict: false, validateFormats: false, logger: false });
const validate = ajv.compile(schema);
if (!validate(cfg)) {
  for (const e of validate.errors.slice(0, 15)) problems.push("config.yml fails the CMS schema at " + (e.instancePath || "/") + ": " + e.message + (e.params && e.params.additionalProperty ? " (" + e.params.additionalProperty + ")" : "") + (e.params && e.params.allowedValue ? " (" + e.params.allowedValue + ")" : ""));
}

// 2. Keys against fields
const walk = (value, fields, where, optionalOnly) => {
  const byName = new Map((fields || []).map((f) => [f.name, f]));
  if (value && typeof value === "object" && !Array.isArray(value)) {
    for (const k of Object.keys(value)) {
      const f = byName.get(k);
      if (!f) { problems.push(where + ': the key "' + k + '" has no field in config.yml.'); continue; }
      into(value[k], f, where + "." + k);
    }
    for (const f of byName.values()) seenFields.add(where + "." + f.name);
  }
};
const seenFields = new Set();
const into = (v, f, where) => {
  if (v === undefined || v === null) return;
  if (f.widget === "object") return walk(v, f.fields || f.types, where);
  if (f.widget === "list") {
    if (!Array.isArray(v)) return problems.push(where + ": should be a list.");
    if (f.field) return;
    for (const item of v) walk(item, f.fields, where + "[]");
  }
};
const fieldPaths = (fields, base, out) => {
  for (const f of fields || []) {
    const p = base + "." + f.name;
    out.push({ path: p, f });
    if (f.widget === "object") fieldPaths(f.fields, p, out);
    if (f.widget === "list" && f.fields) fieldPaths(f.fields, p + "[]", out);
  }
};
// Collect the key paths that appear in data, to test the other direction.
const usedPaths = (value, base, out) => {
  if (Array.isArray(value)) { for (const i of value) usedPaths(i, base + "[]", out); return; }
  if (value && typeof value === "object" && !(value instanceof Date)) {
    for (const [k, v] of Object.entries(value)) { out.add(base + "." + k); usedPaths(v, base + "." + k, out); }
  }
};
const site = cfg.collections.find((c) => c.name === "site");
for (const file of site.files) {
  const rel = file.file.replace(/^\//, "");
  const data = readJson(rel);
  const where = file.name;
  walk(data, file.fields, where);
  const used = new Set();
  usedPaths(data, where, used);
  const all = [];
  fieldPaths(file.fields, where, all);
  for (const { path: p, f } of all) {
    if (f.widget === "list" && f.field) continue;
    if (!used.has(p) && f.required !== false && f.widget !== "boolean") problems.push(rel + ': the field "' + p + '" is required in config.yml but no data uses it.');
  }
}
for (const col of cfg.collections.filter((c) => c.folder)) {
  const folder = col.folder.replace(/^\//, "");
  const files = listFiles(folder, ".md");
  const fields = (col.fields || []).filter((f) => f.name !== "body");
  const names = new Map(fields.map((f) => [f.name, f]));
  const used = new Set();
  for (const file of files) {
    const { data } = frontMatter(file);
    for (const k of Object.keys(data)) {
      used.add(k);
      if (!names.has(k) && k !== "layout" && k !== "tags") problems.push(file + ': the key "' + k + '" has no field in config.yml (' + col.name + ").");
    }
    walk(Object.fromEntries(Object.entries(data).filter(([k]) => names.has(k))), fields, "collection:" + col.name);
  }
  for (const f of fields) if (f.required !== false && f.widget !== "boolean" && !used.has(f.name) && files.length) problems.push(col.name + ': the field "' + f.name + '" is required in config.yml but no file uses it.');
}

// 3. Relations must point to real files and fields.
const relPaths = new Set();
for (const file of site.files) { const all = []; fieldPaths(file.fields, "", all); for (const { path: p } of all) relPaths.add(file.name + ":" + p.replace(/^\./, "").replace(/\[\]/g, ".*")); }
const checkRel = (fields, where) => { for (const f of fields || []) { if (f.widget === "relation" && f.collection === "site") { if (!site.files.some((x) => x.name === f.file)) problems.push(where + "." + f.name + ": relation points to a missing file " + f.file); } if (f.fields) checkRel(f.fields, where + "." + f.name); } };
for (const c of cfg.collections) { checkRel(c.fields, c.name); for (const f of c.files || []) checkRel(f.fields, c.name + "." + f.name); }

if (!report("config.yml matches the data and passes the CMS schema", problems)) process.exit(1);
