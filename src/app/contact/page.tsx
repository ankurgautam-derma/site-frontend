import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactFormAndMap } from "@/components/sections/ContactFormAndMap";

export const metadata: Metadata = {
  title: "Contact DermaTrust Clinic",
  description:
    "Contact DermaTrust Skin & Hair Clinic in Paschim Vihar, New Delhi for dermatology appointments, hair consultations and clinic directions.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact us"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact us" }]}
      />

      <ContactFormAndMap />
    </>
  );
}
