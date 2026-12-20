import type { Metadata } from "next";
import { AboutClinicSection } from "@/components/sections/AboutClinicSection";
import { AppointmentSection } from "@/components/sections/AppointmentSection";
import { BlogPreviewSection } from "@/components/sections/BlogPreviewSection";
import { DoctorProfileSection } from "@/components/sections/DoctorProfileSection";
import { HeroSlider } from "@/components/sections/HeroSlider";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { ResultsGallerySection } from "@/components/sections/ResultsGallerySection";
import { ReviewSliderSection } from "@/components/sections/ReviewSliderSection";
import { ServicesGridSection } from "@/components/sections/ServicesGridSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { IntroVideoSection } from "@/components/sections/IntroVideoSection";
import { HOME_SERVICE_CARDS } from "@/data/services";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: {
    absolute:
      "DermaTrust Skin & Hair Clinic | Best Dermatologist in Paschim Vihar, Delhi | Dr. Priya Kaushik",
  },
  description:
    "DermaTrust Skin & Hair Clinic in Paschim Vihar, Delhi offers clinical dermatology, hair transplant, anti-aging, laser treatments, cosmetic procedures and medi-facials by Dr. Priya Kaushik.",
  keywords: [
    "DermaTrust Skin and Hair Clinic",
    "Dr. Priya Kaushik",
    "Best Dermatologist in Paschim Vihar",
    "Dermatologist in Delhi",
    "Skin Clinic Paschim Vihar",
    "Hair Transplant Delhi",
    "Laser Hair Reduction Delhi",
  ],
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: SITE_INFO.brandName,
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://dermatrustclinic.com",
    telephone: SITE_INFO.phoneDisplay,
    email: SITE_INFO.emailClinic,
    medicalSpecialty: "Dermatology",
    address: {
      "@type": "PostalAddress",
      streetAddress: "A-3/269 Third Floor, Paschim Vihar",
      addressLocality: "New Delhi",
      postalCode: "110063",
      addressCountry: "IN",
    },
    physician: {
      "@type": "Physician",
      name: SITE_INFO.doctorName,
      medicalSpecialty: "Dermatology",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <HeroSlider />

      <AboutClinicSection
        ctaLabel="Discover Our Clinic"
        ctaHref="/about"
      />

      <DoctorProfileSection />

      <ServicesGridSection
        eyebrow="Services"
        heading="Explore our wide range of aesthetic treatments"
        cards={HOME_SERVICE_CARDS}
        withBackgroundSection
      />

      <ResultsGallerySection />

      <IntroVideoSection />

      <WhyChooseUsSection />

      <HowItWorksSection />

      <ReviewSliderSection />

      <AppointmentSection sourcePage="/" />

      <BlogPreviewSection />
    </>
  );
}
