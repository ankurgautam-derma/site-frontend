import type { Metadata } from "next";
import { TreatmentDetailLayout } from "@/components/sections/TreatmentDetailLayout";
import { TREATMENT_PAGES } from "@/data/services";

export const metadata: Metadata = {
  title: "Clinical Dermatology Treatment",
  description:
    "Clinical dermatology in Paschim Vihar, New Delhi for acne, pigmentation, melasma, skin allergies, rashes and chronic skin conditions at DermaTrust Clinic.",
  alternates: { canonical: "/clinical-dermatology" },
};

export default function ClinicalDermatologyPage() {
  return <TreatmentDetailLayout data={TREATMENT_PAGES["clinical-dermatology"]} />;
}
