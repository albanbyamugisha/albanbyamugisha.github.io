# Editing the site

Every visible part of the site can be edited in a browser: words, links, images, labels, menus, headings and icons. No code is needed.

The editor is Sveltia CMS. It saves your work as small commits on the `main` branch. `main` is the development copy. The live site is the `prod` branch, so nothing you save here goes live until you publish it (see "How a change reaches the live site").

The editor page is `/admin/` on the site. Its settings are in `src/admin/config.yml`.

## Sign in

You sign in with a personal access token. It is a long password that lets the editor save to this one repository.

Make the token once:

1. Sign in to GitHub. Make sure two-factor sign-in is on for your account.
2. Open Settings, then Developer settings, then Personal access tokens, then Fine-grained tokens.
3. Click Generate new token.
4. Name it `site editor`. Set the expiry to 90 days.
5. Under Repository access, choose Only select repositories and pick `albanbyamugisha.github.io`.
6. Under Permissions, then Repository permissions, set Contents to Read and write. Leave the rest alone.
7. Click Generate token and copy it. GitHub shows it once.

Use the token:

1. Open the editor page.
2. Click Sign In Using Access Token.
3. Paste the token and confirm.

The browser remembers the token. On a shared computer, sign out when you finish, using the menu at the top right. When the token expires, make a new one the same way.

Keep the token safe:

- Use a fine-grained token for this one repository only, with Contents set to Read and write and nothing else.
- Give it a short expiry. 30 to 90 days is enough. Make a new one when it ends.
- The token is kept in the browser's storage for this site. Sign out when you use a shared computer, and do not sign in on a computer you do not trust.
- Never paste the token into a file, a chat or the repository.
- If it may have leaked, delete it at once in GitHub under Developer settings, Personal access tokens. Then check the repository's recent commits for changes you did not make, and make a new token.

To lower the risk, no page on this site runs a script from another site. The editor script and the page scripts are served from this site only, and every page carries a Content-Security-Policy.

## Where each part is edited

Open the editor and use these screens. The first group is under **Site settings and pages**.

| What you see on the site | Where to edit it |
|---|---|
| Name, title, photo, site address, share image, browser icon | Site settings |
| Sidebar contacts, social links, CV file | Site settings |
| Contact page heading, text and buttons | Contact page (the details and links come from Site settings) |
| Menu items and their icons | Site settings |
| Home page text, buttons, services, technologies, search description | Home page |
| Page titles and search descriptions of the Projects, Certificates and Blog pages | Page headings and labels |
| Filter and sort words, "All", counts, back and next links | Page headings and labels |
| Section headings and table headings on project pages | Page headings and labels |
| Labels on certificate pages, copy messages | Page headings and labels |
| Enlarged picture and screen-reader labels | Page headings and labels |
| "Page not found" and forwarding page text | Page headings and labels |
| Resume headings, rows and buttons | Resume |
| Names of project, post and certificate types | Categories |
| Technology names, colours and uploaded logos | Technologies |
| Old addresses that forward to new ones | Redirects |
| One project, post or certificate | Projects, Blog posts, Certificates |

Rules that apply to every list:

- Every list can have items added, removed and reordered.
- Where there is a **Show on site** switch, turn it off to hide the item without deleting it.
- Every main section on the Home, Resume and project pages has a show or hide switch. A project page also has "Sections to hide on this page".
- An empty optional field leaves no empty heading or box.
- Categories and technologies have a **key**. Projects, posts and certificates store that key. Do not rename a key that is in use: items with the old key would lose their category and the build stops. Add a new one and move the items instead.
- Icons: type the name of an icon from <https://ionic.io/ionicons>, for example `mail-outline`. A wrong name shows a plain circle and a warning in the build log.
- Technology logos: use the built-in one with the same key, or upload a PNG or WebP picture. SVG files and web pages cannot be uploaded, because they can carry code.
- Text written in the editor cannot add scripts, frames, forms or event handlers. They are removed when the site is built. Pictures with captions and tables still work.

## What is not edited in the editor

These stay in the files, because a wrong change could break or weaken the site: the layouts in `src/_includes/`, the styles in `src/css/`, the page scripts in `src/js/`, the Content-Security-Policy (`src/_data/csp.json`), the publishing workflows in `.github/`, and the package files. Ask for help or change them with a normal pull request.

## Checks before publishing

`npm test` runs these checks. The same checks run on every pull request and push.

- No template holds fixed visible text.
- Every content file has the required fields, a known category and technology, an existing image and an address that nobody else uses.
- The editor settings (`src/admin/config.yml`) match the data files in both directions and follow the official Sveltia CMS schema.
- An edit test in a temporary copy changes a value on every screen, adds and removes list items, hides sections, rebuilds and checks the pages.

`npm run build` stops with a message that names the file and the field if a required field is empty, an address is used twice, a link or image is missing, or a category or technology is unknown.

## Add a project

1. Click Projects, then New Project.
2. Leave Draft on. Fill in the title, short title, card text, search description, type, date, card image and its description. These are marked required.
3. Fill in the other parts you have. Empty optional parts are fine.
4. If the project only links to another site, fill in External link. The card then opens that address and no project page is made.
5. Check the web address in the Slug panel on the right. It cannot be changed after the first save.
6. Click Save.

## Add a blog post

1. Click Blog posts, then New Blog post.
2. Leave Draft on. Fill in the title, summary, search description, date, topic, cover image and its description.
3. Write the text in the Post text box. Use the Image button to add a chart. Fill in the caption there.
4. Finish the post with a heading called References and a list of sources.
5. Click Save.

## Upload an image

- In any image box, click it, then choose Upload or pick a file you already uploaded.
- Files go to `src/img/uploads/` and are served from `/img/uploads/`.
- Files over 5 MB are refused. Pictures are turned into WebP and made at most 1600 pixels wide.
- Always write the image description (alt text). It is read out for people who cannot see the picture.

## Replace the CV

1. Open Site settings and find CV file (PDF).
2. Click Replace, then upload the new PDF. It must be 5 MB or smaller and can have any name.
3. Click Save, then publish as usual.

The address `/documents/byamugisha-alban-cv.pdf` always opens the newest CV, so links you already shared keep working. The CV is public: check which phone number and address it shows.

## Save a draft

Draft is on by default for new projects and posts. While it is on, the item is saved but the site does not show it. Save as often as you like. To publish, turn Draft off, save, and then publish the change (next part).

Note: every save is a commit on `main`. A draft is hidden by the site build, not by the editor. The build leaves drafts out of pages, lists and the sitemap. To see them on your computer, run `SHOW_DRAFTS=1 npm run build` and open `_site/`.

## How a change reaches the live site

1. You save in the editor. The change is committed to `main`.
2. Check the result. Run the site from `main` on your computer, or open the build GitHub makes for `main` if there is one.
3. When you are happy, publish by merging `main` into `prod`. On GitHub, open
   https://github.com/albanbyamugisha/albanbyamugisha.github.io/compare/prod...main , click Create pull request, then Merge pull request.
4. GitHub Pages builds the site from `prod`. The change is live after a few minutes.

To undo a published change, revert the merge on GitHub and merge again.

## Work on your computer (optional)

In Chrome, Edge or Brave, open the editor from a local server. Click Work with Local Repository and choose the repository folder. Changes are written to your files. Nothing is saved to GitHub until you commit and push. Run `git pull` first so you start from the latest saved work.

## Sign-in options compared

Checked against the Sveltia CMS documentation for version 5.10.0 (December 2026). Sources are at the end.

| | Access token (chosen) | OAuth with sveltia-cms-auth | Sveltia CMS Additions |
|---|---|---|---|
| What it is | You paste a GitHub token | A small Cloudflare Worker plus a GitHub App | A newer Cloudflare Worker with its own accounts, roles and sign-in |
| Cost | Free | Free (Cloudflare free plan) | Free (Cloudflare free plan) |
| Accounts to create | None | Cloudflare account, GitHub App | Cloudflare account, GitHub App made by its setup wizard |
| What Alban does | Make one token (7 steps above) | Deploy the Worker, register a GitHub App, copy its ID and secret into the Worker, install it on the repo, add `base_url` to the config | Click Deploy, set an admin secret, turn on the Worker URL, run the setup wizard, add `auth_type` and `base_url` to the config |
| Access it grants | Only what the token allows: this repo, Contents read and write | The GitHub App: this repo, Contents and Pull requests read and write | Tokens limited to this repo and to the person's role |
| Main risks | Token sits in the browser's storage. It can write to every branch, including `prod`. Expires and must be renewed | A Worker and a client secret to keep safe. More parts that can break. The authors say most sites do not need it | An admin secret to keep safe, a Worker that hands out write tokens, more to update. Built for teams |
| Fits one student editor | Yes | No, more than needed | No, more than needed |

Also in the docs: PKCE sign-in (no server) is not available yet, because GitHub does not support it for browser apps. Netlify sign-in only helps sites hosted on Netlify.

Why the token: one editor, who already owns the repository, needs no server and no extra account. The cost is a token to renew every 90 days.

### Lower the token risk

A token that can write to the repository can also write to `prod`. Protect `prod` on GitHub: Settings, then Rules, then Rulesets, then New branch ruleset. Target `prod`, turn on Require a pull request before merging, and do not add yourself to the bypass list. Then a leaked token cannot change the live site directly. Not tested here. Check that your plan allows it.

Sources:
- https://sveltiacms.app/docs/backends/github (sign-in methods)
- https://sveltiacms.app/docs/additions/setup (Additions)
- https://github.com/sveltia/sveltia-cms-auth (Worker and GitHub App)
- https://sveltiacms.app/docs/workflows/simple (saves go to the branch)
- https://sveltiacms.app/docs/security (security advice)

## Install settings

Packages are installed with exact versions from `package-lock.json`, and install scripts are not run. Use `npm ci --ignore-scripts`. The workflows do the same. There is no `.npmrc` file in the repository. To add a package, use `npm install --save-exact --ignore-scripts <name>`.

## Update the editor

The editor script comes from the `@sveltia/cms` package. Its exact version is in `package.json`, and `npm run build` copies the script and its parts into `/admin/`. Nothing is loaded from unpkg.

To update:

1. See the newest version at https://www.npmjs.com/package/@sveltia/cms .
2. Run `npm install --save-dev --save-exact @sveltia/cms@NEW` (`NEW` is the version number).
3. Run `npm run build`, open `/admin/` and check that the sign-in screen shows. Look at the browser console for blocked requests.

Two things are still requested from other hosts, and the page policy allows only the first: the editor's fonts come from cdn.jsdelivr.net (fonts only, no scripts). The editor also tries to check unpkg for a newer version and githubstatus.com for GitHub's status. The policy blocks both. The editor works without them.

The policy for this page is in `src/admin/index.html`. It allows connections only to `api.github.com` and `raw.githubusercontent.com`.
