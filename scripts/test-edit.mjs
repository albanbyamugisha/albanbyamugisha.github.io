// Edit test. Copies the project to a temporary folder, changes one value on every
// editor screen, adds and removes list items, hides sections, rebuilds and checks the pages.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { root, report } from "./lib.mjs";

const tmp = fs.mkdtempSync(path.join(process.env.TMPDIR || os.tmpdir(), "edit-test-"));
const problems = [];
let checks = 0;
try {
  const skip = new Set(["node_modules", "_site", ".git", ".github"]);
  fs.cpSync(root, tmp, { recursive: true, filter: (s) => !skip.has(path.basename(s)) });
  fs.symlinkSync(path.join(root, "node_modules"), path.join(tmp, "node_modules"));

  const edit = (file, fn) => {
    const p = path.join(tmp, file);
    const data = JSON.parse(fs.readFileSync(p, "utf8"));
    fn(data);
    fs.writeFileSync(p, JSON.stringify(data, null, 2));
  };
  const build = (out) => execFileSync("node", ["node_modules/@11ty/eleventy/cmd.cjs", "--quiet", "--output=" + out], { cwd: tmp, stdio: "pipe", env: { ...process.env, SHOW_DRAFTS: "" } });
  const read = (out, page) => fs.readFileSync(path.join(tmp, out, page, "index.html"), "utf8");
  const has = (html, text, name) => { checks++; if (!html.includes(text)) problems.push(name + ': expected to find "' + text + '".'); };
  const lacks = (html, text, name) => { checks++; if (html.includes(text)) problems.push(name + ': expected "' + text + '" to be gone.'); };


  // 1. Change one value on every screen
  edit("src/_data/settings.json", (d) => { d.title = "ZZ Title One"; d.contacts.push({ label: "ZZ Contact", icon: "call-outline", value: "ZZ 123", link: "", show: true }); d.social.shift(); d.menu[0].label = "ZZ Menu"; });
  edit("src/_data/home.json", (d) => { d.about_heading = "ZZ About"; d.seo.title = "ZZ Home Title"; d.services.push({ icon: "star-outline", title: "ZZ Service", text: "ZZ service text", show: true }); d.technologies.pop(); d.now_heading = "ZZ Now"; d.buttons[0].label = "ZZ Button"; });
  edit("src/_data/labels.json", (d) => { d.sort.label = "ZZ Sort"; d.projects_page.heading = "ZZ Projects"; d.certificates_page.heading = "ZZ Certificates"; d.blog_page.heading = "ZZ Blog"; d.project_page.problem = "ZZ Problem"; d.project_page.back = "ZZ Back"; d.certificate_page.issued_by = "ZZ Issuer"; d.not_found.heading = "ZZ Lost"; d.redirect.text = "ZZ Moved"; d.lightbox.close = "ZZ Close"; d.all = "ZZ All"; });
  edit("src/_data/resume.json", (d) => { d.heading = "ZZ Resume"; d.education.push({ school: "ZZ School", place: "", period: "2000", detail: "ZZ detail" }); d.skills_heading = "ZZ Skills"; d.buttons[0].label = "ZZ Download"; });
  edit("src/_data/categories.json", (d) => { d.project_categories[0].label = "ZZ Cat"; d.certificate_categories[0].label = "ZZ CertCat"; });
  edit("src/_data/technologies.json", (d) => { d.technologies.find((t) => t.id === "java").label = "ZZ Tech"; });
  edit("src/_data/contact.json", (d) => { d.heading = "ZZ Contact"; d.intro.push("ZZ contact text"); d.social_heading = "ZZ Online"; });
  edit("src/_data/redirects.json", (d) => { d.redirects.push({ from: "/zz-old/", to: "/projects/" }); });
  build("e1");
  const home = read("e1", ""), resume = read("e1", "resume"), projects = read("e1", "projects"), certs = read("e1", "certificates"), blog = read("e1", "blog");
  const contactPage = read("e1", "contact");
  has(contactPage, "ZZ Contact", "contact.heading"); has(contactPage, "ZZ contact text", "contact.intro"); has(contactPage, "ZZ Online", "contact.social_heading"); has(contactPage, "ZZ 123", "settings.contacts on the contact page");
  has(home, "ZZ Title One", "settings.title"); has(home, "ZZ Contact", "settings.contacts add"); has(home, "ZZ Menu", "settings.menu");
  has(home, "ZZ About", "home.about_heading"); has(home, "ZZ Home Title", "home.seo.title"); has(home, "ZZ Service", "home.services add"); has(home, "ZZ Now", "home.now_heading"); has(home, "ZZ Button", "home.buttons");
  has(projects, "ZZ Sort", "labels.sort"); has(projects, "ZZ Projects", "labels.projects_page.heading"); has(projects, "ZZ Cat", "categories label"); has(projects, "ZZ All", "labels.all");
  has(certs, "ZZ Certificates", "labels.certificates_page.heading"); has(certs, "ZZ CertCat", "certificate category");
  has(blog, "ZZ Blog", "labels.blog_page.heading");
  has(read("e1", "projects/geopulse-ip-location-tracker"), "ZZ Problem", "labels.project_page.problem");
  has(read("e1", "projects/geopulse-ip-location-tracker"), "ZZ Back", "labels.project_page.back");
  has(read("e1", "projects/geopulse-ip-location-tracker"), "ZZ Close", "labels.lightbox.close");
  has(fs.readFileSync(path.join(tmp, "e1/404.html"), "utf8"), "ZZ Lost", "labels.not_found");
  has(read("e1", "zz-old"), "ZZ Moved", "redirect add + labels.redirect");
  has(resume, "ZZ Resume", "resume.heading"); has(resume, "ZZ School", "resume.education add"); has(resume, "ZZ Skills", "resume.skills_heading"); has(resume, "ZZ Download", "resume.buttons");
  has(fs.readFileSync(path.join(tmp, "e1/sitemap.xml"), "utf8"), "/projects/", "sitemap");
  // technologies: label shows where the first technology is used
  checks++; if (!projects.includes("ZZ Tech")) problems.push("technologies label: not shown in the projects filter.");

  // 2. Remove one list item in each list
  edit("src/_data/settings.json", (d) => { d.contacts = d.contacts.filter((c) => c.label !== "ZZ Contact"); });
  edit("src/_data/home.json", (d) => { d.services = d.services.filter((s) => s.title !== "ZZ Service"); });
  edit("src/_data/resume.json", (d) => { d.education = d.education.filter((e) => e.school !== "ZZ School"); });
  edit("src/_data/redirects.json", (d) => { d.redirects = d.redirects.filter((r) => r.from !== "/zz-old/"); });
  build("e2");
  lacks(read("e2", ""), "ZZ Contact", "contacts remove"); lacks(read("e2", ""), "ZZ Service", "services remove");
  lacks(read("e2", "resume"), "ZZ School", "education remove");
  checks++; if (fs.existsSync(path.join(tmp, "e2/zz-old"))) problems.push("redirects remove: /zz-old/ still built.");

  // 3. Hide with "Show on site"
  edit("src/_data/home.json", (d) => { d.show_about = false; d.show_now = false; d.show_services = false; d.show_technologies = false; });
  edit("src/_data/resume.json", (d) => { for (const k of ["education", "experience", "skills", "competitions", "languages"]) d["show_" + k] = false; });
  edit("src/_data/settings.json", (d) => { d.contacts[0].show = false; d.social[0].show = false; d.menu[1].show = false; });
  const settings0 = JSON.parse(fs.readFileSync(path.join(tmp, "src/_data/settings.json"), "utf8"));
  const h = (name) => JSON.parse(fs.readFileSync(path.join(tmp, "src/_data", name), "utf8"));
  build("e3");
  const home3 = read("e3", ""), resume3 = read("e3", "resume");
  lacks(home3, ">ZZ About<", "show_about"); lacks(home3, ">ZZ Now<", "show_now");
  lacks(home3, h("home.json").services_heading, "show_services"); lacks(home3, ">" + h("home.json").technologies_heading + "<", "show_technologies");
  for (const k of ["education", "experience", "competitions", "languages"]) lacks(resume3, ">" + h("resume.json")[k + "_heading"] + "<", "show_" + k);
  lacks(resume3, ">ZZ Skills<", "show_skills");
  lacks(home3, ">" + settings0.contacts[0].value + "<", "contacts[0].show");
  lacks(home3, 'href="' + settings0.menu[1].url + '"', "menu[1].show");

  // 4. Hide a project section
  const pf = path.join(tmp, "src/content/projects/geopulse-ip-location-tracker.md");
  const txt = fs.readFileSync(pf, "utf8");
  fs.writeFileSync(pf, txt.replace(/^---\n/, "---\nhidden_sections:\n  - outcome\n  - limitations\n"));
  build("e4");
  const proj4 = read("e4", "projects/geopulse-ip-location-tracker");
  const L = h("labels.json").project_page;
  lacks(proj4, ">" + L.outcome + "<", "hidden_sections outcome"); lacks(proj4, ">" + L.limitations + "<", "hidden_sections limitations");
  has(proj4, ">" + L.solution, "other sections stay");

  // 7. Mistakes stop the check with a message that names the file and field
  const must = (name, mutate, expect) => {
    const f = path.join(tmp, "src/content/projects/stocktill.md");
    const keep = fs.readFileSync(f, "utf8");
    fs.writeFileSync(f, mutate(keep));
    checks++;
    try {
      execFileSync("node", ["scripts/check-content.mjs"], { cwd: tmp, stdio: "pipe" });
      problems.push(name + ": the content check passed but should have failed.");
    } catch (e) {
      const msg = String(e.stderr);
      if (!msg.includes("stocktill.md") || !msg.includes(expect)) problems.push(name + ": message does not name the file and field. Got: " + msg.slice(0, 200));
    }
    fs.writeFileSync(f, keep);
  };
  must("unknown category", (t) => t.replace(/^category: .*$/m, "category: nope-zz"), 'field "category"');
  must("missing title", (t) => t.replace(/^title: .*$/m, ""), 'field "title"');
  must("missing image", (t) => t.replace(/^card_image: .*$/m, "card_image: /img/zz-missing.webp"), 'field "card_image"');
  must("unknown technology", (t) => t.replace(/- id: "?\w+"?/, "- id: zz-nope"), 'field "tech"');

  // 5. Markdown cannot add scripts, but figures and tables still work
  const post = fs.readdirSync(path.join(tmp, "src/content/posts")).find((f) => f.endsWith(".md") && !f.includes("11tydata"));
  const pp = path.join(tmp, "src/content/posts", post);
  const body = fs.readFileSync(pp, "utf8") + '\n\n<script>alert(1)</script>\n<img src="/img/zz.png" onerror="alert(2)">\n<a href="javascript:alert(3)">x</a>\n<iframe src="https://example.com"></iframe>\n\n<figure><img src="/img/itp.webp" alt="ZZ fig"><figcaption>ZZ caption</figcaption></figure>\n\n| a | b |\n|---|---|\n| 1 | 2 |\n';
  fs.writeFileSync(pp, body.replace(/^draft: true/m, "draft: false"));
  execFileSync("node", ["node_modules/@11ty/eleventy/cmd.cjs", "--quiet", "--output=e5"], { cwd: tmp, stdio: "pipe" });
  const slug = post.replace(/\.md$/, "");
  const html5 = read("e5", "blog/" + slug);
  lacks(html5, "<script>alert", "script in markdown"); lacks(html5, "onerror", "event handler in markdown"); lacks(html5, "javascript:", "javascript link in markdown"); lacks(html5, "<iframe", "iframe in markdown");
  has(html5, "<figcaption>ZZ caption</figcaption>", "figure kept"); has(html5, "<table>", "table kept");

  // 6. Unknown icon does not stop the build
  edit("src/_data/home.json", (d) => { d.show_services = true; d.services[0].icon = "no-such-icon-zz"; });
  build("e6");
  checks++;

  // 7. A newly uploaded CV replaces the old one at the same address
  fs.writeFileSync(path.join(tmp, "src/documents/zz-new-cv.pdf"), "%PDF-1.4 ZZ new CV");
  edit("src/_data/settings.json", (d) => { d.cv_file = "/documents/zz-new-cv.pdf"; });
  build("e7");
  has(fs.readFileSync(path.join(tmp, "e7/documents/byamugisha-alban-cv.pdf"), "latin1"), "ZZ new CV", "new CV upload");
  has(read("e7", "resume"), "/documents/byamugisha-alban-cv.pdf", "CV button");

} catch (e) {
  problems.push("the test could not finish: " + (e.stderr ? e.stderr.toString().slice(0, 600) : e.message));
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
if (!report("edit test (" + checks + " checks)", problems)) process.exit(1);
