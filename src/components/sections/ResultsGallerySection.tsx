"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { RESULT_CARDS, type ResultCardItem } from "@/data/results";
import styles from "./ResultsGallerySection.module.css";

export function ResultsGallerySection() {
  const [activeCard, setActiveCard] = useState<ResultCardItem | null>(null);

  useEffect(() => {
    if (!activeCard) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveCard(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeCard]);

  return (
    <section className={styles.priyaResultsSection} id="before-after">
      <div className={styles.priyaResultsContainer}>
        <div className={styles.priyaResultsHeading}>
          <span className={styles.priyaResultsEyebrow}>
            <span />
            SKIN &amp; HAIR TRANSFORMATIONS
          </span>

          <h2>
            Before <em>&amp;</em> After Results
          </h2>

          <p>
            Explore our skin and hair treatment gallery. Every treatment plan
            is personalised to individual concerns and needs.
          </p>
        </div>

        <div className={styles.priyaResultsGrid}>
          {RESULT_CARDS.map((card) => (
            <article className={styles.priyaResultCard} key={card.id}>
              <div className={styles.priyaResultPhotos}>
                <div className={styles.priyaResultPhoto}>
                  <Image
                    src={card.image}
                    alt={card.alt}
                    width={460}
                    height={330}
                  />
                </div>

                <span className={styles.priyaResultTag}>{card.tag}</span>

                {card.hasZoom && (
                  <button
                    className={styles.priyaZoomBtn}
                    type="button"
                    aria-label={
                      card.zoomAriaLabel ??
                      `Enlarge ${card.title} photos`
                    }
                    onClick={() => setActiveCard(card)}
                  >
                    ⌕
                  </button>
                )}
              </div>

              <div className={styles.priyaResultInfo}>
                <h3>{card.title}</h3>
                <p>{card.description}</p>

                <a
                  className={styles.priyaResultWhatsapp}
                  href={card.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span aria-hidden="true">◉</span> Ask About This Treatment{" "}
                  <b aria-hidden="true">↗</b>
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className={styles.priyaResultsDisclaimer}>
          Results vary by individual. All clinical photographs are shared with
          patient consent and accurately represent treatment outcomes.
        </p>
      </div>

      {activeCard && (
        <div
          className={styles.priyaResultsLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCard.title} enlarged viewer`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveCard(null);
          }}
        >
          <button
            type="button"
            className={styles.priyaLightboxClose}
            aria-label="Close image viewer"
            onClick={() => setActiveCard(null)}
            autoFocus
          >
            &times;
          </button>

          <div className={styles.priyaLightboxContent}>
            <figure>
              <Image
                src={activeCard.image}
                alt={activeCard.alt}
                width={920}
                height={660}
              />
              <figcaption>{activeCard.title} — Before &amp; After</figcaption>
            </figure>
          </div>
        </div>
      )}
    </section>
  );
}
