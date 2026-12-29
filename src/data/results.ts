export interface ResultCardItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  whatsappHref: string;
  hasZoom?: boolean;
  zoomAriaLabel?: string;
}

export const RESULT_CARDS: ResultCardItem[] = [
  {
    id: "acne",
    tag: "Acne Care",
    title: "Acne & Acne Marks",
    description: "Personalised acne care and skin treatment plans.",
    image: "/diff images/IMG_8844.PNG",
    alt: "Before and after acne and acne marks treatment at DermaTrust Clinic",
    whatsappHref:
      "https://wa.me/919303037070?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20acne%20treatment.",
    hasZoom: true,
    zoomAriaLabel: "Enlarge acne treatment before and after photos",
  },
  {
    id: "pigmentation",
    tag: "Pigmentation",
    title: "Pigmentation & Dark Spots",
    description: "Care plans for uneven skin tone and pigmentation.",
    image: "/diff images/IMG_8845.PNG",
    alt: "Before and after pigmentation treatment at DermaTrust Clinic",
    whatsappHref:
      "https://wa.me/919303037070?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20pigmentation%20treatment.",
    hasZoom: true,
    zoomAriaLabel: "Enlarge pigmentation treatment before and after photos",
  },
  {
    id: "hair",
    tag: "Hair Restoration",
    title: "Hair Thinning & Hair Transplant",
    description: "Assessment and personalised hair restoration options.",
    image: "/diff images/IMG_8846.JPG.jpeg",
    alt: "Before and after hair restoration treatment at DermaTrust Clinic",
    whatsappHref:
      "https://wa.me/919303037070?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20hair%20fall%20treatment.",
    hasZoom: true,
    zoomAriaLabel: "Enlarge hair restoration before and after photos",
  },
  {
    id: "laser",
    tag: "Laser & Spot Removal",
    title: "Mole & Spot Removal",
    description:
      "Precision dermatologist-guided removal for facial moles and spots.",
    image: "/diff images/IMG_8843.PNG",
    alt: "Before and after under-eye mole removal at DermaTrust Clinic",
    whatsappHref:
      "https://wa.me/919303037070?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20mole%20and%20spot%20removal.",
    hasZoom: true,
    zoomAriaLabel: "Enlarge mole removal before and after photos",
  },
  {
    id: "under-eye",
    tag: "Clinical Dermatology",
    title: "Under-Eye Skin Correction",
    description:
      "Targeted dermatological care for under-eye deposits and skin texture.",
    image: "/diff images/IMG_8879.JPG.jpeg",
    alt: "Before and after under-eye skin correction at DermaTrust Clinic",
    whatsappHref:
      "https://wa.me/919303037070?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20under-eye%20skin%20treatment.",
    hasZoom: true,
    zoomAriaLabel: "Enlarge under-eye treatment before and after photos",
  },
];
