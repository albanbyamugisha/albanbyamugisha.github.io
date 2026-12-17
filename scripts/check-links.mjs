// After the build: every internal link, picture and file used by a page must exist in the output.
import fs from "node:fs";
import path from "node:path";
import { root, listFiles, report } from "./lib.mjs";

const out = process.argv[2] || "_site";
const base = path.resolve(root, out);
const problems = [];
const SKIP = /^(https?:|mailto:|tel:|data:|#|javascript:)/i;
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
for (const f of walk(base).filter((x) => x.endsWith(".html"))) {
  if (f.startsWith(path.join(base, "admin") + path.sep)) continue;
  const html = fs.readFileSync(f, "utf8");
  const page = "/" + path.relative(base, f).replace(/index\.html$/, "");
  for (const m of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    let u = m[1].replace(/&amp;/g, "&");
    if (!u || SKIP.test(u)) continue;
    u = u.split("#")[0].split("?")[0];
    if (!u) continue;
    if (!u.startsWith("/")) u = "/" + u;
    let p = path.join(base, decodeURIComponent(u));
    if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, "index.html");
    if (!fs.existsSync(p)) problems.push("the page " + page + ' links to "' + m[1] + '", which does not exist.');
  }
}
if (!report("links in " + out, problems)) process.exit(1);
