export default {
  layout: "layouts/post.njk",
  nav: "/blog/",
  eleventyComputed: {
    permalink: (data) => ((data.draft && process.env.SHOW_DRAFTS !== "1") ? false : "/blog/" + data.page.fileSlug + "/"),
    pageTitle: (data) => (data.page_title || data.title) + data.labels.title_separator + data.settings.name,
    pageDescription: (data) => data.description,
    ogImage: (data) => data.og_image || data.cover,
  },
};
