import type { Metadata } from "next";
import { TreatmentDetailLayout } from "@/components/sections/TreatmentDetailLayout";
import { TREATMENT_PAGES } from "@/data/services";

export const metadata: Metadata = {
  title: "Medi-Facials & Skin Glow Treatments",
  description:
    "Dermatologist-guided medi-facials, deep pore cleansing, hydration and skin glow treatments at DermaTrust Clinic, New Delhi.",
  alternates: { canonical: "/medi-facials" },
};

export default function MediFacialsPage() {
  return <TreatmentDetailLayout data={TREATMENT_PAGES["medi-facials"]} />;
}
