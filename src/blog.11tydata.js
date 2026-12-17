export default {
  eleventyComputed: {
    pageTitle: (d) => d.labels.blog_page.seo.title,
    pageDescription: (d) => d.labels.blog_page.seo.description,
    ogImage: (d) => d.labels.blog_page.seo.share_image,
  },
};
