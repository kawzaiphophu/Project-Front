"use client";

import { useEffect } from "react";

// Drives every scroll effect on the page from one rAF-throttled listener:
// - #progress: reading progress bar under the nav
// - #tilt / #heroPhone / #heroCopy: hero laptop flattens, phone lifts, copy drifts and fades
// - [data-speed]: vertical parallax relative to the parent's position in the viewport
// - [data-x]: horizontal drift for the ticker rows
// - #contact: scales up as it enters
export function Parallax() {
  useEffect(() => {
    const byId = (id: string) => document.getElementById(id);
    const progress = byId("progress");
    const tilt = byId("tilt");
    const phone = byId("heroPhone");
    const copy = byId("heroCopy");
    const contact = byId("contact");
    const speeds = [...document.querySelectorAll<HTMLElement>("[data-speed]")];
    const rows = [...document.querySelectorAll<HTMLElement>("[data-x]")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - vh;
      if (progress) progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      if (reduce) return;

      const p = clamp(y / (vh * 0.85));
      if (tilt) tilt.style.transform = `rotateX(${22 * (1 - p)}deg) scale(${0.9 + 0.1 * p}) translateY(${-24 * p}px)`;
      if (phone) phone.style.transform = `translate3d(0, ${-110 * p}px, 60px)`;
      if (copy) {
        copy.style.transform = `translate3d(0, ${y * 0.3}px, 0)`;
        copy.style.opacity = String(1 - clamp(y / (vh * 0.6)) * 0.85);
      }

      for (const el of speeds) {
        const r = el.parentElement!.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        const d = r.top + r.height / 2 - vh / 2;
        el.style.transform = `translate3d(0, ${d * Number(el.dataset.speed)}px, 0)`;
      }
      for (const el of rows) {
        const r = el.parentElement!.getBoundingClientRect();
        const t = clamp((vh - r.top) / (vh + r.height));
        el.style.transform = `translate3d(${(t - 0.5) * Number(el.dataset.x) * window.innerWidth * 2}px, 0, 0)`;
      }
      if (contact) {
        const k = clamp((vh - contact.getBoundingClientRect().top) / (vh * 0.7));
        contact.style.transform = `scale(${0.92 + 0.08 * k})`;
      }
    };

    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    update();
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
