# Alban Byamugisha's portfolio

[![Check site](https://github.com/albanbyamugisha/albanbyamugisha.github.io/actions/workflows/check.yml/badge.svg)](https://github.com/albanbyamugisha/albanbyamugisha.github.io/actions/workflows/check.yml)
[![Deploy site](https://github.com/albanbyamugisha/albanbyamugisha.github.io/actions/workflows/deploy.yml/badge.svg?branch=prod)](https://github.com/albanbyamugisha/albanbyamugisha.github.io/actions/workflows/deploy.yml)

The source of my personal website, where I share my projects, resume, certificates and articles. I am a software engineering student at Mbarara University of Science and Technology in Uganda.

**Live site:** [albanbyamugisha.github.io](https://albanbyamugisha.github.io/)

![Home page of the portfolio](docs/screenshot.webp)

## What it does

- Presents each project as a short report: the problem, the solution, how it was built, the outcome and its limitations
- Filters and sorts projects, certificates and articles
- Works on phones and computers, in light and dark mode
- Lets me edit the content in a browser, without changing code
- Checks every change before it can be published

## Tech stack

<table>
  <tr>
    <td align="center"><img src="docs/icons/html5.svg" width="36" height="36" alt=""><br>HTML</td>
    <td align="center"><img src="docs/icons/css.svg" width="36" height="36" alt=""><br>CSS</td>
    <td align="center"><img src="docs/icons/javascript.svg" width="36" height="36" alt=""><br>JavaScript</td>
    <td align="center"><img src="docs/icons/nodedotjs.svg" width="36" height="36" alt=""><br>Node.js</td>
    <td align="center"><img src="docs/icons/git.svg" width="36" height="36" alt=""><br>Git</td>
    <td align="center"><img src="docs/icons/github.svg" width="36" height="36" alt=""><br>GitHub</td>
  </tr>
</table>

| Part | Tool |
|---|---|
| Site generator | [Eleventy](https://www.11ty.dev/) with Nunjucks templates |
| Content editor | [Sveltia CMS](https://github.com/sveltia/sveltia-cms) |
| Icons | [Ionicons](https://ionic.io/ionicons), built into the pages |
| Hosting and publishing | GitHub Pages and GitHub Actions |

## Run it on your computer

You need [Node.js](https://nodejs.org/) 24 and Git.

```bash
git clone https://github.com/albanbyamugisha/albanbyamugisha.github.io.git
cd albanbyamugisha.github.io
npm ci --ignore-scripts
npm start
```

Then open <http://localhost:8080>.

| Command | What it does |
|---|---|
| `npm start` | Runs the site and reloads it when a file changes |
| `npm test` | Checks the content and templates |
| `npm run build` | Builds the finished site into `_site/` |

To see draft articles as well, put `SHOW_DRAFTS=1` before a command, for example `SHOW_DRAFTS=1 npm start`.

## Where things are

```text
src/
  _data/       site settings, home page, resume and labels
  _includes/   layouts and shared parts of the pages
  admin/       the content editor
  content/     projects, articles and certificates
  css/  js/    styles and scripts
  img/         images
docs/          editing guide and image credits
AGENTS.md      rules for working on this site
.github/       checks and publishing
```

## Edit the content

Projects, articles and the rest of the content can be changed in the editor at `/admin/` or directly in the files under `src/`. The steps are in the [editing guide](docs/editing.md).

## Publish a change

1. Changes go to the `main` branch first, where they are checked.
2. A pull request from `main` to `prod` shows what will change.
3. Merging it publishes the live site.

If a check or the build fails, nothing is published and the live site stays as it is.

## Credits

- The design started from the [vCard template](https://github.com/codewithsadee/vcard-personal-portfolio) by codewithsadee, used under the MIT License. Its notice is kept in `src/css/template.css`.
- Photo sources are listed in [docs/image-credits.md](docs/image-credits.md).

## Contact

Email [albanbyamugisha@gmail.com](mailto:albanbyamugisha@gmail.com) or find me on [LinkedIn](https://www.linkedin.com/in/albanbyamugisha/).
