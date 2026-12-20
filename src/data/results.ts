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
    image: "/images/acne.png",
    alt: "Skin appearance before acne treatment",
    whatsappHref:
      "https://wa.me/919303037070?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20acne%20treatment.",
  },
  {
    id: "pigmentation",
    tag: "Pigmentation",
    title: "Pigmentation & Dark Spots",
    description: "Care plans for uneven skin tone and pigmentation.",
    image: "/images/pigmentation-dark-spots.png",
    alt: "Skin appearance before pigmentation treatment",
    whatsappHref:
      "https://wa.me/919303037070?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20pigmentation%20treatment.",
  },
  {
    id: "hair",
    tag: "Hair Care",
    title: "Hair Thinning & Hair Fall",
    description: "Assessment and personalised hair care options.",
    image: "/images/hair-thinning-hair-fall.png",
    alt: "Hair appearance before treatment",
    whatsappHref:
      "https://wa.me/919303037070?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20hair%20fall%20treatment.",
  },
  {
    id: "laser",
    tag: "Laser Treatments",
    title: "Laser Hair Removal",
    description:
      "Explore personalized treatments for long-term hair reduction and smoother-looking skin.",
    image: "/images/laser-hair.png",
    alt: "Laser hair removal before and after treatment",
    whatsappHref:
      "https://wa.me/919303037070?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20laser%20hair%20removal.",
  },
  {
    id: "anti-aging",
    tag: "Anti-Aging",
    title: "Anti-Aging Treatment",
    description:
      "Personalized skincare treatments to improve the appearance of fine lines, wrinkles and skin texture.",
    image: "/images/anti.png",
    alt: "Skin before anti-aging treatment",
    whatsappHref:
      "https://wa.me/919303037070?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20anti-aging%20treatment.",
    hasZoom: true,
    zoomAriaLabel: "Enlarge anti-aging treatment photos",
  },
];
