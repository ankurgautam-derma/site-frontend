"use client";

import { usePathname } from "next/navigation";
import { SITE_INFO } from "@/data/site";
import styles from "./FloatingActions.module.css";

const FLOATING_ROUTES = new Set(["/", "/about", "/services"]);

export function FloatingActions() {
  const pathname = usePathname();
  if (!FLOATING_ROUTES.has(pathname)) {
    return null;
  }

  return (
    <>
      <a
        href={SITE_INFO.whatsappHref}
        className={`${styles.floatingBtn} ${styles.floatingWhatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path
            fill="currentColor"
            d="M16 3C8.83 3 3 8.78 3 15.9c0 2.28.61 4.51 1.78 6.47L3 29l6.84-1.78a13.1 13.1 0 0 0 6.16 1.53h.01C23.17 28.75 29 22.97 29 15.85 29 8.74 23.17 3 16 3Zm0 23.55c-1.9 0-3.77-.51-5.4-1.48l-.39-.23-4.06 1.06 1.08-3.94-.26-.41a10.6 10.6 0 0 1-1.64-5.65C5.33 10.1 10.1 5.4 16 5.4s10.67 4.7 10.67 10.45S21.9 26.55 16 26.55Zm5.86-7.83c-.32-.16-1.9-.93-2.2-1.04-.3-.1-.51-.16-.72.16-.21.31-.83 1.04-1.01 1.25-.19.21-.37.23-.69.08-.32-.16-1.36-.5-2.59-1.59-.96-.85-1.61-1.9-1.8-2.22-.19-.31-.02-.48.14-.64.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.72-.99-2.35-.26-.62-.53-.53-.72-.54h-.61c-.21 0-.56.08-.85.4-.3.31-1.12 1.08-1.12 2.64s1.15 3.06 1.31 3.27c.16.21 2.27 3.43 5.5 4.8.77.33 1.37.52 1.84.66.77.24 1.47.21 2.02.13.62-.09 1.9-.77 2.17-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z"
          />
        </svg>
        <span className={styles.floatingTooltip}>Chat on WhatsApp</span>
      </a>

      <a
        href={SITE_INFO.phoneHref}
        className={`${styles.floatingBtn} ${styles.floatingCall}`}
        aria-label="Call the clinic"
        title="Call the clinic"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z"
          />
        </svg>
        <span className={styles.floatingTooltip}>Call for Appointment</span>
      </a>
    </>
  );
}
