/**
 * The ad tag (utm_campaign) a visitor arrived with. It travels in the site's own
 * links, never in a cookie or storage, so it needs no consent banner. Browser and
 * server share this check: letters, digits and dashes only, or it is dropped.
 */
export const campaignTag = (v: unknown): string =>
  typeof v === "string" && /^[a-z0-9-]{1,40}$/.test(v) ? v : "";

/** Browser only: the tag in the current address. */
export const currentCampaign = (): string => campaignTag(new URLSearchParams(location.search).get("utm_campaign"));
