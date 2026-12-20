import Link from "next/link";
import styles from "./IntroVideoSection.module.css";

export function IntroVideoSection() {
  return (
    <section className={`${styles.introVideo} bg-section`}>
      <div className="container-fluid">
        <div className={styles.introVideoBox}>
          <div className={styles.introBgVideo}>
            <video autoPlay muted loop playsInline controls id="introVideo">
              <source src="/images/video.mp4" type="video/mp4" />
              Your browser does not support HTML video.
            </video>
          </div>

          <div className={styles.introVideoContent}>
            <span className={styles.introEyebrow}>
              EXPERIENCE THE DIFFERENCE
            </span>

            <h2>
              Discover Beauty.
              <br />
              Rediscover Confidence.
            </h2>

            <p>
              Explore our personalized skincare and aesthetic treatments,
              designed around your unique beauty goals.
            </p>

            <Link href="/book-appointment" className={styles.introVideoBtn}>
              Book Your Consultation <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
