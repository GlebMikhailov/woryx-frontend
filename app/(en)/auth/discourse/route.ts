import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { account } from "@/features/account/session";
import { forumUrl } from "@/shared/config/forum";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const secret = process.env.DISCOURSE_CONNECT_SECRET;
  if (!secret || secret.length < 32)
    return new Response("SSO unavailable", { status: 503 });

  const sign = (value: string) =>
    createHmac("sha256", secret).update(value).digest();
  const query = request.nextUrl.searchParams;
  const sso = query.get("sso") || "";
  const sig = query.get("sig") || "";
  const invalid = () =>
    new Response("Invalid DiscourseConnect request", { status: 400 });
  if (
    !sso ||
    !/^[a-f0-9]{64}$/i.test(sig) ||
    !timingSafeEqual(sign(sso), Buffer.from(sig, "hex"))
  )
    return invalid();

  const payload = new URLSearchParams(
    Buffer.from(sso, "base64").toString("utf8"),
  );
  const nonce = payload.get("nonce");
  const callback = new URL("/session/sso_login", forumUrl());
  if (!nonce || payload.get("return_sso_url") !== callback.href)
    return invalid();

  const user = await account(true).catch(() => undefined);
  if (user === undefined)
    return new Response("Woryx API unavailable", { status: 503 });
  const headers = {
    "Cache-Control": "private, no-store",
    "Referrer-Policy": "no-referrer",
  };
  if (!user?.verifiedAt || !user.id || !user.email) {
    const login = new URL("/auth", process.env.WORYX_ORIGIN || request.url);
    login.searchParams.set("sso", sso);
    login.searchParams.set("sig", sig);
    return NextResponse.redirect(login, { headers });
  }

  // Never link the local bootstrap administrator by email.
  if (user.email.toLowerCase() === "admin@woryx.test") {
    return new Response("Reserved account", { status: 403 });
  }

  const data = new URLSearchParams({
    nonce,
    external_id: user.id,
    email: user.email,
  });
  const encoded = Buffer.from(data.toString()).toString("base64");
  callback.searchParams.set("sso", encoded);
  callback.searchParams.set("sig", sign(encoded).toString("hex"));
  return NextResponse.redirect(callback, { headers });
}
