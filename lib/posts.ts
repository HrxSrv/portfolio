const SOURCES: Record<string, string> = {
  "medium.com": "Medium",
  "dev.to": "dev.to",
  "zenn.dev": "Zenn",
};

// Display name of the site hosting an external post, e.g. "Medium". Covers subdomains such as
// <user>.medium.com; unknown sites fall back to their hostname.
export function postSource(href: string) {
  const host = new URL(href).hostname.replace(/^www\./, "");
  const known = Object.keys(SOURCES).find((domain) => host === domain || host.endsWith(`.${domain}`));
  return known ? SOURCES[known] : host;
}
