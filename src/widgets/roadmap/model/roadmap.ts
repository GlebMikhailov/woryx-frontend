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
    title: "Headless Chrome emulation",
    text: "A full Chrome without the window: same rendering pipeline and DOM, driven from code.",
  },
  {
    id: "otp",
    status: "shipped",
    title: "OTP and SMS passthrough",
    text: "One-time codes arrive inside the running scenario, so sign-in finishes without a human in the loop.",
  },
  {
    id: "profiles",
    status: "shipped",
    title: "Portable fingerprint profiles",
    text: "Platform, timezone and canvas stay consistent per profile and survive a move to another host.",
  },
  {
    id: "traces",
    status: "shipped",
    title: "Session traces",
    text: "Every run writes a JSONL trace, so a failure gets replayed instead of guessed at.",
  },
  {
    id: "challenges",
    status: "building",
    title: "Anti-bot challenge handling",
    text: "Managed challenges and interstitials are recognised and driven through, not waited out.",
  },
  {
    id: "proxies",
    status: "next",
    title: "Proxy pools and rotation",
    text: "Per-session egress with rotation policies declared next to the scenario.",
  },
  {
    id: "concurrency",
    status: "next",
    title: "Parallel sessions",
    text: "Fan one workflow out to many browsers with a concurrency limit and retries.",
  },
  {
    id: "api",
    status: "next",
    title: "Python SDK and HTTP API",
    text: "The same scenarios from Python, or over HTTP where there is no Node runtime to spare.",
  },
];
