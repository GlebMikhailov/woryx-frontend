import type { CapabilityId } from "@/shared/i18n/messages";

export type PlanId = "free" | "pro" | "scale";

export interface PlanFeature {
  id: CapabilityId;
  /* Absent means the row is live today. */
  status?: "building" | "next";
}

export interface Plan {
  id: PlanId;
  /* Tier names are product identifiers and stay the same in every language. */
  name: string;
  /** null until the numbers are published; the card renders the TBA line. */
  price: string | null;
  features: PlanFeature[];
}

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: null,
    features: [
      { id: "headless-chrome" },
      { id: "otp" },
      { id: "profiles" },
      { id: "traces" },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: null,
    features: [
      { id: "challenges", status: "building" },
      { id: "proxies", status: "next" },
    ],
  },
  {
    id: "scale",
    name: "Scale",
    price: null,
    features: [
      { id: "concurrency", status: "next" },
      { id: "api", status: "next" },
    ],
  },
];
