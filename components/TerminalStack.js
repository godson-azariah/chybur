"use client";

import { useEffect, useRef } from "react";

// The hero illustration: a stack of retro terminal windows that keep opening
// and closing, CRT style (a dot, then a line, then the window), each one busy
// with something: code being typed, logs, hex dumps, process bars, scans, an
// oscilloscope. Every so often a big security alert takes over the stack and
// dims everything behind it.
//
// Kept light: the windows are plain DOM nodes built once, their text is
// rewritten ~10 times a second only while they're open, open/close is a
// transform animation, and everything stops when the stack is off screen or
// the tab is hidden.

const LH = 1.25; // line height, in em

// Window slots, in characters (x, w) and lines (y, h). `z` is the depth layer:
// 0 back (dim), 1 middle, 2 front.
// Fewer, larger windows: the stage is narrower in characters, so the text
// comes out bigger and stays readable.
const LAYOUT_WIDE = {
  cols: 96,
  rows: 40,
  slots: [
    { x: 0, y: 1, w: 44, h: 16, z: 0 },
    { x: 52, y: 0, w: 44, h: 15, z: 0 },
    { x: 24, y: 8, w: 46, h: 17, z: 1 },
    { x: 2, y: 23, w: 42, h: 16, z: 1 },
    { x: 50, y: 21, w: 46, h: 18, z: 2 },
  ],
  alert: { x: 14, y: 10, w: 68, h: 20 },
};
const LAYOUT_NARROW = {
  cols: 64,
  rows: 36,
  slots: [
    { x: 0, y: 0, w: 40, h: 14, z: 0 },
    { x: 24, y: 4, w: 40, h: 14, z: 1 },
    { x: 0, y: 19, w: 38, h: 16, z: 1 },
    { x: 30, y: 21, w: 34, h: 15, z: 2 },
  ],
  alert: { x: 1, y: 8, w: 62, h: 20 },
};

// ---------------------------------------------------------------------------
// Text helpers
// ---------------------------------------------------------------------------

const hash = (n) => {
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  return (n ^ (n >>> 16)) >>> 0;
};
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const D = (s) => `<i class="d">${esc(s)}</i>`; // dim
const H = (s) => `<i class="h">${esc(s)}</i>`; // hot
const R = (s) => `<i class="r">${esc(s)}</i>`; // red
const T = (s) => esc(s); // plain
const fit = (s, n) => (s.length > n ? s.slice(0, n) : s);
const pad = (s, n) => (s.length >= n ? s.slice(0, n) : s + " ".repeat(n - s.length));
const hex = (n, w = 2) => (n >>> 0).toString(16).toUpperCase().padStart(w, "0").slice(-w);
const bar = (p, n, on = "#", off = ".") => {
  const k = Math.round(Math.max(0, Math.min(1, p)) * n);
  return [on.repeat(k), off.repeat(n - k)];
};

// Real-looking content, so it holds up to a technical visitor: plausible
// Node code, ordinary system logs, everyday processes and packages.
const CODE = [
  `import { createHash, randomBytes } from "node:crypto";`,
  `import { verifySession } from "./auth.js";`,
  ``,
  `export async function rotateKeys(store) {`,
  `  const next = randomBytes(32).toString("hex");`,
  `  const prev = await store.get("signing-key");`,
  `  await store.set("signing-key", next, { ttl: 86400 });`,
  `  await store.set("signing-key:prev", prev, { ttl: 3600 });`,
  `  return createHash("sha256").update(next).digest("hex");`,
  `}`,
  ``,
  `export function securityHeaders(res) {`,
  `  res.setHeader("Strict-Transport-Security", "max-age=63072000");`,
  `  res.setHeader("X-Content-Type-Options", "nosniff");`,
  `  res.setHeader("Content-Security-Policy", "default-src 'self'");`,
  `  res.setHeader("Referrer-Policy", "no-referrer");`,
  `}`,
  ``,
  `export async function handler(req, res) {`,
  `  const session = await verifySession(req.cookies.sid);`,
  `  if (!session) return res.status(401).end();`,
  `  securityHeaders(res);`,
  `  res.json({ ok: true, user: session.userId });`,
  `}`,
  ``,
];

const LOG = [
  ["OK", "Started sshd.service"],
  ["OK", "Reached target network-online.target"],
  ["INFO", "certbot: certificate renewed"],
  ["OK", "Started nginx.service"],
  ["INFO", "auditd: {n} rules loaded"],
  ["OK", "Started fail2ban.service"],
  ["INFO", "ufw: firewall policy applied"],
  ["OK", "Finished backup.service"],
  ["INFO", "sshd: key exchange curve25519"],
  ["OK", "Started postgresql.service"],
];

const PROCS = ["nginx", "sshd", "node", "postgres", "redis", "auditd", "dockerd", "cron", "systemd", "fail2ban"];
const PACKAGES = ["express", "helmet", "bcrypt", "jsonwebtoken", "zod", "pg", "redis", "undici", "ws", "semver", "dotenv", "cookie"];

const TREE = [
  "/srv/app",
  "├── src",
  "│   ├── auth.js",
  "│   ├── security.js",
  "│   └── server.js",
  "├── config",
  "│   ├── nginx.conf",
  "│   └── firewall.rules",
  "├── certs",
  "│   ├── fullchain.pem",
  "│   └── privkey.pem",
  "└── logs",
  "    ├── access.log",
  "    └── audit.log",
];

// 5-row block font for the alert banner.
const FONT = {
  S: ["█████", "█    ", "█████", "    █", "█████"],
  E: ["█████", "█    ", "████ ", "█    ", "█████"],
  C: ["█████", "█    ", "█    ", "█    ", "█████"],
  U: ["█   █", "█   █", "█   █", "█   █", "█████"],
  R: ["████ ", "█   █", "████ ", "█  █ ", "█   █"],
  D: ["████ ", "█   █", "█   █", "█   █", "████ "],
};
const BANNER = FONT.S.map((_, r) => Array.from("SECURE", (ch) => FONT[ch][r]).join(" "));

// ---------------------------------------------------------------------------
// Window contents. Each returns `rows` lines of HTML, `cols` characters wide.
// ---------------------------------------------------------------------------

const KINDS = {
  code: {
    title: () => "vim  src/security.js",
    render(τ, cols, rows, s) {
      const speed = 95;
      const at = Math.floor(τ / speed) + (s % CODE.length);
      const out = [];
      for (let i = rows - 1; i >= 0; i--) {
        const n = at - i;
        let line = CODE[(n + CODE.length * 8) % CODE.length];
        if (i === 0) line = line.slice(0, Math.floor(((τ % speed) / speed) * line.length) + 1);
        const no = String(((n % CODE.length) + CODE.length) % CODE.length + 1).padStart(3, " ");
        out.push(D(no + " ") + T(fit(line, cols - 4)) + (i === 0 ? H("▌") : ""));
      }
      return out;
    },
  },
  hex: {
    title: () => "hexdump -C backup.tar.gz",
    render(τ, cols, rows, s) {
      const per = Math.max(4, Math.floor((cols - 9) / 4));
      const at = Math.floor(τ / 120);
      const out = [];
      for (let r = 0; r < rows; r++) {
        const line = at + r + s;
        let bytes = "";
        let ascii = "";
        const hot = hash(line * 3) % 7 === 0;
        for (let b = 0; b < per; b++) {
          const v = hash(line * 131 + b * 17) & 0xff;
          bytes += hex(v) + " ";
          ascii += v > 32 && v < 127 ? String.fromCharCode(v) : ".";
        }
        out.push(D(hex(line * per, 6) + "  ") + (hot ? H(bytes) : T(bytes)) + D(ascii));
      }
      return out;
    },
  },
  log: {
    title: () => "journalctl -f",
    render(τ, cols, rows, s) {
      const at = Math.floor(τ / 140) + s;
      const out = [];
      for (let i = rows - 1; i >= 0; i--) {
        const n = Math.max(0, at - i);
        const h = hash(n * 11 + 5);
        const [lvl, msg] = LOG[h % LOG.length];
        const text = msg.replace("{n}", String(40 + (h % 200)));
        const ts = `[${(n * 0.137 + 3).toFixed(3).padStart(8, " ")}] `;
        const tag = `[${pad(lvl, 4)}] `;
        const tagHtml = lvl === "OK" ? H(tag) : D(tag);
        out.push(D(ts) + tagHtml + T(fit(text, cols - ts.length - tag.length)));
      }
      return out;
    },
  },
  top: {
    title: () => "htop",
    render(τ, cols, rows) {
      const w = Math.max(6, cols - 26);
      const out = [D(pad("PID   PROC      CPU", cols))];
      for (let i = 0; i < rows - 1; i++) {
        const p = 0.5 + 0.45 * Math.sin(τ / 380 + i * 1.7) * Math.sin(τ / 910 + i);
        const [on, off] = bar(p, w, "|", " ");
        const pct = String(Math.round(p * 100)).padStart(3, " ") + "%";
        const name = pad(PROCS[i % PROCS.length], 9);
        out.push(D(String(1200 + i * 37) + "  ") + T(name + " [") + H(on) + T(off + "]") + D(pct));
      }
      return out;
    },
  },
  tree: {
    title: () => "tree /srv/app",
    render(τ, cols, rows) {
      const shown = Math.min(TREE.length, Math.floor(τ / 160) + 1);
      const start = Math.max(0, shown - rows);
      const out = [];
      for (let i = start; i < shown; i++) {
        const line = fit(TREE[i], cols);
        out.push(i === shown - 1 ? H(line) : T(line));
      }
      while (out.length < rows) out.push("");
      return out;
    },
  },
  scan: {
    title: () => "npm audit",
    render(τ, cols, rows, s) {
      const w = Math.max(6, cols - 24);
      const out = [];
      for (let i = 0; i < rows; i++) {
        const name = PACKAGES[(i + s) % PACKAGES.length];
        const p = Math.max(0, Math.min(1, (τ - i * 260) / (1400 + (hash(i + s) % 1800))));
        const [on, off] = bar(p, w);
        const st = p >= 1 ? T("   OK") : p > 0 ? H(String(Math.round(p * 100)).padStart(4, " ") + "%") : D(" WAIT");
        out.push(T(pad(name, 15)) + D("[") + H(on) + D(off + "]") + st);
      }
      return out;
    },
  },
  wave: {
    title: () => "scope  ch1 ch2",
    render(τ, cols, rows) {
      const g = Array.from({ length: rows }, () => Array(cols).fill(" "));
      const mid = (rows - 1) / 2;
      for (let c = 0; c < cols; c++) {
        if (c % 6 === 0) for (let r = 0; r < rows; r++) g[r][c] = "·";
        g[Math.round(mid)][c] = "-";
        const a = Math.round(mid + Math.sin(c * 0.25 + τ / 160) * mid * 0.8 * Math.sin(τ / 1300 + c * 0.02));
        const b = Math.round(mid + Math.sin(c * 0.11 - τ / 240) * mid * 0.5);
        if (b >= 0 && b < rows) g[b][c] = "+";
        if (a >= 0 && a < rows) g[a][c] = "*";
      }
      return g.map((row) => row.join("").replace(/[·-]+/g, (m) => "\u0000" + m + "\u0001")).map((line) =>
        esc(line).replace(/\u0000/g, '<i class="d">').replace(/\u0001/g, "</i>").replace(/\*/g, '<i class="h">*</i>'),
      );
    },
  },
};
const KIND_NAMES = Object.keys(KINDS);

function renderAlert(τ, cols, rows) {
  const out = [];
  const center = (s) => " ".repeat(Math.max(0, (cols - s.length) >> 1)) + s;
  out.push("");
  // The banner strobes for its first second, then holds.
  const flash = τ > 1200 || Math.floor(τ / 160) % 2 === 0;
  for (const line of BANNER) out.push(flash ? H(center(line)) : D(center(line)));
  out.push("");
  out.push(H(center(τ > 2600 ? "ALL CHECKS PASSED" : "RUNNING CHECKS")));
  out.push("");
  const p = Math.min(1, τ / 2600);
  const w = Math.min(36, cols - 24);
  const [on, off] = bar(p, w, "█", "░");
  const padL = " ".repeat(Math.max(0, (cols - (w + 18)) >> 1));
  out.push(T(padL + "HARDENING ") + H(on) + D(off) + H(" " + String(Math.round(p * 100)).padStart(3, " ") + "%"));
  out.push("");
  const checks = [
    ["ENCRYPTION", "ENABLED"],
    ["INTEGRITY CHECK", "PASS"],
    ["ACCESS KEYS", "ROTATED"],
    ["FIREWALL", "ACTIVE"],
  ];
  checks.forEach(([k, v], i) => {
    const done = τ > 500 + i * 450;
    const label = pad(k + " ", 22).replace(/ (?= *$)/g, ".");
    out.push(T(padL + label + " ") + (done ? H(v) : D("....")));
  });
  out.push("");
  const sel = Math.floor(τ / 600) % 3;
  const btns = ["[ CONTINUE ]", "[ DETAILS ]", "[ CLOSE ]"];
  const btnLine = btns.map((b, i) => (i === sel ? R(b) : T(b))).join("   ");
  out.push(" ".repeat(Math.max(0, (cols - 40) >> 1)) + btnLine);
  while (out.length < rows) out.push("");
  return out.slice(0, rows);
}

// ---------------------------------------------------------------------------

function makeWindow(slot, alert = false) {
  const el = document.createElement("div");
  el.className = `term-win${alert ? " term-alert" : ""}`;
  el.style.left = `${slot.x}ch`;
  el.style.top = `${slot.y * LH}em`;
  el.style.width = `${slot.w}ch`;
  el.style.height = `${slot.h * LH}em`;
  if (!alert) el.dataset.z = slot.z;
  el.innerHTML = `<div class="term-bar"><span></span><span>_ &#9633; x</span></div><pre class="term-body"></pre>`;
  return { el, title: el.firstChild.firstChild, body: el.lastChild, cols: slot.w - 2, rows: slot.h - 2 };
}

// CRT-style: a dot stretches into a line, the line opens into the window.
// Closing runs the other way. Transform only, so it stays on the compositor.
const OPEN = [
  { transform: "scale(0.02, 0.008)" },
  { transform: "scale(1, 0.008)", offset: 0.42 },
  { transform: "scale(1, 1)" },
];
const CLOSE = [
  { transform: "scale(1, 1)" },
  { transform: "scale(1, 0.008)", offset: 0.55 },
  { transform: "scale(0, 0.008)" },
];

export default function TerminalStack({ className = "" }) {
  const stageRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let layout = null;
    let wins = [];
    let alertWin = null;
    let raf = 0;
    let last = 0;
    let onScreen = true;
    let alertState = { open: false, at: 0, next: 0 };
    let nextGlitch = 0;
    let frameNo = 0;

    function paint(w, now) {
      const τ = now - w.openedAt;
      const lines = w.kind === "alert" ? renderAlert(τ, w.cols, w.rows) : KINDS[w.kind].render(τ, w.cols, w.rows, w.seed);
      const html = lines.join("\n");
      if (html !== w.last) {
        w.body.innerHTML = html;
        w.last = html;
      }
    }

    function open(w, now, kind) {
      w.kind = kind;
      w.seed = (Math.random() * 1000) | 0;
      w.openedAt = now;
      w.title.textContent = kind === "alert" ? "system status" : KINDS[kind].title(w.seed);
      w.state = "live";
      w.el.style.visibility = "visible";
      paint(w, now);
      if (!reduceMotion) w.el.animate(OPEN, { duration: kind === "alert" ? 620 : 460, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" });
    }

    function close(w, now) {
      w.state = "closing";
      const a = w.el.animate(CLOSE, { duration: 340, easing: "cubic-bezier(0.6, 0, 0.8, 0.4)", fill: "forwards" });
      a.onfinish = () => {
        w.el.style.visibility = "hidden";
        a.cancel();
        w.state = "idle";
        w.until = performance.now() + 300 + Math.random() * 1400;
      };
    }

    function build() {
      const wide = stage.clientWidth >= 520;
      const next = wide ? LAYOUT_WIDE : LAYOUT_NARROW;
      if (next === layout) return;
      layout = next;
      stage.replaceChildren();
      // Scale the whole stack to its box: the font size sets every window's size.
      stage.style.fontSize = `calc(100cqw / ${layout.cols * 0.605})`;
      stage.style.width = `${layout.cols}ch`;
      stage.style.height = `${layout.rows * LH}em`;
      const now = performance.now();
      wins = layout.slots.map((slot, i) => {
        const w = makeWindow(slot);
        w.el.style.visibility = "hidden";
        w.state = "idle";
        // Opening cascade on load: back windows first, then forward.
        w.until = now + 150 + slot.z * 260 + i * 90;
        stage.appendChild(w.el);
        return w;
      });
      alertWin = makeWindow(layout.alert, true);
      alertWin.el.style.visibility = "hidden";
      alertWin.state = "idle";
      stage.appendChild(alertWin.el);
      alertState = { open: false, at: 0, next: now + 2600 };

      if (reduceMotion) {
        wins.forEach((w, i) => open(w, now - 4000, KIND_NAMES[i % KIND_NAMES.length]));
      }
    }

    function tick(now) {
      raf = requestAnimationFrame(tick);
      if (now - last < 100) return; // ~10fps of text is plenty
      last = now;
      frameNo++;

      // Ordinary windows: open, stay a while, close, rest, repeat.
      const busy = new Set(wins.filter((w) => w.state !== "idle").map((w) => w.kind));
      for (const w of wins) {
        if (w.state === "idle" && now > w.until) {
          const free = KIND_NAMES.filter((k) => !busy.has(k));
          const kind = free[(Math.random() * free.length) | 0] || KIND_NAMES[0];
          busy.add(kind);
          open(w, now, kind);
          w.until = now + 3800 + Math.random() * 4200;
        } else if (w.state === "live") {
          if (now > w.until && !alertState.open) close(w, now);
          // Back windows are dim, so half the updates are plenty.
          else if (w.el.dataset.z !== "0" || (frameNo & 1) === 0) paint(w, now);
        }
      }

      // The alert: takes over, dims the stack, then clears.
      if (!alertState.open && now > alertState.next) {
        alertState.open = true;
        alertState.at = now;
        stage.dataset.alert = "";
        open(alertWin, now, "alert");
      } else if (alertState.open) {
        if (now - alertState.at > 4600 && alertWin.state === "live") {
          close(alertWin, now);
          delete stage.dataset.alert;
          alertState.open = false;
          alertState.next = now + 9000 + Math.random() * 4000;
        } else if (alertWin.state === "live") paint(alertWin, now);
      }

      // Now and then a window jolts sideways.
      if (now > nextGlitch) {
        const live = wins.filter((w) => w.state === "live");
        const w = live[(Math.random() * live.length) | 0];
        if (w)
          w.el.animate(
            [{ transform: "translateX(0)" }, { transform: "translateX(-0.6ch)" }, { transform: "translateX(0.4ch)" }, { transform: "translateX(0)" }],
            { duration: 140, easing: "steps(3)" },
          );
        nextGlitch = now + 1800 + Math.random() * 2500;
      }
    }

    const play = () => {
      if (!raf && onScreen && !document.hidden && !reduceMotion) raf = requestAnimationFrame(tick);
    };
    const pause = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const ro = new ResizeObserver(() => build());
    ro.observe(stage.parentElement);
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen) play();
      else pause();
    });
    io.observe(stage);
    const onVisibility = () => (document.hidden ? pause() : play());
    document.addEventListener("visibilitychange", onVisibility);
    build();
    play();

    return () => {
      pause();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div aria-hidden="true" className={`term-stage-wrap ${className}`}>
      <div ref={stageRef} className="term-stage" />
      {/* Scanlines over the whole stack. */}
      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(to_bottom,rgba(0,0,0,0.22)_0_1px,transparent_1px_3px)]" />
    </div>
  );
}
