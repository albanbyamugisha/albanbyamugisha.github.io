export default {
  eleventyComputed: {
    pageTitle: (d) => d.resume.seo.title,
    pageDescription: (d) => d.resume.seo.description,
    ogImage: (d) => d.resume.seo.share_image,
  },
};
