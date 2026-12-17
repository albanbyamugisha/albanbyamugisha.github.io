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

import { readFileSync } from "node:fs";

const ICON_DIR = new URL("./node_modules/ionicons/dist/svg/", import.meta.url);
const iconCache = new Map();

const SITE_URL = JSON.parse(readFileSync(new URL("./src/_data/site.json", import.meta.url), "utf8")).url;

export default function (eleventyConfig) {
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

  // Eleventy skips draft: true in a normal build by itself. Switch that off: the rules above decide.
  eleventyConfig.addPreprocessor("drafts", "*", () => {});

  // Icons: {% ionicon "name" %} puts the SVG in the page. No icon script is loaded.
  eleventyConfig.addShortcode("ionicon", (name, cls, hidden = true) => {
    if (!iconCache.has(name)) {
      let svg;
      try {
        svg = readFileSync(new URL(name + ".svg", ICON_DIR), "utf8");
      } catch {
        throw new Error('Unknown icon name "' + name + '". Names are listed in node_modules/ionicons/dist/svg/.');
      }
      iconCache.set(name, svg.replace(/<title>.*?<\/title>/, "").trim());
    }
    return "<ion-icon" + (cls ? ' class="' + cls + '"' : "") + ' name="' + name + '"' + (hidden ? ' aria-hidden="true"' : "") + ">" + iconCache.get(name) + "</ion-icon>";
  });

  // Markdown: reuse the library Eleventy already builds.
  let md;
  eleventyConfig.amendLibrary("md", (lib) => {
    md = lib;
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
  eleventyConfig.addFilter("categoryFilters", (items, order) => {
    const present = new Set(items.map((i) => i.data.category));
    const keys = Array.isArray(order) ? order : Object.keys(order);
    return keys
      .filter((k) => present.has(k))
      .map((k) => ({ key: k, label: typeof order[k] === "string" ? order[k] : order[k].filter }));
  });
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
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
