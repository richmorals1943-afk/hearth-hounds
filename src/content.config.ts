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
import { GROUPS, SHEDDING, SIZES } from "./lib/options";

const breeds = defineCollection({
  loader: glob({
    base: "./src/content/breeds",
    // Skip files whose names start with an underscore, such as _template.md.
    pattern: "**/[^_]*.md",
  }),
  schema: z.object({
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

    // Site path to a file in public/. public/images/breeds/beagle.svg
    // is written here as /images/breeds/beagle.svg.
    image: z.string(),
    imageCredit: z.string(),
    imageLicense: z.string(),

    // true shows the breed in the featured block on the home page.
    // If you leave the line out, it is treated as false.
    featured: z.boolean().default(false),
  }),
});

export const collections = { breeds };
