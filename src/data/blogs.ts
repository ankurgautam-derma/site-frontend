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
    lastReviewed: "29 December 2026",
    excerpt:
      "Understand why acne and post-acne marks develop, how a dermatologist treats active breakouts and scarring, and which daily habits protect your skin barrier.",
    tags: ["Acne", "Acne Marks", "Skin Care", "Clinical Dermatology"],
    quote:
      "Clearer skin starts with treating the root cause early. With accurate diagnosis, gentle daily care, and medical guidance, both active acne and lingering marks can be managed safely.",
    sections: [
      {
        heading: "Why Acne & Post-Acne Marks Happen",
        paragraphs: [
          "Acne develops when hair follicles become clogged with excess sebum (oil) and dead skin cells, creating an environment where acne-causing bacteria trigger inflammation. Hormonal fluctuations, stress, humid weather, and pore-clogging cosmetics can all worsen breakouts in teenagers and adults.",
          "Once a pimple heals, Indian skin tones frequently retain flat brown or reddish patches known as post-inflammatory hyperpigmentation (PIH) or erythema. Picking, squeezing, or applying harsh home remedies pushes inflammation deeper and increases the risk of permanent indented acne scars.",
        ],
      },
      {
        heading: "Dermatologist-Guided Treatments",
        paragraphs: [
          "Effective acne care addresses both active breakouts and existing marks without over-drying the skin barrier. At DermaTrust Clinic, treatment plans are tailored to your acne grade, skin sensitivity, and lifestyle.",
        ],
        bullets: [
          "Medical-grade topical retinoids, azelaic acid, or targeted antibacterial formulations to calm active breakouts",
          "Controlled salicylic, mandelic, or glycolic chemical peels to decongest pores and fade dark acne marks",
          "Microneedling, subcision, or laser resurfacing protocols for textural and pitted acne scars",
        ],
      },
      {
        heading: "Daily Habits That Support Recovery",
        paragraphs: [
          "Consistency with a simple, non-comedogenic routine prevents new breakouts while prescription treatments work.",
        ],
        bullets: [
          "Use a gentle pH-balanced cleanser twice daily and avoid abrasive physical scrubs",
          "Apply a lightweight, oil-free moisturiser and broad-spectrum SPF 50 every morning so acne marks do not darken",
          "Consult a dermatologist early if breakouts are painful, cystic, or leaving marks",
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
    lastReviewed: "29 December 2026",
    excerpt:
      "Separate evidence-based dermatology from common skincare myths so you can choose safe, effective skin and hair treatments with confidence.",
    tags: ["Skin Care", "Cosmetic Dermatology", "Patient Guide"],
    quote:
      "Modern dermatology focuses on strengthening your natural skin barrier and supporting long-term skin health—not harsh shortcuts or viral trends.",
    sections: [
      {
        heading: "Why Skincare Myths Can Harm Your Skin",
        paragraphs: [
          "Social media trends often recommend applying lemon juice, baking soda, raw garlic, or toothpaste directly onto breakouts and dark spots. These household ingredients have extreme pH levels or irritants that can cause chemical burns, contact dermatitis, and stubborn rebound pigmentation—especially on Indian skin tones.",
          "Another widespread misconception is that sunscreen is only required on bright summer afternoons. Ultraviolet A (UVA) rays and visible light pass through clouds and windows year-round, quietly triggering melasma, uneven tanning, and premature fine lines.",
        ],
      },
      {
        heading: "Common Dermatology Myths vs. Clinical Facts",
        paragraphs: [
          "Understanding how medical dermatology actually works helps you make informed, safe choices for your skin and hair.",
        ],
        bullets: [
          "Myth: Oily or acne-prone skin should skip moisturiser — Fact: Skipping hydration forces oil glands to overcompensate; lightweight non-comedogenic gels keep the barrier balanced.",
          "Myth: Laser hair reduction thins or damages skin — Fact: FDA-approved medical lasers selectively target hair follicle pigment while leaving surrounding skin intact.",
          "Myth: Chemical peels strip away healthy skin — Fact: Dermatologist-calibrated peels gently accelerate surface cell turnover to improve dullness and uneven tone.",
        ],
      },
      {
        heading: "Choosing Safe, Evidence-Based Care",
        paragraphs: [
          "Before starting over-the-counter fairness creams or salon procedures, check whether the active ingredients suit your skin type. Unsupervised steroid creams, for example, can cause skin thinning, broken capillaries, and severe rebound redness.",
          "A qualified dermatologist evaluates your skin under clinical lighting and recommends only tested products and procedures with realistic timelines.",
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
    lastReviewed: "29 December 2026",
    excerpt:
      "A clear step-by-step guide to what happens during your first skin or hair consultation with Dr. Priya Kaushik at DermaTrust Clinic, Paschim Vihar.",
    tags: ["Consultation", "Skin Care", "Paschim Vihar"],
    quote:
      "Every effective skin or hair treatment plan begins with listening carefully to your history and diagnosing the underlying cause.",
    sections: [
      {
        heading: "Step 1: Detailed Medical & Lifestyle History",
        paragraphs: [
          "During your first visit at DermaTrust Skin & Hair Clinic, Dr. Priya Kaushik begins by understanding when your concern started, how it behaves across seasons, and what treatments or home remedies you have already tried.",
          "Factors such as sleep patterns, stress, diet, hormonal health, and sun exposure often play an important role in skin and hair conditions, so reviewing the full picture ensures nothing is missed.",
        ],
      },
      {
        heading: "Step 2: Clinical Skin or Scalp Examination",
        paragraphs: [
          "Next, your skin or scalp is examined closely under proper clinical illumination—and with dermoscopy or trichoscopy where needed—to identify the exact condition rather than guessing from surface symptoms.",
          "You will receive a clear explanation of the diagnosis, why it is occurring, and what realistic improvement looks like over the coming weeks.",
        ],
      },
      {
        heading: "Step 3: Personalized Plan & How to Prepare",
        paragraphs: [
          "Before leaving, you receive a structured home-care prescription and, if helpful, optional in-clinic procedure recommendations aligned with your comfort and schedule.",
        ],
        bullets: [
          "Arrive with a clean face (without heavy makeup or foundation) if coming for a skin evaluation",
          "Bring photos or names of your current cleansers, serums, medications, and past prescriptions",
          "Share any upcoming events, allergies, or budget preferences so your plan fits your routine",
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
    lastReviewed: "29 December 2026",
    excerpt:
      "From melasma and pigmentation to eczema, allergies, and fungal infections, learn how clinical dermatology diagnoses and treats everyday skin conditions.",
    tags: ["Pigmentation", "Clinical Dermatology", "Skin Care"],
    quote:
      "Treating pigmentation or recurring rashes early with an accurate diagnosis prevents years of trial-and-error with over-the-counter creams.",
    sections: [
      {
        heading: "Common Conditions Seen in Clinical Dermatology",
        paragraphs: [
          "Pigmentation disorders like melasma and sun tanning, allergic rashes, eczema, and stubborn fungal infections are among the most common reasons patients visit a dermatologist in New Delhi.",
          "Because many rashes and dark patches look similar on the surface, using leftover or pharmacist-suggested steroid-combination creams can temporarily mask redness while worsening the underlying infection or thinning the skin.",
        ],
      },
      {
        heading: "Targeted Clinical Solutions",
        paragraphs: [
          "Each condition requires a distinct medical protocol tailored to Indian skin types to minimize irritation and post-inflammatory darkening.",
        ],
        bullets: [
          "Melasma & Dark Spots: Broad-spectrum tinted sunscreen (with iron oxides), non-steroidal depigmenting serums, and gentle peels or laser toning",
          "Eczema & Skin Allergies: Trigger identification, ceramide-rich barrier repair, and short-term anti-inflammatory care",
          "Fungal & Scalp Infections: Accurate clinical diagnosis and complete, uninterrupted antifungal courses to prevent recurrence",
        ],
      },
      {
        heading: "When to See a Dermatologist Promptly",
        paragraphs: [
          "Seek a clinical evaluation if a rash spreads rapidly, itches intensely, oozes, recurs after stopping a cream, or if a mole or pigmented patch changes in size, shape, or colour.",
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
    lastReviewed: "29 December 2026",
    excerpt:
      "Understand the real causes of hair fall, thinning, and dandruff, and explore medical treatments including PRP, GFC, and hair transplant evaluation.",
    tags: ["Hair Care", "Hair Fall", "Scalp Health"],
    quote:
      "Healthy hair grows from a healthy scalp. Early evaluation helps preserve existing hair density before thinning becomes advanced.",
    sections: [
      {
        heading: "Understanding Why Hair Fall Happens",
        paragraphs: [
          "Shedding 50 to 100 strands a day is part of the normal hair growth cycle, but noticeable widening of the hair part, excessive shedding on the pillow, or a receding hairline signals an underlying imbalance.",
          "Common triggers include nutritional deficiencies (iron, ferritin, vitamin D, vitamin B12, protein), thyroid changes, PCOS, post-illness stress (telogen effluvium), seborrheic dandruff, and hereditary male or female pattern hair loss.",
        ],
      },
      {
        heading: "Evidence-Based Hair & Scalp Treatments",
        paragraphs: [
          "A dermatological trichoscopy check distinguishes temporary shedding from progressive follicle miniaturization so your treatment targets the true cause.",
        ],
        bullets: [
          "Medical Scalp Therapy: Targeted nutritional supplementation, anti-dandruff scalp care, and clinically proven topical or oral therapies",
          "PRP & GFC Growth-Factor Sessions: Autologous platelet or growth-factor concentrates to nourish weakened follicles and improve thickness",
          "FUE Hair Transplant Evaluation: Surgical restoration planning when hairlines or crown areas have permanent follicle loss",
        ],
      },
      {
        heading: "Everyday Scalp Care Best Practices",
        paragraphs: [
          "Keep your scalp clean with a mild, sulfate-balanced shampoo suited to your scalp oiliness, avoid tight hairstyles that pull on the hairline, and minimize frequent high-heat styling or harsh chemical straightening.",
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
    lastReviewed: "29 December 2026",
    excerpt:
      "Practical daily habits and gentle dermatologist-approved treatments to soften fine lines, support collagen, and maintain firm, even-toned skin.",
    tags: ["Anti-Aging", "Skin Care", "Cosmetic Dermatology"],
    quote:
      "Aging gracefully is about preserving collagen, hydration, and even skin tone—never about looking artificial or overdone.",
    sections: [
      {
        heading: "How Skin Ages Over Time",
        paragraphs: [
          "From our mid-to-late twenties onward, natural collagen and elastin production gradually slows down, while hyaluronic acid levels in the skin decline. Cumulative UV exposure, urban pollution, smoking, and chronic dehydration speed up fine lines, dullness, and loss of firmness.",
          "Consistent preventive care is far more effective—and gentler—than trying to reverse years of unprotected sun damage all at once.",
        ],
      },
      {
        heading: "Daily Anti-Aging Foundations",
        paragraphs: [
          "A focused three-step routine delivers measurable long-term benefits without overwhelming your skin:",
        ],
        bullets: [
          "Morning Protection: Gentle cleanser, antioxidant vitamin C serum, moisturiser, and broad-spectrum SPF 50",
          "Evening Renewal: Dermatologist-guided retinoids or peptides to support cell turnover and collagen synthesis",
          "Lifestyle Support: Adequate sleep, hydration, balanced protein intake, and avoiding harsh physical exfoliation",
        ],
      },
      {
        heading: "Subtle In-Clinic Rejuvenation Options",
        paragraphs: [
          "When home care needs extra support, minimally invasive dermatology procedures can refresh tired skin with minimal downtime—including hydrating skin boosters, medi-facials, microneedling radiofrequency, laser toning, and targeted wrinkle-relaxing treatments tailored to your facial anatomy.",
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
    lastReviewed: "29 December 2026",
    excerpt:
      "Explore safe, dermatologist-performed cosmetic procedures including medi-facials, laser toning, and chemical peels for brighter, smoother skin.",
    tags: ["Cosmetic Dermatology", "Medi-Facials", "Laser Treatments"],
    quote:
      "Medical-grade skin rejuvenation works best when tailored to your unique skin type, sensitivity, and realistic comfort level.",
    sections: [
      {
        heading: "Medical Rejuvenation vs. Salon Facials",
        paragraphs: [
          "Unlike routine salon facials that rely on fragrance-heavy creams and steam—which can sometimes trigger breakouts or sensitivity—dermatologist-supervised cosmetic procedures use clinically tested, sterile protocols designed for measurable skin health.",
          "Every session at DermaTrust Clinic is customized for dullness, uneven tone, open pores, pre-wedding prep, or acne-prone skin without harsh bleaching agents.",
        ],
      },
      {
        heading: "Popular Rejuvenation Treatments",
        paragraphs: [
          "Most cosmetic dermatology sessions take 30 to 45 minutes and require little to no recovery time, allowing you to return to your daily routine comfortably.",
        ],
        bullets: [
          "Hydra Medi-Facial: Multi-step vortex cleansing, gentle exfoliation, and antioxidant hydration for immediate radiance",
          "Q-Switched Laser Toning: Targets stubborn sun tan, uneven pigmentation, and dullness safely on Indian skin",
          "Customized Chemical Peels: Medical-grade AHA/BHA formulations for smoother texture, brighter tone, and pore refinement",
        ],
      },
      {
        heading: "Pre- & Post-Treatment Care",
        paragraphs: [
          "To get the best results from any rejuvenation session, pause active exfoliating scrubs for a few days beforehand, follow strict sunscreen use afterward, and let your dermatologist know if you have an upcoming event so timing can be planned safely.",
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
