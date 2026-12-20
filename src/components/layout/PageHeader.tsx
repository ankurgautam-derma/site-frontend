import Link from "next/link";
import { FadeInUp } from "@/components/effects/FadeInUp";
import { RevealText } from "@/components/effects/RevealText";
import styles from "./PageHeader.module.css";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PostMeta {
  author: string;
  date: string;
}

interface PageHeaderProps {
  title: string;
  breadcrumbs?: BreadcrumbItem[];
  postMeta?: PostMeta;
}

export function PageHeader({ title, breadcrumbs, postMeta }: PageHeaderProps) {
  return (
    <div className={`${styles.pageHeader} bg-section dark-section`}>
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className={styles.pageHeaderBox}>
              <RevealText text={title} as="h1" />

              {breadcrumbs && (
                <FadeInUp>
                  <nav aria-label="breadcrumb">
                    <ol className={styles.breadcrumb}>
                      {breadcrumbs.map((crumb, idx) => {
                        const isLast = idx === breadcrumbs.length - 1;
                        return (
                          <li
                            key={`${crumb.label}-${idx}`}
                            className={styles.breadcrumbItem}
                            aria-current={isLast ? "page" : undefined}
                          >
                            {crumb.href && !isLast ? (
                              <Link href={crumb.href}>{crumb.label}</Link>
                            ) : (
                              crumb.label
                            )}
                          </li>
                        );
                      })}
                    </ol>
                  </nav>
                </FadeInUp>
              )}

              {postMeta && (
                <FadeInUp>
                  <ol className={styles.metaList}>
                    <li>
                      <i className="fa-regular fa-user" aria-hidden="true" />{" "}
                      {postMeta.author}
                    </li>
                    <li>
                      <i className="fa-regular fa-clock" aria-hidden="true" />{" "}
                      {postMeta.date}
                    </li>
                  </ol>
                </FadeInUp>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
