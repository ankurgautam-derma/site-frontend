"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./Preloader.module.css";

export function Preloader() {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    let removeTimer: number | undefined;
    const startFadeTimer = window.setTimeout(() => {
      setHidden(true);
      removeTimer = window.setTimeout(() => setRemoved(true), 620);
    }, 120);

    return () => {
      window.clearTimeout(startFadeTimer);
      if (removeTimer !== undefined) {
        window.clearTimeout(removeTimer);
      }
    };
  }, []);

  if (removed) return null;

  return (
    <div
      className={`${styles.preloader} ${hidden ? styles.hidden : ""}`}
      aria-hidden="true"
    >
      <div className={styles.loadingContainer}>
        <div className={styles.loading} />
        <div className={styles.loadingIcon}>
          <Image src="/images/loader.svg" alt="" width={66} height={66} />
        </div>
      </div>
    </div>
  );
}
