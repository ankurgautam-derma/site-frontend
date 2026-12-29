export interface ServiceOverlayCardItem {
  number?: string;
  title: string;
  description: string;
  href: string;
  image: string;
  alt: string;
  delay?: number;
  hasCursorText?: boolean;
  includeServiceItemClass?: boolean;
}

export interface TreatmentHighlightItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  delay?: number;
}

export interface TreatmentJourneyStep {
  id: string;
  icon: string;
  title: string;
  description: string;
  delay?: number;
}

export interface TreatmentFaqItem {
  id: string;
  question: string;
  answer: string;
  delay?: number;
}

export interface TreatmentPageData {
  slug: string;
  bannerTitle: string;
  breadcrumbCurrent: string;
  sidebarImage: string;
  sidebarImageAlt: string;
  clinicHours: [string, string];
  hasBodyContent: boolean;
  heroImage?: string;
  heroImageAlt?: string;
  introParagraphs?: string[];
  highlightsTitle?: string;
  highlightsSubtitle?: string;
  highlights?: TreatmentHighlightItem[];
  secondaryImage?: string;
  secondaryImageAlt?: string;
  postImageParagraph?: string;
  journeyTitle?: string;
  journeySubtitle?: string;
  journeySteps?: TreatmentJourneyStep[];
  faqTitle?: string;
  faqs?: TreatmentFaqItem[];
  inlineInquiryCta?: {
    title: string;
    description: string;
    buttonText: string;
    href: string;
  };
}

export const HOME_SERVICE_CARDS: ServiceOverlayCardItem[] = [
  {
    title: "Clinical Dermatology",
    description:
      "Expert care for acne, pigmentation, skin allergies and other skin concerns.",
    href: "/clinical-dermatology",
    image: "/images/service-image-1.jpg",
    alt: "Clinical Dermatology",
    delay: 0,
    hasCursorText: false,
  },
  {
    title: "Hair Transplant & Treatments",
    description:
      "Personalized solutions for hair fall, thinning hair and hair restoration, tailored to your needs.",
    href: "/hair-transplant",
    image: "/images/hair-transplant-treatments.jpeg",
    alt: "Hair Transplant and Hair Treatments",
    delay: 0.1,
    hasCursorText: true,
    includeServiceItemClass: true,
  },
  {
    title: "Anti-Aging Treatments",
    description:
      "Discover personalized skin rejuvenation options designed to address fine lines, uneven texture and visible signs of aging.",
    href: "/anti-aging",
    image: "/images/anti-aging-treatments.png",
    alt: "Anti-Aging and Skin Rejuvenation Treatments",
    delay: 0.2,
    hasCursorText: true,
    includeServiceItemClass: true,
  },
  {
    title: "Advanced Laser Treatments",
    description:
      "Explore dermatologist-guided laser treatments for selected concerns involving pigmentation, unwanted hair and skin texture.",
    href: "/laser-treatments",
    image: "/images/laser.png",
    alt: "Advanced Laser Skin Treatments",
    delay: 0.3,
    hasCursorText: true,
    includeServiceItemClass: true,
  },
  {
    title: "Cosmetic & Aesthetic Care",
    description:
      "Personalized aesthetic treatments focused on your individual skin goals and natural-looking results.",
    href: "/cosmetic-treatments",
    image: "/images/cosmetic-aesthetic-care.png",
    alt: "Cosmetic and Aesthetic Skin Care",
    delay: 0.4,
    hasCursorText: true,
    includeServiceItemClass: true,
  },
  {
    title: "Medi-Facials & Skin Glow",
    description:
      "Refresh your skincare routine with professional medi-facials selected according to your skin type and individual skincare needs.",
    href: "/medi-facials",
    image: "/images/medi-facials-skin-glow.png",
    alt: "Professional Medi-Facials and Skin Glow Treatments",
    delay: 0.5,
    hasCursorText: true,
    includeServiceItemClass: true,
  },
];

export const SERVICES_PAGE_CARDS: ServiceOverlayCardItem[] = [
  {
    number: "01",
    title: "Acne, Pigmentation & Skin Allergy Treatment",
    description:
      "Explore acne scar treatment, melasma treatment for skin, pigmentation care and skin allergy treatment options based on individual skin concerns.",
    href: "/clinical-dermatology",
    image: "/images/service-image-1.jpg",
    alt: "Acne Scar Treatment, Melasma and Skin Allergy Treatment",
    delay: 0,
    hasCursorText: false,
  },
  {
    number: "02",
    title: "Hair Fall Treatment & Hair Transplant Consultation",
    description:
      "Explore hair fall treatment options for women, hair thinning care and professional hair transplant consultation following individual assessment.",
    href: "/hair-transplant",
    image: "/images/hair-transplant-treatments.jpeg",
    alt: "Hair Fall Treatment for Women and Hair Transplant Consultation",
    delay: 0.1,
    hasCursorText: true,
    includeServiceItemClass: true,
  },
  {
    number: "03",
    title: "Wrinkle Treatment & Anti-Ageing Care",
    description:
      "Discover treatment options for fine lines and wrinkles, uneven skin texture and visible signs of ageing through personalised skin care consultation.",
    href: "/anti-aging",
    image: "/images/anti-aging-treatments.png",
    alt: "Fine Lines, Wrinkles and Anti-Ageing Treatment",
    delay: 0.2,
    hasCursorText: true,
    includeServiceItemClass: true,
  },
  {
    number: "04",
    title: "Laser Hair Reduction Treatment",
    description:
      "Explore laser hair reduction treatment and laser treatment options for unwanted facial hair, selected according to individual needs.",
    href: "/laser-treatments",
    image: "/images/laser.png",
    alt: "Laser Hair Reduction Treatment and Facial Hair Laser Treatment",
    delay: 0.3,
    hasCursorText: true,
    includeServiceItemClass: true,
  },
  {
    number: "05",
    title: "Uneven Skin Tone & Aesthetic Care",
    description:
      "Explore uneven skin tone treatment and personalised aesthetic care options designed around individual skin concerns and goals.",
    href: "/cosmetic-treatments",
    image: "/images/cosmetic-aesthetic-care.png",
    alt: "Uneven Skin Tone Treatment and Aesthetic Skin Care",
    delay: 0.4,
    hasCursorText: true,
    includeServiceItemClass: true,
  },
  {
    number: "06",
    title: "Professional Medi-Facials & Skin Glow",
    description:
      "Discover professional medi facial options for glowing skin, skin rejuvenation and personalised skincare based on your individual skin type.",
    href: "/medi-facials",
    image: "/images/medi-facials-skin-glow.png",
    alt: "Professional Medi Facial for Glowing Skin",
    delay: 0.5,
    hasCursorText: true,
    includeServiceItemClass: true,
  },
];

export const TREATMENT_PAGES: Record<string, TreatmentPageData> = {
  "clinical-dermatology": {
    slug: "clinical-dermatology",
    bannerTitle: "Clinical Dermatology",
    breadcrumbCurrent: "Clinical Dermatology",
    sidebarImage: "/images/patient-scott-francis-03.jpg",
    sidebarImageAlt: "Clinical Dermatology Consultation",
    clinicHours: ["Mon, Wed–Sun: 11:00 AM – 8:00 PM", "Tuesday: Closed"],
    hasBodyContent: true,
    heroImage: "/images/hydra-facial.png",
    heroImageAlt: "Clinical Dermatology and Skin Consultation",
    introParagraphs: [
      "At DermaTrust, we provide personalized clinical dermatology care to help address a wide range of skin, hair and scalp concerns. Our approach begins with understanding your symptoms, skin history and individual needs before recommending suitable treatment options.",
      "From acne, pigmentation and skin allergies to common dermatological conditions, our focus is on professional assessment, evidence-based care and practical guidance for maintaining healthier skin. Every treatment plan is tailored to the individual.",
    ],
    highlightsTitle: "Expert Care for Your Skin Health",
    highlightsSubtitle:
      "Healthy skin starts with the right diagnosis and personalized care. We aim to help you understand your skin concerns and explore appropriate treatment options with confidence.",
    highlights: [
      {
        id: "acne-care",
        icon: "/images/icon-how-work-step-1.svg",
        title: "Acne & Acne Scars",
        description: "Personalized care for acne, breakouts and post-acne marks.",
        delay: 0,
      },
      {
        id: "pigmentation",
        icon: "/images/icon-how-work-step-2.svg",
        title: "Pigmentation & Melasma",
        description:
          "Assessment and treatment options for uneven skin tone and dark spots.",
        delay: 0.2,
      },
      {
        id: "skin-allergies",
        icon: "/images/icon-how-work-step-3.svg",
        title: "Skin Allergies & Irritation",
        description:
          "Guidance for managing itching, redness, rashes and irritation.",
        delay: 0.4,
      },
    ],
    secondaryImage: "/images/laser-pigmentation-removal.png",
    secondaryImageAlt: "Professional Skin Assessment",
    postImageParagraph:
      "Whether you are experiencing a new skin concern or managing a recurring condition, a professional dermatological assessment can help identify suitable next steps. Our aim is to support informed decisions and consistent skin care based on your individual requirements.",
    journeyTitle: "A Personalized Approach to Skin Care",
    journeySubtitle:
      "Every person's skin is different. We focus on understanding your concerns, evaluating your skin condition and discussing appropriate care options rather than taking a one-size-fits-all approach.",
    journeySteps: [
      {
        id: "skin-consultation",
        icon: "/images/icon-how-work-step-1.svg",
        title: "Skin Assessment",
        description:
          "Discuss your symptoms, concerns and skin history during a professional consultation.",
        delay: 0.4,
      },
      {
        id: "skin-infections",
        icon: "/images/icon-how-work-step-2.svg",
        title: "Individualized Care Plan",
        description:
          "Explore suitable options for common skin conditions based on clinical assessment.",
        delay: 0.6,
      },
      {
        id: "hair-scalp",
        icon: "/images/icon-how-work-step-3.svg",
        title: "Ongoing Skin Guidance",
        description:
          "Receive practical advice on skincare routines, prevention and follow-up when appropriate.",
        delay: 0.8,
      },
    ],
  },
  "hair-transplant": {
    slug: "hair-transplant",
    bannerTitle: "Hair Transplant",
    breadcrumbCurrent: "Hair Transplant",
    sidebarImage: "/images/patient-scott-francis-03.jpg",
    sidebarImageAlt: "Hair Transplant Consultation",
    clinicHours: ["Mon, Wed–Sun: 11:00 AM – 8:00 PM", "Tuesday: Closed"],
    hasBodyContent: true,
    heroImage:
      "/images/how-to-get-natural-looking-hair-transplant-6302025-padra.webp",
    heroImageAlt: "Hair Transplant and Hair Restoration",
    introParagraphs: [
      "At DermaTrust, we understand that hair loss and thinning can affect both appearance and confidence. Our hair restoration services focus on understanding the causes of hair loss and exploring suitable treatment options based on your individual needs, scalp condition and hair health.",
      "From hair thinning and excessive hair fall to pattern hair loss and hair transplant consultations, our approach begins with a professional assessment. We aim to help you understand available options and make informed decisions about your hair restoration journey.",
    ],
    highlightsTitle: "Restore Your Hair with Personalized Care",
    highlightsSubtitle:
      "Effective hair restoration starts with identifying the possible causes of hair loss. Depending on your assessment, suitable options may include medical hair-loss management, scalp care or evaluation for hair transplant procedures.",
    highlights: [
      {
        id: "hair-fall",
        icon: "/images/icon-how-work-step-1.svg",
        title: "Hair Fall Treatment",
        description:
          "Assessment of excessive hair shedding, thinning and possible contributing factors to identify appropriate care options.",
        delay: 0,
      },
      {
        id: "hair-transplant",
        icon: "/images/icon-how-work-step-2.svg",
        title: "Hair Transplant Consultation",
        description:
          "Understand transplant suitability, donor hair considerations and procedure options through professional evaluation.",
        delay: 0.2,
      },
      {
        id: "scalp-care",
        icon: "/images/icon-how-work-step-3.svg",
        title: "Hair & Scalp Health",
        description:
          "Personalized guidance for scalp concerns, hair health and suitable hair-care routines.",
        delay: 0.4,
      },
    ],
    secondaryImage: "/images/hair_transplant-732x549-thumbnail-732x549.avif",
    secondaryImageAlt: "Hair Restoration Consultation",
    postImageParagraph:
      "Hair loss can have several causes, including hereditary factors, hormonal changes, nutritional deficiencies and certain medical conditions. A proper assessment helps determine whether medical management, further investigation or a hair transplant consultation may be appropriate.",
    journeyTitle: "Your Hair Restoration Journey",
    journeySubtitle:
      "Every hair-loss concern is different. At DermaTrust, the focus is on individualized assessment, realistic expectations and appropriate treatment planning based on your hair condition and personal goals.",
    journeySteps: [
      {
        id: "hair-assessment",
        icon: "/images/icon-how-work-step-1.svg",
        title: "Hair & Scalp Assessment",
        description:
          "Discuss your hair-loss history, scalp concerns and relevant health factors during consultation.",
        delay: 0.4,
      },
      {
        id: "personalized-treatment",
        icon: "/images/icon-how-work-step-2.svg",
        title: "Personalized Treatment Planning",
        description:
          "Explore appropriate hair-loss management options or transplant assessment according to your needs.",
        delay: 0.6,
      },
      {
        id: "hair-follow-up",
        icon: "/images/icon-how-work-step-3.svg",
        title: "Follow-Up & Hair Care Guidance",
        description:
          "Receive guidance on aftercare, hair-care routines and follow-up based on your treatment plan.",
        delay: 0.8,
      },
    ],
    faqTitle: "Hair Transplant & Hair Treatment FAQs",
    faqs: [
      {
        id: "ht-faq-1",
        question: "1. Who may be suitable for a hair transplant?",
        answer:
          "Suitability depends on the cause and pattern of hair loss, donor hair availability, scalp health and overall medical assessment. A consultation is needed to determine appropriate options.",
        delay: 0,
      },
      {
        id: "ht-faq-2",
        question: "2. Are there treatments for hair fall without surgery?",
        answer:
          "Depending on the cause, options may include medical treatment, addressing underlying factors and appropriate scalp care. Recommendations should follow professional evaluation.",
        delay: 0.2,
      },
      {
        id: "ht-faq-3",
        question: "3. How long does hair transplant recovery take?",
        answer:
          "Recovery varies by procedure and individual circumstances. Your treating clinician can explain expected healing, aftercare and when normal activities can resume.",
        delay: 0.4,
      },
      {
        id: "ht-faq-4",
        question: "4. When should I seek advice for hair loss?",
        answer:
          "Consider an assessment if hair loss is persistent, worsening, sudden or associated with scalp discomfort. Early evaluation can help identify possible causes and suitable next steps.",
        delay: 0.6,
      },
    ],
  },
  "anti-aging": {
    slug: "anti-aging",
    bannerTitle: "Anti Aging",
    breadcrumbCurrent: "Anti Aging",
    sidebarImage: "/images/Antiaging-treatment-detail.webp",
    sidebarImageAlt: "Anti-Aging Treatment Consultation",
    clinicHours: ["Mon, Wed–Sun: 11:00 AM – 8:00 PM", "Tuesday: Closed"],
    hasBodyContent: true,
    heroImage: "/images/Anti-ageing-min-1.png",
    heroImageAlt: "Anti-Aging Skin Treatment at DermaTrust",
    introParagraphs: [
      "At DermaTrust, we offer personalized anti-aging skin care designed to address visible signs of aging while supporting healthy-looking skin. Fine lines, wrinkles, uneven skin tone and loss of skin firmness can develop naturally over time. Our approach focuses on understanding your skin and identifying suitable treatment options.",
      "Based on a professional skin assessment, treatment options may include targeted skincare, selected aesthetic procedures and other appropriate interventions. We prioritize individualized care, realistic expectations and treatment planning according to your skin concerns.",
    ],
    highlightsTitle: "Refresh Your Skin with Personalized Anti-Aging Care",
    highlightsSubtitle:
      "Anti-aging care is not about changing who you are. It is about supporting skin health and addressing your individual concerns with suitable, professionally guided treatments.",
    highlights: [
      {
        id: "fine-lines",
        icon: "/images/icon-how-work-step-1.svg",
        title: "Fine Lines & Wrinkles",
        description:
          "Explore suitable options to soften the appearance of fine lines and wrinkles following skin assessment.",
        delay: 0,
      },
      {
        id: "skin-firmness",
        icon: "/images/icon-how-work-step-2.svg",
        title: "Skin Firmness & Texture",
        description:
          "Personalized care for concerns related to skin texture, elasticity and visible signs of aging.",
        delay: 0.2,
      },
      {
        id: "age-spots",
        icon: "/images/icon-how-work-step-3.svg",
        title: "Age Spots & Uneven Skin Tone",
        description:
          "Assessment of dark spots and uneven pigmentation to help determine appropriate care options.",
        delay: 0.4,
      },
    ],
    secondaryImage: "/images/anti-ageing-treatments-768x520.webp",
    secondaryImageAlt: "Professional Anti-Aging Skin Care",
    postImageParagraph:
      "Skin aging is influenced by factors such as genetics, sun exposure, lifestyle and natural changes over time. A personalized plan may include daily sun protection, an appropriate skincare routine and selected clinical or aesthetic treatments, depending on your needs.",
    journeyTitle: "Your Personalized Skin Rejuvenation Journey",
    journeySubtitle:
      "Every person's skin ages differently. Our approach begins with understanding your concerns, discussing suitable options and developing a treatment plan that reflects your skin condition and goals.",
    journeySteps: [
      {
        id: "anti-aging-assessment",
        icon: "/images/icon-how-work-step-1.svg",
        title: "Skin Assessment",
        description:
          "Discuss fine lines, pigmentation, skin texture and other concerns during a professional consultation.",
        delay: 0.4,
      },
      {
        id: "anti-aging-plan",
        icon: "/images/icon-how-work-step-2.svg",
        title: "Customized Treatment Plan",
        description:
          "Explore appropriate skincare and clinical or aesthetic options based on your assessment.",
        delay: 0.6,
      },
      {
        id: "anti-aging-follow-up",
        icon: "/images/icon-how-work-step-3.svg",
        title: "Aftercare & Skin Maintenance",
        description:
          "Receive guidance on sun protection, skincare routines and follow-up where appropriate.",
        delay: 0.8,
      },
    ],
    faqTitle: "Anti-Aging Treatment FAQs",
    faqs: [
      {
        id: "aa-faq-1",
        question: "1. What anti-aging treatments are available?",
        answer:
          "Options may include skincare, treatments for fine lines, procedures targeting pigmentation and selected skin rejuvenation treatments. Recommendations depend on your skin assessment and goals.",
        delay: 0,
      },
      {
        id: "aa-faq-2",
        question: "2. At what age should I consider anti-aging care?",
        answer:
          "There is no single ideal age. Appropriate skincare, including sun protection, can begin early. Clinical treatments depend on your concerns, skin condition and professional advice.",
        delay: 0.2,
      },
      {
        id: "aa-faq-3",
        question: "3. Are anti-aging treatments suitable for everyone?",
        answer:
          "Not every treatment is suitable for every person. Skin type, medical history, current medication and individual concerns should be considered before treatment.",
        delay: 0.4,
      },
      {
        id: "aa-faq-4",
        question: "4. How can I maintain healthier-looking skin?",
        answer:
          "Daily broad-spectrum sun protection, a consistent skincare routine, adequate sleep and healthy lifestyle habits can support skin health. Your dermatologist can suggest a routine suited to your skin.",
        delay: 0.6,
      },
    ],
    inlineInquiryCta: {
      title: "Ready to Discuss Your Skin Goals?",
      description:
        "Connect with DermaTrust to discuss your skin concerns and explore suitable anti-aging treatment options.",
      buttonText: "Enquire Now",
      href: "/contact",
    },
  },
  "laser-treatments": {
    slug: "laser-treatments",
    bannerTitle: "Laser Treatments",
    breadcrumbCurrent: "Laser Treatments",
    sidebarImage: "/images/patient-scott-francis-03.jpg",
    sidebarImageAlt: "Laser Treatment Consultation",
    clinicHours: ["Mon, Wed–Sun: 11:00 AM – 8:00 PM", "Tuesday: Closed"],
    hasBodyContent: false,
  },
  "cosmetic-treatments": {
    slug: "cosmetic-treatments",
    bannerTitle: "Cosmetic Treatments",
    breadcrumbCurrent: "Cosmetic Treatments",
    sidebarImage: "/images/patient-scott-francis-03.jpg",
    sidebarImageAlt: "Cosmetic Treatment Consultation",
    clinicHours: ["Mon, Wed–Sun: 11:00 AM – 8:00 PM", "Tuesday: Closed"],
    hasBodyContent: true,
    heroImage: "/images/AESTHETIC-TREATMENT-SERVICES.webp",
    heroImageAlt: "Cosmetic and Aesthetic Treatments at DermaTrust",
    introParagraphs: [
      "At DermaTrust, we offer personalized cosmetic and aesthetic treatments designed to address individual skin concerns and support a refreshed, natural-looking appearance. Our approach begins with understanding your skin condition, aesthetic goals and treatment history.",
      "Whether you want to improve skin texture, address uneven skin tone or explore options for fine lines and dullness, our team helps you understand suitable treatments. Every recommendation is based on individual assessment and realistic expectations.",
    ],
    highlightsTitle: "Enhance Your Natural Beauty with Personalized Care",
    highlightsSubtitle:
      "Our focus is on supporting healthy-looking skin through suitable aesthetic procedures and personalized treatment planning.",
    highlights: [
      {
        id: "skin-rejuvenation",
        icon: "/images/icon-how-work-step-1.svg",
        title: "Skin Rejuvenation & Texture",
        description:
          "Explore appropriate treatments to improve the appearance of uneven texture and dull-looking skin.",
        delay: 0,
      },
      {
        id: "skin-tone",
        icon: "/images/icon-how-work-step-2.svg",
        title: "Uneven Skin Tone & Pigmentation",
        description:
          "Discuss suitable options for the appearance of dark spots and uneven skin tone after a professional assessment.",
        delay: 0.2,
      },
      {
        id: "fine-lines",
        icon: "/images/icon-how-work-step-3.svg",
        title: "Fine Lines & Signs of Aging",
        description:
          "Learn about suitable aesthetic options for fine lines and other visible skin changes based on your individual goals.",
        delay: 0.4,
      },
    ],
    secondaryImage: "/images/RS_TreatmentCombinations.jpg",
    secondaryImageAlt: "Professional Cosmetic Skin Rejuvenation",
    postImageParagraph:
      "Cosmetic treatments differ in suitability, expected results and recovery time. A consultation helps you understand the available options, potential side effects and aftercare before deciding on a treatment.",
    journeyTitle: "Your Personalized Aesthetic Treatment Journey",
    journeySubtitle:
      "Every person's skin and aesthetic goals are different. We focus on understanding your priorities, assessing your skin and discussing suitable options based on your individual requirements.",
    journeySteps: [
      {
        id: "aesthetic-consultation",
        icon: "/images/icon-how-work-step-1.svg",
        title: "Consultation & Skin Assessment",
        description:
          "Discuss your aesthetic goals, skin concerns, medical history and previous treatments.",
        delay: 0.4,
      },
      {
        id: "aesthetic-plan",
        icon: "/images/icon-how-work-step-2.svg",
        title: "Customized Treatment Plan",
        description:
          "Review suitable cosmetic treatment options, expected outcomes, limitations and possible side effects.",
        delay: 0.6,
      },
      {
        id: "aesthetic-aftercare",
        icon: "/images/icon-how-work-step-3.svg",
        title: "Aftercare & Follow-Up",
        description:
          "Receive guidance on post-treatment care, sun protection and follow-up based on the procedure selected.",
        delay: 0.8,
      },
    ],
  },
  "medi-facials": {
    slug: "medi-facials",
    bannerTitle: "Medi-Facials",
    breadcrumbCurrent: "Medi-Facials",
    sidebarImage: "/images/patient-scott-francis-03.jpg",
    sidebarImageAlt: "Medi-Facial Consultation",
    clinicHours: ["Mon, Wed–Sun: 11:00 AM – 8:00 PM", "Tuesday: Closed"],
    hasBodyContent: true,
    heroImage: "/images/medicare.jpeg",
    heroImageAlt: "Medical Facials at DermaTrust",
    introParagraphs: [
      "At DermaTrust, our Medi Facials are designed to support healthy-looking skin through personalized, skin-focused facial treatments. Each treatment is selected according to your skin type, concerns and skincare goals to help improve the overall appearance and feel of your skin.",
      "Whether you are concerned about clogged pores, excess oil, dryness, dullness or uneven skin texture, our team helps you explore suitable facial options. Every recommendation is guided by an individual skin assessment and realistic expectations.",
    ],
    highlightsTitle: "Refresh Your Skin with Personalized Medi Facials",
    highlightsSubtitle:
      "Our approach focuses on cleansing, nourishing and refreshing your skin with facial treatments tailored to its individual needs.",
    highlights: [
      {
        id: "deep-cleansing-facial",
        icon: "/images/icon-how-work-step-1.svg",
        title: "Deep Cleansing & Pore Care",
        description:
          "Explore facial treatments that help remove surface impurities, cleanse congested pores and leave your skin feeling fresh and clean.",
        delay: 0,
      },
      {
        id: "hydration-facial",
        icon: "/images/icon-how-work-step-2.svg",
        title: "Hydration & Skin Nourishment",
        description:
          "Discover suitable facial options to support skin hydration, improve the appearance of dryness and promote a smoother, refreshed-looking complexion.",
        delay: 0.2,
      },
      {
        id: "glow-brightening-facial",
        icon: "/images/icon-how-work-step-3.svg",
        title: "Glow & Complexion Refresh",
        description:
          "Discuss appropriate facial treatments to address dull-looking skin and the appearance of uneven skin tone for a fresher, more radiant appearance.",
        delay: 0.4,
      },
    ],
    secondaryImage: "/images/mediii.jpeg",
    secondaryImageAlt: "Professional Medi Facial Treatment",
    postImageParagraph:
      "The suitability and results of Medi Facials depend on your skin type, current concerns and the treatment selected. During your consultation, we explain the procedure, expected benefits, possible side effects and aftercare to help you make an informed decision.",
    journeyTitle: "Your Personalized Medi Facial Journey",
    journeySubtitle:
      "Every skin type has different needs. Our approach begins with understanding your concerns and choosing suitable facial treatments to support your skincare goals.",
    journeySteps: [
      {
        id: "medi-facial-consultation",
        icon: "/images/icon-how-work-step-1.svg",
        title: "Skin Consultation & Assessment",
        description:
          "Discuss your skin type, skincare routine, concerns, sensitivities and previous facial treatments to identify suitable treatment options.",
        delay: 0.4,
      },
      {
        id: "medi-facial-treatment-plan",
        icon: "/images/icon-how-work-step-2.svg",
        title: "Customized Facial Treatment",
        description:
          "Receive a facial treatment plan based on your skin's needs, with guidance on the procedure, expected results and any necessary precautions.",
        delay: 0.6,
      },
      {
        id: "medi-facial-aftercare",
        icon: "/images/icon-how-work-step-3.svg",
        title: "Aftercare & Skincare Guidance",
        description:
          "Learn how to care for your skin after treatment, maintain a suitable skincare routine and follow recommended sun protection measures.",
        delay: 0.8,
      },
    ],
  },
};
