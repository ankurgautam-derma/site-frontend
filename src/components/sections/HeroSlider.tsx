"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import styles from "./HeroSlider.module.css";

interface HeroSlideData {
  id: string;
  image: string;
  alt: string;
  iconClass: string;
  tag: string;
  titleLead: string;
  titleHighlight: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  trustPoints: [string, string];
  isPrimaryHeading?: boolean;
}

const HERO_SLIDES: HeroSlideData[] = [
  {
    id: "welcome",
    image: "/images/about-img-1.jpg",
    alt: "Professional dermatology and skincare treatment",
    iconClass: "fa-solid fa-spa",
    tag: "WELCOME TO DERMATRUST",
    titleLead: "Healthy Skin.",
    titleHighlight: "Expert Care.",
    description:
      "Discover personalized dermatology and advanced aesthetic treatments designed to bring out your skin's natural beauty.",
    primaryLabel: "Book an Appointment",
    primaryHref: "/contact",
    secondaryLabel: "Explore Our Services",
    secondaryHref: "/services",
    trustPoints: ["Personalized Care", "Advanced Treatments"],
    isPrimaryHeading: true,
  },
  {
    id: "glow",
    image: "/images/hero-bg-2.jpg",
    alt: "Advanced skin rejuvenation and aesthetic care",
    iconClass: "fa-solid fa-leaf",
    tag: "YOUR SKIN, OUR PRIORITY",
    titleLead: "Reveal Your",
    titleHighlight: "Natural Glow.",
    description:
      "From clinical dermatology to laser and anti-aging treatments, discover skincare solutions tailored to your individual needs.",
    primaryLabel: "Consult Our Dermatologist",
    primaryHref: "/book-appointment",
    secondaryLabel: "Discover Treatments",
    secondaryHref: "/services",
    trustPoints: ["Skin-Focused Solutions", "Care Tailored to You"],
  },
];

export function HeroSlider() {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className={styles.dermaHero}>
      <Swiper
        modules={[Autoplay]}
        slidesPerView={1}
        speed={1000}
        loop
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        onSwiper={setSwiper}
        onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
      >
        {HERO_SLIDES.map((slide, idx) => {
          const HeadingTag = slide.isPrimaryHeading ? "h1" : "h2";
          return (
            <SwiperSlide key={slide.id}>
              <div className={styles.dermaHeroSlide}>
                <div className={styles.dermaHeroImage}>
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    priority={idx === 0}
                    sizes="100vw"
                  />
                </div>

                <div className={styles.dermaHeroOverlay} />

                <div className="container">
                  <div className={styles.dermaHeroContent}>
                    <span className={styles.dermaHeroTag}>
                      <i className={slide.iconClass} aria-hidden="true" />
                      {slide.tag}
                    </span>

                    <HeadingTag className={styles.heroTitle}>
                      {slide.titleLead}
                      <br />
                      <span>{slide.titleHighlight}</span>
                    </HeadingTag>

                    <p>{slide.description}</p>

                    <div className={styles.dermaHeroActions}>
                      <Link
                        href={slide.primaryHref}
                        className={`${styles.dermaBtn} ${styles.dermaBtnGold}`}
                      >
                        {slide.primaryLabel}
                        <i
                          className="fa-solid fa-arrow-right"
                          aria-hidden="true"
                        />
                      </Link>

                      <Link
                        href={slide.secondaryHref}
                        className={`${styles.dermaBtn} ${styles.dermaBtnLight}`}
                      >
                        {slide.secondaryLabel}
                      </Link>
                    </div>

                    <div className={styles.dermaHeroTrust}>
                      {slide.trustPoints.map((point) => (
                        <span key={point}>
                          <i className="fa-solid fa-check" aria-hidden="true" />
                          {point}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className={styles.dermaHeroSlideNumber}>
                  <span>0{idx + 1}</span> / 0{HERO_SLIDES.length}
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      <div className={styles.dermaHeroControls}>
        <button
          type="button"
          className={styles.dermaHeroNavBtn}
          aria-label="Previous slide"
          onClick={() => swiper?.slidePrev()}
        >
          <i className="fa-solid fa-arrow-left" aria-hidden="true" />
        </button>

        <div className={styles.dermaHeroPagination}>
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Go to slide ${idx + 1}`}
              aria-current={activeIndex === idx ? "true" : undefined}
              className={`${styles.heroBullet} ${
                activeIndex === idx ? styles.heroBulletActive : ""
              }`}
              onClick={() => swiper?.slideToLoop(idx)}
            />
          ))}
        </div>

        <button
          type="button"
          className={styles.dermaHeroNavBtn}
          aria-label="Next slide"
          onClick={() => swiper?.slideNext()}
        >
          <i className="fa-solid fa-arrow-right" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
