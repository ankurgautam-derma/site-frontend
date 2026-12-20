"use client";

import gsap from "gsap";
import { useEffect, useRef, type ReactNode } from "react";

interface RevealImageProps {
  children: ReactNode;
  className?: string;
}

export function RevealImage({ children, className = "" }: RevealImageProps) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const img = container.querySelector("img");
    const animateIn = () => {
      const tl = gsap.timeline();
      tl.set(container, { autoAlpha: 1 });
      tl.fromTo(
        container,
        { xPercent: -100 },
        { xPercent: 0, duration: 1, ease: "power2.out" }
      );
      if (img) {
        tl.fromTo(
          img,
          { xPercent: 100, scale: 1 },
          { xPercent: 0, scale: 1, duration: 1, ease: "power2.out" },
          0
        );
      }
    };

    const rect = container.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      animateIn();
      return;
    }

    gsap.set(container, { autoAlpha: 0 });
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            animateIn();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
      gsap.killTweensOf(container);
      if (img) gsap.killTweensOf(img);
    };
  }, []);

  return (
    <figure
      ref={containerRef}
      className={`image-anime reveal ${className}`.trim()}
    >
      {children}
    </figure>
  );
}
