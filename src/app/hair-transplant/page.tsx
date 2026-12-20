import type { Metadata } from "next";
import { TreatmentDetailLayout } from "@/components/sections/TreatmentDetailLayout";
import { TREATMENT_PAGES } from "@/data/services";

export const metadata: Metadata = {
  title: "Hair Transplant & Hair Treatments",
  description:
    "Hair fall assessment, scalp treatments and hair transplant consultation in Paschim Vihar, New Delhi with Dr. Priya Kaushik at DermaTrust Clinic.",
  alternates: { canonical: "/hair-transplant" },
};

export default function HairTransplantPage() {
  return <TreatmentDetailLayout data={TREATMENT_PAGES["hair-transplant"]} />;
}
