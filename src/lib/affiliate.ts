// Amazon Associates links for breed-page and guide-page gear lists.
//
// An empty tag keeps ordinary Amazon search links and hides the FTC
// disclosure. With a tag set, every gear list appends `tag=` to the Amazon
// links and shows the disclosure that points at `/affiliate-disclosure/`.

export const AMAZON_AFFILIATE_TAG = "dogbreedfac0d-20";

/** True when a tracking tag is set, so pages should disclose affiliate links. */
export function amazonAffiliateEnabled(): boolean {
  return AMAZON_AFFILIATE_TAG.trim().length > 0;
}

/**
 * Amazon search URL for a gear query. Search links keep working when a
 * product is discontinued. When AMAZON_AFFILIATE_TAG is set, the tag is
 * appended as `tag=`.
 */
export function amazonSearchUrl(query: string): string {
  const url = new URL("https://www.amazon.com/s");
  url.searchParams.set("k", query.trim());
  const tag = AMAZON_AFFILIATE_TAG.trim();
  if (tag) url.searchParams.set("tag", tag);
  return url.toString();
}
