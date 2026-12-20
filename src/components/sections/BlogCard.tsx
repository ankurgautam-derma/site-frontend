import Image from "next/image";
import Link from "next/link";
import { FadeInUp } from "@/components/effects/FadeInUp";
import type { BlogCardItem } from "@/data/blogs";
import styles from "./BlogSection.module.css";

interface BlogCardProps {
  post: BlogCardItem;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <div className="col-lg-4 col-md-6">
      <FadeInUp delay={post.delay ?? 0} className={styles.postItem}>
        <div className={styles.postFeaturedImage}>
          <Link href={post.href} data-cursor-text="View">
            <figure className="image-anime">
              <Image
                src={post.image}
                alt={post.alt}
                width={420}
                height={406}
              />
            </figure>
          </Link>
        </div>

        <div className={styles.postItemBody}>
          <div className={styles.postItemContent}>
            <h2>
              <Link href={post.href}>{post.title}</Link>
            </h2>
          </div>

          <div>
            <Link
              href={post.href}
              className="readmore-btn"
              aria-label={`Read ${post.title}`}
            >
              <Image
                src="/images/arrow-white.svg"
                alt=""
                width={14}
                height={14}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </FadeInUp>
    </div>
  );
}
