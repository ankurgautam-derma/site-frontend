import type { Metadata } from "next";
import { TreatmentDetailLayout } from "@/components/sections/TreatmentDetailLayout";
import { TREATMENT_PAGES } from "@/data/services";

export const metadata: Metadata = {
  title: "Cosmetic & Aesthetic Treatments",
  description:
    "Personalized cosmetic dermatology and aesthetic skincare treatments in Paschim Vihar, New Delhi at DermaTrust Clinic.",
  alternates: { canonical: "/cosmetic-treatments" },
};

export default function CosmeticTreatmentsPage() {
  return <TreatmentDetailLayout data={TREATMENT_PAGES["cosmetic-treatments"]} />;
}
