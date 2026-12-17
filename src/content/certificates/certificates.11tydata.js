export default {
  layout: "layouts/certificate.njk",
  nav: "/certificates/",
  copy_script: true,
  eleventyComputed: {
    // A certificate with no file has a card and a verify link, but no page.
    permalink: (data) => ((data.draft && process.env.SHOW_DRAFTS !== "1") || !data.file ? false : "/certificates/" + data.page.fileSlug + "/"),
    pageTitle: (data) => data.title + data.labels.title_separator + data.settings.name,
    pageDescription: (data) => data.summary || data.title + ", " + data.issuer,
    ogImage: (data) => data.og_image || data.image,
  },
};
