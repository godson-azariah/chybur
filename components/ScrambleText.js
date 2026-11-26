"use client";

import { useEffect, useMemo, useRef, useState } from "react";

// Text that turns into churning ASCII where the cursor is.
//
// Each character keeps its real glyph in place (made transparent while
// scrambled), and the random symbol is drawn on top of it at the same size, in
// the mono face so every symbol has the same width. So the line never changes
// width or rewraps.
//
// - Mouse: characters near the pointer keep changing for as long as it hovers.
// - Touch: a tap scrambles the whole text, which then resolves left to right.
// - `intro`: starts as ciphertext and decrypts once, after `introDelay` ms.

// Capitals, digits and symbols only: they sit on the same line as the text.
const GLYPHS = "ABCDEFGHJKLMNOPQRSTUVXYZ0123456789#$%&*+=?<>/\\";
const TICK_MS = 45;
const BURST_MS = 750;

const randomGlyph = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];
const isBlank = (ch) => ch === " " || ch === "\n"; // "\n" in `text` forces a line break

// Deterministic, so the server and the client render the same first frame.
const cipherOf = (chars) =>
  chars.map((ch, i) => (isBlank(ch) ? null : GLYPHS[(ch.charCodeAt(0) * 7 + i * 13) % GLYPHS.length]));

export default function ScrambleText({
  as: Tag = "span",
  text,
  radius = 110,
  intro = false,
  introDelay = 0,
  introDuration = 1200,
  ...rest
}) {
  const chars = useMemo(() => Array.from(text), [text]);
  const cipher = useMemo(() => cipherOf(chars), [chars]);
  const [glyphs, setGlyphs] = useState(() => (intro ? cipher : chars.map(() => null)));
  const rootRef = useRef(null);
  const live = useRef({ pointer: null, centers: null, introStart: 0, burstUntil: 0, raf: 0, last: 0 });

  function tick(now) {
    const s = live.current;
    s.raf = requestAnimationFrame(tick);
    if (now - s.last < TICK_MS) return;
    s.last = now;

    const introT = s.introStart ? now - s.introStart : null;
    const introResolved = introT === null ? Infinity : (introT / introDuration) * chars.length;
    const burstLeft = now < s.burstUntil ? (s.burstUntil - now) / BURST_MS : 0;
    let busy = false;

    const next = chars.map((ch, i) => {
      if (isBlank(ch)) return null;

      if (introT !== null && introT < 0) {
        busy = true;
        return cipher[i];
      }
      if (i >= introResolved) {
        busy = true;
        return randomGlyph();
      }
      if (burstLeft > 0 && i / chars.length >= 1 - burstLeft) {
        busy = true;
        return randomGlyph();
      }
      if (s.pointer && s.centers) {
        const [cx, cy] = s.centers[i];
        const d = Math.hypot(cx - s.pointer.x, cy - s.pointer.y);
        if (d < radius) {
          busy = true;
          if (Math.random() < 0.15 + 0.8 * (1 - d / radius)) return randomGlyph();
        }
      }
      return null;
    });

    if (introT !== null && introResolved >= chars.length) s.introStart = 0;
    setGlyphs(next);

    if (!busy && !s.pointer) {
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    }
  }

  const wake = () => {
    if (!live.current.raf) live.current.raf = requestAnimationFrame(tick);
  };

  function measure() {
    const spans = rootRef.current.querySelectorAll("[data-ch]");
    const centers = [];
    let n = 0;
    chars.forEach((ch, i) => {
      if (isBlank(ch)) {
        centers[i] = [Infinity, Infinity];
        return;
      }
      const r = spans[n++].getBoundingClientRect();
      centers[i] = [r.left + r.width / 2, r.top + r.height / 2];
    });
    live.current.centers = centers;
  }

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = live.current;
    if (intro) {
      if (reduceMotion) setGlyphs(chars.map(() => null));
      else {
        s.introStart = performance.now() + introDelay;
        wake();
      }
    }
    return () => {
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlers = {
    onPointerEnter(e) {
      if (e.pointerType !== "mouse") return;
      measure();
      live.current.pointer = { x: e.clientX, y: e.clientY };
      wake();
    },
    onPointerMove(e) {
      if (e.pointerType !== "mouse" || !live.current.pointer) return;
      live.current.pointer = { x: e.clientX, y: e.clientY };
    },
    onPointerLeave() {
      live.current.pointer = null;
    },
    onPointerDown(e) {
      if (e.pointerType === "mouse") return;
      live.current.burstUntil = performance.now() + BURST_MS;
      wake();
    },
  };

  return (
    <Tag ref={rootRef} {...rest} {...handlers}>
      {chars.map((ch, i) =>
        ch === "\n" ? (
          // The space keeps the words apart for search engines and screen readers.
          <span key={i}>
            {" "}
            <br />
          </span>
        ) : isBlank(ch) ? (
          " "
        ) : (
          // The overlay comes first: placed after the glyph, it can fall onto
          // the next line at a wrap and stretch this span across both lines.
          <span key={i} data-ch="" className="relative">
            {glyphs[i] && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center font-mono leading-none font-medium tracking-normal text-mint"
              >
                {glyphs[i]}
              </span>
            )}
            <span className={glyphs[i] ? "text-transparent" : undefined}>{ch}</span>
          </span>
        ),
      )}
    </Tag>
  );
}
