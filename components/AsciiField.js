"use client";

import { useEffect, useRef } from "react";

// Matrix-style falling characters in two bands, along the top and bottom of
// the hero (it sits inside the hero, not over the page). Columns of random
// letters, numbers and symbols fall, each drop with a bright leading character
// and a fading trail. Drops start and stop at random so it never looks uniform.
// Each band fades out toward the middle, which stays clean for the text.
//
// Cheap to run: per frame, one fade pass per band and one character per active
// column. 1x pixel density, ~20fps, paused when the hero is off screen or the
// tab is hidden, a single still frame for reduced motion.

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#$%&*+/<>=?@";
const FRAME_MS = 50; // ~20fps
const TRAIL_FADE = 0.09; // how quickly trails fade each frame (lower = longer trails)

const pick = () => CHARS[(Math.random() * CHARS.length) | 0];

export default function AsciiField() {
  const topRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    const mono =
      getComputedStyle(document.documentElement).getPropertyValue("--font-geist-mono").trim() || "monospace";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bands = [topRef.current, bottomRef.current].map((canvas) => ({
      canvas,
      ctx: canvas.getContext("2d"),
      drops: [],
    }));

    let W = 0, H = 0, fs = 13, cw = 14, lh = 16, rows = 0;
    let raf = 0;
    let last = 0;
    let onScreen = true;

    const newDrop = (col, fresh) => ({
      col,
      y: fresh ? -Math.random() * rows * 2 : -Math.random() * rows,
      speed: 0.3 + Math.random() * 0.5,
      prevRow: -1,
      prevCh: "",
    });

    function resize() {
      const probe = bands[0].ctx;
      fs = bands[0].canvas.clientWidth < 640 ? 12 : 13;
      probe.font = `${fs}px ${mono}`;
      cw = Math.ceil(probe.measureText("M").width) + 6;
      lh = Math.round(fs * 1.25);
      for (const b of bands) {
        W = b.canvas.width = b.canvas.clientWidth;
        H = b.canvas.height = b.canvas.clientHeight;
        b.ctx.font = `${fs}px ${mono}`;
        b.ctx.textBaseline = "top";
      }
      rows = Math.ceil(H / lh);
      const cols = Math.ceil(W / cw);
      for (const b of bands) {
        b.ctx.clearRect(0, 0, W, H);
        // About 40% of columns carry a drop; the rest stay quiet.
        b.drops = [];
        for (let c = 0; c < cols; c++) if (Math.random() < 0.4) b.drops.push(newDrop(c, true));
      }
      if (reduceMotion) for (let i = 0; i < 40; i++) step();
    }

    function step() {
      for (const { ctx, drops } of bands) {
        // Fade everything already drawn a little: this is what makes the trails.
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = `rgba(0,0,0,${TRAIL_FADE})`;
        ctx.fillRect(0, 0, W, H);
        ctx.globalCompositeOperation = "source-over";

        for (const d of drops) {
          d.y += d.speed;
          const row = Math.floor(d.y);
          if (row === d.prevRow) continue;
          const x = d.col * cw;
          // The previous head settles into the trail colour.
          if (d.prevRow >= 0 && d.prevRow < rows) {
            ctx.clearRect(x, d.prevRow * lh, cw, lh);
            ctx.fillStyle = "rgba(95,209,107,0.32)";
            ctx.fillText(d.prevCh, x, d.prevRow * lh);
          }
          if (row >= rows) {
            Object.assign(d, newDrop(d.col, false));
            continue;
          }
          if (row >= 0) {
            const ch = pick();
            ctx.fillStyle = "rgba(230,255,234,0.75)"; // the bright leading character
            ctx.fillText(ch, x, row * lh);
            d.prevCh = ch;
          }
          d.prevRow = row;
        }
      }
    }

    function frame(now) {
      raf = requestAnimationFrame(frame);
      if (now - last < FRAME_MS) return;
      last = now;
      step();
    }
    const play = () => {
      if (!raf && onScreen && !document.hidden && !reduceMotion) raf = requestAnimationFrame(frame);
    };
    const pause = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const onVisibility = () => (document.hidden ? pause() : play());

    const ro = new ResizeObserver(resize);
    ro.observe(bands[0].canvas);
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      onScreen ? play() : pause();
    });
    io.observe(bands[0].canvas.parentElement);
    play();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      pause();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const band = "pointer-events-none absolute inset-x-0 -z-10 h-[24%] w-full opacity-40";
  return (
    <>
      <canvas ref={topRef} aria-hidden="true" className={`${band} top-0 [mask-image:linear-gradient(to_bottom,#000_25%,transparent)]`} />
      <canvas ref={bottomRef} aria-hidden="true" className={`${band} bottom-0 [mask-image:linear-gradient(to_top,#000_35%,transparent)]`} />
    </>
  );
}
