import type { Metadata } from "next";
import { landingMetadata } from "@/app/metadata";
import { LandingPage } from "@/pages/landing";

export const metadata: Metadata = landingMetadata("en");

export default function Page() {
  return <LandingPage locale="en" />;
}
