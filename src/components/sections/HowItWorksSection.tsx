import Image from "next/image";
import Link from "next/link";
import { FadeInUp } from "@/components/effects/FadeInUp";
import { RevealText } from "@/components/effects/RevealText";
import styles from "./HowItWorksSection.module.css";

interface HowStep {
  title: string;
  description: string;
  icon: string;
  alt: string;
  delay: number;
}

const HOW_IT_WORKS_STEPS: HowStep[] = [
  {
    title: "01. Skin Consultation",
    description:
      "Discuss your skin concerns, goals and expectations with our skincare team.",
    icon: "/images/icon-how-work-step-1.svg",
    alt: "Consultation",
    delay: 0,
  },
  {
    title: "02. Personalized Treatment Plan",
    description:
      "Explore suitable skincare and aesthetic treatment options tailored to your needs.",
    icon: "/images/icon-how-work-step-2.svg",
    alt: "Personalized treatment plan",
    delay: 0.2,
  },
  {
    title: "03. Professional Treatment",
    description:
      "Receive care selected according to your skin goals and professional assessment.",
    icon: "/images/icon-how-work-step-3.svg",
    alt: "Professional treatment",
    delay: 0.4,
  },
  {
    title: "04. Aftercare & Follow-Up",
    description:
      "Get guidance on maintaining your skincare routine and supporting your skin after treatment.",
    icon: "/images/icon-how-work-step-4.svg",
    alt: "Aftercare and follow-up",
    delay: 0.6,
  },
];

export function HowItWorksSection() {
  return (
    <section className={styles.howItWork}>
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className={styles.howWorkContent}>
              <div className="section-title">
                <FadeInUp>
                  <h3>How It Works</h3>
                </FadeInUp>

                <RevealText
                  text="Your Journey to Healthier, Radiant Skin"
                  as="h2"
                />

                <FadeInUp delay={0.2}>
                  <p>
                    Achieving your skincare goals starts with the right care.
                    From understanding your concerns to choosing suitable
                    treatments and providing aftercare guidance, we support you
                    at every step.
                  </p>
                </FadeInUp>
              </div>

              <FadeInUp delay={0.4}>
                <Link href="/contact" className="btn-default">
                  Book a Consultation
                </Link>
              </FadeInUp>
            </div>
          </div>

          <div className="col-lg-6">
            <div>
              {HOW_IT_WORKS_STEPS.map((step) => (
                <FadeInUp
                  key={step.title}
                  delay={step.delay}
                  className={styles.howWorkStepItem}
                >
                  <div className={styles.iconBox}>
                    <Image
                      src={step.icon}
                      alt={step.alt}
                      width={34}
                      height={34}
                    />
                  </div>
                  <div className={styles.howWorkStepContent}>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </FadeInUp>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
