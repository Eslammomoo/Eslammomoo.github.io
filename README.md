# Eslam Mostafa · portfolio site

A single static page. No build step, no npm, no dependencies, no external fonts, no trackers. Three files plus this note:

```
index.html      the page; all the text lives here
styles.css      all styling; colours, radii and spacing are set in the :root block at the top
script.js       scroll reveals and the footer year
photo.jpg       his portrait, 400x400, shown as the round avatar in the hero
project-calibration-dashboard.jpg   screenshot of his calibration app: monthly follow-up
project-calibration-register.jpg    screenshot: the instrument register
project-calibration-certificate.jpg screenshot: one instrument's card and certificates
README.md       this file
```

The three project screenshots are JPEGs taken from a demo copy of his calibration app, filled with invented instruments, dates and certificate numbers. They are ordinary files next to the HTML, not hotlinked from anywhere.

Open `index.html` in a browser to see it. Nothing else is needed.

## Publishing on GitHub Pages

1. Create a repository, for example `eslam-portfolio` (public).
2. Upload `index.html`, `styles.css`, `script.js` and `photo.jpg` to the **root** of the repository (not inside a folder). The image is loaded from the same folder, so it has to sit next to the HTML.
3. In the repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
4. Wait a minute or two. The site appears at `https://<username>.github.io/eslam-portfolio/`.

If the repository is named `<username>.github.io`, the site appears at `https://<username>.github.io/` instead.

No build, no Jekyll config, no actions. Committing the three files is the whole deployment.

## How the page is put together

One warm-gray canvas with separate rounded panels: hero, tools, about, experience, skills, projects, contact (dark). The hero carries the small utility links, the name tag, the positioning line, the two buttons and a three-item strip (experience, education, focus). Sections below are their own panels with a small numbered label.

Between the hero and About sits a quiet tools strip: Excel, Power BI, SQL, Word, Windows, Outlook. They are plain words, not downloaded brand logos: all one gray, set in the same small uppercase type as the labels, no images and no external requests. Power BI and SQL carry a small "learning" tag, because that is where he is with them.

The only accent colour is the small dot in the name tag and next to "In progress" in projects (`--accent` in `styles.css`). Everything else is near-black on near-white.

## What to change later

Everything below is inside `index.html`. Each item is a small, obvious block; search for the quoted words.

**Experience.** Two entries: IT – Quality Sector (Help Desk, Reporting & Calibration Records) at Helwan Foundries, Sep 2009 – Present, which is one job covering IT support and the quality sector's records and reporting; and Aman Hospital receptionist (Oct 2022 – Nov 2023, part-time). The title and dates came from him directly on Dec 17, 2026. To change the title or dates, edit the `<h3>` and the `<span class="job-dates">` line of that entry; the bullets sit in the `<ul>` under it.

**Projects.** The first card is real: the calibration system he built and the department uses, with three screenshots. The second card is still a placeholder marked "Planned".

- To add a screenshot or replace one, drop a JPEG in the same folder and change the `src` of the matching `<img>` in `index.html`. Keep the images about 1200px wide; the page shows them at the panel width.
- To edit the writing, the text is inside `<article class="project project-feature">`; each paragraph is a plain `<p>`.
- When the second piece is ready, replace the `Planned` card the same way, and change its status line to `In use` or the date.
- Never publish real factory data in a screenshot. The demo copy used for these has invented device names, dates and certificate numbers, and the card says so under the images.

**Photo.** The avatar is `photo.jpg`, 400x400, taken from his own LinkedIn profile so it is a picture he already publishes. To change it, overwrite the file with a square JPEG of the same name (400x400 is plenty; the page shows it at 88px). Do not hotlink LinkedIn's image URL: those links expire and break.

**Contact details.** The page shows email, LinkedIn and location. To add a phone number:

```html
<div><dt>Phone</dt><dd><a href="tel:+201144111407">+20 114 411 1407</a></dd></div>
```

Paste it next to the existing `Email` and `LinkedIn` rows in the contact card near the bottom of `index.html`.

**Hero line.** The big line is the positioning: IT support first, quality reporting alongside, reporting and MIS analysis as the direction. Change it when the target changes.

**Strip under the hero.** Three short facts (experience, education, focus). Keep them factual or delete the whole `<ul class="strip">`.

**Tools strip.** Between the hero and About: `<section class="panel panel-tools">` with a `<ul class="tools">`. Each tool is one `<li>`; delete an `<li>` to drop a tool, or add one in the same shape:

```html
<li>Google Sheets</li>
```

The "learning" tag is `<span class="learn">learning</span>` inside the `<li>`; remove it once a tool is no longer new. To remove the whole strip, delete the `<section class="panel panel-tools">` block. Its styling is the "tools strip" comment block in `styles.css`.

**Colours.** In `styles.css`, the `:root` block at the top: `--accent: #0e6b5e` is the one accent, `--canvas` and `--panel` are the page and panel tones.

**English level.** The quick-facts card says "English (basic, improving)", matching the CV. Keep it honest; change it when it improves.

## What it does not have, on purpose

- No stock images of people, no employer or client logos, no testimonials. The only photograph is his own LinkedIn portrait.
- No invented projects, clients, metrics or dashboards.
- No tracking, no analytics, no external requests of any kind.

## Accessibility and speed

- Real heading order (one `h1`, `h2` per section, `h3` inside cards), landmarks, visible focus rings.
- Body text, labels and links meet WCAG AA contrast against their backgrounds.
- Motion is a short fade-and-rise on scroll, switched off entirely for visitors who set "reduce motion".
- Without JavaScript the page is complete and readable.
- About 30 KB of HTML, CSS and JS in total, with no network requests after the page itself.
