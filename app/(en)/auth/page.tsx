import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { InnerPage } from "@/pages/inner";
import { account, api, saveSession } from "@/features/account/session";
import { forumUrl } from "@/shared/config/forum";
import styles from "./auth.module.css";

const messages = {
  offline: "Woryx is unavailable. Please try again.",
  credentials: "Check your email and password.",
  conflict: "This account already exists. Sign in with your password.",
  code: "This code is invalid or expired. Request a new one.",
  sent: "Check your inbox. The code is valid for 10 minutes.",
  expired: "Please sign in again.",
};

export default async function Auth({
  searchParams,
}: {
  searchParams: { sso?: string; sig?: string; message?: keyof typeof messages };
}) {
  const { sso, sig, message } = searchParams;
  const query = new URLSearchParams(sso && sig ? { sso, sig } : {});
  const back = query.size ? "/auth?" + query + "&" : "/auth?";
  const destination = query.size ? "/auth/discourse?" + query : "/auth";
  const user = await account().catch(() => undefined);

  async function submit(form: FormData) {
    "use server";
    const action = form.get("action");
    const email = String(form.get("email") || "").trim();
    const password = String(form.get("password") || "");
    const token = cookies().get("woryx_access")?.value;
    const refreshToken = cookies().get("woryx_refresh")?.value;
    function notice(key: keyof typeof messages): never {
      redirect(back + "message=" + key);
    }

    if (action === "logout") {
      if (refreshToken) await api("sign-out", { refreshToken });
      saveSession(null);
      redirect("/auth");
    }
    if (action === "resume") {
      if (!(await account(true).catch(() => null))) notice("expired");
      redirect(destination);
    }
    if (action === "confirm" || action === "send") {
      if (!token) notice("expired");
      const confirm = action === "confirm";
      const response = await api(
        confirm ? "email/confirm" : "email/verification",
        confirm ? { code: form.get("code") } : {},
        token,
      );
      if (!response || response.status >= 500) notice("offline");
      if (!response.ok) notice(confirm ? "code" : "expired");
      if (!confirm) notice("sent");
      redirect(destination);
    }
    if (action !== "sign-in" && action !== "sign-up") notice("credentials");
    const response = await api(action, { email, password });
    if (!response || response.status >= 500) notice("offline");
    if (response.status === 409) notice("conflict");
    if (!response.ok) notice("credentials");
    const session = await response.json();
    saveSession(session.tokens);
    if (!session.user.verifiedAt) {
      const sent = await api(
        "email/verification",
        {},
        session.tokens.accessToken,
      );
      notice(sent?.ok ? "sent" : "offline");
    }
    redirect(destination);
  }

  return (
    <InnerPage>
      <form className={styles.card} action={submit}>
        <span>WORYX ACCOUNT</span>
        <h1>
          {user
            ? user.verifiedAt
              ? "Your account"
              : "Verify your email"
            : "Sign in to Woryx"}
        </h1>
        <p>{user?.email || "One account for Woryx and Community."}</p>
        {user === undefined && <p role="alert">{messages.offline}</p>}
        {message && Object.hasOwn(messages, message) && (
          <p role="status">{messages[message]}</p>
        )}
        {!user ? (
          <>
            {cookies().has("woryx_refresh") && (
              <button name="action" value="resume" formNoValidate>
                Continue previous session
              </button>
            )}
            <label>
              Email
              <input type="email" name="email" autoComplete="email" required />
            </label>
            <label>
              Password
              <input
                type="password"
                name="password"
                autoComplete="current-password"
                required
                minLength={8}
                maxLength={128}
              />
            </label>
            <button name="action" value="sign-in">
              Sign in
            </button>
            <button name="action" value="sign-up">
              Create account
            </button>
          </>
        ) : (
          <>
            {user.verifiedAt ? (
              <a
                href={
                  query.size
                    ? destination
                    : new URL("/session/sso", forumUrl()).href
                }
              >
                Open Community
              </a>
            ) : (
              <>
                <label>
                  Six-digit code
                  <input
                    name="code"
                    inputMode="numeric"
                    pattern="[0-9]{6}"
                    autoComplete="one-time-code"
                    required
                  />
                </label>
                <button name="action" value="confirm">
                  Verify email
                </button>
                <button name="action" value="send" formNoValidate>
                  Resend code
                </button>
              </>
            )}
            <button name="action" value="logout" formNoValidate>
              Sign out of Woryx
            </button>
          </>
        )}
      </form>
    </InnerPage>
  );
}
