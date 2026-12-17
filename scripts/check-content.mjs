// Checks every content and data file before the site is built.
// A problem stops the build with a message that names the file and the field.
import { readJson, exists, listFiles, frontMatter, report } from "./lib.mjs";

const problems = [];
const bad = (file, field, msg) => problems.push(file + (field ? ', field "' + field + '"' : "") + ": " + msg);
const cats = readJson("src/_data/categories.json");
const techs = new Set(readJson("src/_data/technologies.json").technologies.map((t) => t.id));
const keys = (list) => new Set((list || []).map((c) => c.key));
const DATE = /^\d{4}-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?$/;
const showDrafts = process.env.SHOW_DRAFTS === "1";

const needImage = (file, field, value) => {
  if (!value) return;
  if (/^https?:/.test(value)) return;
  if (!value.startsWith("/")) return bad(file, field, 'the path "' + value + '" must start with /');
  if (!exists("src" + value)) bad(file, field, 'the file "' + value + '" does not exist. Upload it again or choose another.');
};
const need = (file, d, field) => {
  const v = d[field];
  if (v === undefined || v === null || v === "" || (Array.isArray(v) && !v.length)) bad(file, field, "this is required and is empty.");
  return v;
};
const dateOk = (file, d, field) => {
  const v = d[field] instanceof Date ? d[field].toISOString().slice(0, 10) : String(d[field] ?? "");
  if (v && !DATE.test(v.slice(0, 10))) bad(file, field, 'the date "' + v + '" must look like 2026-03 or 2026-03-15.');
};

const seen = new Map();
const claim = (url, file) => {
  if (seen.has(url)) bad(file, "", "its address " + url + " is already used by " + seen.get(url) + ".");
  else seen.set(url, file);
};
const slugOf = (file) => file.split("/").pop().replace(/\.md$/, "");

for (const file of listFiles("src/content/projects", ".md")) {
  let fm;
  try { fm = frontMatter(file); } catch (e) { problems.push(e.message); continue; }
  const d = fm.data;
  if (d.draft && !showDrafts) continue;
  for (const f of ["title", "short_title", "summary", "category", "date", "card_image"]) need(file, d, f);
  if (d.category && !keys(cats.project_categories).has(d.category)) bad(file, "category", '"' + d.category + '" is not on the Categories screen.');
  if (d.date && !/^\d{4}-(0[1-9]|1[0-2])$/.test(String(d.date))) bad(file, "date", "must look like 2026-03 (year and month).");
  for (const f of ["card_image", "screenshot", "diagram", "og_image"]) needImage(file, f, d[f]);
  for (const t of d.tech || []) if (!techs.has(t.id)) bad(file, "tech", 'the technology "' + t.id + '" is not on the Technologies screen.');
  if (d.external_url) { if (!/^https?:\/\//.test(d.external_url)) bad(file, "external_url", "must start with https://"); }
  else {
    need(file, d, "description");
    claim("/projects/" + slugOf(file) + "/", file);
  }
}
for (const file of listFiles("src/content/posts", ".md")) {
  let fm;
  try { fm = frontMatter(file); } catch (e) { problems.push(e.message); continue; }
  const d = fm.data;
  if (d.draft && !showDrafts) continue;
  for (const f of ["title", "summary", "description", "date", "category"]) need(file, d, f);
  dateOk(file, d, "date");
  if (d.category && !keys(cats.post_categories).has(d.category)) bad(file, "category", '"' + d.category + '" is not on the Categories screen.');
  if (d.cover) { needImage(file, "cover", d.cover); if (!d.cover_alt) bad(file, "cover_alt", "describe the cover picture."); }
  needImage(file, "og_image", d.og_image);
  for (const m of fm.body.matchAll(/(?:src="|\]\()(\/[^"\s)]+)/g)) {
    if (!/\.(webp|png|jpe?g|gif|svg)$/i.test(m[1])) continue;
    if (!exists("src" + m[1])) bad(file, "text", 'the picture "' + m[1] + '" does not exist.');
  }
  claim("/blog/" + slugOf(file) + "/", file);
}
for (const file of listFiles("src/content/certificates", ".md")) {
  let fm;
  try { fm = frontMatter(file); } catch (e) { problems.push(e.message); continue; }
  const d = fm.data;
  if (d.draft && !showDrafts) continue;
  for (const f of ["title", "issuer", "category"]) need(file, d, f);
  if (d.date) dateOk(file, d, "date");
  if (d.category && !keys(cats.certificate_categories).has(d.category)) bad(file, "category", '"' + d.category + '" is not on the Categories screen.');
  if (d.file) {
    need(file, d, "image");
    need(file, d, "summary");
    needImage(file, "image", d.image);
    needImage(file, "file", d.file);
    claim("/certificates/" + slugOf(file) + "/", file);
  }
  if (d.verify_url && !/^https?:\/\//.test(d.verify_url)) bad(file, "verify_url", "must start with https://");
}

const SETTINGS = "src/_data/settings.json";
const settings = readJson(SETTINGS);
for (const f of ["name", "title", "site_url", "share_image", "favicon", "apple_touch_icon", "avatar"]) if (!settings[f]) bad(SETTINGS, f, "this is required and is empty.");
for (const f of ["share_image", "favicon", "apple_touch_icon", "avatar", "cv_file"]) needImage(SETTINGS, f, settings[f]);
const TECH = "src/_data/technologies.json";
const ids = new Set();
for (const t of readJson(TECH).technologies) {
  if (ids.has(t.id)) bad(TECH, "id", 'the key "' + t.id + '" appears twice.');
  ids.add(t.id);
  if (!t.id || !t.label) bad(TECH, "technologies", "each technology needs a key and a name.");
  if (t.logo) needImage(TECH, "logo", t.logo);
  else if (!exists("src/logos/" + t.id + ".svg")) bad(TECH, "logo", 'there is no built-in logo for "' + t.id + '". Upload one.');
}
for (const [k, list] of Object.entries(cats)) {
  const s = new Set();
  for (const c of list) { if (s.has(c.key)) bad("src/_data/categories.json", k, 'the key "' + c.key + '" appears twice.'); s.add(c.key); }
}
const home = readJson("src/_data/home.json");
for (const t of home.technologies || []) if (!techs.has(t.tech)) bad("src/_data/home.json", "technologies", 'the technology "' + t.tech + '" is not on the Technologies screen.');
for (const f of ["/", "/resume/", "/projects/", "/certificates/", "/blog/"]) claim(f, "a built-in page");
for (const r of readJson("src/_data/redirects.json").redirects) {
  if (!r.from || !r.from.startsWith("/") || !r.from.endsWith("/")) bad("src/_data/redirects.json", "from", '"' + r.from + '" must start and end with /.');
  if (!r.to) bad("src/_data/redirects.json", "to", "each redirect needs a place to go.");
  claim(r.from, "src/_data/redirects.json");
}

if (!report("content", problems)) process.exit(1);
