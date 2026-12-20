import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";

export default function NotFoundPage() {
  return (
    <>
      <PageHeader
        title="Page Not Found"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "404" }]}
      />

      <section style={{ padding: "100px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center" }}>
            <div style={{ marginBottom: 30 }}>
              <Image
                src="/images/404-error-img.png"
                alt="404 Page Not Found"
                width={420}
                height={320}
                style={{ maxWidth: "40%", height: "auto", margin: "0 auto" }}
              />
            </div>

            <div className="section-title section-title-center">
              <h2>Oops! Page Not Found</h2>
              <p>
                The page you are looking for does not exist or may have been
                moved.
              </p>
            </div>

            <Link href="/" className="btn-default">
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
