---
# TEMPLATE — this file is not a page.
# Any breed file whose name starts with _ is ignored.
#
# To add a breed:
#   1. Copy this file.
#   2. Name the copy with lowercase words and hyphens, and no leading _.
#      poodle.md becomes the address /breeds/poodle
#   3. Replace every value below, then replace the article under the second --- line.
#   4. Save a photo as src/assets/breeds/<slug>.jpg and fill in the image fields.
#      The path in `image` is relative to this file. See the README.
#
# Quotes around text are optional but they keep colons and commas safe.
# Do not put quotes around numbers, true, or false.

name: "Sample Breed"
summary: "One or two sentences. This text is the card blurb and the search-result description."
group: "sporting" # sporting, herding, hound, working, terrier, toy, non-sporting
size: "medium" # small, medium, or large — this site's buckets, see the breeds page
weightLbs:
  min: 30
  max: 45
heightInches:
  min: 16
  max: 20
lifespanYears:
  min: 10
  max: 14
origin: "Where the breed took shape"
temperament:
  - "Friendly"
  - "Curious"
energyLevel: 3 # whole number, 1 to 5
groomingNeeds: 2 # whole number, 1 to 5
goodWithKids: true # true or false, no quotes
shedding: "moderate" # low, moderate, or heavy
healthNotes: >
  Two or three sentences on what a buyer or adopter should ask about.
  This is general education, not a diagnosis.
image: "../../assets/breeds/sample-breed.jpg"
imageAlt: "What the photograph shows, in one short sentence."
imageAuthor: "Photographer name from the file page"
imageLicense: "CC BY-SA 4.0" # the short name on the Commons page: CC0, CC BY 4.0, CC BY-SA 4.0, or Public domain
imageLicenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Example.jpg"
# imagePosition: top # optional. center is the default. Use top when a tall photo loses the head in a wide crop. "50% 20%" is allowed when top is too high.
# gallery: # optional. Leave this out for a single photo. Same license rules as the hero.
#   - image: "../../assets/breeds/sample-breed-2.jpg"
#     alt: "What this extra photograph shows."
#     author: "Photographer name from the file page"
#     license: "CC BY-SA 4.0"
#     licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
#     sourceUrl: "https://commons.wikimedia.org/wiki/File:Example-2.jpg"
#     position: center # optional. Same values as imagePosition.
featured: false # true = backup card on the home page when JavaScript is off. It does not pin the daily picks.
# Mixed breeds only. Leave the next lines out for a purebred.
# kind: mix # purebred is the default. mix is not an AKC-recognized breed.
# parents: # at least two. slug links to a page that exists. Omit slug to print the name with no link.
#   - name: "Poodle"
#     slug: poodle
#   - name: "Breed with no page yet"
---

Replace this article. The three headings below are a pattern, not a rule. Write in your own words.

## At home

What is this dog like to live with? Say who it suits and what surprise new owners hit.

## Exercise

What does an ordinary day of activity look like, in plain language?

## Coat

What does grooming actually involve, and how much hair should someone expect?
