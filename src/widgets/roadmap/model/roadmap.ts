export type StageStatus = "shipped" | "building" | "next";

export interface Stage {
  id: string;
  status: StageStatus;
  title: string;
  text: string;
}

export const statusLabels: Record<StageStatus, string> = {
  shipped: "Shipped",
  building: "Building",
  next: "Next",
};

export const stages: Stage[] = [
  {
    id: "headless-chrome",
    status: "shipped",
    title: "Chrome without the window",
    text: "Same rendering pipeline, same DOM as the real browser — there is simply nothing on screen.",
  },
  {
    id: "otp",
    status: "shipped",
    title: "OTP and SMS passthrough",
    text: "The code lands inside the running scenario, so sign-in completes while nobody is watching.",
  },
  {
    id: "profiles",
    status: "shipped",
    title: "Portable fingerprint profiles",
    text: "Platform, timezone and canvas pin to the profile, not the machine — move it to another host and nothing shifts.",
  },
  {
    id: "traces",
    status: "shipped",
    title: "Session traces",
    text: "Every run writes a JSONL trace, so a broken session gets replayed instead of argued about.",
  },
  {
    id: "challenges",
    status: "building",
    title: "Anti-bot challenge handling",
    text: "Managed challenges and interstitials get recognised and driven through — not waited out with a sleep and a hope.",
  },
  {
    id: "proxies",
    status: "next",
    title: "Proxy pools and rotation",
    text: "Egress per session, with the rotation policy declared next to the scenario that needs it.",
  },
  {
    id: "concurrency",
    status: "next",
    title: "Parallel sessions",
    text: "One workflow, many browsers at once, with a concurrency cap and retries handling the failures.",
  },
  {
    id: "api",
    status: "next",
    title: "Python SDK and HTTP API",
    text: "The same scenarios from Python, or over plain HTTP where there is no Node runtime to spare.",
  },
];
