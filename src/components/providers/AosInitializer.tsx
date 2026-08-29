"use client";

import AOS from "aos";
import { useEffect } from "react";

export function AosInitializer() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    AOS.init({
      disable: prefersReducedMotion,
      duration: 750,
      easing: "ease-out-cubic",
      offset: 80,
      once: true,
    });

    const refreshAos = () => AOS.refresh();
    window.addEventListener("load", refreshAos);

    return () => window.removeEventListener("load", refreshAos);
  }, []);

  return null;
}
