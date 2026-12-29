"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FOOTER_EXPLORE_LINKS, SITE_INFO, TREATMENT_LINKS } from "@/data/site";
import styles from "./Footer.module.css";

export function Footer() {
  const pathname = usePathname();
  const email =
    pathname === "/" ? SITE_INFO.emailHome : SITE_INFO.emailClinic;

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={styles.dermaFooter}>
      <div className={styles.container}>
        <div className={styles.divider} />

        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              <Image
                src="/images/logo.png"
                alt="DermaTrust Skin and Hair Clinic"
                width={190}
                height={66}
              />
            </Link>

            <p>
              Expert-led skin and hair care with a personalised approach to
              every consultation.
            </p>

            <div className={styles.socials}>
              <a
                href={SITE_INFO.instagramClinicUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <i className="fab fa-instagram" aria-hidden="true" />
              </a>

              <a
                href={SITE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <i className="fab fa-facebook-f" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className={styles.links}>
            <h3>Explore</h3>
            <ul>
              {FOOTER_EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.links}>
            <h3>Skin &amp; Hair Care</h3>
            <ul>
              {TREATMENT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.contact}>
            <h3>Get in Touch</h3>

            <div className={styles.contactItem}>
              <span className={styles.contactIcon} aria-hidden="true">
                ☎
              </span>
              <div>
                <small>CALL FOR APPOINTMENTS</small>
                <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>
              </div>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.contactIcon} aria-hidden="true">
                ✉
              </span>
              <div>
                <small>EMAIL US</small>
                <a href={`mailto:${email}`}>{email}</a>
              </div>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.contactIcon} aria-hidden="true">
                ⌖
              </span>
              <div>
                <small>VISIT OUR CLINIC</small>
                <p>
                  {SITE_INFO.addressMultiline[0]}
                  <br />
                  {SITE_INFO.addressMultiline[1]}
                </p>
                <a
                  className={styles.mapLink}
                  href={SITE_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions ↗
                </a>
              </div>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.contactIcon} aria-hidden="true">
                ◷
              </span>
              <div>
                <small>CLINIC HOURS</small>
                <p>{SITE_INFO.clinicHours}</p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© 2026 DermaTrust Skin &amp; Hair Clinic. All rights reserved.</p>

          <div className={styles.bottomLinks}>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms &amp; Conditions</Link>
          </div>

          <a href="#top" className={styles.backTop} onClick={scrollToTop}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
