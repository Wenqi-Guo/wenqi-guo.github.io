# Academic Website Template

Build a personal academic website with Hugo and HugoBlox. English is the default at `/`. The 中文 or English link at the top right switches between translations of the current page. The CV link opens the matching PDF in the same tab.

## Quick start

1. Copy the template into your own repository, clone it, and open the project directory.
2. Install Hugo Extended 0.162.1, Go, Node.js 22, and pnpm 10.14.0. For a local CV preview or a full build, also install [TeX Live](#edit-the-cv).
3. Run the commands below. The first run requires an internet connection to download dependencies and Hugo modules.

```sh
pnpm install --frozen-lockfile
pnpm run cv  # Skip this step to preview just the HTML pages.
pnpm dev
```

Open the [local preview](http://localhost:1313/). The browser refreshes automatically when you save changes to Markdown or YAML files.

## Customize your profile

Edit [data/authors/me.yaml](data/authors/me.yaml) with your own details. Keep the filename and `slug: me` unchanged so the home page can find your profile.

```yaml
schema: hugoblox/author/v1
slug: me
is_owner: true
name:
  display: "Your Name"
  given: "Your Given Name"
  family: "Your Family Name"
links:
  - icon: envelope
    url: mailto:you@example.com
role: "Your Position"
affiliations:
  - name: "Your Institution"
    url: "https://example.org/"
bio: |
  Write a short introduction here.
  Describe your research interests and current work.

education:
  - degree: "Current Degree"
    institution: "Current Institution"
    start: "2023"
    current: true
  - degree: "Previous Degree"
    institution: "Previous Institution"
    start: "2018"
    end: "2022"
```

- **Contact email** — Replace the address after `mailto:` with your public email. It appears with an envelope icon below your affiliation.
- **Biography** — The `bio` field supplies the text under About on the home page. The YAML `|` marker lets you write multiple lines. Indent each line by two spaces.
- **Education** — Entries appear in the order you list them. For an ongoing degree, set `current: true` to display Present as the end date. For a completed degree, provide both `start` and `end`. Put years in quotes.
- **Profile photo** — Replace `assets/media/authors/me.jpg` with a square photo.
- **Site icon** — Replace `assets/media/icons/custom/icons.jpg` with a square image that stays recognizable at small sizes. Hugo generates PNG icons for browser tabs and mobile home screens during the build.

## Edit the pages

| Page | File | What to edit |
| --- | --- | --- |
| Home | [content/_index.md](content/_index.md) | Adjust the layout and background. To rename the About section, add `about_title: "About Me"` below `username: me` at the same indentation level. |
| Research | [content/research.md](content/research.md) | Replace the text below the second `---` with your research interests and links. |
| Awards | [content/awards.md](content/awards.md) | Replace the placeholder with your awards and honors. |
| Publications | [content/publications.md](content/publications.md) | Replace the placeholder with your list of publications. |
| CV | [data/cv/cv.tex](data/cv/cv.tex) | Edit the LaTeX source. The CV is independent of the home page profile. |

## Maintain the Chinese translation

- Keep each Chinese page beside the English source, using the same filename with a `.zh.md` suffix, such as [content/research.zh.md](content/research.zh.md). Hugo pairs the pages automatically and publishes Simplified Chinese under `/zh/`.
- Edit [data/zh/authors/me.yaml](data/zh/authors/me.yaml) for the Chinese profile. It inherits the name, email and avatar from the English profile. Keep both education lists in sync, including the dates.
- Edit [config/_default/params.zh.yaml](config/_default/params.zh.yaml) for the Chinese description and copyright notice. Shared Chinese labels live in [i18n/zh-cn.yaml](i18n/zh-cn.yaml).
- Edit navigation labels and links in [config/_default/menus.yaml](config/_default/menus.yaml) and [config/_default/menus.zh.yaml](config/_default/menus.zh.yaml). Hugo adds the language prefix to each menu URL. Items with lower `weight` values appear farther left. To change the timeline styling, edit [assets/css/custom.css](assets/css/custom.css).

## Edit the CV

The two standalone LaTeX files are independent of the website profile. Update both when your details change.

| Edition | Source | Compiler | Published URL |
| --- | --- | --- | --- |
| English | [cv.tex](data/cv/cv.tex) | pdfLaTeX | `/uploads/cv.pdf` |
| 简体中文 | [cv-zh.tex](data/cv/cv-zh.tex) | XeLaTeX with xeCJK and Fandol | `/zh/uploads/cv.pdf` |

The first commands in each file set the name, homepage, university, school and role. Edit the introduction and the `\education` entries directly. The English file also includes commented examples for awards and publications.

The legacy `/cv/` address still opens the English PDF. On Overleaf, upload the desired file as the main document, select its compiler and copy changes back to the same source file.

For a local preview on Ubuntu 24.04, install the packages used by GitHub Actions.

```sh
sudo apt-get update
sudo apt-get install --no-install-recommends texlive-latex-extra texlive-fonts-recommended texlive-fonts-extra texlive-xetex texlive-lang-chinese
pnpm run cv
```

Review `static/uploads/cv.pdf` and `static/zh/uploads/cv.pdf`. Git ignores both generated files and the intermediate files in `data/cv/build/`. GitHub Actions compiles and verifies both PDFs before deployment. A compilation error leaves the previous site online.

## Build and deploy

Before publishing, review your profile, images, and both translations of all four pages and both CVs. Update the following settings for your site.

- In `config/_default/params.yaml`, set `name` and `description` under `hugoblox.identity` and review the footer copyright settings.
- In `config/_default/hugo.yaml`, set `baseURL` to your site's URL, including the trailing slash. For a GitHub Pages project site, include the repository name in the URL.
- In `package.json`, update the project name and description.

Run `pnpm build` to compile both CVs, build the static site, and generate the Pagefind search index. The deployable site is in `public/`.

To deploy with GitHub Pages, open **Settings → Pages** in your repository and select **GitHub Actions** as the publishing source. Each push to `main` triggers the included workflow, which builds and deploys the site using the URL provided by GitHub Pages.
