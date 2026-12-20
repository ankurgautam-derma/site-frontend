import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and conditions for using DermaTrust Skin & Hair Clinic online consultation and information services.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        title="Terms & Conditions"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />

      <section style={{ padding: "80px 0" }}>
        <div className="container" style={{ maxWidth: 900 }}>
          <h2 style={{ marginBottom: 18 }}>Website Information &amp; Care</h2>
          <p>
            Information published on {SITE_INFO.brandName} is provided for
            general patient awareness. Clinical suitability and outcomes vary
            by individual and are determined only following an in-person
            dermatological consultation.
          </p>
          <div style={{ marginTop: 28 }}>
            <Link href="/contact" className="btn-default">
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
