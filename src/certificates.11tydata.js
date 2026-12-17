export default {
  eleventyComputed: {
    pageTitle: (d) => d.labels.certificates_page.seo.title,
    pageDescription: (d) => d.labels.certificates_page.seo.description,
    ogImage: (d) => d.labels.certificates_page.seo.share_image,
  },
};
