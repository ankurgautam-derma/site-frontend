import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { AppointmentSection } from "@/components/sections/AppointmentSection";

export const metadata: Metadata = {
  title: "Book an Appointment | DermaTrust Skin & Hair Clinic",
  description:
    "Request a skin or hair consultation with Dr. Priya Kaushik at DermaTrust Clinic in Paschim Vihar, Delhi. Our clinic team will call to confirm your date and time.",
  alternates: { canonical: "/book-appointment" },
};

export default function BookAppointmentPage() {
  return (
    <>
      <PageHeader
        title="Book an Appointment"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Book an Appointment" },
        ]}
      />
      <AppointmentSection sourcePage="/book-appointment" />
    </>
  );
}
