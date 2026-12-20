import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { AboutClinicSection } from "@/components/sections/AboutClinicSection";
import { ApproachSection } from "@/components/sections/ApproachSection";
import { WhatWeDoSection } from "@/components/sections/WhatWeDoSection";

export const metadata: Metadata = {
  title: "About DermaTrust Skin & Hair Clinic",
  description:
    "Learn about DermaTrust Skin & Hair Clinic in Paschim Vihar, New Delhi, our dermatology philosophy, mission, vision and patient-focused aesthetic care.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Us"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <AboutClinicSection
        ctaLabel="Discover Our Clinic"
        ctaHref="/services"
      />

      <ApproachSection />

      <WhatWeDoSection />
    </>
  );
}
