import type { MetadataRoute } from "next";
import { BLOG_ARTICLES } from "@/data/blogs";

const STATIC_ROUTES = [
  "",
  "/about",
  "/book-appointment",
  "/services",
  "/clinical-dermatology",
  "/hair-transplant",
  "/anti-aging",
  "/laser-treatments",
  "/cosmetic-treatments",
  "/medi-facials",
  "/blog",
  "/contact",
  "/privacy-policy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.dermatrustclinic.com"
  ).replace(/\/$/, "");
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_ARTICLES.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...blogEntries];
}
