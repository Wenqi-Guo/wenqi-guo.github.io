# Academic Website Template

Build a personal academic website with Hugo and HugoBlox. The template includes Home, Research, and CV pages in English. Home and CV share an education timeline, so you only need to update it once.

## Quick start

1. Copy the template into your own repository, clone it, and open the project directory.
2. Install Hugo Extended 0.162.1, Go, Node.js 22, and pnpm 10.14.0.
3. Run the commands below. The first run requires an internet connection to download dependencies and Hugo modules.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the [local preview](http://localhost:1313/). The browser refreshes automatically when you save changes to Markdown or YAML files.

## Customize your profile

Edit [data/authors/me.yaml](data/authors/me.yaml) with your own details. Keep the filename and `slug: me` unchanged so Home and CV can both find your profile.

```yaml
schema: hugoblox/author/v1
slug: me
is_owner: true
name:
  display: "Your Name"
  given: "Your Given Name"
  family: "Your Family Name"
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

- **Biography** — The `bio` field supplies the text under About on the home page. The YAML `|` marker lets you write multiple lines. Indent each line by two spaces.
- **Education** — Entries appear in the order you list them. For an ongoing degree, set `current: true` to display Present as the end date. For a completed degree, provide both `start` and `end`. Put years in quotes.
- **Profile photo** — Replace `assets/media/authors/me.jpg` with a square photo.
- **Site icon** — Replace `assets/media/icons/custom/icons.jpg` with a square image that stays recognizable at small sizes. Hugo generates PNG icons for browser tabs and mobile home screens during the build.

## Edit the pages

| Page | File | What to edit |
| --- | --- | --- |
| Home | [content/_index.md](content/_index.md) | Adjust the layout and background. To rename the About section, add `about_title: "About Me"` below `username: me` at the same indentation level. |
| Research | [content/research.md](content/research.md) | Replace the text below the second `---` with your research interests, publications, and links. |
| CV | [content/cv.md](content/cv.md) | Keep `education: me` to display the timeline. Add work experience, awards, and other sections in Markdown below the second `---`. |

Edit navigation labels and links in [config/_default/menus.yaml](config/_default/menus.yaml). Items with lower `weight` values appear farther left. To change the timeline styling, edit [assets/css/custom.css](assets/css/custom.css).

## Build and deploy

Before publishing, review your profile, images, and all three pages. Update the following settings for your site.

- In `config/_default/params.yaml`, set `name` and `description` under `hugoblox.identity` and review the footer copyright settings.
- In `config/_default/hugo.yaml`, set `baseURL` to your site's URL, including the trailing slash. For a GitHub Pages project site, include the repository name in the URL.
- In `package.json`, update the project name and description.

Run `pnpm build` to generate the static site and Pagefind search index. The build writes both to `public/`, which you can leave out of version control.

To deploy with GitHub Pages, open **Settings → Pages** in your repository and select **GitHub Actions** as the publishing source. Each push to `main` triggers the included workflow, which builds and deploys the site using the URL provided by GitHub Pages.
