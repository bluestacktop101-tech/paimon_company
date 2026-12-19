"use client";

import { useEffect, useRef } from "react";

export function HeroFilm() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const video = stage.querySelector("video");
    void video?.play().catch(() => undefined);
    if (reduce) return;

    let frame = 0;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;

    const onMove = (event: PointerEvent) => {
      const box = stage.getBoundingClientRect();
      tx = ((event.clientX - box.left) / box.width - 0.5) * 28;
      ty = ((event.clientY - box.top) / box.height - 0.5) * 18;
    };

    const tick = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      stage.style.setProperty("--px", `${x}px`);
      stage.style.setProperty("--py", `${y}px`);
      frame = requestAnimationFrame(tick);
    };

    stage.addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(tick);
    void video?.play().catch(() => undefined);

    return () => {
      stage.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="hero-film" ref={stageRef}>
      <video
        className="hero-film-media"
        autoPlay
        muted
        loop
        playsInline
        poster="/hero.jpg"
        preload="auto"
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>
      <div className="hero-film-shade" />
      <div className="hero-film-light" />
    </div>
  );
}
