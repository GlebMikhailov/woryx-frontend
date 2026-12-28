import { cookies } from "next/headers";

type User = { id: string; email: string; verifiedAt: string | null };
type Tokens = { accessToken: string; refreshToken: string; expiresIn: number };

export async function api(path: string, body?: object, token?: string) {
  const base = process.env.WORYX_API_URL || "http://127.0.0.1:1111";
  return fetch(new URL("/auth/" + path, base), {
    method: body ? "POST" : "GET",
    headers: {
      ...(body && { "Content-Type": "application/json" }),
      ...(token && { Authorization: "Bearer " + token }),
    },
    body: body && JSON.stringify(body),
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(8000),
  }).catch(() => null);
}

export function saveSession(tokens: Tokens | null) {
  const options = {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/auth",
    secure:
      process.env.WORYX_ORIGIN?.startsWith("https:") ??
      process.env.NODE_ENV === "production",
  };
  cookies().set("woryx_access", tokens?.accessToken || "", {
    ...options,
    maxAge: tokens?.expiresIn ?? 0,
  });
  cookies().set("woryx_refresh", tokens?.refreshToken || "", {
    ...options,
    maxAge: tokens ? 7 * 86400 : 0,
  });
}

export async function account(rotate = false): Promise<User | null> {
  const token = cookies().get("woryx_access")?.value;
  if (token) {
    const response = await api("me", undefined, token);
    if (response?.ok) return response.json();
    if (response?.status !== 401)
      throw new Error("Account service unavailable");
  }
  const refreshToken = cookies().get("woryx_refresh")?.value;
  if (!rotate || !refreshToken) return null;
  const response = await api("refresh", { refreshToken });
  if (response?.status === 401) {
    saveSession(null);
    return null;
  }
  if (!response?.ok) throw new Error("Account service unavailable");
  const { user, tokens } = await response.json();
  saveSession(tokens);
  return user;
}
