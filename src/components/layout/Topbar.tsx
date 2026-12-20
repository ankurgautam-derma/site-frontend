import { SITE_INFO } from "@/data/site";
import styles from "./Topbar.module.css";

interface TopbarProps {
  email?: string;
}

export function Topbar({ email = SITE_INFO.emailClinic }: TopbarProps) {
  return (
    <div className={styles.dermaTopbar}>
      <div className={styles.container}>
        <div className={`${styles.topbarItem} ${styles.topbarAddress}`}>
          <i className="fa-solid fa-location-dot" aria-hidden="true" />
          <span>{SITE_INFO.addressLine}</span>
        </div>

        <div className={`${styles.topbarItem} ${styles.topbarEmail}`}>
          <i className="fa-solid fa-envelope" aria-hidden="true" />
          <a href={`mailto:${email}`}>{email}</a>
        </div>

        <div className={styles.topbarSocial}>
          <a
            href={SITE_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <i className="fa-brands fa-facebook-f" aria-hidden="true" />
          </a>
          <a
            href={SITE_INFO.instagramClinicUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <i className="fa-brands fa-instagram" aria-hidden="true" />
          </a>
        </div>

        <div className={styles.topbarTagline}>{SITE_INFO.tagline}</div>
      </div>
    </div>
  );
}
