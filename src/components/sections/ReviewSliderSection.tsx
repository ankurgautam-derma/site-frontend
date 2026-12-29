"use client";

import { useEffect, useRef, useState } from "react";
import { PATIENT_REVIEWS } from "@/data/reviews";
import styles from "./ReviewSliderSection.module.css";

function computePerView(width: number): number {
  if (width <= 600) return 1;
  if (width <= 900) return 2;
  return 3;
}

export function ReviewSliderSection() {
  const googleReviewsEmbedUrl =
    process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_EMBED_URL?.trim() || "";
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(3);
  const startXRef = useRef(0);

  const totalSlides = PATIENT_REVIEWS.length;
  const maxIndex = Math.max(0, totalSlides - perView);
  const clampedIndex = Math.min(index, maxIndex);

  useEffect(() => {
    if (totalSlides === 0 || googleReviewsEmbedUrl) return;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const handleResize = () => {
      const nextPerView = computePerView(window.innerWidth);
      setPerView(nextPerView);
      setIndex((prev) => Math.min(prev, Math.max(0, totalSlides - nextPerView)));
    };

    handleResize();

    const debouncedResize = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(handleResize, 100);
    };

    window.addEventListener("resize", debouncedResize);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("resize", debouncedResize);
    };
  }, [totalSlides, googleReviewsEmbedUrl]);

  if (googleReviewsEmbedUrl) {
    return (
      <section className={styles.reviewSliderSection}>
        <div className={styles.reviewWrap}>
          <div className={styles.reviewHeading}>
            <span className={styles.reviewEyebrow}>GOOGLE REVIEWS</span>
            <h2>
              Verified Patient Experiences,
              <br />
              <span>Our Pride.</span>
            </h2>
            <p>Genuine reviews from our Google Business Profile.</p>
          </div>
          <div style={{ width: "100%", minHeight: "360px" }}>
            <iframe
              src={googleReviewsEmbedUrl}
              title="DermaTrust Clinic Google Reviews"
              width="100%"
              height="420"
              style={{ border: 0, borderRadius: "16px" }}
              loading="lazy"
            />
          </div>
        </div>
      </section>
    );
  }

  if (totalSlides === 0) {
    return (
      <section className={styles.reviewSliderSection}>
        <div className={styles.reviewWrap}>
          <div className={styles.reviewHeading}>
            <span className={styles.reviewEyebrow}>GOOGLE REVIEWS</span>
            <h2>
              Verified Patient Stories,
              <br />
              <span>On Google.</span>
            </h2>
            <p>
              Read genuine patient feedback and ratings for DermaTrust Skin &amp;
              Hair Clinic directly on our Google Business Profile.
            </p>
            <div style={{ marginTop: "24px" }}>
              <a
                href="https://www.google.com/maps/search/?api=1&query=DermaTrust+Skin+%26+Hair+Clinic+Paschim+Vihar+New+Delhi"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-default"
              >
                <span>View Google Reviews ↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    startXRef.current = e.touches[0]?.clientX ?? 0;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const endX = e.changedTouches[0]?.clientX ?? startXRef.current;
    const diff = startXRef.current - endX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        setIndex((prev) => Math.min(prev + 1, maxIndex));
      } else {
        setIndex((prev) => Math.max(prev - 1, 0));
      }
    }
  };

  return (
    <section className={styles.reviewSliderSection}>
      <div className={styles.reviewWrap}>
        <div className={styles.reviewHeading}>
          <span className={styles.reviewEyebrow}>REAL CLIENT STORIES</span>
          <h2>
            Your Skin Journey,
            <br />
            <span>Our Pride.</span>
          </h2>
          <p>Real experiences. Personalized care. Confidence that shines.</p>
        </div>

        <div
          className={styles.reviewSlider}
          id="reviewSlider"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className={styles.reviewTrack}
            style={{
              transform: `translate3d(-${clampedIndex * (100 / perView)}%, 0, 0)`,
            }}
          >
            {PATIENT_REVIEWS.map((review) => (
              <article className={styles.reviewSlide} key={review.number}>
                <div className={styles.reviewCard}>
                  <div className={styles.reviewCardTop}>
                    <span className={styles.reviewMark} aria-hidden="true">
                      “
                    </span>
                    <span
                      className={styles.reviewStars}
                      aria-label="5 out of 5 stars"
                    >
                      ★★★★★
                    </span>
                  </div>

                  <p className={styles.reviewText}>{review.text}</p>

                  <div className={styles.reviewPerson}>
                    <div className={styles.reviewAvatar}>{review.initial}</div>
                    <div>
                      <h4>{review.name}</h4>
                      <span>{review.role}</span>
                    </div>
                    <span className={styles.reviewNumber}>{review.number}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.reviewControls}>
          <button
            type="button"
            className={styles.reviewArrow}
            aria-label="Previous testimonials"
            disabled={clampedIndex === 0}
            onClick={() => setIndex((prev) => Math.max(prev - 1, 0))}
          >
            ←
          </button>

          <div className={styles.reviewDots}>
            {Array.from({ length: maxIndex + 1 }, (_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                aria-label={`View testimonials page ${dotIdx + 1}`}
                className={`${styles.reviewDot} ${
                  clampedIndex === dotIdx ? styles.reviewDotActive : ""
                }`}
                onClick={() => setIndex(dotIdx)}
              />
            ))}
          </div>

          <button
            type="button"
            className={styles.reviewArrow}
            aria-label="Next testimonials"
            disabled={clampedIndex === maxIndex}
            onClick={() => setIndex((prev) => Math.min(prev + 1, maxIndex))}
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
