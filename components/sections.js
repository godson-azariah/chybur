import Link from "next/link";
import AsciiField from "@/components/AsciiField";
import Icon from "@/components/Icon";
import { site } from "@/lib/site";
import { keep } from "@/lib/text";

// The building blocks every page shares: section backgrounds, the section
// heading, icon tiles, the light feature card and the "Fancy a Chat?" band.

// A tinted section with the circuit texture, faded out behind the text.
export function TintSection({ id, children }) {
  return (
    <section id={id} className="relative isolate bg-tint">
      <div aria-hidden="true" className="circuit fade-center absolute inset-0 -z-10" />
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">{children}</div>
    </section>
  );
}

// A white section with the circuit texture in soft navy (green barely shows
// on white).
export function WhiteSection({ id, children }) {
  return (
    <section id={id} className="relative isolate bg-white">
      <div aria-hidden="true" className="circuit-navy fade-center absolute inset-0 -z-10" />
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">{children}</div>
    </section>
  );
}

// Section heading: every section uses the same size. `title` is a string or
// an array of parts; the parts run on one line when there is room and wrap
// evenly when there isn't. Centred by default; `align="left"` for split
// layouts.
export function SectionHeading({ title, subtitle, align = "center", wide = false }) {
  const text = [].concat(title).join(" ");
  const centred = align === "center";
  return (
    <div className={`reveal ${centred ? `mx-auto text-center ${wide ? "max-w-none" : "max-w-6xl"}` : "max-lg:mx-auto max-lg:text-center"}`}>
      <h2 className={`text-3xl font-semibold tracking-[-0.02em] text-balance text-ink sm:text-[2.6rem] sm:leading-tight ${wide ? "xl:whitespace-nowrap" : ""}`}>
        {keep(text)}
      </h2>
      {subtitle && (
        <p className={`mt-5 max-w-3xl text-lg leading-relaxed text-muted ${centred ? "mx-auto" : "max-lg:mx-auto"}`}>{keep(subtitle)}</p>
      )}
    </div>
  );
}

// Icon square for the light cards. Navy by default (structure and trust);
// red only for alerts, like the hero's threats card.
const SQUARE_TONES = {
  navy: "bg-navy shadow-[0_10px_22px_-10px_rgba(10,36,99,0.6)]",
  red: "bg-red",
};
export function IconSquare({ name, tone = "navy", className = "" }) {
  return (
    <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl text-white ${SQUARE_TONES[tone]} ${className}`}>
      <Icon name={name} className="size-[1.35rem]" />
    </span>
  );
}

// Shared card finish: rounded, soft shadow, a gentle lift on hover.
export const CARD = "rounded-3xl transition duration-300 hover:-translate-y-1";
// The faint ring keeps white cards visible on the white sections too.
export const LIGHT_CARD = `${CARD} bg-white ring-1 ring-ink/[0.06] shadow-[0_14px_34px_-20px_rgba(14,23,40,0.28)] hover:shadow-[0_24px_48px_-20px_rgba(14,23,40,0.32)]`;

// Light feature card: the heading on the left and the navy icon tile on the
// right of the same line, a divider, then the text, all left-aligned.
export function FeatureCard({ icon, title, body }) {
  return (
    <article className={`${LIGHT_CARD} p-7`}>
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg leading-snug font-semibold tracking-[-0.01em] text-ink">{keep(title, 20)}</h3>
        <IconSquare name={icon} />
      </div>
      <div aria-hidden="true" className="mt-5 h-px bg-ink/10" />
      <p className="mt-5 leading-relaxed text-muted">{keep(body)}</p>
    </article>
  );
}

// Service card, as on simbfi.com: a solid navy card, the title on the left
// and the icon in a see-through square on the right of the same line, a
// divider, white text.
export function ServiceCard({ icon, title, body }) {
  return (
    <article className={`${CARD} bg-navy p-8 text-white shadow-[0_24px_48px_-24px_rgba(10,36,99,0.65)] sm:p-10`}>
      <div className="flex items-center justify-between gap-6">
        <h3 className="text-xl font-semibold tracking-[-0.01em] sm:text-2xl">{keep(title, 20)}</h3>
        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">
          <Icon name={icon} className="size-[1.35rem]" />
        </span>
      </div>
      <div className="mt-6 h-px bg-white/15" />
      <p className="mt-6 text-[1.05rem] leading-relaxed text-white/80">{keep(body)}</p>
    </article>
  );
}

// ---------------------------------------------------------------------------
// "Fancy a Chat?": always the same colour and design as the hero (green,
// the large circuit texture, the falling characters, white text), with waves
// along the top, the text and button on the left and the dotted world map on
// the right.

export function ChatBand({ title, body, button, href, locations = site.cta.locations }) {
  return (
    <section id="contact" className="relative isolate overflow-hidden bg-forest text-white">
      <div aria-hidden="true" className="circuit-dark-lg fade-left absolute inset-0 -z-10 opacity-50" />
      <AsciiField />
      <Waves />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pt-28 pb-20 sm:px-8 sm:pt-32 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:pb-24">
        <div className="text-center lg:text-left">
          <h2 className="text-[2.5rem] leading-tight font-semibold tracking-[-0.02em] sm:text-5xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-white lg:mx-0">{keep(body)}</p>
          <Link href={href} className={`mt-8 ${GREEN_BUTTON}`}>
            {button}
            <Icon name="chevronRight" className="size-4" />
          </Link>
        </div>
        <WorldMap locations={locations} />
      </div>
    </section>
  );
}

// The green pill button used on the dark bands.
export const GREEN_BUTTON =
  "inline-flex items-center gap-2 rounded-full bg-green px-7 py-3.5 font-medium text-white shadow-[0_10px_24px_-10px_rgba(0,0,0,0.5)] ring-1 ring-white/15 transition-colors hover:bg-green-deep";

// Layered waves along the top edge of the band, in solid shades of the band's
// green (see-through white turned them a muddy grey).
function Waves() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 top-0 -z-10 h-24 w-full sm:h-28">
      <path d="M0 0 H1440 V46 C1260 88 1080 30 900 54 S540 96 360 62 S90 40 0 70 Z" fill="#112e1e" />
      <path d="M0 0 H1440 V22 C1200 62 1020 10 840 34 S480 70 300 40 S80 20 0 44 Z" fill="#173825" />
    </svg>
  );
}

// Dotted world map with the office pins (the same places as on simbfi.com).
const PIN_LABEL = {
  left: "top-1/2 right-3 -translate-y-1/2",
  right: "top-1/2 left-3 -translate-y-1/2",
  below: "top-3 left-1/2 -translate-x-1/2",
};

export function WorldMap({ locations, className = "lg:-mr-10 xl:-mr-20" }) {
  return (
    <div aria-hidden="true" className={`relative ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/world-dots.svg" alt="" width={1340} height={490} loading="lazy" className="w-full opacity-40" />
      {locations.map((l) => (
        <div key={l.name} className="absolute" style={{ left: `${l.left}%`, top: `${l.top}%` }}>
          <span className="absolute -top-1.5 -left-1.5 size-3 animate-pulse-ring rounded-full bg-red" />
          <span className="absolute -top-1.5 -left-1.5 size-3 rounded-full border-2 border-white bg-red" />
          <span className={`absolute text-xs font-semibold whitespace-nowrap text-white sm:text-sm ${PIN_LABEL[l.label]}`}>{l.name}</span>
        </div>
      ))}
    </div>
  );
}
