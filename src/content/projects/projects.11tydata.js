export default {
  layout: "layouts/project.njk",
  nav: "/projects/",
  eleventyComputed: {
    permalink: (data) => (data.external_url || data.draft ? false : "/projects/" + data.page.fileSlug + "/"),
    pageTitle: (data) => data.title + " | " + data.profile.name,
    pageDescription: (data) => data.description,
    zoom: (data) => data.screenshot,
    ogImage: (data) => data.og_image,
  },
};
