import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { AppointmentSection } from "@/components/sections/AppointmentSection";
import { ServicesGridSection } from "@/components/sections/ServicesGridSection";
import { SERVICES_PAGE_CARDS } from "@/data/services";

export const metadata: Metadata = {
  title: "Our Skin, Hair & Aesthetic Services",
  description:
    "Explore clinical dermatology, hair transplant, anti-aging care, laser hair reduction, cosmetic treatments and medi-facials at DermaTrust Clinic, Paschim Vihar.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Services"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <ServicesGridSection
        eyebrow="OUR SERVICES"
        heading="Our Skin, Hair and Aesthetic Treatment Services"
        introParagraph="Dermatrust Clinic offers consultation and treatment options for a variety of skin, hair and aesthetic concerns. Explore our services below to learn more about available treatment options."
        cards={SERVICES_PAGE_CARDS}
        showClosingCta
        closingData={{
          eyebrow: "YOUR SKIN & HAIR CARE JOURNEY",
          heading: "Find the Right Skin & Hair Treatment for Your Needs",
          description:
            "Choosing an appropriate treatment starts with understanding your individual concerns. Every person's skin and hair care needs are different. Contact Dermatrust Clinic to learn more about our services and arrange a professional consultation.",
          buttonLabel: "Schedule a Consultation",
          buttonHref: "/contact",
        }}
      />

      <AppointmentSection sourcePage="/services" />
    </>
  );
}
