import Image from "next/image";
import Link from "next/link";
import { FadeInUp } from "@/components/effects/FadeInUp";
import { RevealText } from "@/components/effects/RevealText";
import type { ServiceOverlayCardItem } from "@/data/services";
import styles from "./ServicesGridSection.module.css";

interface ServicesGridSectionProps {
  eyebrow: string;
  heading: string;
  introParagraph?: string;
  cards: ServiceOverlayCardItem[];
  withBackgroundSection?: boolean;
  showClosingCta?: boolean;
  closingData?: {
    eyebrow: string;
    heading: string;
    description: string;
    buttonLabel: string;
    buttonHref: string;
  };
}

export function ServicesGridSection({
  eyebrow,
  heading,
  introParagraph,
  cards,
  withBackgroundSection = false,
  showClosingCta = false,
  closingData,
}: ServicesGridSectionProps) {
  return (
    <section
      className={`${styles.ourServices} ${
        withBackgroundSection ? "bg-section" : ""
      }`}
    >
      <div className="container">
        <div className="row section-row align-items-center">
          <div className="col-lg-12">
            <div className="section-title section-title-center">
              <FadeInUp>
                <h3>{eyebrow}</h3>
              </FadeInUp>
              <RevealText text={heading} as="h2" />
              {introParagraph && (
                <FadeInUp delay={0.2}>
                  <p className={styles.servicesIntroText}>{introParagraph}</p>
                </FadeInUp>
              )}
            </div>
          </div>
        </div>

        <div className={`row ${styles.servicesGrid}`}>
          {cards.map((card) => (
            <div className="col-lg-4 col-md-6" key={card.href}>
              <FadeInUp delay={card.delay ?? 0} className={styles.serviceCard}>
                <div className={styles.serviceImage}>
                  <Link
                    href={card.href}
                    data-cursor-text={card.hasCursorText ? "View" : undefined}
                  >
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 767px) 100vw, (max-width: 991px) 50vw, 33vw"
                    />
                    <div className={styles.serviceOverlay} />
                    <div className={styles.serviceOverlayContent}>
                      {card.number && (
                        <span className={styles.serviceNumber}>
                          {card.number}
                        </span>
                      )}
                      <h3>{card.title}</h3>
                      <p>{card.description}</p>
                      <span className={styles.serviceExplore}>
                        Explore Treatment
                        <i
                          className="fa-solid fa-arrow-up-right-from-square"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Link>
                </div>
              </FadeInUp>
            </div>
          ))}
        </div>

        {showClosingCta && closingData && (
          <FadeInUp delay={0.2} className={styles.servicesClosingContent}>
            <div className={styles.servicesClosingInner}>
              <span className={styles.closingSubtitle}>
                {closingData.eyebrow}
              </span>
              <h2>{closingData.heading}</h2>
              <p>{closingData.description}</p>
              <Link href={closingData.buttonHref} className="btn-default">
                {closingData.buttonLabel}
              </Link>
            </div>
          </FadeInUp>
        )}
      </div>
    </section>
  );
}
