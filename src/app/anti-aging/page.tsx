import type { Metadata } from "next";
import { TreatmentDetailLayout } from "@/components/sections/TreatmentDetailLayout";
import { TREATMENT_PAGES } from "@/data/services";

export const metadata: Metadata = {
  title: "Anti-Aging & Skin Rejuvenation Treatments",
  description:
    "Anti-aging skincare, fine line and wrinkle care, and skin rejuvenation consultations at DermaTrust Skin & Hair Clinic, New Delhi.",
  alternates: { canonical: "/anti-aging" },
};

export default function AntiAgingPage() {
  return <TreatmentDetailLayout data={TREATMENT_PAGES["anti-aging"]} />;
}
