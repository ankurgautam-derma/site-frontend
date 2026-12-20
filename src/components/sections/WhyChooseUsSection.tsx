import Image from "next/image";
import { FadeInUp } from "@/components/effects/FadeInUp";
import { RevealImage } from "@/components/effects/RevealImage";
import { RevealText } from "@/components/effects/RevealText";
import { SITE_INFO } from "@/data/site";
import styles from "./WhyChooseUsSection.module.css";

export function WhyChooseUsSection() {
  return (
    <section className={`${styles.whyChooseUs} bg-section`}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className={styles.whyChooseImages}>
              <div className={styles.whyChooseImage}>
                <RevealImage className="image-anime">
                  <Image
                    src="/images/laser-photo1@2x.jpg"
                    alt="Professional skincare treatment"
                    width={310}
                    height={479}
                  />
                </RevealImage>
              </div>

              <div className={`${styles.whyChooseImage} ${styles.img2}`}>
                <RevealImage className="image-anime">
                  <Image
                    src="/images/why-choose-image-2.jpg"
                    alt="Personalized aesthetic care"
                    width={310}
                    height={479}
                  />
                </RevealImage>
              </div>

              <div className={styles.yearsExperienceText}>
                <p>Expert Skin Care</p>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div>
              <div className="section-title">
                <FadeInUp>
                  <h3>Why Choose Us</h3>
                </FadeInUp>
                <RevealText text="Your Beauty, Our Expertise" as="h2" />
                <FadeInUp delay={0.2}>
                  <p>
                    We believe every individual deserves personalized care. Our
                    approach combines professional expertise, tailored skincare
                    solutions and attentive service to help you feel confident
                    in your skin.
                  </p>
                </FadeInUp>
              </div>

              <div className={styles.whyChooseContactBox}>
                <FadeInUp delay={0.4}>
                  <h3>
                    &ldquo;Personalized Treatments. Professional Care. A More
                    Confident You.&rdquo;
                  </h3>
                </FadeInUp>

                <FadeInUp delay={0.6} className={styles.whyChooseContactItem}>
                  <div className={styles.iconBox}>
                    <Image
                      src="/images/author-2.jpg"
                      alt="Our skincare expert"
                      width={60}
                      height={60}
                    />
                    <i className="fa-solid fa-phone" aria-hidden="true" />
                  </div>

                  <div className={styles.whyChooseContactItemContent}>
                    <p>
                      Book Your Consultation:{" "}
                      <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>
                    </p>
                  </div>
                </FadeInUp>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
