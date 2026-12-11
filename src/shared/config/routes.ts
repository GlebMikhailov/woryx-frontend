export const authPath = "/auth";
export const docsPath = "/docs";
export const pricingPath = "/pricing";
export const communityPath = "/community";

/* One source for the header nav and the footers; labels come from the dictionary. */
export const siteNav = [
  { href: docsPath, key: "docs" },
  { href: pricingPath, key: "pricing" },
  { href: communityPath, key: "community" },
] as const;
