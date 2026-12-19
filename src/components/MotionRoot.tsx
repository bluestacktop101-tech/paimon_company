"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function MotionRoot() {
  const pathname = usePathname();
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const veil = veilRef.current;
    if (!veil) return;
    veil.style.display = "";
    const hide = () => {
      veil.style.display = "none";
    };
    veil.addEventListener("animationend", hide);
    const timer = window.setTimeout(hide, 900);
    return () => {
      veil.removeEventListener("animationend", hide);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const root = document.documentElement;
    root.classList.add("motion");

    const reveal = () => {
      const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
      if (reduce) {
        nodes.forEach((node) => node.classList.add("is-in"));
        return;
      }
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
      );
      nodes.forEach((node) => observer.observe(node));
      return observer;
    };

    const observer = reveal();

    if (!fine || reduce) {
      return () => {
        observer?.disconnect();
        root.classList.remove("motion");
      };
    }

    root.classList.add("has-cursor");
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let x = tx;
    let y = ty;
    let rx = tx;
    let ry = ty;
    let frame = 0;
    let hovering = false;

    const onMove = (event: PointerEvent) => {
      tx = event.clientX;
      ty = event.clientY;
      root.style.setProperty("--mx", `${tx}px`);
      root.style.setProperty("--my", `${ty}px`);
      const target = event.target as HTMLElement | null;
      hovering = Boolean(target?.closest("a, button, input, textarea, select, [data-magnetic]"));
      ring?.classList.toggle("is-hot", hovering);
    };

    const tick = () => {
      x += (tx - x) * 0.28;
      y += (ty - y) * 0.28;
      rx += (tx - rx) * 0.12;
      ry += (ty - ry) * 0.12;
      if (cursor) cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring) ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      frame = requestAnimationFrame(tick);
    };

    const magnets = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));
    const onMagnet = (event: PointerEvent) => {
      const el = event.currentTarget as HTMLElement;
      const box = el.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height / 2);
      el.style.transform = `translate(${dx * 0.18}px, ${dy * 0.18}px)`;
    };
    const offMagnet = (event: PointerEvent) => {
      (event.currentTarget as HTMLElement).style.transform = "";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    magnets.forEach((el) => {
      el.addEventListener("pointermove", onMagnet);
      el.addEventListener("pointerleave", offMagnet);
    });
    frame = requestAnimationFrame(tick);

    return () => {
      observer?.disconnect();
      root.classList.remove("motion");
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      magnets.forEach((el) => {
        el.removeEventListener("pointermove", onMagnet);
        el.removeEventListener("pointerleave", offMagnet);
        el.style.transform = "";
      });
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <>
      <div className="cursor-dot" ref={cursorRef} aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true" />
      <div className="page-veil" key={pathname} ref={veilRef} aria-hidden="true" />
    </>
  );
}
