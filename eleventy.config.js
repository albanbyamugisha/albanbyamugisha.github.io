const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const LONG = ["January","February","March","April","May","June","July","August","September","October","November","December"];

// Accepts "YYYY-MM", "YYYY-MM-DD" or a Date and returns [year, month, day|null].
function parts(value) {
  if (value instanceof Date) {
    return [value.getUTCFullYear(), value.getUTCMonth() + 1, value.getUTCDate()];
  }
  const m = String(value || "").match(/^(\d{4})-(\d{2})(?:-(\d{2}))?/);
  return m ? [Number(m[1]), Number(m[2]), m[3] ? Number(m[3]) : null] : null;
}

// What the cards and the sort controls use: the date as written, or "0" when there is none.
function dateKey(value) {
  const p = parts(value);
  if (!p) return "0";
  const pad = (n) => String(n).padStart(2, "0");
  return p[2] ? p[0] + "-" + pad(p[1]) + "-" + pad(p[2]) : p[0] + "-" + pad(p[1]);
}

// Items with an "order" come first, in that order. New items without one follow, newest first.
const byOrder = (a, b) => (a.data.order ?? 1e6) - (b.data.order ?? 1e6) || newestFirst(a, b);
// Drafts stay out of pages, lists and the sitemap unless SHOW_DRAFTS=1 is set.
const showDrafts = process.env.SHOW_DRAFTS === "1";
const live = (item) => showDrafts || !item.data.draft;
const newestFirst = (a, b) => dateKey(b.data.date).localeCompare(dateKey(a.data.date)) || a.fileSlug.localeCompare(b.fileSlug);
const hasPage = (item) => item.data.permalink !== false;

import { dirname } from "node:path";
import { copyFileSync, mkdirSync, readFileSync, realpathSync } from "node:fs";

const ICON_DIR = new URL("./node_modules/ionicons/dist/svg/", import.meta.url);
const iconCache = new Map();

const SITE_URL = JSON.parse(readFileSync(new URL("./src/_data/settings.json", import.meta.url), "utf8")).site_url.replace(/\/$/, "");

// Allow-list sanitiser for HTML that comes out of Markdown.
function makeSanitizer() {
  const TAGS = new Set("p br hr h1 h2 h3 h4 h5 h6 ul ol li blockquote pre code em strong b i u s sub sup small mark a img figure figcaption table thead tbody tfoot tr th td caption colgroup col div span details summary dl dt dd abbr cite q kbd time".split(" "));
  const ATTRS = new Set("href src alt title width height loading id class colspan rowspan scope datetime lang start type cite".split(" "));
  const URL_ATTRS = new Set(["href", "src", "cite"]);
  const SAFE_URL = /^(?:https?:|mailto:|tel:|\/|#|\.\.?\/|[^:]*$)/i;
  const VOID = new Set(["br", "hr", "img", "col"]);
  const esc = (s) => s.replace(/&(?!(?:#\d+|#x[0-9a-f]+|[a-z][a-z0-9]*);)/gi, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const TAG = /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:\s+[^\s"'<>\/=\x60]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>\x60]+))?)*)\s*(\/?)>/y;
  const ATTR = /([^\s"'<>\/=\x60]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>\x60]+)))?/g;
  return (html) => {
    let out = "";
    let i = 0;
    while (i < html.length) {
      const lt = html.indexOf("<", i);
      if (lt === -1) { out += html.slice(i); break; }
      out += html.slice(i, lt);
      if (html.startsWith("<!--", lt)) { const end = html.indexOf("-->", lt + 4); i = end === -1 ? html.length : end + 3; continue; }
      TAG.lastIndex = lt;
      const m = TAG.exec(html);
      if (!m) { out += "&lt;"; i = lt + 1; continue; }
      i = TAG.lastIndex;
      const name = m[2].toLowerCase();
      if (!TAGS.has(name)) continue;
      if (m[1]) { if (!VOID.has(name)) out += "</" + name + ">"; continue; }
      let attrs = "";
      for (const a of m[3].matchAll(ATTR)) {
        const key = a[1].toLowerCase();
        if (!ATTRS.has(key)) continue;
        const value = (a[2] ?? a[3] ?? a[4] ?? "").replace(/[\x00-\x1f\x7f]/g, "");
        if (URL_ATTRS.has(key) && !SAFE_URL.test(value.trim())) continue;
        attrs += " " + key + '="' + esc(value) + '"';
      }
      out += "<" + name + attrs + ">";
    }
    return out;
  };
}

const escAttr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const notAllowed = () => {
  throw new Error("Only plain settings between --- lines are allowed at the top of a content file.");
};

export default function (eleventyConfig) {
  // Settings at the top of a file are data only. Code in them is refused.
  eleventyConfig.setFrontMatterParsingOptions({ engines: { js: notAllowed, javascript: notAllowed, jsLegacy: notAllowed, node: notAllowed } });

  // Static files are copied as they are.
  eleventyConfig.addPassthroughCopy({
    "src/css": "css",
    "src/js": "js",
    "src/admin": "admin",
    "node_modules/@sveltia/cms/dist/sveltia-cms.js": "admin/sveltia-cms.js",
    "node_modules/@sveltia/cms/dist/chunks": "admin/chunks",
    "src/img": "img",
    "src/images": "images",
    "src/logos": "logos",
    "src/documents": "documents",
    "src/credentials": "credentials",
    "src/robots.txt": "robots.txt",
    "src/.nojekyll": ".nojekyll",
  });

  // The CV chosen in Site settings is always served at this one address, whatever the uploaded file is called.
  // Links already shared with employers then open the newest CV.
  const CV_ADDRESS = "documents/byamugisha-alban-cv.pdf";
  eleventyConfig.on("eleventy.after", ({ directories }) => {
    const { cv_file } = JSON.parse(readFileSync(new URL("./src/_data/settings.json", import.meta.url), "utf8"));
    if (!cv_file) return;
    // Only a real PDF that sits directly in the documents folder may be published.
    if (!/^\/documents\/[\w\-. ]+\.pdf$/i.test(cv_file)) throw new Error("The CV file must be a PDF in the documents folder.");
    const source = realpathSync(new URL("./src" + cv_file, import.meta.url));
    const folder = realpathSync(new URL("./src/documents/", import.meta.url));
    if (dirname(source) !== folder || readFileSync(source).subarray(0, 5).toString() !== "%PDF-") throw new Error("The CV file must be a real PDF in the documents folder.");
    mkdirSync(directories.output + "documents", { recursive: true });
    copyFileSync(source, directories.output + CV_ADDRESS);
  });

  // Eleventy skips draft: true in a normal build by itself. Switch that off: the rules above decide.
  eleventyConfig.addPreprocessor("drafts", "*", () => {});

  // Icons: {% ionicon "name" %} puts the SVG in the page. No icon script is loaded.
  eleventyConfig.addShortcode("ionicon", (wanted, cls, hidden = true) => {
    let name = String(wanted ?? "");
    if (!/^[a-z0-9-]+$/.test(name)) {
      console.warn("[icons] " + JSON.stringify(name) + " is not a valid icon name. Showing a plain icon instead.");
      name = "ellipse-outline";
    }
    if (!iconCache.has(name)) {
      let svg;
      try {
        svg = readFileSync(new URL(name + ".svg", ICON_DIR), "utf8");
      } catch {
        // An unknown name must not stop the build: warn, and show a plain circle.
        console.warn('[icons] Unknown icon name "' + name + '". Showing a plain icon instead. Names are listed in node_modules/ionicons/dist/svg/.');
        svg = readFileSync(new URL("ellipse-outline.svg", ICON_DIR), "utf8");
      }
      iconCache.set(name, svg.replace(/<title>.*?<\/title>/, "").trim());
    }
    return "<ion-icon" + (cls ? ' class="' + escAttr(cls) + '"' : "") + ' name="' + name + '"' + (hidden ? ' aria-hidden="true"' : "") + ">" + iconCache.get(name) + "</ion-icon>";
  });

  // Markdown: reuse the library Eleventy already builds.
  let md;
  const clean = makeSanitizer();
  eleventyConfig.amendLibrary("md", (lib) => {
    md = lib;
    // Whatever comes from the editor is cleaned after rendering: no scripts, frames, forms or event handlers.
    const render = lib.render.bind(lib);
    const renderInline = lib.renderInline.bind(lib);
    lib.render = (src, env) => clean(render(src, env));
    lib.renderInline = (src, env) => clean(renderInline(src, env));
    // Give each heading an id made from its text, so "## References" can be styled and linked.
    const open = lib.renderer.rules.heading_open;
    lib.renderer.rules.heading_open = (tokens, i, options, env, self) => {
      const text = tokens[i + 1].children.map((t) => t.content).join("");
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      if (id) tokens[i].attrSet("id", id);
      return open ? open(tokens, i, options, env, self) : self.renderToken(tokens, i, options);
    };
  });
  eleventyConfig.addFilter("md", (text) => (text ? md.render(String(text)) : ""));
  eleventyConfig.addFilter("mdInline", (text) => (text ? md.renderInline(String(text)) : ""));

  eleventyConfig.addFilter("monthYear", (value) => {
    const p = parts(value);
    return p ? MONTHS[p[1] - 1] + " " + p[0] : "";
  });
  eleventyConfig.addFilter("longDate", (value) => {
    const p = parts(value);
    return p ? p[2] + " " + LONG[p[1] - 1] + " " + p[0] : "";
  });
  eleventyConfig.addFilter("isoDate", (value) => {
    const p = parts(value);
    return p ? dateKey(value) : "";
  });
  eleventyConfig.addFilter("dateKey", dateKey);
  eleventyConfig.addFilter("absUrl", (url) => (/^https?:/.test(url) ? url : SITE_URL + url));
  eleventyConfig.addFilter("issuerKey", (name) => String(name).replace(/ /g, "-"));
  eleventyConfig.addFilter("host", (url) =>
    String(url).replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "")
  );
  eleventyConfig.addFilter("neighbours", (list, url) => {
    const i = list.findIndex((item) => item.url === url);
    return { prev: i > 0 ? list[i - 1] : null, next: i >= 0 && i < list.length - 1 ? list[i + 1] : null };
  });
  // Filter buttons and drop-downs are built from what is actually on the page.
  eleventyConfig.addFilter("categoryFilters", (items, list) => {
    const present = new Set(items.map((i) => i.data.category));
    return (list || []).filter((c) => present.has(c.key)).map((c) => ({ key: c.key, label: c.label }));
  });
  eleventyConfig.addFilter("byKey", (list, key) => (list || []).find((c) => c.key === key) || {});
  eleventyConfig.addFilter("shown", (list) => (list || []).filter((i) => i.show !== false));
  eleventyConfig.addFilter("fill", (text, values) => String(text).replace(/\{(\w+)\}/g, (m, k) => (k in values ? values[k] : m)));
  eleventyConfig.addFilter("techOptions", (items, tech) => {
    const ids = new Set();
    items.forEach((i) => (i.data.tech || []).filter((t) => t.card !== false).forEach((t) => ids.add(t.id)));
    return [...ids].sort().map((id) => ({ value: id, label: tech[id] ? tech[id].label : id }));
  });
  eleventyConfig.addFilter("issuerOptions", (items) => {
    const map = new Map();
    items.forEach((i) => map.set(String(i.data.issuer).replace(/ /g, "-"), i.data.issuer));
    return [...map].sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0)).map(([value, label]) => ({ value, label }));
  });
  eleventyConfig.addFilter("sortByUrl", (items) => [...items].sort((a, b) => (a.url < b.url ? -1 : 1)));
  // Resume rows: "School, Place" style headings from two fields.
  eleventyConfig.addFilter("headed", (list, main, extra) =>
    (list || []).map((row) => ({ ...row, head: row[main] + (extra && row[extra] ? ", " + row[extra] : "") }))
  );
  // A skill gets a logo when its name matches a technology in techs.json.
  eleventyConfig.addFilter("techId", (name, techs) => Object.keys(techs).find((id) => techs[id].label === name) || "");
  eleventyConfig.addFilter("withCard", (list) => (list || []).filter((t) => t.card !== false));
  eleventyConfig.addFilter("ids", (list) => (list || []).map((t) => t.id));

  // Content lists. Drafts are left out everywhere.
  eleventyConfig.addCollection("projects", (api) =>
    api.getFilteredByGlob("src/content/projects/*.md").filter(live).sort(byOrder)
  );
  eleventyConfig.addCollection("projectPages", (api) =>
    api.getFilteredByGlob("src/content/projects/*.md").filter(live).filter(hasPage).sort(byOrder)
  );
  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/content/posts/*.md").filter(live).sort(newestFirst)
  );
  eleventyConfig.addCollection("certificates", (api) =>
    api.getFilteredByGlob("src/content/certificates/*.md").filter(live).sort(byOrder)
  );
  // Certificate pages, newest first, so the previous and next links follow the date.
  eleventyConfig.addCollection("certificatePages", (api) =>
    api
      .getFilteredByGlob("src/content/certificates/*.md")
      .filter(live)
      .filter(hasPage)
      .sort((a, b) => dateKey(b.data.date).localeCompare(dateKey(a.data.date)) || byOrder(a, b))
  );

  // Templates are written with line breaks between tags; the pages never had spaces there.
  eleventyConfig.addTransform("tight-html", (content, outputPath) =>
    outputPath && outputPath.endsWith(".html") ? content.replace(/>\s*\n\s*</g, "><") : content
  );

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    templateFormats: ["md", "njk", "html"],
    // Articles and project text are never run as template code.
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
}
