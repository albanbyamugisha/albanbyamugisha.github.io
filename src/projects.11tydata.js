export default {
  eleventyComputed: {
    pageTitle: (d) => d.labels.projects_page.seo.title,
    pageDescription: (d) => d.labels.projects_page.seo.description,
    ogImage: (d) => d.labels.projects_page.seo.share_image,
  },
};
