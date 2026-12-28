export function forumUrl() {
  const link = process.env.comminuty_link?.trim() || "http://localhost:4200";
  const url = new URL(link);
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (
    (url.protocol !== "https:" && !(local && url.protocol === "http:")) ||
    url.username ||
    url.password
  ) {
    throw new Error("comminuty_link must be an HTTPS URL or a local HTTP URL");
  }

  return url;
}
