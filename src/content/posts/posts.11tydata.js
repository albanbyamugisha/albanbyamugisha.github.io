export default {
  layout: "layouts/post.njk",
  nav: "/blog/",
  eleventyComputed: {
    permalink: (data) => (data.draft ? false : "/blog/" + data.page.fileSlug + "/"),
    pageTitle: (data) => (data.page_title || data.title) + " | " + data.profile.name,
    pageDescription: (data) => data.description,
    ogImage: (data) => data.og_image,
  },
};
