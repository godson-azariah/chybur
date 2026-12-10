import Image from "next/image";
import AsciiField from "@/components/AsciiField";
import Icon from "@/components/Icon";
import { CARD, LIGHT_CARD, SectionHeading } from "@/components/sections";
import { keep } from "@/lib/text";

// Building blocks for the inner pages (Services, About, Careers, Contact).
// Laid out like ignitho.com's inner pages, in our colours: a short hero band
// with only the title, centred; every section opens with a centred heading,
// then its content below (people cut-outs, solid brand cards, people cards,
// offices).

// ---------------------------------------------------------------------------
// Page hero: a short dark green band with the page's title centred, and the
// same circuit texture and falling characters as the home hero.
export function PageHero({ title }) {
  return (
    <section className="relative isolate overflow-hidden bg-forest text-white">
      <div aria-hidden="true" className="circuit-dark-lg fade-center absolute inset-0 -z-10 opacity-50" />
      <AsciiField />
      <div className="relative mx-auto max-w-7xl px-5 py-12 text-center sm:px-8 sm:py-14 lg:py-16">
        {/* The title in two tones, like the home hero: the first part white,
            the last part in light green */}
        <h1 className="animate-rise mx-auto max-w-6xl text-balance text-[clamp(1.75rem,3.3vw,2.75rem)] leading-[1.15] font-semibold tracking-[-0.025em]">
          {Array.isArray(title) ? (
            <>
              {title[0]} <span className="text-leaf">{keep(title[1])}</span>
            </>
          ) : (
            keep(title)
          )}
        </h1>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Intro section: the heading centred on top, then the paragraphs on the left
// and the people cut-out on the right.
export function IntroSection({ title, body, cutout }) {
  return (
    <>
      <SectionHeading title={title} />
      <div className="mt-14 grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div className="reveal space-y-5 text-lg leading-relaxed text-muted max-lg:mx-auto max-lg:max-w-2xl max-lg:text-center">
          {body.map((p) => (
            <p key={p.slice(0, 24)}>{keep(p)}</p>
          ))}
        </div>
        <div className="reveal">
          <PeopleStage {...cutout} />
        </div>
      </div>
    </>
  );
}

// Story section, as on aventei.com's About and Careers pages: no image; the
// heading and the paragraphs centred, then "Our Culture" with its values in
// a row of white rounded boxes, each with a green check.
export function StorySection({ title, body, culture }) {
  return (
    <>
      <SectionHeading title={title} />
      <div className="reveal mx-auto mt-8 max-w-5xl space-y-5 text-center text-lg leading-relaxed text-muted">
        {body.map((p) => (
          <p key={p.slice(0, 24)}>{keep(p)}</p>
        ))}
      </div>
      <h3 className="reveal mt-16 text-center text-[1.75rem] leading-tight font-semibold tracking-[-0.02em] text-ink sm:text-[2.1rem]">
        {culture.title}
      </h3>
      <ul className="reveal mx-auto mt-8 grid max-w-[740px] gap-4 sm:grid-cols-3 sm:gap-5">
        {culture.values.map((v) => (
          <li
            key={v}
            className="flex items-center justify-center gap-2.5 rounded-full border border-green/0 bg-white px-5 py-[18px] text-[1.3rem] font-bold text-ink shadow-[0_12px_30px_-18px_rgba(12,38,24,0.35)] transition-[translate,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-green/30 hover:shadow-[0_18px_36px_-18px_rgba(12,38,24,0.45)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 max-sm:mx-auto max-sm:w-full max-sm:max-w-xs"
          >
            <Icon name="check" className="size-[1.15rem] shrink-0 text-green" />
            {v}
          </li>
        ))}
      </ul>
    </>
  );
}

// People cut out of their background, standing on a solid brand-colour panel
// (with the circuit texture) with their heads rising above it, like
// the people on ignitho.com and in our home hero.
export function PeopleStage({ src, alt, width, height, className = "" }) {
  return (
    <figure className={`relative isolate mx-auto w-full max-w-[600px] ${className}`}>
      <div aria-hidden="true" className="absolute inset-x-0 top-[24%] bottom-0 -z-10 isolate overflow-hidden rounded-[32px] bg-navy">
        <div className="circuit-dark absolute inset-0 opacity-80" />
      </div>
      {/* Full panel width, bottom corners rounded like the panel's, so people
          cropped by the original photo's frame line up with its sides */}
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 1024px) 600px, 92vw"
        className="relative block h-auto w-full [clip-path:inset(0_round_0_0_32px_32px)]"
      />
    </figure>
  );
}

// ---------------------------------------------------------------------------
// A pillar section (Cybersecurity, IT Service Management): the heading and
// text centred on top, then the four cards in one row (two on tablets).
export function PillarSection({ title, body, items, variant }) {
  return (
    <>
      <SectionHeading title={title} subtitle={body} />
      <div className="reveal mt-14 grid auto-rows-fr gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((item, i) => (
          <SolidCard key={item.title} {...item} variant={variant} index={i} />
        ))}
      </div>
    </>
  );
}

// Cards, inspired by simbfi.com and nuivio.com and made our own. Every card
// in a row takes the next colour of the palette, as nuivio.com's cards do, so
// no row is one flat colour and each row carries both brand colours:
// navy, royal blue, teal, green. Three designs, so neighbouring sections
// look different:
// - "navy": a gradient from the palette (navy first), a soft glow circle in
//   the top corner and a faint wave in the bottom corner; the icon on a
//   white tile beside the title.
// - "mark": the same, with the palette the other way round (green first).
// - "light": white, the icon on a tile in the palette colour, and a solid
//   wave of that colour in the bottom corner (simbfi.com's corner swoosh).
const PALETTE = [
  { from: "#0a2463", to: "#14317f", solid: "#0a2463" }, // navy
  { from: "#14317f", to: "#1d4aa8", solid: "#1d4aa8" }, // royal blue
  { from: "#13507a", to: "#0f6b6b", solid: "#0f6b6b" }, // teal
  { from: "#0e5c3a", to: "#13703a", solid: "#13703a" }, // green
];
export function SolidCard({ icon, title, body, variant = "navy", index = 0 }) {
  const n = PALETTE.length;
  const c = PALETTE[variant === "mark" ? n - 1 - (index % n) : index % n];

  if (variant === "light") {
    return (
      <article className={`${LIGHT_CARD} relative isolate overflow-hidden p-7 pb-16`}>
        <svg aria-hidden="true" viewBox="0 0 240 90" preserveAspectRatio="none" className="absolute right-0 bottom-0 -z-10 h-[4.5rem] w-3/5">
          <path d="M0 90C80 88 150 62 240 18V90Z" fill={c.solid} fillOpacity="0.14" />
          <path d="M80 90C150 86 196 66 240 46V90Z" fill={c.solid} />
        </svg>
        <div className="flex min-h-12 items-center justify-between gap-4">
          <h3 className="text-lg leading-snug font-semibold tracking-[-0.01em] text-ink">{keep(title, 22)}</h3>
          <span
            className="flex size-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-[0_10px_20px_-10px_rgba(10,36,99,0.7)]"
            style={{ backgroundColor: c.solid }}
          >
            <Icon name={icon} className="size-[1.35rem]" />
          </span>
        </div>
        <p className="mt-5 leading-relaxed text-muted">{keep(body)}</p>
      </article>
    );
  }

  return (
    <article
      className={`${CARD} relative isolate overflow-hidden p-7 text-white shadow-[0_24px_48px_-24px_rgba(10,36,99,0.6)]`}
      style={{ backgroundImage: `linear-gradient(150deg, ${c.from} 0%, ${c.to} 100%)` }}
    >
      <span aria-hidden="true" className="absolute -top-20 -right-20 -z-10 size-52 rounded-full bg-white/[0.06]" />
      <svg aria-hidden="true" viewBox="0 0 220 64" preserveAspectRatio="none" className="absolute right-0 bottom-0 -z-10 h-14 w-56">
        <path d="M0 64C70 64 110 22 220 14V64Z" fill="#fff" fillOpacity="0.06" />
        <path d="M60 64C110 62 160 44 220 36V64Z" fill="#fff" fillOpacity="0.06" />
      </svg>
      <div className="flex min-h-12 items-center justify-between gap-4">
        <h3 className="text-lg leading-snug font-semibold tracking-[-0.01em]">{keep(title, 22)}</h3>
        <span
          className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-[0_10px_20px_-10px_rgba(0,0,0,0.5)]"
          style={{ color: c.solid }}
        >
          <Icon name={icon} className="size-[1.35rem]" />
        </span>
      </div>
      <p className="mt-5 leading-relaxed text-white/80">{keep(body)}</p>
    </article>
  );
}

// ---------------------------------------------------------------------------
// Steps: one solid navy card per step (the title with its icon on the right,
// a divider, the text), in a row. No numbers and no timeline.
export function Steps({ steps }) {
  return (
    <div className="reveal mt-14 grid auto-rows-fr gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {steps.map((s, i) => (
        <SolidCard key={s.title} {...s} variant="mark" index={i} />
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// People

// Initials in a circle, until a real photo is added.
function Initials({ name, className = "" }) {
  const letters = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-full font-semibold tracking-wide text-white ${className}`}>{letters}</span>
  );
}

// Person card, as on aventei.com's About page: a rounded white card; the
// original square headshot in a circle; the name, the role in italics, a
// short solid red line and a short bio, all centred; a soft glow on hover.
// Shows initials until a real `photo` is set in lib/pages.js.
export function PersonCard({ name, role, bio, photo }) {
  return (
    <article className="flex h-full flex-col items-center rounded-[20px] border border-ink/10 bg-white shadow-[0_12px_30px_-18px_rgba(15,22,38,0.25)] px-5 py-[25px] text-center transition-shadow duration-300 ease-out hover:shadow-[0_0_30px_0_rgba(10,36,99,0.14)]">
      {photo ? (
        <span className="block aspect-square w-[35%] rounded-full border-[3px] border-navy p-1">
          <span className="relative block size-full overflow-hidden rounded-full bg-white">
            <Image src={photo} alt={name} fill unoptimized className="object-cover" />
          </span>
        </span>
      ) : (
        <Initials name={name} className="aspect-square w-[35%] bg-navy text-2xl" />
      )}
      <h3 className="mt-5 text-xl leading-tight font-semibold tracking-[-0.01em] text-ink sm:text-[23px]">{name}</h3>
      {/* Without a role the line stays as an empty space, so every card keeps the same height */}
      <p aria-hidden={!role || undefined} className="mt-1.5 text-base font-semibold text-green italic">
        {role || "\u00a0"}
      </p>
      <span aria-hidden="true" className="my-4 h-0.5 w-10 rounded-full bg-red" />
      <p className="leading-relaxed font-semibold text-muted">{keep(bio)}</p>
    </article>
  );
}

// ---------------------------------------------------------------------------
// Office card, as on ignitho.com: a city photo with the city's name on it,
// fading into navy, then the country (and the address, when there is one)
// in white. Navy, never white, so it stands out on white sections too.
export function OfficeCard({ country, city, address, hq, photo }) {
  return (
    <article className={`${CARD} overflow-hidden bg-navy text-white shadow-[0_24px_48px_-24px_rgba(10,36,99,0.6)]`}>
      <div className="relative aspect-[16/10]">
        <Image src={photo} alt={`${city}, ${country}`} fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(to top, #0a2463, rgba(10,36,99,0.45) 40%, transparent 70%)" }} />
        <p className="absolute bottom-4 left-5 text-2xl font-semibold tracking-[-0.01em]">{city}</p>
      </div>
      <div className="flex items-start gap-3 p-5">
        <Icon name="mapPin" className="mt-0.5 size-5 shrink-0 text-leaf" />
        <div>
          <p className="font-semibold">
            {country}
            {hq && <span className="font-normal text-white/60"> · Headquarters</span>}
          </p>
          {address && <p className="mt-1 leading-relaxed text-white/70">{address}</p>}
        </div>
      </div>
    </article>
  );
}
