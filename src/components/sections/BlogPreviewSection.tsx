import { FadeInUp } from "@/components/effects/FadeInUp";
import { RevealText } from "@/components/effects/RevealText";
import { HOME_BLOG_POSTS } from "@/data/blogs";
import { BlogCard } from "./BlogCard";
import styles from "./BlogSection.module.css";

export function BlogPreviewSection() {
  return (
    <section className={styles.ourBlog}>
      <div className="container">
        <div className="row section-row align-items-center">
          <div className="col-lg-12">
            <div className="section-title section-title-center">
              <FadeInUp>
                <h3>Latest blog</h3>
              </FadeInUp>
              <RevealText
                text="Our latest insights on dermatology & skincare"
                as="h2"
              />
            </div>
          </div>
        </div>

        <div className="row">
          {HOME_BLOG_POSTS.map((post) => (
            <BlogCard key={post.title} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
