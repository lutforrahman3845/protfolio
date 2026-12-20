"use client";

import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactLenis, useLenis } from "lenis/react";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

/* Runs Lenis on GSAP's ticker rather than its own loop (the setup Lenis
   documents for ScrollTrigger), so smooth scroll and ScrollTrigger pins move
   in the same frame and never stutter against each other. Lenis is created
   after first render, so this waits for the instance from context. */
function GsapSync() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const tick = (time: number) => lenis.raf(time * 1000);
    const offScroll = lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();
    return () => {
      gsap.ticker.remove(tick);
      offScroll();
    };
  }, [lenis]);

  return null;
}

/* Site-wide smooth scrolling. Lenis drives the real window scroll, so native
   scroll listeners and position: sticky keep working. `anchors` makes in-page
   links like /#projects glide too. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.07, anchors: true, autoRaf: false }}>
      <GsapSync />
      {children}
    </ReactLenis>
  );
}
