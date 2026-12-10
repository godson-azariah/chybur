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

// A white section filled with soft blue, as piqual.com's sections are: a
// light blue wash coming in from the top-left and bottom-right corners, and
// the circuit texture in navy (green barely shows on white).
export function WhiteSection({ id, children }) {
  return (
    <section id={id} className="relative isolate bg-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_65%_80%_at_0%_0%,rgba(29,74,168,0.135),transparent_70%),radial-gradient(ellipse_65%_80%_at_100%_100%,rgba(29,74,168,0.135),transparent_70%)]"
      />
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

// Service card (home page "Our Services"), after the cards on piqual.com
// and nuivio.com, in our colours: a vivid gradient (navy to royal blue, or
// deep green to green), a large soft ring cut off at the bottom corner and
// the circuit texture in the top corner; the title with the icon on a white
// tile, the text, what the service covers (two columns) and a "Learn more"
// link to the Services page.
const SERVICE_TONES = {
  navy: {
    bg: "bg-[linear-gradient(135deg,#0a2463_0%,#16378f_55%,#2148b8_100%)] shadow-[0_24px_48px_-24px_rgba(10,36,99,0.7)]",
    icon: "text-navy",
  },
  green: {
    bg: "bg-[linear-gradient(135deg,#0c3a1f_0%,#125c30_55%,#1a7a3d_100%)] shadow-[0_24px_48px_-24px_rgba(12,38,24,0.7)]",
    icon: "text-green",
  },
};
export function ServiceCard({ icon, title, body, points = [], href, tone = "navy" }) {
  const t = SERVICE_TONES[tone];
  return (
    <article className={`${CARD} group relative isolate flex flex-col overflow-hidden p-8 text-white sm:p-10 ${t.bg}`}>
      <div
        aria-hidden="true"
        className="circuit-dark absolute inset-0 -z-10 opacity-80 [mask-image:radial-gradient(ellipse_70%_80%_at_100%_0%,#000_0%,transparent_70%)]"
      />
      <span aria-hidden="true" className="absolute -right-24 -bottom-24 -z-10 size-72 rounded-full border-[28px] border-white/[0.07]" />
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-2xl leading-tight font-semibold tracking-[-0.02em]">{keep(title, 20)}</h3>
        <span className={`flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-[0_10px_20px_-10px_rgba(0,0,0,0.5)] ${t.icon}`}>
          <Icon name={icon} className="size-[1.35rem]" />
        </span>
      </div>
      <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed text-white/80">{keep(body)}</p>
      {points.length > 0 && (
        <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {points.map((p) => (
            <li key={p.label} className="flex items-center gap-3 text-[0.97rem] font-medium text-white/90">
              <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-white/70" />
              {p.label}
            </li>
          ))}
        </ul>
      )}
      {href && (
        <Link
          href={href}
          className="mt-auto self-start pt-9 font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
        >
          Learn more
        </Link>
      )}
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
