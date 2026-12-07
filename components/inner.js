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
// Page hero: a short dark green band (the hero is the one green surface) with the page's title centred, and the
// same circuit texture and falling characters as the home hero.
export function PageHero({ title }) {
  return (
    <section className="relative isolate overflow-hidden bg-forest text-white">
      <div aria-hidden="true" className="circuit-dark-lg fade-center absolute inset-0 -z-10 opacity-50" />
      <AsciiField />
      <div className="relative mx-auto max-w-7xl px-5 py-16 text-center sm:px-8 sm:py-20 lg:py-24">
        <h1 className="animate-rise mx-auto max-w-6xl text-balance text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.1] font-semibold tracking-[-0.025em]">
          {keep(title)}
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
export function PillarSection({ title, body, items }) {
  return (
    <>
      <SectionHeading title={title} subtitle={body} />
      <div className="reveal mt-14 grid auto-rows-fr gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => (
          <SolidCard key={item.title} {...item} />
        ))}
      </div>
    </>
  );
}

// Solid navy card, as on simbfi.com: the title on the left and the icon in a
// see-through square on the right of the same line, a divider, then the text.
export function SolidCard({ icon, title, body }) {
  return (
    <article className={`${CARD} bg-navy p-7 text-white shadow-[0_24px_48px_-24px_rgba(10,36,99,0.65)]`}>
      <div className="flex min-h-12 items-center justify-between gap-4">
        <h3 className="text-lg leading-snug font-semibold tracking-[-0.01em]">{keep(title, 22)}</h3>
        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">
          <Icon name={icon} className="size-[1.35rem]" />
        </span>
      </div>
      <div aria-hidden="true" className="mt-5 h-px bg-white/15" />
      <p className="mt-5 leading-relaxed text-white/75">{keep(body)}</p>
    </article>
  );
}

// ---------------------------------------------------------------------------
// Steps: one solid navy card per step (the title with its icon on the right,
// a divider, the text), in a row. No numbers and no timeline.
export function Steps({ steps }) {
  return (
    <div className="reveal mt-14 grid auto-rows-fr gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {steps.map((s) => (
        <SolidCard key={s.title} {...s} />
      ))}
    </div>
  );
}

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

// Person card, laid out like ignitho.com's, in our colours: a white card;
// the photo (the person cut out, on white) inside a thin navy-to-green ring
// that sits right on it; the name, the role in navy, a short navy-to-green
// divider, the bio and the location, all centred. Shows initials until a
// real `photo` is set in lib/pages.js.
const BRAND_LINE = "bg-[linear-gradient(135deg,var(--color-navy),var(--color-green))]";

export function PersonCard({ name, role, location, bio, photo }) {
  return (
    <article className={`${LIGHT_CARD} flex flex-col items-center px-7 pt-9 pb-8 text-center`}>
      <span className={`block rounded-full p-[3px] shadow-[0_14px_30px_-12px_rgba(10,36,99,0.45)] ${BRAND_LINE}`}>
        {photo ? (
          <span className="relative block size-24 overflow-hidden rounded-full bg-white">
            <Image src={photo} alt="" fill sizes="96px" className="object-cover object-top" />
          </span>
        ) : (
          <Initials name={name} className="size-24 bg-navy text-2xl" />
        )}
      </span>
      <h3 className="mt-5 text-lg leading-snug font-semibold tracking-[-0.01em] text-ink">{name}</h3>
      {role && <p className="mt-1 text-[0.92rem] font-medium text-navy">{role}</p>}
      <span aria-hidden="true" className={`my-4 h-0.5 w-10 rounded-full ${BRAND_LINE}`} />
      <p className="leading-relaxed text-muted">{keep(bio)}</p>
      {location && (
        <p className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-medium text-ink/70">
          <Icon name="mapPin" className="size-4 text-navy" />
          {location}
        </p>
      )}
    </article>
  );
}

// ---------------------------------------------------------------------------
// Office card, as on ignitho.com: a city photo with the city's name on it,
// then the country (and the address, when there is one).
export function OfficeCard({ country, city, address, hq, photo }) {
  return (
    <article className={`${LIGHT_CARD} overflow-hidden`}>
      <div className="relative aspect-[16/10]">
        <Image src={photo} alt={`${city}, ${country}`} fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(6,16,42,0.85), rgba(6,16,42,0.35) 40%, transparent 65%)" }} />
        <p className="absolute bottom-4 left-5 text-2xl font-semibold tracking-[-0.01em] text-white">{city}</p>
      </div>
      <div className="flex items-start gap-3 p-5">
        <Icon name="mapPin" className="mt-0.5 size-5 shrink-0 text-navy" />
        <div>
          <p className="font-semibold text-ink">
            {country}
            {hq && <span className="font-normal text-muted"> · Headquarters</span>}
          </p>
          {address && <p className="mt-1 leading-relaxed text-muted">{address}</p>}
        </div>
      </div>
    </article>
  );
}
