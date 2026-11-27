# Hearth Hounds

A small static website about dog breeds, built with [Astro](https://astro.build/). It is a starter you can read, run on your own computer, and later extend with a shop.

The sample articles are original. They are not copied from a kennel club or an encyclopedia, and they are not veterinary advice.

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
| `src/layouts/BaseLayout.astro` | The letterhead on every page |
| `public/` | A shared folder of images copied as-is |
| `dist/` after `npm run build` | The printed reports, ready to hand to the host |

An `.astro` file has two parts:

1. The top, between the two `---` fences, is code that runs when the site is built. It prepares data. It does not run in the visitor's browser.
2. The rest is HTML. `{someValue}` drops that value into the page, the same idea as concatenating a variable into a string.

A `<script>` tag, like the one at the bottom of `src/components/BreedBrowser.astro`, is the exception. That code is sent to the browser. The size and group filters hide cards on the page. They do not query a server.

## Project structure

```text
astro.config.mjs          Site URL, static output, sitemap
package.json              Dependencies and the npm scripts
src/content.config.ts     Breed schema (the required fields)
src/content/breeds/       One Markdown file per breed
  _template.md            Copy this to add a breed. Leading _ means "not a page".
src/layouts/BaseLayout.astro
src/components/           Header, footer, cards, filters, shop placeholder
src/lib/                  Small helpers: labels, sorting, number formatting
src/pages/                The addresses on the site
  index.astro             Home page, /
  about.astro             /about
  404.astro               Unknown addresses
  breeds/index.astro      /breeds
  breeds/[slug].astro     /breeds/beagle and the other breed pages
src/styles/global.css     All the visual styling
public/                   Files copied straight into the site
  favicon.svg
  images/breeds/          Placeholder drawings
dist/                     Created by npm run build. Not stored in git.
```

There is no database. The Markdown files are the data.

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

2. The file name is the web address. `poodle.md` becomes `/breeds/poodle`. Use lowercase letters and hyphens. Do not start the name with `_`. Files that start with `_` are skipped on purpose so the template itself is not published.

3. Open the new file and replace the fields between the first pair of `---` lines. The notes in `_template.md` say what each field expects. A few rules that save time:

   - `group`, `size`, and `shedding` must be one of the lowercase values listed in the template. The pretty labels ("Non-Sporting", "Large") are added by the site. You type the value, not the label.
   - Numbers are numbers. Write `energyLevel: 3`, not `energyLevel: "3"`.
   - `goodWithKids` and `featured` are `true` or `false` with no quotes.
   - `image` is a site path. A file at `public/images/breeds/poodle.svg` is written as `/images/breeds/poodle.svg`. Leave `public` out of the path.
   - `featured: true` also puts the breed on the home page.

4. Replace the article under the second `---` line. Write your own words. The three headings in the template (At home, Exercise, Coat) are a pattern, not a requirement.

5. Optional: add a drawing or photo next to the other images in `public/images/breeds/`. If you use a photo, you need the right to publish it. Fill in `imageCredit` and `imageLicense` honestly. The starter drawings are original and marked CC0, so you may reuse or replace them freely.

6. With `npm run dev` running, open `/breeds` and the new page.

If a field is wrong, the terminal names the file and the problem, and the build stops. Fix that field. You do not have to guess which page broke.

To allow a brand-new group or size (not just a new breed), edit the lists in `src/lib/options.ts`. The schema imports those lists. Then use the new value in a Markdown file.

## Shop, later

Nothing can be bought on the site today.

The dashed **Shop** panel on the home page is `src/components/ShopPlaceholder.astro`. The comment at the top of that file is where a Snipcart script or a Shopify Buy Button would go. The header link "Shop / Soon" points at that panel (`/#shop`).

When a provider gives you a public script tag, it belongs in `src/layouts/BaseLayout.astro` inside `<head>`. Do not commit secret keys. Store those in Cloudflare's environment variables when you get that far.

## Publish on Cloudflare Pages

The build produces ordinary HTML, CSS, and images in `dist/`. Cloudflare Pages can host that folder. You do not need a Node server running for visitors.

You need a [Cloudflare](https://dash.cloudflare.com/sign-up) account, and the project needs to live in a GitHub or GitLab repository Pages can read. Push the `main` branch first so Pages has something to select.

1. In the Cloudflare dashboard, go to **Workers & Pages**.
2. Choose **Create**, then the **Pages** tab, then **Connect to Git** (the wording may be **Import an existing Git repository**).
3. Authorize GitHub or GitLab and select this repository. Continue to setup.
4. Set the production branch to `main`, unless you deliberately deploy a different branch.
5. If a framework preset named **Astro** is offered, choose it. Then confirm the build settings yourself. They should be:

   | Setting | Value |
   | --- | --- |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Root directory | leave empty. This project is the root of the repo, not a subfolder. |

6. Open **Environment variables** and add the same variable for **Production** and **Preview**:

   | Name | Value |
   | --- | --- |
   | `NODE_VERSION` | `22.23.4` |

   Astro 7 refuses to build on older Node. This repository also contains a `.node-version` file with that number. Setting the variable in the dashboard is the reliable switch.

7. Save and deploy. The first build installs dependencies, runs `npm run build`, and uploads `dist/`. A failed build leaves the log in the dashboard. The usual causes are a Node version that is too old, or a breed Markdown file that does not match the schema.
8. When the deploy succeeds, Cloudflare shows an address like `https://hearth-hounds.richmorals1943.workers.dev`. Open it.
9. Copy that address. In `astro.config.mjs`, replace the `site` value with it. Include `https://` and do not add a slash at the end. Commit and push. Pages will deploy again. The sitemap and the canonical links then use the real address.
10. Visit `https://hearth-hounds.richmorals1943.workers.dev/sitemap-index.xml` and confirm it lists the home page, the about page, the breeds index, and each breed.

Later pushes to the production branch build and deploy on their own. Other branches get preview addresses, which is a safe place to check a change before it is the public site.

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

`@astrojs/sitemap` writes `sitemap-index.xml` into `dist/` during `npm run build`. It needs the `site` address in `astro.config.mjs` to be the real public URL, which is why step 9 above matters. The sitemap is not generated by `npm run dev`.
