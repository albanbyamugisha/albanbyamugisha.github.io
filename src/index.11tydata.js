export default {
  eleventyComputed: {
    pageTitle: (d) => d.home.seo.title,
    pageDescription: (d) => d.home.seo.description,
    ogImage: (d) => d.home.seo.share_image,
  },
};
