import Image from "next/image";
import Link from "next/link";
import { FadeInUp } from "@/components/effects/FadeInUp";
import { RevealImage } from "@/components/effects/RevealImage";
import { RevealText } from "@/components/effects/RevealText";
import styles from "./ApproachSection.module.css";

export function ApproachSection() {
  return (
    <section className={`${styles.ourApproach} bg-section`}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className={styles.ourApproachContent}>
              <div className="section-title">
                <FadeInUp>
                  <h3>Our Approach</h3>
                </FadeInUp>
                <RevealText
                  text="Personalized Skin Care with Expertise and Trust"
                  as="h2"
                />
                <FadeInUp delay={0.2}>
                  <p>
                    At DermaTrust, our approach combines professional
                    dermatological expertise, advanced technologies, and
                    personalized attention. We focus on understanding your skin
                    concerns and creating tailored treatment plans to support
                    healthier skin and natural beauty.
                  </p>
                </FadeInUp>
              </div>

              <FadeInUp delay={0.4} className={styles.ourApproachBody}>
                <div className={styles.missionVisionItem}>
                  <div className={styles.iconBox}>
                    <Image
                      src="/images/icon-mission.svg"
                      alt="Our Mission"
                      width={34}
                      height={34}
                    />
                  </div>
                  <div className={styles.missionVisionContent}>
                    <h3>Our Mission</h3>
                    <p>
                      To provide personalized dermatological and aesthetic care
                      through professional expertise, thoughtful consultations,
                      and treatment plans tailored to individual skin needs.
                    </p>
                  </div>
                </div>

                <div className={styles.missionVisionItem}>
                  <div className={styles.iconBox}>
                    <Image
                      src="/images/icon-vision.svg"
                      alt="Our Vision"
                      width={34}
                      height={34}
                    />
                  </div>
                  <div className={styles.missionVisionContent}>
                    <h3>Our Vision</h3>
                    <p>
                      To help people feel confident in their skin by promoting
                      skin health, natural radiance, and informed choices
                      through trusted, patient-focused dermatological care.
                    </p>
                  </div>
                </div>
              </FadeInUp>
            </div>
          </div>

          <div className="col-lg-6">
            <div className={styles.approachImage}>
              <div className={styles.approachImg1}>
                <RevealImage className="image-anime">
                  <Image
                    src="/images/mission.jpg"
                    alt="Personalized Dermatological Care"
                    width={460}
                    height={571}
                  />
                </RevealImage>
              </div>

              <div className={styles.approachImg2}>
                <figure className="image-anime">
                  <Image
                    src="/images/vision.png"
                    alt="Professional Skin Care Treatment"
                    width={242}
                    height={409}
                  />
                </figure>
              </div>

              <div className={styles.approachSupportBox}>
                <div className={styles.iconBox}>
                  <Image
                    src="/images/icon-phone.svg"
                    alt="Contact DermaTrust"
                    width={30}
                    height={30}
                  />
                </div>

                <div className={styles.approachSupportBoxContent}>
                  <h3>We&apos;re Here to Help</h3>
                  <p>
                    <Link href="/contact">Contact Our Team</Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
