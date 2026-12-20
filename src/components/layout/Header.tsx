"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS, SITE_INFO } from "@/data/site";
import styles from "./Header.module.css";

export function Header() {
  const pathname = usePathname();
  const stickyRef = useRef<HTMLDivElement>(null);
  const [scrollState, setScrollState] = useState<"normal" | "hide" | "active">(
    "normal"
  );
  const [headerHeight, setHeaderHeight] = useState<number | undefined>(
    undefined
  );
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [subOpenPath, setSubOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;
  const mobileSubOpen = subOpenPath === pathname;

  const closeMobileMenu = () => {
    setOpenPath(null);
    setSubOpenPath(null);
  };

  useEffect(() => {
    const updateHeight = () => {
      if (stickyRef.current && window.scrollY <= 600) {
        setHeaderHeight(stickyRef.current.offsetHeight);
      }
    };

    const onScroll = () => {
      const stickyHeight = stickyRef.current?.offsetHeight ?? 90;
      const fromTop = window.scrollY;
      if (fromTop > 600) {
        setScrollState("active");
      } else if (fromTop > stickyHeight + 100) {
        setScrollState("hide");
      } else {
        setScrollState("normal");
      }
    };

    updateHeight();
    window.addEventListener("resize", updateHeight);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", updateHeight);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const stickyClasses = [
    styles.headerSticky,
    scrollState === "hide" ? styles.hide : "",
    scrollState === "active" ? styles.active : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header
      className={styles.mainHeader}
      style={
        scrollState === "active" && headerHeight
          ? { height: `${headerHeight}px` }
          : undefined
      }
    >
      <div ref={stickyRef} className={stickyClasses}>
        <nav className={styles.navbar} aria-label="Main navigation">
          <div className={styles.navbarInner}>
            <Link className={styles.navbarBrand} href="/">
              <Image
                src="/images/logo.png"
                alt="DermaTrust Logo"
                width={150}
                height={52}
                priority
              />
            </Link>

            <div className={styles.mainMenu}>
              <div className={styles.navMenuWrapper}>
                <ul className={styles.navList}>
                  {NAV_ITEMS.map((item) => {
                    const hasChildren = Boolean(item.children?.length);
                    const isActive =
                      pathname === item.href ||
                      (hasChildren &&
                        item.children?.some((c) => c.href === pathname));

                    return (
                      <li
                        key={item.label}
                        className={`${styles.navItem} ${
                          hasChildren
                            ? `${styles.submenu} ${styles.treatmentMenu}`
                            : ""
                        }`}
                      >
                        <Link
                          className={`${styles.navLink} ${
                            isActive ? styles.navLinkActive : ""
                          }`}
                          href={item.href}
                        >
                          {item.label}
                        </Link>
                        {hasChildren && item.children && (
                          <ul className={styles.treatmentDropdown}>
                            {item.children.map((child) => (
                              <li key={child.href}>
                                <Link href={child.href}>{child.label}</Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className={styles.headerContactBtn}>
                <a
                  href={SITE_INFO.phoneHref}
                  className={styles.headerContactNow}
                >
                  <i className="fa-solid fa-phone" aria-hidden="true" />
                  {SITE_INFO.phoneDisplay}
                </a>

                <Link href="/book-appointment" className="btn-default">
                  <i className="fa-regular fa-calendar" aria-hidden="true" />
                  Make an Appointment
                </Link>
              </div>
            </div>

            <div className={styles.navbarToggle}>
              <button
                type="button"
                className={`${styles.slicknavBtn} ${
                  mobileOpen ? styles.slicknavBtnOpen : ""
                }`}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                onClick={() =>
                  setOpenPath((prev) => (prev === pathname ? null : pathname))
                }
              >
                <span className={styles.slicknavIcon}>
                  <span className={styles.slicknavIconBar} />
                  <span className={styles.slicknavIconBar} />
                  <span className={styles.slicknavIconBar} />
                </span>
              </button>
            </div>
          </div>
        </nav>

        {mobileOpen && (
          <div className={styles.mobileMenuPanel}>
            <ul className={styles.mobileNavList}>
              {NAV_ITEMS.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                return (
                  <li key={item.label}>
                    <div className={styles.mobileNavRow}>
                      <Link
                        className={styles.mobileNavLink}
                        href={item.href}
                        onClick={closeMobileMenu}
                      >
                        {item.label}
                      </Link>
                      {hasChildren && (
                        <button
                          type="button"
                          className={`${styles.mobileSubToggle} ${
                            mobileSubOpen ? styles.mobileSubToggleOpen : ""
                          }`}
                          aria-expanded={mobileSubOpen}
                          aria-label="Toggle Treatment submenu"
                          onClick={() =>
                            setSubOpenPath((prev) =>
                              prev === pathname ? null : pathname
                            )
                          }
                        >
                          <i
                            className="fa-solid fa-angle-down"
                            aria-hidden="true"
                          />
                        </button>
                      )}
                    </div>
                    {hasChildren && mobileSubOpen && item.children && (
                      <ul className={styles.mobileSubList}>
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={closeMobileMenu}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
              <li>
                <Link
                  className={styles.mobileNavLink}
                  href="/book-appointment"
                  onClick={closeMobileMenu}
                >
                  Make an Appointment
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
