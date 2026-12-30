# Academic Website Template

Build a personal academic website with Hugo and HugoBlox. The site includes Home, Research, Awards, and Publications pages in English. The CV link opens a PDF in the same tab.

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

Edit navigation labels and links in [config/_default/menus.yaml](config/_default/menus.yaml). Items with lower `weight` values appear farther left. To change the timeline styling, edit [assets/css/custom.css](assets/css/custom.css).

## Edit the CV

Edit [data/cv/cv.tex](data/cv/cv.tex) and push the change to `main`. GitHub Actions compiles the PDF before building the site. A compilation error stops deployment and leaves the previous site online. The CV menu and the old `/cv/` address both open `/uploads/cv.pdf`.

The first commands in the file set the name, homepage, university, school, and role. Edit the text under `About Me` and the `\education` entries directly. To add awards or publications, uncomment the examples at the end and replace the sample text.

**Overleaf** — Upload `cv.tex` to a blank project, set it as the main document, and select pdfLaTeX. Copy the edited source back to `data/cv/cv.tex` before pushing. The repository only tracks the source and build script.

**Local preview** — Use TeX Live with pdfLaTeX and Source Sans Pro. On Ubuntu 24.04, install the packages used by the workflow.

```sh
sudo apt-get update
sudo apt-get install --no-install-recommends texlive-latex-extra texlive-fonts-recommended texlive-fonts-extra
```

Run `pnpm run cv` from the project root after editing the file. Open `static/uploads/cv.pdf` to review it. Git ignores the generated PDF and intermediate files in `data/cv/build/`.

## Build and deploy

Before publishing, review your profile, images, and all four pages and the CV. Update the following settings for your site.

- In `config/_default/params.yaml`, set `name` and `description` under `hugoblox.identity` and review the footer copyright settings.
- In `config/_default/hugo.yaml`, set `baseURL` to your site's URL, including the trailing slash. For a GitHub Pages project site, include the repository name in the URL.
- In `package.json`, update the project name and description.

Run `pnpm build` to compile the CV, build the static site, and generate the Pagefind search index. The deployable site is in `public/`.

To deploy with GitHub Pages, open **Settings → Pages** in your repository and select **GitHub Actions** as the publishing source. Each push to `main` triggers the included workflow, which builds and deploys the site using the URL provided by GitHub Pages.
