// This file is the table definition for breed articles.
//
// Each Markdown file in src/content/breeds is one row.
// The block between --- lines at the top of the file is the columns (frontmatter).
// The text under that block is the article body.
//
// Zod checks every row when you run `npm run dev` or `npm run build`.
// If a required column is missing or a value is not allowed, the command
// stops and names the file. That is what you want: a bad row never becomes a page.

import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { isImagePosition } from "./lib/image-position";
import { GROUPS, KINDS, SHEDDING, SIZES } from "./lib/options";

const breeds = defineCollection({
  loader: glob({
    base: "./src/content/breeds",
    // Skip files whose names start with an underscore, such as _template.md.
    pattern: "**/[^_]*.md",
  }),
  // image() is passed in so a frontmatter path becomes a real image import.
  // A missing file fails the build, the same way a bad column does.
  schema: ({ image }) => z.object({
    // Display name, for example "Labrador Retriever".
    name: z.string(),

    // One or two sentences. Used on the card and as the page's meta description.
    summary: z.string(),

    // Must be one of the values in src/lib/options.ts.
    group: z.enum(GROUPS),
    size: z.enum(SIZES),

    // Numbers, not strings. min should be less than or equal to max.
    weightLbs: z.object({
      min: z.number(),
      max: z.number(),
    }),
    heightInches: z.object({
      min: z.number(),
      max: z.number(),
    }),
    lifespanYears: z.object({
      min: z.number(),
      max: z.number(),
    }),

    origin: z.string(),

    // A YAML list. At least one item.
    temperament: z.array(z.string()).min(1),

    // Whole numbers from 1 (low) to 5 (high).
    energyLevel: z.number().int().min(1).max(5),
    groomingNeeds: z.number().int().min(1).max(5),

    // YAML true or false, with no quotes.
    goodWithKids: z.boolean(),

    shedding: z.enum(SHEDDING),

    // A short paragraph shown in the health box, not a substitute for a vet.
    healthNotes: z.string(),

    // Path to a file under src/assets, relative to this Markdown file.
    // src/assets/breeds/beagle.jpg is written here as
    // ../../assets/breeds/beagle.jpg. image() checks that the file exists
    // and hands the page an optimized image, not a raw URL.
    image: image(),

    // What the photograph shows. Used as the alt text on the breed page and the card.
    imageAlt: z.string(),

    // Credit, copied from the file's Wikimedia Commons page.
    // imageLicense is the short name printed there, such as "CC BY-SA 4.0" or "CC0".
    // imageLicenseUrl and imageSourceUrl are the full links from that page.
    imageAuthor: z.string(),
    imageLicense: z.string(),
    imageLicenseUrl: z.string().url(),
    imageSourceUrl: z.string().url(),

    // Where the wide crops look. center is the default, so older files
    // do not need this line. top keeps a dog's head when the photo is a
    // tall portrait and the card, Compare, quiz, and share image are wide.
    // "50% 20%" is a CSS object-position when top would hide the face or
    // the feet. The same value is used on the breed page photo.
    imagePosition: z
      .string()
      .default("center")
      .refine(isImagePosition, {
        message:
          'Use center, top, bottom, left, right, or a CSS position such as "50% 20%".',
      }),

    // Extra photographs under the hero on the breed page. Leave this out
    // and the page shows only the main photo. Each item uses the same
    // credit rules and the same object-position values as the hero.
    gallery: z
      .array(
        z.object({
          image: image(),
          alt: z.string(),
          author: z.string(),
          license: z.string(),
          licenseUrl: z.string().url(),
          sourceUrl: z.string().url(),
          position: z
            .string()
            .default("center")
            .refine(isImagePosition, {
              message:
                'Use center, top, bottom, left, right, or a CSS position such as "50% 20%".',
            }),
        }),
      )
      .default([]),

    // true keeps the breed in the home page HTML as a backup.
    // Search engines and browsers with JavaScript off see those cards.
    // The daily three are chosen in the browser from every breed, so
    // this flag does not pin a dog into today's list.
    // If you leave the line out, it is treated as false.
    featured: z.boolean().default(false),

    // purebred is the default, so existing files do not need this line.
    // mix is a designer cross. The page says it is not AKC recognized.
    kind: z.enum(KINDS).default("purebred"),

    // Required for a mix, and forbidden for a purebred. At least two parents.
    // slug is the breed file name when that parent has a page. Leave slug out
    // to print the name with no link.
    parents: z
      .array(
        z.object({
          name: z.string().min(1),
          slug: z.string().min(1).optional(),
        }),
      )
      .default([]),
  })
    .superRefine((data, ctx) => {
      if (data.kind === "mix" && data.parents.length < 2) {
        ctx.addIssue({
          code: "custom",
          message: "A mix needs at least two parent breeds.",
          path: ["parents"],
        });
      }
      if (data.kind === "purebred" && data.parents.length > 0) {
        ctx.addIssue({
          code: "custom",
          message: "A purebred does not list parent breeds. Set kind to mix, or remove parents.",
          path: ["parents"],
        });
      }
    }),
});

export const collections = { breeds };
