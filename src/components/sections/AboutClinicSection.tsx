import Image from "next/image";
import Link from "next/link";
import { FadeInUp } from "@/components/effects/FadeInUp";
import { RevealImage } from "@/components/effects/RevealImage";
import { RevealText } from "@/components/effects/RevealText";
import { SITE_INFO } from "@/data/site";
import styles from "./AboutClinicSection.module.css";

interface AboutClinicSectionProps {
  ctaLabel?: string;
  ctaHref?: string;
}

export function AboutClinicSection({
  ctaLabel = "Discover Our Clinic",
  ctaHref = "/about",
}: AboutClinicSectionProps) {
  return (
    <section className={styles.aboutUs}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className={styles.aboutUsImages}>
              <div className={styles.aboutImg1}>
                <RevealImage className="image-anime">
                  <Image
                    src="/images/about-img-1.jpg"
                    alt="DermaTrust dermatology clinic"
                    width={420}
                    height={528}
                  />
                </RevealImage>

                <div className={styles.companyExperienceCircle}>
                  <Image
                    src="/images/experience-circle.svg"
                    alt="Expert dermatology care"
                    width={180}
                    height={180}
                  />
                </div>
              </div>

              <div className={styles.aboutImg2}>
                <RevealImage className="image-anime">
                  <Image
                    src="/images/about-img-2.jpg"
                    alt="Advanced skincare treatment"
                    width={360}
                    height={452}
                  />
                </RevealImage>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className={styles.aboutUsContent}>
              <div className="section-title">
                <FadeInUp>
                  <h3>About DermaTrust</h3>
                </FadeInUp>

                <RevealText text="Your Skin Deserves Expert Care" as="h2" />

                <FadeInUp delay={0.2}>
                  <p>
                    At DermaTrust, we believe healthy skin is the foundation of
                    confidence. We offer personalized dermatological and
                    aesthetic care, combining professional expertise with
                    advanced treatment technologies to help you achieve
                    healthier, naturally radiant skin.
                  </p>
                </FadeInUp>
              </div>

              <div className={styles.aboutExperienceBox}>
                <FadeInUp
                  delay={0.4}
                  className={styles.aboutExperienceList}
                >
                  <ul>
                    <li>Clinical Dermatology &amp; Skin Care</li>
                    <li>Advanced Laser &amp; Anti-Aging Treatments</li>
                    <li>Hair Restoration &amp; Aesthetic Solutions</li>
                  </ul>
                </FadeInUp>

                <div className={styles.aboutExperienceImage}>
                  <RevealImage className="image-anime">
                    <Image
                      src="/images/abt.webp"
                      alt="Personalized skincare consultation"
                      width={320}
                      height={191}
                    />
                  </RevealImage>
                </div>
              </div>

              <FadeInUp delay={0.6} className={styles.aboutUsBody}>
                <div className={styles.aboutContactBox}>
                  <div className={styles.iconBox}>
                    <i className="fa-solid fa-phone" aria-hidden="true" />
                  </div>

                  <div className={styles.aboutContactBoxContent}>
                    <p>Book Your Consultation</p>
                    <h3>
                      <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>
                    </h3>
                  </div>
                </div>

                <div>
                  <Link href={ctaHref} className="btn-default">
                    {ctaLabel}
                  </Link>
                </div>
              </FadeInUp>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
