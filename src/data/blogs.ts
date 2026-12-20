export interface BlogSectionBlock {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogArticleItem {
  slug: string;
  title: string;
  href: string;
  image: string;
  alt: string;
  author: string;
  date: string;
  lastReviewed: string;
  excerpt: string;
  tags: string[];
  quote: string;
  sections: BlogSectionBlock[];
  delay?: number;
}

export type BlogCardItem = BlogArticleItem;

export const BLOG_ARTICLES: BlogArticleItem[] = [
  {
    slug: "acne-and-acne-marks",
    title: "Acne & Acne Marks: Causes, Treatments & Skin Care Tips",
    href: "/blog/acne-and-acne-marks",
    image: "/images/post-1.jpg",
    alt: "Acne and acne marks dermatology treatment",
    author: "Dr. Priya Kaushik",
    date: "20 October 2026",
    lastReviewed: "15 December 2026",
    excerpt:
      "Understand the causes of acne and acne marks, dermatologist-guided treatments, and everyday skincare habits from DermaTrust Clinic.",
    tags: ["Acne", "Acne Marks", "Skin Care", "Clinical Dermatology"],
    quote:
      "Clearer skin starts with understanding your skin. With the right diagnosis, gentle skincare, and medical guidance, acne and acne marks can be managed safely.",
    sections: [
      {
        paragraphs: [
          "Acne is one of the most common skin concerns across teenagers and adults. Excess oil production, clogged pores, bacteria, and hormonal shifts can trigger recurring breakouts.",
          "Picking or squeezing pimples increases inflammation and often leaves behind dark post-inflammatory marks or deeper scars that take longer to fade.",
        ],
      },
      {
        heading: "Dermatologist-Guided Treatments",
        paragraphs: [
          "Depending on whether you have active breakouts, dark spots, or pitted scars, a dermatologist may combine prescription topicals with in-clinic procedures.",
        ],
        bullets: [
          "Targeted salicylic or mandelic chemical peels to unclog pores and fade marks",
          "Medical-grade skincare routines tailored to oily or sensitive skin",
          "Microneedling or laser resurfacing for stubborn acne scarring",
        ],
      },
    ],
    delay: 0,
  },
  {
    slug: "myths-and-facts-about-dermatology",
    title: "Myths and Facts About Aesthetic Dermatology",
    href: "/blog/myths-and-facts-about-dermatology",
    image: "/images/post-2.jpg",
    alt: "Myths and facts about aesthetic dermatology treatments",
    author: "Dr. Priya Kaushik",
    date: "14 October 2026",
    lastReviewed: "15 December 2026",
    excerpt:
      "Separate evidence-based dermatology from common skincare myths so you can choose safe, effective skin and hair treatments.",
    tags: ["Skin Care", "Cosmetic Dermatology", "Patient Guide"],
    quote:
      "Modern dermatology focuses on strengthening your natural skin barrier rather than harsh, one-size-fits-all shortcuts.",
    sections: [
      {
        paragraphs: [
          "Social media trends often promote home remedies like lemon juice, baking soda, or toothpaste on breakouts. These can burn or irritate Indian skin tones and worsen pigmentation.",
          "Another common myth is that sunscreen is only needed outdoors on sunny days. UV rays and indoor visible light contribute to melasma and premature aging year-round.",
        ],
      },
      {
        heading: "What Actually Works",
        paragraphs: [
          "Consistent sun protection, a gentle cleanser, and dermatologist-prescribed active ingredients deliver far better long-term results than viral DIY hacks.",
        ],
        bullets: [
          "Myth: Oily skin doesn't need moisturiser — Fact: Lightweight non-comedogenic hydration balances oil.",
          "Myth: Laser hair reduction thins skin — Fact: Medical lasers target hair follicles safely.",
          "Myth: Chemical peels peel off healthy skin — Fact: Controlled peels gently renew dull surface cells.",
        ],
      },
    ],
    delay: 0.2,
  },
  {
    slug: "what-to-expect-during-first-consultation",
    title: "What to Expect During Your First Consultation",
    href: "/blog/what-to-expect-during-first-consultation",
    image: "/images/blog-3.webp",
    alt: "First dermatology consultation at DermaTrust Clinic",
    author: "Dr. Priya Kaushik",
    date: "10 October 2026",
    lastReviewed: "15 December 2026",
    excerpt:
      "A step-by-step guide to your first visit with Dr. Priya Kaushik at DermaTrust Skin & Hair Clinic in Paschim Vihar.",
    tags: ["Consultation", "Skin Care", "Paschim Vihar"],
    quote:
      "Every effective skin or hair plan begins with listening carefully to your history and examining the root cause.",
    sections: [
      {
        paragraphs: [
          "During your first visit at DermaTrust Clinic, Dr. Priya Kaushik reviews your medical history, current skincare or hair products, lifestyle, and specific concerns.",
          "After a detailed skin or scalp examination, you receive a clear diagnosis and a practical plan covering home care, expected timelines, and optional in-clinic sessions.",
        ],
      },
      {
        heading: "How to Prepare for Your Visit",
        paragraphs: [
          "Bringing photos of your current products or past prescriptions helps avoid duplication and speeds up your assessment.",
        ],
        bullets: [
          "Arrive with a clean face if coming for a skin evaluation",
          "List any allergies, medications, or recent treatments",
          "Share your budget and schedule preferences so the plan fits your routine",
        ],
      },
    ],
    delay: 0.4,
  },
  {
    slug: "common-skin-concerns-treatments",
    title: "Common Skin Concerns and Their Dermatological Treatments",
    href: "/blog/common-skin-concerns-treatments",
    image: "/images/post-3.jpg",
    alt: "Common skin concerns and dermatological treatments",
    author: "Dr. Priya Kaushik",
    date: "04 October 2026",
    lastReviewed: "15 December 2026",
    excerpt:
      "From melasma and pigmentation to eczema and fungal infections, learn how clinical dermatology treats everyday skin issues.",
    tags: ["Pigmentation", "Clinical Dermatology", "Skin Care"],
    quote:
      "Treating pigmentation or rashes early with the right diagnosis prevents years of trial-and-error with over-the-counter creams.",
    sections: [
      {
        paragraphs: [
          "Melasma, uneven tanning, seborrheic dermatitis, and fungal infections are among the most frequent concerns seen in West Delhi.",
          "Self-medicating with steroid-based fairness creams can thin the skin and trigger rebound redness. Medical supervision ensures safe, lasting improvement.",
        ],
      },
      {
        heading: "Key Clinical Solutions",
        paragraphs: [
          "Your treatment is customized to Indian skin types to minimize irritation and post-inflammatory darkening.",
        ],
        bullets: [
          "Melasma & Dark Spots: Broad-spectrum tinted sunscreen, depigmenting serums, and gentle peels",
          "Eczema & Allergies: Patch testing, barrier-repair creams, and targeted anti-inflammatory care",
          "Fungal & Scalp Infections: Accurate diagnosis and complete antifungal courses",
        ],
      },
    ],
    delay: 0.6,
  },
  {
    slug: "hair-and-scalp-care-guide",
    title: "Hair & Scalp Care: A Guide to Healthy Hair",
    href: "/blog/hair-and-scalp-care-guide",
    image: "/images/post-4.jpg",
    alt: "Hair and scalp care guide by dermatologist",
    author: "Dr. Priya Kaushik",
    date: "28 September 2026",
    lastReviewed: "15 December 2026",
    excerpt:
      "Learn what causes hair fall, thinning, and dandruff, and explore medical treatments like PRP, GFC, and hair transplantation.",
    tags: ["Hair Care", "Hair Fall", "Scalp Health"],
    quote:
      "Healthy hair grows from a healthy scalp. Early evaluation helps preserve existing hair density before thinning progresses.",
    sections: [
      {
        paragraphs: [
          "Hair fall can result from nutritional deficiencies (iron, vitamin D, B12), stress, thyroid imbalances, PCOS, or hereditary pattern hair loss.",
          "A dermatological trichoscopy check identifies whether shedding is temporary or pattern-related so treatment targets the true cause.",
        ],
      },
      {
        heading: "Evidence-Based Hair Treatments",
        paragraphs: [
          "Depending on the stage of hair thinning, medical therapy may be paired with regenerative scalp procedures.",
        ],
        bullets: [
          "Targeted nutritional & topical support to strengthen hair roots",
          "PRP & GFC growth-factor therapy to stimulate dormant follicles",
          "FUE hair transplant evaluation for advanced receding hairlines",
        ],
      },
    ],
    delay: 0.8,
  },
  {
    slug: "anti-aging-skin-care-tips",
    title: "Anti-Aging Care: Tips for Healthier, Younger-Looking Skin",
    href: "/blog/anti-aging-skin-care-tips",
    image: "/images/post-5.jpg",
    alt: "Anti-aging skin care tips",
    author: "Dr. Priya Kaushik",
    date: "20 September 2026",
    lastReviewed: "15 December 2026",
    excerpt:
      "Practical daily habits and gentle dermatologist-approved treatments to soften fine lines, boost collagen, and protect skin elasticity.",
    tags: ["Anti-Aging", "Skin Care", "Cosmetic Dermatology"],
    quote:
      "Aging gracefully is about preserving collagen, hydration, and even tone—never about looking overdone.",
    sections: [
      {
        paragraphs: [
          "Collagen naturally declines from our late twenties onward, accelerated by UV exposure, pollution, and dehydration.",
          "Starting a simple routine with daily SPF 50, antioxidants, and doctor-guided retinoids makes a measurable difference over time.",
        ],
      },
      {
        heading: "In-Clinic Rejuvenation Options",
        paragraphs: [
          "Subtle, natural-looking treatments help refresh tired skin with minimal downtime.",
        ],
        bullets: [
          "Skin boosters and hydrating medi-facials for instant plumpness",
          "Microneedling radiofrequency or laser toning for collagen renewal",
          "Targeted wrinkle relaxers and dermal restoration where appropriate",
        ],
      },
    ],
    delay: 1.0,
  },
  {
    slug: "cosmetic-dermatology-skin-rejuvenation",
    title: "Cosmetic Dermatology: Treatments for Skin Rejuvenation",
    href: "/blog/cosmetic-dermatology-skin-rejuvenation",
    image: "/images/post-6.jpg",
    alt: "Cosmetic dermatology treatments for skin rejuvenation",
    author: "Dr. Priya Kaushik",
    date: "12 September 2026",
    lastReviewed: "15 December 2026",
    excerpt:
      "Explore safe, dermatologist-performed cosmetic procedures including medi-facials, laser toning, and chemical peels.",
    tags: ["Cosmetic Dermatology", "Medi-Facials", "Laser Treatments"],
    quote:
      "Medical-grade skin rejuvenation works best when tailored to your unique skin type and realistic comfort level.",
    sections: [
      {
        paragraphs: [
          "Unlike salon facials that only sit on the surface, dermatologist-supervised medi-facials and laser treatments use clinically tested protocols to brighten dull skin safely.",
          "Each session is customized for wedding prep, acne-prone skin, or pigmentation control without harsh bleaching agents.",
        ],
      },
      {
        heading: "Popular Rejuvenation Treatments",
        paragraphs: [
          "Most cosmetic dermatology sessions take 30 to 45 minutes with little to no recovery time.",
        ],
        bullets: [
          "Hydra Medi-Facial for deep pore cleansing and glow",
          "Q-Switched Laser Toning for uneven tone and sun damage",
          "Custom Chemical Peels for smoother texture and radiance",
        ],
      },
    ],
    delay: 1.2,
  },
];

export const HOME_BLOG_POSTS: BlogCardItem[] = [
  { ...BLOG_ARTICLES[0], image: "/images/blog-1.webp", delay: 0.2 },
  { ...BLOG_ARTICLES[1], image: "/images/blog-2.webp", delay: 0.4 },
  { ...BLOG_ARTICLES[2], image: "/images/blog-3.webp", delay: 0.6 },
];

export const ARCHIVE_BLOG_POSTS: BlogCardItem[] = BLOG_ARTICLES;
