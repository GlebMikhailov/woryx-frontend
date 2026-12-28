import type { PlanCopyId } from "@/shared/i18n/messages";

export const plans = [
  { id: "free", name: "Free", price: "$0" },
  { id: "pro", name: "Pro", price: "$70" },
  { id: "enterprise", name: "Enterprise", price: null },
] as const satisfies readonly {
  id: PlanCopyId;
  name: string;
  price: string | null;
}[];
