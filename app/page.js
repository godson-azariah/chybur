import Image from "next/image";
import AsciiField from "@/components/AsciiField";
import Icon from "@/components/Icon";
import { SolidCard } from "@/components/inner";
import { CARD, ChatBand, IconSquare, SectionHeading, ServiceCard, TintSection, WhiteSection } from "@/components/sections";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { site } from "@/lib/site";
import { keep } from "@/lib/text";

// Home page, laid out like the reference sites (simbfi.com, ignitho.com).
// Solid colours only, each with one job (see globals.css). White and one tint
// alternate, with a soft circuit texture that fades out behind the text.
// The shared pieces (sections, headings, cards, the chat band) live in
// components/sections.js. `keep` stops any line ending on a lone word.

export default function HomePage() {
  const { hero, intro, services, impact, trusted, why, cta } = site;
  return (
    <>
      <SiteHeader />
      <main>
        {/* ---- Hero (dark) ---- */}
        <section className="relative isolate flex flex-col overflow-hidden bg-forest text-white lg:min-h-[690px]">
          <div aria-hidden="true" className="circuit-dark-lg fade-left absolute inset-0 -z-10 opacity-50" />
          <AsciiField />
          <div className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-5 pt-14 pb-16 sm:px-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:pt-16 lg:pb-24">
            <div className="relative text-center lg:text-left">
              {/* Desktop score card, anchored to this column so its top always
                  lines up with the label: top-2 = the 8px float lift, so at its
                  highest it meets the label's top and never rises past it.
                  Left: across the 40px column gap, 64px into the visual. */}
              <FloatCard className="top-2 left-[calc(100%+104px)] max-lg:hidden" delay="0s" hidden>
                <ScoreCard />
              </FloatCard>
              <p className="animate-rise text-lg font-semibold text-leaf" style={{ animationDelay: "80ms" }}>
                {hero.label}
              </p>
              <h1
                className="animate-rise mt-4 text-[clamp(1.9rem,3.8vw,3.15rem)] leading-[1.12] font-semibold tracking-[-0.025em]"
                style={{ animationDelay: "160ms" }}
              >
                {hero.titleLines.map((line) => (
                  <span key={line} className="block">
                    {keep(line)}{" "}
                  </span>
                ))}
                <span className="block text-leaf xl:whitespace-nowrap">{keep(hero.titleHighlight)}</span>
              </h1>
              <p className="animate-rise mx-auto mt-7 max-w-xl text-[1.08rem] leading-relaxed text-white lg:mx-0" style={{ animationDelay: "260ms" }}>
                {keep(hero.body)}
              </p>
            </div>
            <HeroVisual />
          </div>
        </section>

        {/* ---- Intro (tint) ---- */}
        <TintSection id="about">
          <SectionHeading title={intro.title} subtitle={intro.body} wide />
          <Formula {...intro.formula} />
        </TintSection>

        {/* ---- Our Services (white) ---- */}
        <WhiteSection id="services">
          <SectionHeading title={services.title} subtitle={services.subtitle} />
          <div className="reveal mx-auto mt-14 grid max-w-6xl auto-rows-fr gap-8 md:grid-cols-2">
            {services.items.map((s) => (
              <ServiceCard key={s.title} {...s} />
            ))}
          </div>
        </WhiteSection>

        {/* ---- The Impact You Can Expect (tint) ---- */}
        <TintSection>
          <SectionHeading title={impact.title} subtitle={impact.subtitle} />
          <div className="reveal mt-14 grid auto-rows-fr gap-6 md:grid-cols-3">
            {impact.items.map((i) => (
              <ImpactCard key={i.title} {...i} />
            ))}
          </div>
        </TintSection>

        {/* ---- Trusted by Businesses (white) ---- */}
        <WhiteSection>
          <SectionHeading title={trusted.title} subtitle={trusted.subtitle} />
          <LogoMarquee logos={trusted.logos} />
        </WhiteSection>

        {/* ---- Why Chybur (tint) ---- */}
        <TintSection>
          <SectionHeading title={why.title} subtitle={why.subtitle} />
          <div className="reveal mt-14 grid auto-rows-fr gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {why.items.map((w, i) => (
              <SolidCard key={w.title} {...w} variant="light" index={i} />
            ))}
          </div>
        </TintSection>

        {/* ---- Fancy a Chat? (dark green band, waves, world map) ---- */}
        <ChatBand {...cta} />
      </main>
      <SiteFooter />
    </>
  );
}

// ---------------------------------------------------------------------------

// Client logos in an endless marquee. Each logo is sized by its artwork's
// shape so they all carry the same visual weight (equal area). They show in
// their own full colours. The list is rendered twice so the loop is
// seamless; it pauses on hover.
function LogoMarquee({ logos }) {
  const AREA = 38 * 38 * 3.6; // the area of a typical 38px-tall wordmark
  const sized = logos.map((l) => {
    const h = Math.round(Math.sqrt(AREA / l.aspect));
    return { ...l, h, w: Math.round(h * l.aspect) };
  });
  return (
    <div className="reveal relative mt-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
      <ul className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
        {[...sized, ...sized].map((l, i) => (
          <li key={i} aria-hidden={i >= sized.length} className="flex h-20 shrink-0 items-center px-10 sm:px-12">
            <Image
              src={l.src}
              alt={i < sized.length ? l.name : ""}
              width={l.w}
              height={l.h}
              loading="lazy"
              style={{ height: l.h, width: l.w }}
              className="transition-transform duration-300 hover:scale-105"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

// Impact card, as on simbfi.com, with one colour per card (navy, red, green)
// so the row is not all red: the icon tile and the label share the first
// line, soft rings in the card's colour sit in the top corner, then a divider,
// the title and the text. Centred on phones, left-aligned from md up.
const ACCENTS = {
  navy: { text: "text-navy", bg: "bg-navy", soft: "bg-navy/[0.06]", ring: "border-navy/[0.08]", glow: "shadow-[0_14px_28px_-12px_rgba(10,36,99,0.55)]" },
  red: { text: "text-red", bg: "bg-red", soft: "bg-red/[0.06]", ring: "border-red/[0.08]", glow: "shadow-[0_14px_28px_-12px_rgba(208,18,27,0.55)]" },
  green: { text: "text-green", bg: "bg-green", soft: "bg-green/[0.07]", ring: "border-green/[0.09]", glow: "shadow-[0_14px_28px_-12px_rgba(11,110,26,0.55)]" },
};

function ImpactCard({ icon, label, title, body, accent = "red" }) {
  const c = ACCENTS[accent];
  return (
    <article className={`${CARD} relative isolate overflow-hidden rounded-[28px] bg-white p-8 text-center shadow-[0_30px_60px_-30px_rgba(10,36,99,0.28)] md:text-left`}>
      {/* soft rings and blob in the card's colour, top right */}
      <span aria-hidden="true" className={`absolute -top-20 -right-26 -z-10 size-60 rounded-full border-[22px] ${c.ring}`} />
      <span aria-hidden="true" className={`absolute -top-10 -right-14 -z-10 size-36 rounded-full ${c.soft}`} />

      <div className="flex items-center gap-4 max-md:justify-center">
        <span className={`flex size-12 shrink-0 items-center justify-center rounded-2xl ${c.bg} text-white ${c.glow}`}>
          <Icon name={icon} className="size-[1.35rem]" />
        </span>
        <p className={`text-lg font-semibold ${c.text}`}>{label}</p>
      </div>
      <div aria-hidden="true" className="mt-6 h-px bg-ink/10" />
      <h3 className="mt-6 text-xl leading-snug font-semibold tracking-[-0.01em] text-ink">{keep(title, 20)}</h3>
      <p className="mt-3 leading-relaxed text-muted">{keep(body)}</p>
    </article>
  );
}

// ---------------------------------------------------------------------------
// Intro: "Cybersecurity + IT Service Management = Chybur"

// The "A + B = Chybur" row, built to the approved mockup: soft near-white
// cards with a white border; a bold title and a line of text; the character
// art standing on the card's bottom-left corner with two white chips beside
// it; soft mint shapes in the corners. The result card centres the real logo,
// then the shield and server joining through a bracket into one pill. White
// "+" and "=" circles sit in the gaps between the cards.
//
// The art is cropped from the mockup at its card's bottom-left corner, so it
// is placed flush there and sized as a share of the card's width (the mockup
// card is 625px wide).
const SOFT_CARD =
  "relative isolate flex min-h-[330px] flex-col overflow-hidden rounded-[28px] border-[3px] border-white bg-[#fafbfe] shadow-[0_24px_50px_-28px_rgba(10,36,99,0.35)] sm:min-h-0 sm:aspect-[625/530] xl:aspect-auto xl:min-h-[345px]";

function Formula({ parts, result }) {
  const [a, b] = parts;
  return (
    <div className="reveal mx-auto mt-14 grid max-w-[400px] items-stretch xl:max-w-none xl:grid-cols-[minmax(0,1fr)_88px_minmax(0,1fr)_88px_minmax(0,1fr)]">
      <FormulaPart {...a} width="47.4%" blob />
      <Operator icon="plus" label="plus" />
      <FormulaPart {...b} width="54.4%" />
      <Operator icon="equal" label="equals" />
      <article className={`${SOFT_CARD} items-center justify-center px-7 py-8 text-center`}>
        {/* mint shapes in the top-left and bottom-right corners */}
        <span aria-hidden="true" className="absolute -top-24 -left-24 -z-10 size-44 rounded-full bg-[#dbe6f7]" />
        <span aria-hidden="true" className="absolute -right-24 -bottom-36 -z-10 size-[260px] rounded-full bg-[#c9d9f2]" />
        <Image src="/logo/chybur-logo.webp" alt="Chybur" width={912} height={240} unoptimized className="h-12 w-auto" />
        <p className="mt-3 max-w-[30ch] text-[1.02rem] leading-snug text-ink/80">{keep(result.body)}</p>
        <div className="mt-5 flex w-[230px] flex-col items-center">
          <div className="flex w-full justify-between">
            {[a, b].map((p) => (
              <span key={p.title} className="flex size-12 items-center justify-center rounded-2xl bg-white text-green shadow-[0_10px_24px_-12px_rgba(10,36,99,0.4)]">
                <Icon name={p.icon} className="size-[1.35rem]" />
              </span>
            ))}
          </div>
          <svg aria-hidden="true" viewBox="0 0 230 34" className="w-full" fill="none">
            <path d="M24 0 V10 Q24 16 30 16 H200 Q206 16 206 10 V0 M115 16 V34" stroke="var(--color-green)" strokeOpacity="0.6" strokeWidth="1.5" />
            <circle cx="115" cy="16" r="3.5" fill="var(--color-green)" />
          </svg>
          <p className="rounded-full bg-white px-6 py-2.5 text-[0.95rem] whitespace-nowrap text-ink shadow-[0_12px_28px_-12px_rgba(10,36,99,0.35)]">
            {result.pill[0]} <span className="font-semibold text-green">{result.pill[1]}</span>
          </p>
        </div>
      </article>
    </div>
  );
}

function FormulaPart({ title, body, art, chips, width, blob = false }) {
  return (
    <article className={SOFT_CARD}>
      {blob && <span aria-hidden="true" className="absolute -right-20 -bottom-32 -z-10 size-[300px] rounded-full bg-[#e8eef9]" />}
      <div className="px-7 pt-7">
        <h3 className="text-[1.3rem] font-bold tracking-[-0.02em] text-ink sm:text-[1.4rem]">{keep(title, 20)}</h3>
        <p className="mt-2 text-[1.02rem] leading-snug text-ink/80">{keep(body)}</p>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={art}
        alt=""
        loading="lazy"
        style={{ width }}
        className="absolute bottom-0 left-0 h-auto [mask-image:linear-gradient(to_right,#000_86%,transparent)]"
      />
      <ul className="absolute right-[4%] bottom-[15%] flex flex-col gap-3">
        {chips.map((c) => (
          <li key={c.label} className="flex items-center gap-2.5 rounded-full bg-white py-1.5 pr-4 pl-1.5 text-[0.9rem] whitespace-nowrap text-ink shadow-[0_8px_24px_-10px_rgba(10,36,99,0.3)]">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-navy/[0.07] text-navy">
              <Icon name={c.icon} className="size-4" />
            </span>
            {c.label}
          </li>
        ))}
      </ul>
    </article>
  );
}

// White "+" / "=" circle in the gap between the cards, with clear space on
// both sides.
function Operator({ icon, label }) {
  return (
    <div className="flex h-[84px] items-center justify-center xl:h-auto">
      <span role="img" aria-label={label} className="flex size-14 shrink-0 items-center justify-center rounded-full bg-white text-navy shadow-[0_10px_26px_-10px_rgba(10,36,99,0.35)]">
        <Icon name={icon} className="size-6" />
      </span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Hero pieces

// As on simbfi.com: the people stand in front of a solid brand-colour circle,
// with clean white dashboard cards around them (a product UI, not a hacker
// screen).
function HeroVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto -mb-16 h-[340px] w-full max-w-[560px] sm:h-[500px] lg:-mb-24 lg:h-[560px] lg:self-end">
      <div className="absolute bottom-0 left-1/2 size-[300px] -translate-x-1/2 rounded-full bg-green sm:size-[440px] lg:size-[480px]" />
      <div className="absolute bottom-[-30px] left-1/2 hidden size-[410px] -translate-x-1/2 rounded-full border border-white/10 sm:block sm:size-[500px] lg:size-[540px]" />
      <Image
        src="/images/hero-pair.webp"
        alt=""
        width={1100}
        height={743}
        priority
        sizes="(min-width: 1024px) 600px, 100vw"
        className="absolute bottom-0 left-1/2 h-auto w-[108%] max-w-none -translate-x-1/2 sm:w-[110%] lg:w-[118%] xl:h-[66%] xl:w-auto 2xl:h-[80%]"
      />

      {/* Security score, on phones and tablets (desktop: in the hero's text column) */}
      <FloatCard className="top-0 right-0 lg:hidden" delay="0s">
        <ScoreCard />
      </FloatCard>

      {/* Threats blocked and incident resolved share one top line. From 2xl,
          where the people are drawn larger, both rise to 360px, and on wide
          screens (105rem = 1680px; rem so it sorts after 2xl) the incident card
          mirrors the threats card, 186px out. */}
      <FloatCard className="top-[410px] -left-[186px] max-lg:hidden 2xl:top-[360px]" delay="1.4s">
        <div className="flex items-center gap-3">
          <IconSquare name="shield" tone="red" className="size-10" />
          <div>
            <p className="text-sm font-semibold text-ink">1,284 threats blocked</p>
            <p className="mt-0.5 text-xs text-muted">This month</p>
          </div>
        </div>
      </FloatCard>

      <FloatCard
        className="right-0 bottom-6 max-sm:hidden sm:bottom-10 lg:top-[410px] lg:bottom-auto lg:-right-4 2xl:top-[360px] 2xl:-right-28 min-[105rem]:-right-[186px]"
        delay="0.7s"
      >
        <div className="flex items-center gap-3">
          <IconSquare name="circleCheck" className="size-10" />
          <div>
            <p className="text-sm font-semibold text-ink">Incident resolved</p>
            <p className="mt-0.5 text-xs text-muted">Service desk · 12 min</p>
          </div>
        </div>
      </FloatCard>
    </div>
  );
}

// Security score with a small bar chart.
function ScoreCard() {
  return (
    <>
      <p className="text-xs font-medium text-muted">Security score</p>
      <div className="mt-1 flex items-end gap-4">
        <p className="text-[1.6rem] leading-none font-semibold tracking-tight text-ink">98%</p>
        <svg viewBox="0 0 54 26" className="h-[26px] w-[54px]">
          {[8, 12, 10, 16, 20, 26].map((h, i) => (
            <rect key={i} x={i * 9} y={26 - h} width="6" height={h} rx="1.5" fill="var(--color-green)" opacity={0.35 + i * 0.13} />
          ))}
        </svg>
      </div>
    </>
  );
}

// White floating dashboard card that drifts gently. `hidden` hides it from
// screen readers (decoration), for cards placed outside the aria-hidden visual.
function FloatCard({ className, delay, hidden, children }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className={`absolute z-10 animate-float rounded-2xl bg-white p-4 shadow-[0_24px_48px_-18px_rgba(0,0,0,0.55)] ${className}`}
      style={{ animationDelay: delay }}
    >
      {children}
    </div>
  );
}
