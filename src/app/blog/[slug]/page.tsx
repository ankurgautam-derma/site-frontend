import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FadeInUp } from "@/components/effects/FadeInUp";
import { RevealImage } from "@/components/effects/RevealImage";
import { PageHeader } from "@/components/layout/PageHeader";
import { BLOG_ARTICLES } from "@/data/blogs";
import { SITE_INFO } from "@/data/site";
import styles from "../../blog-single/blogSingle.module.css";

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_ARTICLES.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((item) => item.slug === slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/blog/${article.slug}` },
  };
}

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((item) => item.slug === slug);
  if (!article) notFound();

  const siteBase =
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.dermatrustclinics.com";
  const shareUrl = encodeURIComponent(`${siteBase}/blog/${article.slug}`);
  const shareText = encodeURIComponent(article.title);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    image: `${siteBase}${article.image}`,
    author: {
      "@type": "Person",
      name: article.author,
    },
    publisher: {
      "@type": "MedicalClinic",
      name: SITE_INFO.brandName,
    },
    datePublished: article.date,
    dateModified: article.lastReviewed,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader
        title={article.title}
        postMeta={{
          author: `${article.author} • Reviewed ${article.lastReviewed}`,
          date: article.date,
        }}
      />

      <div className={styles.pageSinglePost}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className={styles.postImage}>
                <RevealImage className="image-anime">
                  <Image
                    src={article.image}
                    alt={article.alt}
                    width={1200}
                    height={600}
                  />
                </RevealImage>
              </div>

              <div className={styles.postContent}>
                <div className={styles.postEntry}>
                  {article.sections.map((section, idx) => (
                    <div key={idx}>
                      {section.heading && (
                        <FadeInUp delay={0.1}>
                          <h2>{section.heading}</h2>
                        </FadeInUp>
                      )}
                      {section.paragraphs.map((para, pIdx) => (
                        <FadeInUp key={pIdx} delay={0.15 * (pIdx + 1)}>
                          <p>{para}</p>
                        </FadeInUp>
                      ))}
                      {idx === 0 && (
                        <FadeInUp delay={0.3}>
                          <blockquote>
                            <p>{article.quote}</p>
                          </blockquote>
                        </FadeInUp>
                      )}
                      {section.bullets && (
                        <FadeInUp delay={0.25}>
                          <ul>
                            {section.bullets.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                        </FadeInUp>
                      )}
                    </div>
                  ))}
                </div>

                <div className={styles.postTagLinks}>
                  <div className="row align-items-center">
                    <div className="col-lg-8">
                      <FadeInUp delay={0.2} className={styles.postTags}>
                        <span>Tags:</span>
                        {article.tags.map((tag) => (
                          <Link
                            key={tag}
                            href={`/blog?tag=${encodeURIComponent(tag)}`}
                          >
                            {tag}
                          </Link>
                        ))}
                      </FadeInUp>
                    </div>

                    <div className="col-lg-4">
                      <FadeInUp
                        delay={0.2}
                        className={styles.postSocialSharing}
                      >
                        <ul>
                          <li>
                            <a
                              href={`https://wa.me/?text=${shareText}%20${shareUrl}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="Share on WhatsApp"
                            >
                              <i
                                className="fa-brands fa-whatsapp"
                                aria-hidden="true"
                              />
                            </a>
                          </li>
                          <li>
                            <a
                              href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="Share on Facebook"
                            >
                              <i
                                className="fa-brands fa-facebook-f"
                                aria-hidden="true"
                              />
                            </a>
                          </li>
                          <li>
                            <a
                              href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="Share on LinkedIn"
                            >
                              <i
                                className="fa-brands fa-linkedin-in"
                                aria-hidden="true"
                              />
                            </a>
                          </li>
                        </ul>
                      </FadeInUp>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
