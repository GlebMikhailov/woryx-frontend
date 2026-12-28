import { forumUrl } from "@/shared/config/forum";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default function Community() {
  redirect(forumUrl().href);
}
