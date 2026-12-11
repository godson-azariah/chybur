"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import Icon from "@/components/Icon";

// The Contact form and the Careers application form. Both post to
// /api/forms, which forwards each submission to FORMS_WEBHOOK_URL (see
// app/api/forms/route.js). The browser checks required fields first.

const FIELD =
  "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-[0.97rem] text-ink transition-[border-color,box-shadow] outline-none placeholder:text-ink/35 focus:border-green focus:ring-4 focus:ring-green/15 aria-[invalid=true]:border-red";

function Field({ label, name, type = "text", required, autoComplete, placeholder, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-sm font-medium text-ink">
        {label}
        {required && <span className="text-red"> *</span>}
      </span>
      <input name={name} type={type} required={required} autoComplete={autoComplete} placeholder={placeholder} className={FIELD} />
    </label>
  );
}

function Select({ label, name, options, required, placeholder = "Choose one", className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-sm font-medium text-ink">
        {label}
        {required && <span className="text-red"> *</span>}
      </span>
      <span className="relative block">
        <select name={name} required={required} defaultValue="" className={`${FIELD} appearance-none pr-11`}>
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <Icon name="chevronDown" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink/50" />
      </span>
    </label>
  );
}

// Sends the form and tracks its state: idle, sending, sent or error.
function useSubmit(kind) {
  const [state, setState] = useState("idle");
  async function onSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    data.set("form", kind);
    setState("sending");
    try {
      const res = await fetch("/api/forms", { method: "POST", body: data });
      setState(res.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }
  return { state, onSubmit };
}

// "I'm not a robot" check. A placeholder for now: ticking it shows a short
// check, then a green tick; the form won't send until it's ticked. Swap in a
// real service (Cloudflare Turnstile, hCaptcha or reCAPTCHA) before launch.
function useCaptcha() {
  const [status, setStatus] = useState("idle"); // idle, checking, done
  const [missing, setMissing] = useState(false);
  function verify() {
    if (status !== "idle") return;
    setMissing(false);
    setStatus("checking");
    setTimeout(() => setStatus("done"), 900);
  }
  // Wraps a submit handler so it only runs once the box is ticked.
  const guard = (handler) => (e) => {
    if (status !== "done") {
      e.preventDefault();
      setMissing(true);
      return;
    }
    handler(e);
  };
  return { status, missing, verify, guard };
}

function Captcha({ status, missing, verify, className = "" }) {
  return (
    <div className={className}>
      <div
        className={`flex items-center justify-between gap-4 rounded-xl border bg-white px-4 py-3.5 transition-colors ${missing ? "border-red" : "border-ink/15"}`}
      >
        <button
          type="button"
          role="checkbox"
          aria-checked={status === "done"}
          aria-invalid={missing || undefined}
          onClick={verify}
          className="flex items-center gap-3.5 rounded-md text-[0.97rem] font-medium text-ink"
        >
          <span
            className={`flex size-7 shrink-0 items-center justify-center rounded-md border-2 transition-colors ${
              status === "done" ? "border-green bg-green text-white" : "border-ink/25 bg-white"
            }`}
          >
            {status === "checking" && (
              <span className="size-4 animate-spin rounded-full border-2 border-green border-t-transparent motion-reduce:animate-none" />
            )}
            {status === "done" && <Icon name="check" className="size-4" />}
          </span>
          I&apos;m not a robot
        </button>
        <span className="flex items-center gap-1.5 text-xs text-muted">
          <Icon name="shieldCheck" className="size-4 text-green" />
          Verification
        </span>
      </div>
      {missing && (
        <span role="alert" className="mt-2 block text-sm text-red">
          Please confirm you&apos;re not a robot.
        </span>
      )}
    </div>
  );
}

// Hidden field that only bots fill in; the server drops those submissions.
const Honeypot = () => (
  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-px opacity-0" />
);

function Submit({ state, label, wide = false }) {
  return (
    <button
      type="submit"
      disabled={state === "sending"}
      className={`inline-flex w-full items-center justify-center gap-2 rounded-full bg-green px-7 py-3.5 font-medium text-white shadow-[0_10px_24px_-10px_rgba(11,110,26,0.6)] transition-colors hover:bg-green-deep disabled:opacity-70 ${wide ? "" : "sm:w-auto"}`}
    >
      {state === "sending" ? "Sending…" : label}
      {state !== "sending" && <Icon name="chevronRight" className="size-4" />}
    </button>
  );
}

function Sent({ message }) {
  return (
    <div role="status" className="flex flex-col items-center py-10 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-green/10 text-green">
        <Icon name="circleCheck" className="size-8" />
      </span>
      <p className="mt-6 max-w-sm text-lg leading-relaxed text-ink">{message}</p>
    </div>
  );
}

function Failed() {
  return (
    <p role="alert" className="rounded-xl bg-red/[0.06] px-4 py-3 text-[0.93rem] text-red">
      Sorry, we couldn&apos;t send this just now. Please try again in a moment.
    </p>
  );
}

// ---------------------------------------------------------------------------
// The forms stay hidden until a button is clicked, as on aventei.com: the
// button opens a pop-up with a title, a short intro, a close button and the
// form. Escape, the close button or a click outside closes it.
export function FormDialog({ button, title, body, children }) {
  const ref = useRef(null);
  const open = () => {
    ref.current?.showModal();
    document.body.style.overflow = "hidden";
  };
  const close = () => ref.current?.close();
  return (
    <>
      <button
        type="button"
        onClick={open}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-green px-7 py-3.5 font-medium text-white shadow-[0_10px_24px_-10px_rgba(11,110,26,0.6)] transition-colors hover:bg-green-deep max-sm:w-full"
      >
        {button}
        <Icon name="chevronRight" className="size-4" />
      </button>
      <dialog
        ref={ref}
        aria-label={title}
        onClose={() => (document.body.style.overflow = "")}
        onClick={(e) => e.target === ref.current && close()}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-[28px] bg-white p-0 text-left text-ink shadow-[0_40px_80px_-30px_rgba(6,16,42,0.6)] backdrop:bg-[#06102a]/60 backdrop:backdrop-blur-sm"
      >
        {/* The title and close button stay pinned while the form scrolls */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-white px-6 pt-6 pb-3 sm:px-10 sm:pt-9">
          <h2 className="text-[1.375rem] leading-tight font-semibold tracking-[-0.02em] sm:text-[1.75rem]">{title}</h2>
          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="-mr-2 flex size-10 shrink-0 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/[0.06]"
          >
            <Icon name="close" className="size-5" />
          </button>
        </div>
        <div className="px-6 pb-7 sm:px-10 sm:pb-10">
          <p className="leading-relaxed text-muted">{body}</p>
          <div className="mt-7 sm:mt-8">{children}</div>
        </div>
      </dialog>
    </>
  );
}

// ---------------------------------------------------------------------------

export function ContactForm({ copy }) {
  const { state, onSubmit } = useSubmit("contact");
  const captcha = useCaptcha();
  if (state === "sent") return <Sent message={copy.sent} />;
  // Laid out like ignitho.com's contact form: what the enquiry is about
  // first, then the person in pairs of fields, then when to talk, then one
  // full-width button.
  return (
    <form onSubmit={captcha.guard(onSubmit)} className="relative grid gap-x-5 gap-y-6 sm:grid-cols-2">
      <Honeypot />
      <Select label="What do you need help with?" name="need" options={copy.needs} required className="sm:col-span-2" />
      <Field label="First Name" name="firstName" required autoComplete="given-name" placeholder="Your first name" />
      <Field label="Last Name" name="lastName" required autoComplete="family-name" placeholder="Your last name" />
      <Field label="Work Email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
      <Field label="Company Name" name="company" required autoComplete="organization" placeholder="Your company" />
      <Field label="Your Role" name="role" autoComplete="organization-title" placeholder="e.g. IT Manager" />
      <Select label="How did you hear about us?" name="source" options={copy.sources} />
      <Field label="Preferred date and time" name="preferredTime" type="datetime-local" className="sm:col-span-2" />
      <Captcha {...captcha} className="sm:col-span-2" />
      {state === "error" && (
        <div className="sm:col-span-2">
          <Failed />
        </div>
      )}
      <div className="flex flex-col gap-4 pt-1 sm:col-span-2">
        <Submit state={state} label={copy.submit} wide />
        <p className="text-center text-sm text-muted">
          By submitting, you agree to our{" "}
          <Link href="/privacy" className="font-medium text-ink underline decoration-ink/25 underline-offset-2 hover:decoration-ink">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/terms" className="font-medium text-ink underline decoration-ink/25 underline-offset-2 hover:decoration-ink">
            Terms of Service
          </Link>
          .
        </p>
      </div>
    </form>
  );
}

// ---------------------------------------------------------------------------
// Careers: the application form, shown on the page (as on ignitho.com).

const MAX_CV_MB = 5;

export function ApplyForm({ copy }) {
  const { state, onSubmit } = useSubmit("apply");
  const captcha = useCaptcha();
  const [fileName, setFileName] = useState("");
  const [fileError, setFileError] = useState("");

  if (state === "sent") return <Sent message={copy.sent} />;

  function onFile(e) {
    const f = e.target.files?.[0];
    if (f && f.size > MAX_CV_MB * 1024 * 1024) {
      e.target.value = "";
      setFileName("");
      setFileError(`Please choose a file under ${MAX_CV_MB} MB.`);
      return;
    }
    setFileError("");
    setFileName(f ? f.name : "");
  }

  return (
    <form onSubmit={captcha.guard(onSubmit)} className="relative grid gap-5 sm:grid-cols-2">
      <Honeypot />
      {/* The same fields, in the same order, as aventei.com's application form */}
      <Field label="Full Name" name="fullName" required autoComplete="name" placeholder="Your full name" />
      <Field label="Email Address" name="email" type="email" required autoComplete="email" placeholder="you@email.com" />
      <Field label="Phone Number" name="phone" type="tel" required autoComplete="tel" placeholder="Your phone number" />
      <Field label="Location" name="location" required autoComplete="address-level2" placeholder="City, country" />
      <Select label="Role Interested In" name="roleInterest" options={copy.roles} required placeholder="Select Role" />
      <Field label="LinkedIn Profile" name="linkedin" type="url" required placeholder="https://linkedin.com/in/…" />

      <label className="block sm:col-span-2">
        <span className="mb-2 block text-sm font-medium text-ink">
          Upload Resume / CV<span className="text-red"> *</span>
        </span>
        <span className="relative flex cursor-pointer items-center gap-4 rounded-xl border border-dashed border-ink/25 bg-tint/50 px-4 py-4 transition-colors hover:border-green has-[:focus-visible]:border-green has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-green/15">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-navy shadow-sm">
            <Icon name="upload" className="size-5" />
          </span>
          <span className="min-w-0 text-[0.93rem]">
            <span className="block truncate font-medium text-ink">{fileName || "Upload your resume"}</span>
            <span className="block text-muted">PDF or Word, up to {MAX_CV_MB} MB</span>
          </span>
          <input
            type="file"
            name="resume"
            required
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={onFile}
            className="absolute inset-0 cursor-pointer opacity-0"
          />
        </span>
        {fileError && <span className="mt-2 block text-sm text-red">{fileError}</span>}
      </label>

      <Captcha {...captcha} className="sm:col-span-2" />

      {state === "error" && (
        <div className="sm:col-span-2">
          <Failed />
        </div>
      )}
      <div className="flex flex-col gap-4 pt-1 sm:col-span-2">
        <Submit state={state} label={copy.submit} wide />
        <p className="text-center text-sm text-muted">{copy.note}</p>
      </div>
    </form>
  );
}
