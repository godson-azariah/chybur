"use client";

import { useEffect, useRef } from "react";

// A quiet stack of terminal windows for the side of the page: a design
// detail, not a feature. Three overlapping windows open CRT style (a dot, a
// line, then the window), run something for a while (code, logs, a hex dump,
// processes, a file tree, a package audit), close, and reopen slightly
// elsewhere. Everything is slow and low contrast.
//
// Built to cost very little: plain DOM nodes made once, text rewritten
// 5 times a second only while a window is open, open/close as a GPU
// transform, and it all stops when off screen or the tab is hidden.

const LH = 1.25; // line height, in em
const TICK_MS = 200; // text updates: 5 per second
const PACE = 0.5; // content runs at half speed, for a calm feel

// Three overlapping windows, back to front, in characters (x, w) and lines (y, h).
const LAYOUT = {
  cols: 52,
  rows: 48,
  slots: [
    { x: 0, y: 0, w: 44, h: 18, z: 0 },
    { x: 8, y: 12, w: 44, h: 18, z: 1 },
    { x: 2, y: 27, w: 46, h: 20, z: 2 },
  ],
};

const hash = (n) => {
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  return (n ^ (n >>> 16)) >>> 0;
};
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const D = (s) => `<i class="d">${esc(s)}</i>`; // dim
const H = (s) => `<i class="h">${esc(s)}</i>`; // highlight
const T = (s) => esc(s);
const fit = (s, n) => (s.length > n ? s.slice(0, n) : s);
const pad = (s, n) => (s.length >= n ? s.slice(0, n) : s + " ".repeat(n - s.length));
const hex = (n, w = 2) => (n >>> 0).toString(16).toUpperCase().padStart(w, "0").slice(-w);
const bar = (p, n, on = "#", off = ".") => {
  const k = Math.round(Math.max(0, Math.min(1, p)) * n);
  return [on.repeat(k), off.repeat(n - k)];
};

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

// Window contents. Each returns `rows` lines of HTML, `cols` characters wide.
const KINDS = {
  code: {
    title: "vim  src/security.js",
    render(τ, cols, rows, s) {
      const speed = 110;
      const at = Math.floor(τ / speed) + (s % CODE.length);
      const out = [];
      for (let i = rows - 1; i >= 0; i--) {
        const n = at - i;
        const k = ((n % CODE.length) + CODE.length) % CODE.length;
        let line = CODE[k];
        if (i === 0) line = line.slice(0, Math.floor(((τ % speed) / speed) * line.length) + 1);
        out.push(D(String(k + 1).padStart(3, " ") + " ") + T(fit(line, cols - 4)) + (i === 0 ? H("▌") : ""));
      }
      return out;
    },
  },
  hex: {
    title: "hexdump -C backup.tar.gz",
    render(τ, cols, rows, s) {
      const per = Math.max(4, Math.floor((cols - 9) / 4));
      const at = Math.floor(τ / 140);
      const out = [];
      for (let r = 0; r < rows; r++) {
        const line = at + r + s;
        let bytes = "";
        let ascii = "";
        for (let b = 0; b < per; b++) {
          const v = hash(line * 131 + b * 17) & 0xff;
          bytes += hex(v) + " ";
          ascii += v > 32 && v < 127 ? String.fromCharCode(v) : ".";
        }
        out.push(D(hex(line * per, 6) + "  ") + T(bytes) + D(ascii));
      }
      return out;
    },
  },
  log: {
    title: "journalctl -f",
    render(τ, cols, rows, s) {
      const at = Math.floor(τ / 160) + s;
      const out = [];
      for (let i = rows - 1; i >= 0; i--) {
        const n = Math.max(0, at - i);
        const h = hash(n * 11 + 5);
        const [lvl, msg] = LOG[h % LOG.length];
        const text = msg.replace("{n}", String(40 + (h % 200)));
        const ts = `[${(n * 0.137 + 3).toFixed(3).padStart(8, " ")}] `;
        const tag = `[${pad(lvl, 4)}] `;
        out.push(D(ts) + (lvl === "OK" ? H(tag) : D(tag)) + T(fit(text, cols - ts.length - tag.length)));
      }
      return out;
    },
  },
  top: {
    title: "htop",
    render(τ, cols, rows) {
      const w = Math.max(6, cols - 26);
      const out = [D(pad("PID   PROC      CPU", cols))];
      for (let i = 0; i < rows - 1; i++) {
        const p = 0.5 + 0.45 * Math.sin(τ / 380 + i * 1.7) * Math.sin(τ / 910 + i);
        const [on, off] = bar(p, w, "|", " ");
        const pct = String(Math.round(p * 100)).padStart(3, " ") + "%";
        out.push(D(String(1200 + i * 37) + "  ") + T(pad(PROCS[i % PROCS.length], 9) + " [") + H(on) + T(off + "]") + D(pct));
      }
      return out;
    },
  },
  tree: {
    title: "tree /srv/app",
    render(τ, cols, rows) {
      const shown = Math.min(TREE.length, Math.floor(τ / 160) + 1);
      const start = Math.max(0, shown - rows);
      const out = [];
      for (let i = start; i < shown; i++) out.push(i === shown - 1 ? H(fit(TREE[i], cols)) : T(fit(TREE[i], cols)));
      while (out.length < rows) out.push("");
      return out;
    },
  },
  scan: {
    title: "npm audit",
    render(τ, cols, rows, s) {
      const w = Math.max(6, cols - 24);
      const out = [];
      for (let i = 0; i < rows; i++) {
        const p = Math.max(0, Math.min(1, (τ - i * 260) / (1400 + (hash(i + s) % 1800))));
        const [on, off] = bar(p, w);
        const st = p >= 1 ? T("   OK") : p > 0 ? H(String(Math.round(p * 100)).padStart(4, " ") + "%") : D(" WAIT");
        out.push(T(pad(PACKAGES[(i + s) % PACKAGES.length], 15)) + D("[") + H(on) + D(off + "]") + st);
      }
      return out;
    },
  },
};
const KIND_NAMES = Object.keys(KINDS);

function makeWindow(slot) {
  const el = document.createElement("div");
  el.className = "term-win";
  el.style.width = `${slot.w}ch`;
  el.style.height = `${slot.h * LH}em`;
  el.style.visibility = "hidden";
  el.dataset.z = slot.z;
  // Title bar: three small muted dots, then the title.
  el.innerHTML = `<div class="term-bar"><i class="term-dots"></i><span></span></div><pre class="term-body"></pre>`;
  return { el, slot, title: el.firstChild.lastChild, body: el.lastChild, cols: slot.w - 2, rows: slot.h - 2, state: "idle" };
}

// CRT style: a dot stretches into a line, the line opens into the window.
const OPEN = [{ transform: "scale(0.02, 0.008)" }, { transform: "scale(1, 0.008)", offset: 0.45 }, { transform: "scale(1, 1)" }];
const CLOSE = [{ transform: "scale(1, 1)" }, { transform: "scale(1, 0.008)", offset: 0.55 }, { transform: "scale(0, 0.008)" }];

// `mirror` flips the layout left to right (for the right-hand side).
// `delay` offsets the opening cascade, so two stacks don't move in step.
export default function TerminalStack({ className = "", mirror = false, delay = 0 }) {
  const stageRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = 0;
    let onScreen = true;

    stage.style.fontSize = `calc(100cqw / ${LAYOUT.cols * 0.605})`;
    stage.style.width = `${LAYOUT.cols}ch`;
    stage.style.height = `${LAYOUT.rows * LH}em`;

    const now0 = performance.now();
    const wins = LAYOUT.slots.map((s, i) => {
      const slot = mirror ? { ...s, x: LAYOUT.cols - s.x - s.w } : s;
      const w = makeWindow(slot);
      w.until = now0 + delay + 600 + i * 600; // back to front
      stage.appendChild(w.el);
      return w;
    });

    function paint(w, now) {
      const τ = (now - w.openedAt) * PACE;
      const html = KINDS[w.kind].render(τ, w.cols, w.rows, w.seed).join("\n");
      if (html !== w.last) {
        w.body.innerHTML = html;
        w.last = html;
      }
    }

    function open(w, now, kind) {
      w.kind = kind;
      w.seed = (Math.random() * 1000) | 0;
      w.openedAt = now;
      w.title.textContent = KINDS[kind].title;
      // Land a little off the slot each time, so the stack never looks gridded.
      const { x, y, w: width } = w.slot;
      w.el.style.left = `${Math.max(0, Math.min(LAYOUT.cols - width, x + Math.round((Math.random() - 0.5) * 4)))}ch`;
      w.el.style.top = `${Math.max(0, y + (Math.random() - 0.5) * 2) * LH}em`;
      w.state = "live";
      w.el.style.visibility = "visible";
      paint(w, now);
      if (!reduceMotion) w.el.animate(OPEN, { duration: 1000, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
    }

    function close(w) {
      w.state = "closing";
      const a = w.el.animate(CLOSE, { duration: 800, easing: "cubic-bezier(0.64, 0, 0.78, 0)", fill: "forwards" });
      a.onfinish = () => {
        w.el.style.visibility = "hidden";
        a.cancel();
        w.state = "idle";
        w.until = performance.now() + 2000 + Math.random() * 3000;
      };
    }

    function tick(now) {
      raf = requestAnimationFrame(tick);
      if (now - last < TICK_MS) return;
      last = now;
      const busy = new Set(wins.filter((w) => w.state !== "idle").map((w) => w.kind));
      for (const w of wins) {
        if (w.state === "idle" && now > w.until) {
          const free = KIND_NAMES.filter((k) => !busy.has(k));
          const kind = free[(Math.random() * free.length) | 0] || KIND_NAMES[0];
          busy.add(kind);
          open(w, now, kind);
          w.until = now + 9000 + Math.random() * 7000;
        } else if (w.state === "live") {
          if (now > w.until) close(w);
          else paint(w, now);
        }
      }
    }

    const play = () => {
      if (!raf && onScreen && !document.hidden) raf = requestAnimationFrame(tick);
    };
    const pause = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    if (reduceMotion) {
      wins.forEach((w, i) => open(w, now0 - 6000, KIND_NAMES[i % KIND_NAMES.length]));
      return () => stage.replaceChildren();
    }

    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen) play();
      else pause();
    });
    io.observe(stage);
    const onVisibility = () => (document.hidden ? pause() : play());
    document.addEventListener("visibilitychange", onVisibility);
    play();

    return () => {
      pause();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      stage.replaceChildren();
    };
  }, [mirror, delay]);

  return (
    <div aria-hidden="true" className={`term-stage-wrap ${className}`}>
      <div ref={stageRef} className="term-stage" />
    </div>
  );
}
