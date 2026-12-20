import Image from "next/image";
import { SITE_INFO } from "@/data/site";
import styles from "./DoctorProfileSection.module.css";

const DOCTOR_SPECIALITIES = [
  "Skin Consultation",
  "Hair & Scalp Concerns",
  "Acne & Acne Marks",
  "Skin Health Guidance",
] as const;

export function DoctorProfileSection() {
  const whatsappAppointmentUrl = `${SITE_INFO.whatsappHref}?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20with%20Dr.%20Priya%20Kaushik.`;

  return (
    <section className={styles.priyaDoctorSection} id="doctor-profile">
      <div className={styles.priyaDoctorContainer}>
        <div className={styles.priyaDoctorCard}>
          <div className={styles.priyaDoctorVisual}>
            <div className={styles.priyaImageFrame}>
              <Image
                src="/images/doctor.png"
                alt="Dr. Priya Kaushik, MBBS, MD Dermatologist"
                width={390}
                height={488}
              />

              <div className={styles.priyaImageLabel}>
                <span className={styles.priyaStatusDot} />
                Skin &amp; Hair Specialist
              </div>
            </div>

            <div className={styles.priyaExperienceNote}>
              <span className={styles.priyaNoteIcon} aria-hidden="true">
                ✦
              </span>
              <div>
                <strong>Personalised Care</strong>
                <small>For your skin and hair</small>
              </div>
            </div>
          </div>

          <div className={styles.priyaDoctorContent}>
            <span className={styles.priyaEyebrow}>
              <span className={styles.priyaEyebrowLine} />
              MEET YOUR DERMATOLOGIST
            </span>

            <h2>
              Dr. Priya <span>Kaushik</span>
            </h2>

            <p className={styles.priyaQualification}>
              MBBS (AIIMS) <span>•</span> MD <span>•</span> Dermatologist
            </p>

            <p className={styles.priyaDoctorDescription}>
              Your skin deserves thoughtful care and expert attention. Dr. Priya
              Kaushik focuses on personalised skin and hair consultations,
              helping patients understand their concerns and explore suitable
              treatment options.
            </p>

            <div className={styles.priyaSpecialityList}>
              {DOCTOR_SPECIALITIES.map((item) => (
                <span key={item}>
                  <i aria-hidden="true">✦</i> {item}
                </span>
              ))}
            </div>

            <div className={styles.priyaContactDetails}>
              <div className={styles.priyaContactItem}>
                <span className={styles.priyaContactIcon} aria-hidden="true">
                  ☎
                </span>
                <div>
                  <small>BOOK YOUR APPOINTMENT</small>
                  <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>
                </div>
              </div>

              <div className={styles.priyaContactItem}>
                <span className={styles.priyaContactIcon} aria-hidden="true">
                  ⌖
                </span>
                <div>
                  <small>VISIT THE CLINIC</small>
                  <p>{SITE_INFO.addressLine}</p>
                </div>
              </div>
            </div>

            <div className={styles.priyaDoctorActions}>
              <a
                href={whatsappAppointmentUrl}
                className={`${styles.priyaBtn} ${styles.priyaBtnPrimary}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book Appointment <span aria-hidden="true">↗</span>
              </a>

              <a
                href={SITE_INFO.mapsDirectionsUrl}
                className={`${styles.priyaBtn} ${styles.priyaBtnOutline}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>

        <div className={styles.priyaBottomStrip}>
          <div className={styles.priyaBottomItem}>
            <span aria-hidden="true">✦</span>
            <p>
              Personalised <strong>Skin Care</strong>
            </p>
          </div>

          <div className={styles.priyaBottomItem}>
            <span aria-hidden="true">✧</span>
            <p>
              Focused <strong>Hair Care</strong>
            </p>
          </div>

          <div className={styles.priyaBottomItem}>
            <span aria-hidden="true">♡</span>
            <p>
              Patient-First <strong>Approach</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
