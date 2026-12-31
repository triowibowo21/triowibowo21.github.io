# Trio Wibowo: portfolio

Personal portfolio of a Data Analyst, built with [Astro](https://astro.build).

Live site: https://triowibowo21.github.io

## Run it locally

Needs Node.js 22.23.4 or newer.

```sh
npm install
npm run dev
```

Then open http://localhost:4321. The page updates by itself when you save a file.

## Change the content

| To change | Edit |
|---|---|
| Name, job title, areas of work (`focus`), intro, menu, social links, "Available for work" | `src/data/site.ts` |
| Experience | `src/data/experience.ts` (newest job first) |
| Skills | `src/data/skills.ts` |
| Certifications and education | `src/data/credentials.ts` |
| Profile photo | Replace `src/images/profile.jpg`, keeping the name. If the face is cropped, change `photoPosition` in `src/data/site.ts` |
| Resume | Replace `public/resume/trio_wibowo_resume.pdf`, keeping the name |
| Colours, font sizes, spacing | `src/styles/tokens.css` |

### Add a project

1. Copy a folder in `src/content/projects/` and rename it. The folder name becomes the address, for example `/projects/my-project/`.
2. Replace the cover image.
3. Edit `index.md`: the details go between the `---` lines, the story goes below them.

Set `featured: true` to show the project on the home page.

### Add a dashboard

Fill in the `dashboard` part of a project's `index.md`, and it appears on the Dashboards page (`/visualizations/`). See `cyclistic-bike-share` for Tableau and `covid-19-indonesia` for Looker Studio. Without `embed`, the page shows the cover image with a link instead.

Looker Studio only works after **File > Embed report > Enable embedding** is turned on in the report.

### Add a page

Create a file in `src/pages/`. For example, `src/pages/blog.astro` becomes `/blog/`. Then add it to `navigation` in `src/data/site.ts`.

## Folders

```
src/pages/        one file per page
src/content/      projects, one folder each
src/data/         all other text
src/images/       photo and logos
src/components/   building blocks used by the pages
src/layouts/      frame shared by every page
src/styles/       colours, fonts and spacing
public/           files served as they are
```

## Publishing

Merging into `master` builds and publishes the site through GitHub Actions (`.github/workflows/deploy.yml`). Pull requests are only built, to catch errors before they go live.
