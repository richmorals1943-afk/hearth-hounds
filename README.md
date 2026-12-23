# Dogbreed Facts

Dogbreed Facts is a static website about dog breeds, built with [Astro](https://astro.build/) and published at [https://dogbreed-facts.com](https://dogbreed-facts.com). It has 110 breed pages (92 purebreds and 18 mixed breeds), 17 Best Breeds For… pages, a Breed Finder, a Compare tool, and 15 dedicated Breed vs. Breed pages. Pushes to `main` deploy on Cloudflare Workers.

Best Breeds For… is the name visitors see. The addresses are still `/guides/` and `/guides/<slug>/`. Those URLs stay put so pages that are already indexed do not move.

The articles are original. They are not copied from a kennel club or an encyclopedia, and they are not veterinary advice.

If you have written VBA, T-SQL, Oracle EPM calc scripts, or PowerShell, you already know the useful habits: name things clearly, keep one source of truth, and fail early when a row is wrong. This project is set up the same way. The new part is HTML, CSS, and how a static site gets published.

## Prerequisites

You need **Node.js 22.23.4 or newer**. Astro 7 will not run on older Node. The installer also gives you **npm**, which downloads the project's dependencies.

1. Download the installer from [https://nodejs.org/](https://nodejs.org/). Pick the current 22.x release (or anything newer than 22.23.4).
2. Run the installer. Accept the default options. On Windows, leave "Add to PATH" enabled.
3. **Close and reopen** your terminal, Cursor, or VS Code so the new `node` command is visible. This is the step people skip.
4. Check the install:

```bash
node -v
npm -v
```

`node -v` should print `v22.23.4` or a higher number. `npm -v` should print a version number, not an error.

A code editor helps. Cursor is enough. If you use VS Code, it will offer the official Astro extension because this repo recommends it.

## Run the site locally

Open a terminal in this project folder. The folder is the one that contains `package.json`.

Install the dependencies (first time, and again after anyone changes them):

```bash
npm install
```

That reads `package-lock.json` and fills a `node_modules` folder. Do not edit anything inside `node_modules`. You would not edit a vendor DLL either.

Start the development server:

```bash
npm run dev
```

The terminal prints a local address, usually [http://localhost:4321](http://localhost:4321). Open it in a browser. When you save a file, the browser refreshes.

Stop the server with `Ctrl+C` in that same terminal.

### The other two commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local preview while you edit. Not the files you publish. |
| `npm run build` | Checks the breed files and writes the finished site into `dist/`. |
| `npm run preview` | Serves the `dist/` folder locally, which is closer to what Cloudflare will host. Run `npm run build` first. |

`dist/` and `.astro/` are generated. Do not edit them by hand. The next build overwrites `dist/`.

## How the pieces fit together

A rough map, using the kind of objects you already know:

| Web idea | Closest thing you already use |
| --- | --- |
| A Markdown file in `src/content/breeds` | One row |
| The `---` block at the top of that file (frontmatter) | The columns |
| `src/content.config.ts` | The table definition. Zod rejects a bad row. |
| `getCollection("breeds")` | `SELECT * FROM breeds` |
| `src/pages/breeds/[slug].astro` | One report template, filled once per row |
| `src/pages/guides/` | Best Breeds For… pages. The folder is still `guides`. The list lives in `src/lib/guides.ts` |
| `src/layouts/BaseLayout.astro` | The letterhead on every page |
| `public/` | A shared folder of images copied as-is |
| `dist/` after `npm run build` | The printed reports, ready to hand to the host |

An `.astro` file has two parts:

1. The top, between the two `---` fences, is code that runs when the site is built. It prepares data. It does not run in the visitor's browser.
2. The rest is HTML. `{someValue}` drops that value into the page, the same idea as concatenating a variable into a string.

A `<script>` tag, like the one at the bottom of `src/components/BreedBrowser.astro`, is the exception. That code is sent to the browser. The search box and the size, group, and type filters hide cards on the page. They do not query a server. Type is All, Purebred, or Mixed. Search matches the breed name, parent breeds on a mix, the group, and alternate names written in the article.

## Project structure

```text
astro.config.mjs          Site URL, static output, sitemap, trailing-slash 301s
package.json              Dependencies and the npm scripts
src/content.config.ts     Breed schema (the required fields)
src/content/breeds/       One Markdown file per breed
  _template.md            Copy this to add a breed. Leading _ means "not a page".
src/assets/breeds/        Breed photographs. Astro resizes these at build time.
src/layouts/BaseLayout.astro
src/components/           Header, footer, cards, filters, guide layout
src/lib/                  Small helpers: labels, sorting, number formatting, page addresses, similar breeds, helpful gear, guide gear picks, Amazon affiliate links, sitemap dates, the guide list, the daily featured pick
src/pages/                The addresses on the site
  index.astro             Home page, /
  about.astro             /about/
  breed-finder.astro      /breed-finder/
  compare.astro           /compare/
  compare/[slug].astro    /compare/golden-retriever-vs-labrador-retriever/ and the other dedicated matchups
  404.astro               Unknown addresses
  breeds/index.astro      /breeds/
  breeds/[slug].astro     /breeds/beagle/ and the other breed pages
  guides/                 /guides/ and one file per Best Breeds For… page. The URL does not change when the label does.
src/styles/global.css     All the visual styling
public/                   Files copied straight into the site
  favicon.svg
  images/breeds/          Placeholder drawings
dist/                     Created by npm run build. Not stored in git.
```

There is no database. The Markdown files are the data.

## Featured breeds on the home page

The home page shows three breed cards under **Featured breeds**. The HTML file always contains the same backup trio: the breeds with `featured: true`. Today that is the Beagle, the Bernese Mountain Dog, and the Boxer. Search engines, and anyone with JavaScript turned off, see those three cards with their photos and links.

When JavaScript runs, a short script in that section replaces the three cards. It uses the date on the visitor's own computer, not a clock on a server. People in the same time zone see the same three breeds. The three change at local midnight. A breed shown one day is not shown the next day. The pool is every breed file, including the mixes.

The script does not ask Cloudflare to rebuild the site, and it does not call a server. The page already holds a copy of every card, in a template the browser does not show and does not download photos from. The script copies three of those cards into the visible row. Adding a breed later puts it in that pool the next time the site is built. You do not schedule anything.

`featured: true` only chooses the backup cards in the HTML. Leave it on the Beagle, the Bernese Mountain Dog, and the Boxer unless you want a different backup. The daily three ignore that flag.

The pick itself is `src/lib/daily-featured.js`. The home page copies that file into the HTML so the swap can run as the page loads.

## Add a new breed

You do not add a new HTML page. You add a row, and the existing template builds the page.

1. Copy the template.

   PowerShell:

   ```powershell
   Copy-Item src\content\breeds\_template.md src\content\breeds\poodle.md
   ```

   macOS or Linux:

   ```bash
   cp src/content/breeds/_template.md src/content/breeds/poodle.md
   ```

2. The file name is the web address. `poodle.md` becomes `/breeds/poodle/`. Keep the trailing slash. The page is a folder, and the address without the slash permanently redirects (301) to the slash form. Use lowercase letters and hyphens. Do not start the name with `_`. Files that start with `_` are skipped on purpose so the template itself is not published.

3. Open the new file and replace the fields between the first pair of `---` lines. The notes in `_template.md` say what each field expects. A few rules that save time:

   - `group`, `size`, and `shedding` must be one of the lowercase values listed in the template. The pretty labels ("Non-Sporting", "Large") are added by the site. You type the value, not the label.
   - Numbers are numbers. Write `energyLevel: 3`, not `energyLevel: "3"`.
   - `goodWithKids` and `featured` are `true` or `false` with no quotes.
   - `image` is a path from the Markdown file to a photograph in `src/assets/breeds/`. For `poodle.md` that path is `../../assets/breeds/poodle.jpg`. The steps in the next section say how to choose and save the file.
   - `featured: true` keeps the breed in the backup trio on the home page. It does not pin that breed into the daily picks. See [Featured breeds on the home page](#featured-breeds-on-the-home-page).

4. Replace the article under the second `---` line. Write your own words. The three headings in the template (At home, Exercise, Coat) are a pattern, not a requirement.

5. Add the photograph. The section below is the whole procedure. The drawings already in `public/images/breeds/` are the original placeholders, marked CC0. The pages do not use them.

6. With `npm run dev` running, open `/breeds/` and the new page.

If a field is wrong, the terminal names the file and the problem, and the build stops. Fix that field. You do not have to guess which page broke.

To allow a brand-new group or size (not just a new breed), edit the lists in `src/lib/options.ts`. The schema imports those lists. Then use the new value in a Markdown file. `mixed` is already in the group list. Use it for a designer cross, not for a purebred.

## Add a mixed breed

A mixed breed uses the same Markdown file and the same page template as a purebred. Two extra fields mark it as a mix and name the parents.

```yaml
kind: mix
parents:
  - name: "Golden Retriever"
    slug: golden-retriever
  - name: "Poodle"
    slug: poodle
```

`kind` is `mix` or `purebred`. If you leave it out, the breed is a purebred, which is what the older files are. A mix needs at least two parents. A purebred should not list parents. The build stops if those rules are broken.

`slug` is the file name of a breed that already has a page. The mix page links to that page, and the parent page lists the mix under Popular mixes. If a parent does not have a page here yet, keep `name` and leave `slug` out. The name still shows. It is not a link, so the site never points at a missing page.

After the care notes, every breed page shows **Helpful gear**, then **Similar breeds**. Gear is three items chosen from the breed's size, coat, shedding, energy, and a few known traits such as a flat face or a long back. The catalog and the matching live in `src/lib/gear.ts`. Similar breeds are three cards chosen from size, group, energy, coat, kids, and temperament. The list skips the breed itself and anyone already linked as a parent or a Popular mix. You do not add those cards by hand. A new breed file is included the next time the site is built.

Every Best Breeds For… page shows the same **Gear picks** callout after the breed advice, with three items chosen for that guide's reader. Those lists live in `src/lib/guide-gear.ts`. The markup is `src/components/GearPicks.astro`, so breed pages and guide pages stay visually identical. A new guide needs a matching entry there, or the build stops.

## Amazon affiliate tag

`AMAZON_AFFILIATE_TAG` in `src/lib/affiliate.ts` is the Amazon Associates tracking ID. While it is empty, gear links are ordinary Amazon searches and the breed pages, Best Breeds For… pages, and Breed vs. Breed pages do not show an affiliate disclosure. With the tag set, every gear list appends `&tag=` to the Amazon links and shows the FTC disclosure line that points at `/affiliate-disclosure/`.

Set `group` to `mixed`. The breed list shows a Mixed Breed badge, and the type filter can show only mixes or only purebreds. Say in the article that the dog is not AKC-recognized. Size and weight are ranges people commonly see, not a kennel-club standard. When the mix is sold as mini, medium, and standard, say which size the card numbers describe. Coat and temperament vary. The page explains F1, F1b, and multigen. Do not write that the dog is hypoallergenic or guaranteed not to shed. A curly coat can shed less. It is not a promise.

The Breed Finder and Compare read the same collection, so a new mix shows up in both once the file builds.

## Breed vs. Breed pages

Fifteen dedicated comparison pages live at `/compare/<breed-a>-vs-<breed-b>/`. The list is `src/lib/comparisons.ts`. Each page reads the two breed files for size, coat, and the other card facts, then adds a short verdict and the plain-English sections. Gear picks use `src/components/GearPicks.astro`, the same callout as the breed and guide pages. Both slugs must already exist in `src/content/breeds`. The `/compare/` page links to all fifteen. A breed page that appears in a matchup links to those comparison pages.

To add another matchup, add one object to `COMPARISONS` and write the verdict, the three sections, and the choose-if lists. Keep the slug in the form `breed-a-vs-breed-b`. The build stops if a breed slug is missing.

## Best Breeds For…

Visitors see **Best Breeds For…** in the header, the footer, the breadcrumbs, and the heading on `/guides/`. The files stay in `src/pages/guides/`. Do not rename that folder, and do not change the addresses. A new page is still `src/pages/guides/some-topic.astro`, which becomes `/guides/some-topic/`. Add a matching entry to the list in `src/lib/guides.ts` so the home page and `/guides/` both show it.

## Add a photo for a new breed

Each breed page and each card on the home page shows the photograph named in that breed's `image` field. Astro checks the file when you build, resizes it, and writes `width` and `height` on the image tag. The line under the photo on the breed page is built from the credit fields.

1. On [Wikimedia Commons](https://commons.wikimedia.org/), open the breed's Wikipedia article or the Commons category for that breed and pick a photograph that clearly shows the dog. Open the file page and read the license box.

   Use the file only when that box says public domain, CC0, CC BY, or CC BY-SA. Any version of those is fine (`CC BY 2.0`, `CC BY-SA 4.0`, and so on). Do not use a file marked NC or ND, and do not use a file when the license is missing or you cannot tell what it is. Copy the short license name exactly as the file page prints it.

2. Download a thumbnail about 1200 pixels wide. Commons does not serve every width. The standard size nearest 1200 is 1280 pixels, and that is the right file to save. The thumbnail address looks like this, with the real file name in the middle:

   `https://commons.wikimedia.org/wiki/Special:FilePath/File_name.jpg?width=1200`

   That link redirects to the thumbnail. Save the image as `src/assets/breeds/<slug>.jpg`, using the same slug as the Markdown file. `poodle.md` uses `src/assets/breeds/poodle.jpg`.

3. Fill in the image fields on the breed file. The path is relative to the Markdown file, not to the site root:

   ```yaml
   image: "../../assets/breeds/poodle.jpg"
   imageAlt: "A black standard poodle standing on grass."
   imageAuthor: "Photographer name from the file page"
   imageLicense: "CC BY-SA 4.0"
   imageLicenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
   imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Example.jpg"
   ```

   `imageAlt` is the alt text on the breed page and on the card. `imageAuthor` is the photographer named on the file page. `imageLicense` is the short name from that page. `imageLicenseUrl` is the license link, and `imageSourceUrl` is the Commons file page itself.

   `imagePosition` is optional. Leave it out and the wide crops use the center of the photo. Those crops are the breed cards, Compare, the Breed Finder, and the share image. The breed page itself still shows the whole photograph, and it uses the same focus if that frame is ever shorter than the file. If a tall photo loses the dog's head in a wide crop, add `imagePosition: top`. The other named values are `center`, `bottom`, `left`, and `right`. When `top` hides the face or cuts the dog in half, use a CSS position instead, for example `imagePosition: "50% 20%"`. The first number is horizontal and the second is vertical. `0%` is the top or left edge. `50% 50%` is the center.

The breed page prints a line in this shape: "Photo: Author, CC BY-SA 4.0, via Wikimedia Commons". The license name links to `imageLicenseUrl`. "Wikimedia Commons" links to `imageSourceUrl`. If the file is missing, or a URL is not a URL, `npm run build` stops and names the file.

A breed can also list extra photographs in `gallery`. Leave the field out and the page shows only the main photo. Each item has `image`, `alt`, `author`, `license`, `licenseUrl`, and `sourceUrl`, plus an optional `position`. The file, the license, and `position` follow the same rules as the hero. Save extras as `src/assets/breeds/<slug>-2.jpg`, `<slug>-3.jpg`, and so on. The breed page shows the main photo first, then a row of thumbnails that swap the photo and the credit. The share image stays the main photo.

## Publish on Cloudflare Workers

`npm run build` writes ordinary HTML, CSS, and images into `dist/`. There is no Node server for visitors. The same command also writes `dist/_redirects`, which tells Cloudflare to answer HTML addresses that omit the trailing slash with a 301 to the slash form. Query strings are kept. The home page, files such as `robots.txt`, and `/_astro/` assets are not redirected. `wrangler.jsonc` serves that folder as static assets on Cloudflare Workers, and unknown addresses use the site's 404 page.

Pushes to `main` deploy the production site at [https://dogbreed-facts.com](https://dogbreed-facts.com). Pull requests get a Cloudflare Workers Builds check. The build needs Node.js 22.23.4 or newer. This repository pins that version in `.node-version` and in `package.json`.

`site` in `astro.config.mjs` is `https://dogbreed-facts.com`. Include `https://` and do not add a slash at the end. The sitemap and the canonical links use that address. After a deploy, `https://dogbreed-facts.com/sitemap-index.xml` lists the home page, the breed pages (purebred and mixed), the Breed Finder, Compare, the dedicated Breed vs. Breed pages under `/compare/`, and the Best Breeds For… pages. Those last pages are still under `/guides/` in the sitemap.

There is no separate server to restart. If a page looks stale, wait for that deploy to finish and refresh.

## Before you deploy the first time

On your own computer, run:

```bash
npm run build
```

It should finish without an error and create `dist/`. Then, if you want to click through the built files:

```bash
npm run preview
```

## Search engines

Page titles and descriptions come from `src/layouts/BaseLayout.astro`. Breed pages use the breed name and the `summary` field.

`@astrojs/sitemap` writes `sitemap-index.xml` into `dist/` during `npm run build`. It needs the `site` address in `astro.config.mjs` to be the real public URL. The sitemap is not generated by `npm run dev`.

When the git clone has full history, each sitemap URL also gets a `lastmod` date from the last commit that touched that page's source file. Breed pages use the Markdown file and the breed template. If the host made a shallow clone, `lastmod` is left off, because git would otherwise report the clone date for older files.
