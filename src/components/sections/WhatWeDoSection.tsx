import Image from "next/image";
import Link from "next/link";
import { FadeInUp } from "@/components/effects/FadeInUp";
import { RevealText } from "@/components/effects/RevealText";
import styles from "./WhatWeDoSection.module.css";

export function WhatWeDoSection() {
  return (
    <section className={styles.whatWeDo}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-4 col-md-6">
            <div className={styles.whatWeImage1}>
              <Image
                src="/images/why.jpeg"
                alt="DermaTrust Dermatological Care"
                width={420}
                height={630}
              />
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className={styles.whatWeContent}>
              <div className="section-title">
                <FadeInUp>
                  <h3>What We Do</h3>
                </FadeInUp>
                <RevealText
                  text="Personalized Skin Care for Lasting Confidence"
                  as="h2"
                />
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

              <FadeInUp delay={0.4} className={styles.whatWeList}>
                <ul>
                  <li>Personalized Dermatological Care</li>
                  <li>Advanced Aesthetic Treatments</li>
                  <li>Healthier, Naturally Radiant Skin</li>
                </ul>
              </FadeInUp>

              <FadeInUp delay={0.6} className={styles.whatWeBtn}>
                <Link href="/contact" className="btn-default">
                  Learn More
                </Link>
              </FadeInUp>
            </div>
          </div>

          <div className="col-lg-4">
            <div className={styles.whatWeImage2}>
              <figure className="image-anime">
                <Image
                  src="/images/chemical-peeling51d9f019-3626-492d-88e0-acfb5b6bbac5.jpg"
                  alt="Advanced Skin and Aesthetic Treatments"
                  width={400}
                  height={664}
                />
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
