"use client";

import { useEffect, useRef } from "react";

// Background ASCII: two bands, along the top and bottom of the page, where
// characters change in place to a slow flowing wave (classic ASCII plasma).
// Strongest at the page edge (~30%), fading out toward the middle, which is
// left to the grid.
//
// Kept light: two short canvases at 1x pixel density, ~10fps, and only the
// cells whose character changed get redrawn. Paused when the tab is hidden;
// a single still frame for reduced motion.

const RAMP = " .:-=+*#%";
const FRAME_MS = 100;

export default function AsciiField() {
  const topRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    const mono =
      getComputedStyle(document.documentElement).getPropertyValue("--font-geist-mono").trim() || "monospace";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const strips = [
      { canvas: topRef.current, flip: false },
      { canvas: bottomRef.current, flip: true },
    ].map((s) => ({ ...s, ctx: s.canvas.getContext("2d"), prev: new Uint8Array(0) }));

    let fs = 12, cw = 10, lh = 18, cols = 0, rows = 0, boost = 1;
    let raf = 0;
    let last = 0;

    function resize() {
      for (const s of strips) {
        s.canvas.width = s.canvas.clientWidth;
        s.canvas.height = s.canvas.clientHeight;
      }
      fs = window.innerWidth < 640 ? 10 : 12;
      // On phones the ASCII is the main visual, so it is a little stronger.
      boost = window.innerWidth < 1024 ? 1.4 : 1;
      const ctx = strips[0].ctx;
      ctx.font = `${fs}px ${mono}`;
      cw = Math.ceil(ctx.measureText("M").width) + 3;
      lh = Math.round(fs * 1.5);
      cols = Math.ceil(strips[0].canvas.width / cw);
      rows = Math.ceil(strips[0].canvas.height / lh);
      for (const s of strips) {
        s.prev = new Uint8Array(cols * rows); // 0 = blank, so the first frame draws everything
        s.ctx.font = `${fs}px ${mono}`;
        s.ctx.textBaseline = "top";
      }
      draw(performance.now());
    }

    function draw(now) {
      const t = now / 1000;
      for (const { ctx, flip, prev } of strips) {
        for (let r = 0; r < rows; r++) {
          // Row strength: 1 at the page edge, fading to 0 toward the middle.
          const k = 1 - (flip ? rows - 1 - r : r) / rows;
          const strength = k * k;
          const rr = flip ? r + 50 : r;
          ctx.fillStyle = `rgba(62,224,181,${Math.min(0.42, 0.32 * strength * boost).toFixed(3)})`;
          for (let c = 0; c < cols; c++) {
            // Three slow waves crossing: a flowing plasma field, 0..1.
            const v =
              (Math.sin(c * 0.09 + t * 0.9) +
                Math.sin(rr * 0.55 - t * 0.7 + c * 0.04) +
                Math.sin((c + rr * 2) * 0.06 + t * 0.5) +
                3) /
              6;
            const idx = Math.min(RAMP.length - 1, Math.floor(v * strength * 1.6 * boost * RAMP.length));
            const i = r * cols + c;
            if (idx === prev[i]) continue;
            prev[i] = idx;
            ctx.clearRect(c * cw, r * lh, cw, lh);
            if (idx > 0) ctx.fillText(RAMP[idx], c * cw, r * lh);
          }
        }
      }
    }

    function frame(now) {
      raf = requestAnimationFrame(frame);
      if (now - last < FRAME_MS) return;
      last = now;
      draw(now);
    }
    const play = () => {
      if (!raf && !document.hidden && !reduceMotion) raf = requestAnimationFrame(frame);
    };
    const pause = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const onVisibility = () => (document.hidden ? pause() : play());

    const ro = new ResizeObserver(resize);
    ro.observe(strips[0].canvas);
    play();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      pause();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const strip = "pointer-events-none fixed inset-x-0 -z-10 h-[28vh] w-full lg:h-[20vh]";
  return (
    <>
      <canvas ref={topRef} aria-hidden="true" className={`${strip} top-0`} />
      <canvas ref={bottomRef} aria-hidden="true" className={`${strip} bottom-0`} />
    </>
  );
}
