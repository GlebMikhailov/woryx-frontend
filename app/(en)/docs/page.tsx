import { redirect } from "next/navigation";
import { DocsPage } from "@/pages/docs";

export const dynamic = "force-dynamic";

export default function Docs() {
  const link = process.env.docs_link?.trim();
  if (!link) return <DocsPage />;

  const url = new URL(link);
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (
    (url.protocol !== "https:" && !(local && url.protocol === "http:")) ||
    url.username ||
    url.password
  ) {
    throw new Error("docs_link must be an HTTPS URL or a local HTTP URL");
  }
  redirect(url.href);
}
