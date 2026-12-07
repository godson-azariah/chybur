"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Fades each `.reveal` block in the first time it scrolls into view, then
// leaves it alone: nothing fades out again when you scroll away. Runs again
// after each page change for the new page's blocks.
export default function Reveal() {
  const path = usePathname();
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px" }
    );
    for (const el of document.querySelectorAll(".reveal:not(.is-in)")) io.observe(el);
    return () => io.disconnect();
  }, [path]);
  return null;
}
