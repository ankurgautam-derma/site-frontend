import type { NextConfig } from "next";

const backendUrl =
  process.env.BACKEND_URL || "http://127.0.0.1:4000";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 85, 90],
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/services.html", destination: "/services", permanent: true },
      { source: "/clinical-dermatology.html", destination: "/clinical-dermatology", permanent: true },
      { source: "/hair-transplant.html", destination: "/hair-transplant", permanent: true },
      { source: "/anti-aging.html", destination: "/anti-aging", permanent: true },
      { source: "/laser-treatments.html", destination: "/laser-treatments", permanent: true },
      { source: "/cosmetic-treatments.html", destination: "/cosmetic-treatments", permanent: true },
      { source: "/medi-facials.html", destination: "/medi-facials", permanent: true },
      { source: "/blog.html", destination: "/blog", permanent: true },
      { source: "/blog-single.html", destination: "/blog-single", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/treatments.html", destination: "/services", permanent: true },
      { source: "/treatments", destination: "/services", permanent: true },
      { source: "/book-appointment.html", destination: "/book-appointment", permanent: true },
      { source: "/privacy-policy.html", destination: "/privacy-policy", permanent: true },
      { source: "/terms.html", destination: "/terms", permanent: true },
    ];
  },
};

export default nextConfig;
