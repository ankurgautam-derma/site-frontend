export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const SITE_INFO = {
  brandName: "DermaTrust Skin & Hair Clinic",
  doctorName: "Dr. Priya Kaushik",
  addressLine: "A-3/269 Third Floor, Paschim Vihar, New Delhi - 110063",
  addressMultiline: ["A-3/269, Third Floor,", "Paschim Vihar, New Delhi – 110063"],
  phoneDisplay: "+91 93030 37070",
  phoneHref: "tel:+919303037070",
  whatsappHref: "https://wa.me/919303037070",
  emailHome: "dermatrustclinics@gmail.com",
  emailClinic: "dermatrustclinics@gmail.com",
  clinicHours: "Mon, Wed–Sun: 11:00 AM – 8:00 PM | Tue: Closed",
  tagline: "Your Skin. Our Priority.",
  facebookUrl:
    "https://www.facebook.com/people/DermaTrust-Dr-Priya-Kaushik/61560235593972/",
  instagramClinicUrl:
    "https://www.instagram.com/derma_trust__?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw==",
  instagramDoctorUrl:
    "https://www.instagram.com/derma_trust__?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw==",
  mapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=A-3%2F269%20Third%20Floor%20Paschim%20Vihar%20New%20Delhi%20110063",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=A-3%2F269%2C%20Third%20Floor%2C%20Paschim%20Vihar%2C%20New%20Delhi%20110063&t=&z=15&ie=UTF8&iwloc=&output=embed",
} as const;

export const TREATMENT_LINKS = [
  { label: "Clinical Dermatology", href: "/clinical-dermatology" },
  { label: "Hair Transplant & Hair Treatments", href: "/hair-transplant" },
  { label: "Anti-Aging Treatments", href: "/anti-aging" },
  { label: "Advanced Laser Treatments", href: "/laser-treatments" },
  { label: "Cosmetic & Aesthetic Treatments", href: "/cosmetic-treatments" },
  { label: "Medi-Facials & Skin Glow Treatments", href: "/medi-facials" },
] as const;

export const SIDEBAR_TREATMENT_LINKS = [
  { label: "Clinical Dermatology", href: "/clinical-dermatology" },
  { label: "Hair Transplant & Hair Treatments", href: "/hair-transplant" },
  { label: "Anti-Aging Treatments", href: "/anti-aging" },
  { label: "Laser Hair Reduction", href: "/laser-treatments" },
  { label: "Cosmetic & Aesthetic Treatments", href: "/cosmetic-treatments" },
  { label: "Medi-Facials & Skin Glow Treatments", href: "/medi-facials" },
] as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  {
    label: "Treatment",
    href: "/services",
    children: [...TREATMENT_LINKS],
  },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

export const FOOTER_EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "About the Clinic", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Blogs", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
] as const;
