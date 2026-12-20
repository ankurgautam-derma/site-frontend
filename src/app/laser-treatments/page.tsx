import type { Metadata } from "next";
import { TreatmentDetailLayout } from "@/components/sections/TreatmentDetailLayout";
import { TREATMENT_PAGES } from "@/data/services";

export const metadata: Metadata = {
  title: "Advanced Laser Treatments",
  description:
    "Explore dermatologist-guided laser hair reduction and skin laser treatments at DermaTrust Skin & Hair Clinic, Paschim Vihar, New Delhi.",
  alternates: { canonical: "/laser-treatments" },
};

export default function LaserTreatmentsPage() {
  return <TreatmentDetailLayout data={TREATMENT_PAGES["laser-treatments"]} />;
}
