"use client";

import { useEffect } from "react";

/** Adds industrial section reveals and pointer spotlights across public routes. */
export default function IndustrialMotion() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const selector = "[data-industrial-reveal]:not([data-static-hero])";

    if (reduceMotion || !("IntersectionObserver" in window)) {
      document.querySelectorAll<HTMLElement>(selector).forEach((section) => {
        section.classList.add("is-industrial-visible");
      });
      return;
    }

    document.documentElement.classList.add("industrial-motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-industrial-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );
    const observed = new WeakSet<Element>();
    const observe = (root: ParentNode) => {
      if (root instanceof HTMLElement && root.matches(selector) && !observed.has(root)) {
        observed.add(root);
        observer.observe(root);
      }
      root.querySelectorAll<HTMLElement>(selector).forEach((section) => {
        if (observed.has(section)) return;
        observed.add(section);
        observer.observe(section);
      });
    };

    observe(document);
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) observe(node);
        });
      });
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const card = (event.target as HTMLElement).closest<HTMLElement>(".spotlight-surface");
      if (!card) return;
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
      card.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
    };
    document.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
      document.removeEventListener("pointermove", onPointerMove);
      document.documentElement.classList.remove("industrial-motion-ready");
    };
  }, []);

  return null;
}
