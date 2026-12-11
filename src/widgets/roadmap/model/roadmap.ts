import type { CapabilityId } from "@/shared/i18n/messages";

export type StageStatus = "shipped" | "building" | "next";

export interface Stage {
  id: CapabilityId;
  status: StageStatus;
}

/* Order and status only — the wording lives in the six dictionaries. */
export const stages: Stage[] = [
  { id: "headless-chrome", status: "shipped" },
  { id: "otp", status: "shipped" },
  { id: "profiles", status: "shipped" },
  { id: "traces", status: "shipped" },
  { id: "challenges", status: "building" },
  { id: "proxies", status: "next" },
  { id: "concurrency", status: "next" },
  { id: "api", status: "next" },
];
