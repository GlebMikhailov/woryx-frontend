import { randomBytes } from "node:crypto";
import { appendFileSync, existsSync, readFileSync } from "node:fs";

// Next and Docker Compose read the same untracked .env in local development.
const file = ".env";
const env = existsSync(file) ? readFileSync(file, "utf8") : "";
if (
  !process.env.DISCOURSE_CONNECT_SECRET &&
  !/^DISCOURSE_CONNECT_SECRET=.+$/m.test(env)
) {
  appendFileSync(
    file,
    "\nDISCOURSE_CONNECT_SECRET=" + randomBytes(32).toString("hex") + "\n",
    { mode: 0o600 },
  );
}
