export default {
  eleventyComputed: {
    pageTitle: (d) => d.contact.seo.title,
    pageDescription: (d) => d.contact.seo.description,
    ogImage: (d) => d.contact.seo.share_image,
  },
};
