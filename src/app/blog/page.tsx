import type { Metadata } from "next";
import Link from "next/link";
import { FadeInUp } from "@/components/effects/FadeInUp";
import { PageHeader } from "@/components/layout/PageHeader";
import { BlogCard } from "@/components/sections/BlogCard";
import { ARCHIVE_BLOG_POSTS } from "@/data/blogs";
import styles from "./blog.module.css";

export const metadata: Metadata = {
  title: "Dermatology & Skincare Blog | DermaTrust Clinic Paschim Vihar",
  description:
    "Read dermatologist-reviewed articles from Dr. Priya Kaushik at DermaTrust Clinic on acne, pigmentation, hair fall, laser care, and anti-aging.",
  alternates: { canonical: "/blog" },
};

const PAGE_SIZE = 6;

interface BlogPageProps {
  searchParams: Promise<{ tag?: string; page?: string }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const activeTag = params.tag?.trim() || "";
  const filteredPosts = activeTag
    ? ARCHIVE_BLOG_POSTS.filter((p) =>
        p.tags.some((t) => t.toLowerCase() === activeTag.toLowerCase())
      )
    : ARCHIVE_BLOG_POSTS;

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / PAGE_SIZE));
  const currentPage = Math.min(
    totalPages,
    Math.max(1, Number(params.page) || 1)
  );
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const visiblePosts = filteredPosts.slice(startIndex, startIndex + PAGE_SIZE);

  const pageHref = (pageNum: number) => {
    const query = new URLSearchParams();
    if (activeTag) query.set("tag", activeTag);
    if (pageNum > 1) query.set("page", String(pageNum));
    const qs = query.toString();
    return qs ? `/blog?${qs}` : "/blog";
  };

  return (
    <>
      <PageHeader
        title="Dermatology & Skincare Blog"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blogs" }]}
      />

      <div className={styles.pageBlog}>
        <div className="container">
          {activeTag && (
            <div className="mb-4 d-flex align-items-center gap-3">
              <span>
                Showing articles tagged: <strong>{activeTag}</strong>
              </span>
              <Link href="/blog" className="btn-default btn-sm">
                Clear Filter
              </Link>
            </div>
          )}

          <div className="row">
            {visiblePosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}

            {totalPages > 1 && (
              <div className="col-lg-12">
                <FadeInUp delay={0.4} className={styles.pagePagination}>
                  <ul className={styles.paginationList}>
                    {currentPage > 1 && (
                      <li>
                        <Link
                          href={pageHref(currentPage - 1)}
                          aria-label="Previous page"
                        >
                          <i
                            className="fa-solid fa-arrow-left-long"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    )}
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (pageNum) => (
                        <li
                          key={pageNum}
                          className={
                            pageNum === currentPage ? styles.active : undefined
                          }
                        >
                          <Link
                            href={pageHref(pageNum)}
                            aria-current={
                              pageNum === currentPage ? "page" : undefined
                            }
                          >
                            {pageNum}
                          </Link>
                        </li>
                      )
                    )}
                    {currentPage < totalPages && (
                      <li>
                        <Link
                          href={pageHref(currentPage + 1)}
                          aria-label="Next page"
                        >
                          <i
                            className="fa-solid fa-arrow-right-long"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    )}
                  </ul>
                </FadeInUp>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
