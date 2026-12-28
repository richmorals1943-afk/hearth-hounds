// Breed Markdown keeps At home, Exercise, and Coat even when the page hides
// those sections. Flip SHOW_NARRATIVE_SECTIONS in src/pages/breeds/[slug].astro
// to bring them back. This helper only changes the HTML the page prints.

const HIDDEN_HEADING_IDS = new Set(["at-home", "exercise", "coat"]);

/**
 * Drop the At home, Exercise, and Coat blocks from a rendered breed article.
 * Intro paragraphs and any other headings, such as Poodle sizes, stay.
 */
export function hideBreedNarrativeSections(html: string): string {
  const headingPattern = /<h2\b[^>]*\bid="([^"]+)"[^>]*>/gi;
  const matches = [...html.matchAll(headingPattern)];
  if (matches.length === 0) return html.trim();

  let kept = html.slice(0, matches[0].index);
  for (let index = 0; index < matches.length; index += 1) {
    const match = matches[index];
    const start = match.index ?? 0;
    const end = matches[index + 1]?.index ?? html.length;
    const headingId = match[1] ?? "";
    if (!HIDDEN_HEADING_IDS.has(headingId)) {
      kept += html.slice(start, end);
    }
  }

  return kept.trim();
}
