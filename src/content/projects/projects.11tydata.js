export default {
  layout: "layouts/project.njk",
  nav: "/projects/",
  eleventyComputed: {
    permalink: (data) => (data.external_url || (data.draft && process.env.SHOW_DRAFTS !== "1") ? false : "/projects/" + data.page.fileSlug + "/"),
    pageTitle: (data) => data.title + data.labels.title_separator + data.settings.name,
    pageDescription: (data) => data.description,
    zoom: (data) => data.screenshot,
    ogImage: (data) => data.og_image,
  },
};
