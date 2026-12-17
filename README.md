# albanbyamugisha.github.io

Portfolio of Alban Byamugisha, software engineering student at Mbarara University of Science and Technology.

The site is built with [Eleventy](https://www.11ty.dev/) 3 and Nunjucks. Pages come from content files in `src/content/` and data files in `src/_data/`. The built site goes to `_site/`.

## Run it

Use the Node version in `.node-version`.

```
npm ci            # install the exact versions in package-lock.json
npm run build     # build the site into _site/
npm start         # build, serve at http://localhost:8080 and rebuild on every change
```

To look at drafts, build with `SHOW_DRAFTS=1 npm run build`. In a normal build, pages marked `draft: true` are left out of pages, lists and the sitemap.

## Branches

- `main` is for development. Changes go here first.
- `prod` is the live site. When `prod` changes, GitHub Actions runs `npm ci` and `npm run build`, then publishes `_site/` through GitHub Pages.

## Where things are

| Folder or file | What it holds |
|---|---|
| `src/content/projects/` | One file for each project card. |
| `src/content/posts/` | One file for each blog post. |
| `src/content/certificates/` | One file for each certificate. |
| `src/_data/profile.json`, `resume.json` | Name, contacts, about text, and the Resume page. |
| `src/_data/techs.json` | Names and brand colours for the technology logos. |
| `src/_includes/` | Layouts and partials. |
| `src/*.njk` | The home, resume, list, 404, sitemap and redirect pages. |
| `src/css/`, `src/js/` | Styles and page scripts. |
| `src/img/`, `src/img/uploads/` | Images. Uploads from the editor go in `uploads/`. |
| `src/admin/` | The editor page and its settings. See `docs/editing.md`. |

No page loads a script from another site. Icons are drawn from the `ionicons` package at build time, and the editor script is copied from `@sveltia/cms`.

## Add a project

1. Copy an existing file in `src/content/projects/` and rename it. The file name becomes the address, for example `my-app.md` gives `/projects/my-app/`.
2. Change the front matter: `title`, `short_title`, `summary`, `category` (`desktop`, `fullstack` or `frontend`), `date` (like `"2026-10"`), `card_image`, `tech` and the other fields. Leave out any section you do not need.
3. If the card should only link to another site, set `external_url`. No page is built then.
4. Set `draft: true` until it is ready.
5. Put images in `src/img/uploads/` and refer to them as `/img/uploads/name.webp`.
6. Run `npm run build` and check the page.

New logos: add the id (the logo file name in `src/logos/`), its label and brand colour to `src/_data/techs.json`.

## Add a blog post

1. Add a file to `src/content/posts/`, for example `my-post.md`.
2. Front matter: `title`, `summary`, `description`, `date`, `category` (`education`, `engineering`, `security` or `everyday`), `cover`, `cover_alt`, `draft`. Add `linkedin_url` if the post is also on LinkedIn.
3. Write the text in Markdown below the front matter. Figures can be written as `<figure><img ...><figcaption>...</figcaption></figure>`. End with a `## References` list.

## Add a certificate

Add a file to `src/content/certificates/` with `title`, `issuer`, `date`, `category` (`courses`, `competitions` or `recognition`), `image`, `file`, `verify_url` and `summary`. A certificate with no `file` gets a card but no page.

## Redirects and sitemap

Old addresses that now forward are listed in `src/_data/redirects.json`. `sitemap.xml` is built from the pages that exist.

## Credits

The layout is based on the vCard template by codewithsadee (notice in `src/css/template.css`). Photo sources are in `docs/image-credits.md`.
