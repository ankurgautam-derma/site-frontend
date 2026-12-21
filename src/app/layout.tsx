import type { Metadata } from "next";
import { Marcellus, Sora } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import { Preloader } from "@/components/effects/Preloader";
import { CustomCursor } from "@/components/effects/CustomCursor";
import { Topbar } from "@/components/layout/Topbar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { SITE_INFO } from "@/data/site";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marcellus",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://dermatrustclinic.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DermaTrust Skin & Hair Clinic | Dermatologist in Paschim Vihar, Delhi",
    template: "%s | DermaTrust Clinic",
  },
  description:
    "Best dermatologist in Paschim Vihar, Delhi. Dr. Priya Kaushik offers clinical dermatology, hair transplant, anti-aging, laser & cosmetic treatments at DermaTrust Clinic.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    siteName: SITE_INFO.brandName,
    locale: "en_IN",
    images: [
      {
        url: "/images/hero-image-3.png",
        width: 1200,
        height: 630,
        alt: SITE_INFO.brandName,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const clinicSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: SITE_INFO.brandName,
    url: siteUrl,
    telephone: "+91-93030-37070",
    email: SITE_INFO.emailClinic,
    address: {
      "@type": "PostalAddress",
      streetAddress: "A-3/269, Third Floor, Paschim Vihar",
      addressLocality: "New Delhi",
      addressRegion: "DL",
      postalCode: "110063",
      addressCountry: "IN",
    },
    openingHours: ["Mo 10:00-19:00", "We-Su 10:00-19:00"],
    sameAs: [SITE_INFO.facebookUrl, SITE_INFO.instagramClinicUrl],
    physician: {
      "@type": "Physician",
      name: SITE_INFO.doctorName,
      medicalSpecialty: "Dermatology",
      worksFor: {
        "@type": "MedicalClinic",
        name: SITE_INFO.brandName,
      },
    },
  };

  return (
    <html lang="en" className={`${sora.variable} ${marcellus.variable}`}>
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-5X2GDXBB"
        />
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-18591207420"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'AW-18591207420');
function gtag_report_conversion(url) {
  var callback = function () {
    if (typeof(url) != 'undefined') {
      window.location = url;
    }
  };
  gtag('event', 'conversion', {
    'send_to': 'AW-18591207420/DMm7CPbSw9EdEPyf_aBF',
    'event_callback': callback
  });
  return false;
}`,
          }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema) }}
        />
        <Preloader />
        <Topbar />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
        <CustomCursor />
      </body>
    </html>
  );
}
