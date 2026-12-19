"use client";

import "lenis/dist/lenis.css";
import { ReactLenis } from "lenis/react";

/* Site-wide smooth scrolling. Lenis drives the real window scroll, so native
   scroll listeners and position: sticky keep working. `anchors` makes in-page
   links like /#projects glide too. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.1, anchors: true, autoRaf: true }}>
      {children}
    </ReactLenis>
  );
}
