"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isPointerFine = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isPointerFine || prefersReduced) return;

    const el = cursorRef.current;
    const textEl = textRef.current;
    if (!el || !textEl) return;

    let visible = false;
    let hideTimer: number | undefined;

    const move = (x: number, y: number, duration?: number) => {
      gsap.to(el, {
        x,
        y,
        force3D: true,
        overwrite: true,
        ease: "expo.out",
        duration: visible ? duration ?? 0.7 : 0,
      });
    };

    move(-window.innerWidth, -window.innerHeight, 0);

    const show = () => {
      if (visible) return;
      if (hideTimer) window.clearTimeout(hideTimer);
      el.classList.add("-visible");
      hideTimer = window.setTimeout(() => {
        visible = true;
      }, 0);
    };

    const hide = () => {
      if (hideTimer) window.clearTimeout(hideTimer);
      el.classList.remove("-visible");
      hideTimer = window.setTimeout(() => {
        visible = false;
      }, 300);
    };

    const onMouseMove = (e: MouseEvent) => {
      move(e.clientX, e.clientY);
      show();
    };

    const onMouseDown = () => el.classList.add("-active");
    const onMouseUp = () => el.classList.remove("-active");

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const textHolder = target.closest<HTMLElement>("[data-cursor-text]");
      if (textHolder) {
        textEl.textContent = textHolder.dataset.cursorText ?? "";
        el.classList.add("-text");
      }

      const stateHolder = target.closest<HTMLElement>("[data-cursor]");
      if (stateHolder?.dataset.cursor) {
        el.classList.add(stateHolder.dataset.cursor);
      }

      if (target.closest("a, input, textarea, button")) {
        el.classList.add("-pointer");
      }

      if (target.closest("iframe")) {
        hide();
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const textHolder = target.closest<HTMLElement>("[data-cursor-text]");
      if (textHolder) {
        el.classList.remove("-text");
      }

      const stateHolder = target.closest<HTMLElement>("[data-cursor]");
      if (stateHolder?.dataset.cursor) {
        el.classList.remove(stateHolder.dataset.cursor);
      }

      if (target.closest("a, input, textarea, button")) {
        el.classList.remove("-pointer");
      }

      if (target.closest("iframe")) {
        show();
      }
    };

    document.body.addEventListener("mouseleave", hide);
    document.body.addEventListener("mouseenter", show);
    document.body.addEventListener("mousemove", onMouseMove);
    document.body.addEventListener("mousedown", onMouseDown);
    document.body.addEventListener("mouseup", onMouseUp);
    document.body.addEventListener("mouseover", onMouseOver);
    document.body.addEventListener("mouseout", onMouseOut);

    return () => {
      if (hideTimer) window.clearTimeout(hideTimer);
      document.body.removeEventListener("mouseleave", hide);
      document.body.removeEventListener("mouseenter", show);
      document.body.removeEventListener("mousemove", onMouseMove);
      document.body.removeEventListener("mousedown", onMouseDown);
      document.body.removeEventListener("mouseup", onMouseUp);
      document.body.removeEventListener("mouseover", onMouseOver);
      document.body.removeEventListener("mouseout", onMouseOut);
      gsap.killTweensOf(el);
    };
  }, []);

  return (
    <div ref={cursorRef} className="cb-cursor" aria-hidden="true">
      <div ref={textRef} className="cb-cursor-text" />
    </div>
  );
}
