"use client";

import { useState } from "react";

// "Notify me" email sign-up. Posts to a form service such as Formspree: set
// `notifyEndpoint` in lib/site.js (or NEXT_PUBLIC_NOTIFY_ENDPOINT) to the
// form's URL, e.g. https://formspree.io/f/abcdwxyz. Until then the form shows,
// but says sign-ups aren't open yet instead of sending.
export default function NotifyForm({ endpoint, className = "", style }) {
  const [state, setState] = useState("idle"); // idle | sending | done | error | closed

  async function onSubmit(e) {
    e.preventDefault();
    if (!endpoint) {
      setState("closed");
      return;
    }
    setState("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: new FormData(e.currentTarget),
        headers: { Accept: "application/json" },
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <p role="status" className={`font-mono text-sm text-mint ${className}`} style={style}>
        You&apos;re on the list. We&apos;ll email you when we launch.
      </p>
    );
  }

  const message =
    {
      error: "That didn't go through. Please try again.",
      closed: "Sign-ups open shortly. Please check back soon.",
    }[state] || "Be the first to know when we launch.";

  return (
    <form onSubmit={onSubmit} className={`w-full max-w-md ${className}`} style={style}>
      <div className="flex h-12 border border-mint/35 bg-void/80 transition-colors focus-within:border-mint">
        <label htmlFor="notify-email" className="sr-only">
          Email address
        </label>
        <input
          id="notify-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          className="min-w-0 flex-1 bg-transparent px-4 text-base text-frost placeholder:text-haze/60 focus:outline-none"
        />
        {/* Spam trap: people never see or fill this; Formspree drops anything that does. */}
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <button
          type="submit"
          disabled={state === "sending"}
          className="shrink-0 bg-mint px-5 font-mono text-sm font-medium tracking-wide text-void uppercase transition-colors hover:bg-frost disabled:opacity-60"
        >
          {state === "sending" ? "Sending…" : "Notify me"}
        </button>
      </div>
      <p role="status" aria-live="polite" className={`mt-3 min-h-5 text-sm ${state === "error" ? "text-red" : "text-haze"}`}>
        {message}
      </p>
    </form>
  );
}
