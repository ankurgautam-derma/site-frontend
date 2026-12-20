"use client";

import gsap from "gsap";
import { Fragment, useEffect, useRef } from "react";

interface RevealTextProps {
  text: string;
  as?: "h1" | "h2";
  className?: string;
  cursorOpaque?: boolean;
}

export function RevealText({
  text,
  as = "h2",
  className = "",
  cursorOpaque = true,
}: RevealTextProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const chars = Array.from(el.querySelectorAll<HTMLElement>("[data-char]"));
    if (chars.length === 0) return;

    const runAnim = () => {
      gsap.fromTo(
        chars,
        { opacity: 0, x: 36 },
        {
          opacity: 1,
          x: 0,
          duration: 0.55,
          ease: "back.out(1.4)",
          stagger: 0.012,
          overwrite: true,
        }
      );
    };

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      runAnim();
      return () => {
        gsap.killTweensOf(chars);
      };
    }

    gsap.set(chars, { opacity: 0, x: 36 });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            runAnim();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      gsap.killTweensOf(chars);
    };
  }, [text]);

  const words = text.trim().split(/\s+/);
  const Tag = as;

  return (
    <Tag
      ref={headingRef}
      className={className}
      data-cursor={cursorOpaque ? "-opaque" : undefined}
      style={{ perspective: "400px" }}
      aria-label={text}
    >
      {words.map((word, wIdx) => (
        <Fragment key={`${word}-${wIdx}`}>
          <span
            aria-hidden="true"
            style={{
              display: "inline-block",
              whiteSpace: "nowrap",
              color: "inherit",
            }}
          >
            {Array.from(word).map((ch, cIdx) => (
              <span
                key={`${wIdx}-${cIdx}`}
                data-char=""
                style={{ display: "inline-block", color: "inherit" }}
              >
                {ch}
              </span>
            ))}
          </span>
          {wIdx < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </Tag>
  );
}
