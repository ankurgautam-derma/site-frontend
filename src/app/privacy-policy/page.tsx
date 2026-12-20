import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for DermaTrust Skin & Hair Clinic patient inquiry and appointment forms.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        title="Privacy Policy"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <section style={{ padding: "80px 0" }}>
        <div className="container" style={{ maxWidth: 900 }}>
          <h2 style={{ marginBottom: 18 }}>Patient Privacy &amp; Data Use</h2>
          <p>
            {SITE_INFO.brandName} collects contact details submitted via our
            appointment, contact, and treatment inquiry forms strictly to
            respond to consultation requests and coordinate patient visits.
          </p>
          <p>
            For questions regarding your submitted information, please email us
            at{" "}
            <a href={`mailto:${SITE_INFO.emailClinic}`}>
              {SITE_INFO.emailClinic}
            </a>{" "}
            or call <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>.
          </p>
          <div style={{ marginTop: 28 }}>
            <Link href="/contact" className="btn-default">
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
